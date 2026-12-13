import { NextResponse, type NextRequest } from "next/server";
import { apiAuth, rateLimit, meteredHttpStatus } from "@/lib/api-auth";
import { runMeteredOrPreview } from "@/lib/ai";
import { getToolHandler } from "@/lib/tool-handlers";
import { STUDIO_TOOLS, getStudioTool } from "@/lib/tools";
import { getToolFields } from "@/lib/tool-forms";
import { SITE_URL } from "@/lib/app";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * RFPScribe MCP server (BUILD-SPEC §3.9) — minimal JSON-RPC over HTTP:
 * initialize, tools/list, tools/call. Every studio tool is exposed as an MCP
 * tool; tools/call is keyed (Authorization: Bearer <api key>) and metered
 * against the key owner's wallet, same house rule as the app and REST API.
 * Add as a Claude connector at {SITE_URL}/api/mcp.
 */
interface JsonSchema {
  type: "object";
  properties: Record<string, { type: string; description: string }>;
  required: string[];
}

function toolDefs() {
  return STUDIO_TOOLS.map((t) => {
    const properties: JsonSchema["properties"] = {};
    const required: string[] = [];
    if (t.slug === "opportunities") {
      properties.opportunity = { type: "string", description: "The opportunity text (title, agency, NAICS, description)." };
      properties.profile = { type: "string", description: "Your company profile." };
      required.push("opportunity");
    } else {
      for (const f of getToolFields(t.slug)) {
        properties[f.name] = { type: "string", description: f.label };
        if (f.required) required.push(f.name);
      }
    }
    return { name: t.slug, description: t.blurb, inputSchema: { type: "object", properties, required } };
  });
}

function rpcResult(id: unknown, result: unknown) {
  return NextResponse.json({ jsonrpc: "2.0", id, result });
}
function rpcError(id: unknown, code: number, message: string, status = 200) {
  return NextResponse.json({ jsonrpc: "2.0", id, error: { code, message } }, { status });
}

export async function POST(req: NextRequest) {
  const body = (await req.json().catch(() => null)) as
    | { jsonrpc?: string; id?: unknown; method?: string; params?: Record<string, unknown> }
    | null;
  if (!body || body.jsonrpc !== "2.0") {
    return NextResponse.json({ jsonrpc: "2.0", id: null, error: { code: -32600, message: "Invalid Request" } }, { status: 400 });
  }
  const { id, method, params } = body;

  if (method === "initialize") {
    return rpcResult(id, {
      protocolVersion: "2024-11-05",
      serverInfo: { name: "rfpscribe", version: "1.0.0" },
      capabilities: { tools: {} },
      instructions: "RFPScribe tools for government proposals, grants, and capture. Calls are metered against your token balance and rate-limited per key; when you're out of tokens the tool returns a payment-required error (code -32002) — add tokens to run it.",
    });
  }
  if (method === "ping") return rpcResult(id, {});
  if (method === "tools/list") return rpcResult(id, { tools: toolDefs() });

  if (method === "tools/call") {
    const auth = await apiAuth(req);
    if (!auth) return rpcError(id, -32001, "Unauthorized: send Authorization: Bearer <api key>.", 401);
    const rl = await rateLimit(auth.keyPrefix);
    if (!rl.ok) {
      return rpcError(id, -32005, `Rate limit ${rl.limit}/min exceeded. Retry in ${rl.retryAfter}s.`, 429);
    }
    const name = (params?.name as string) ?? "";
    const args = (params?.arguments as Record<string, string>) ?? {};
    const handler = getToolHandler(name);
    const meta = getStudioTool(name);
    if (!handler || !meta) return rpcError(id, -32602, "Unknown tool");
    try {
      const enriched = handler.enrich ? await handler.enrich(args, { userId: auth.userId }) : args;
      const outcome = await runMeteredOrPreview<string>({
        userId: auth.userId,
        feature: meta.feature,
        tier: meta.tier,
        system: handler.system,
        prompt: handler.buildPrompt(enriched),
        maxTokens: handler.maxTokens,
        estTokens: handler.estTokens,
        preview: () => handler.buildPreview(enriched),
      });
      // Metered-only: no free preview over the API — out of tokens → payment required.
      if (outcome.mode === "preview") {
        const status = meteredHttpStatus(outcome.reason);
        const msg =
          status === 402
            ? `Payment required — this tool is metered. Add tokens: ${outcome.upsellUrl}`
            : `Service unavailable (${outcome.reason}).`;
        return rpcError(id, status === 402 ? -32002 : -32010, msg, status);
      }
      return rpcResult(id, { content: [{ type: "text", text: outcome.text }], isError: false });
    } catch (e) {
      return rpcError(id, -32603, (e as Error).message);
    }
  }

  return rpcError(id, -32601, "Method not found");
}

export function GET() {
  return NextResponse.json({
    name: "RFPScribe MCP",
    transport: "http",
    endpoint: `${SITE_URL}/api/mcp`,
    methods: ["initialize", "tools/list", "tools/call"],
    auth: "Authorization: Bearer <api key> (create one at /account)",
  });
}
