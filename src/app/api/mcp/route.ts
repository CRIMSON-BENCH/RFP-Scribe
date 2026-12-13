import { NextResponse, type NextRequest } from "next/server";
import { apiAuth, rateLimit, meteredHttpStatus } from "@/lib/api-auth";
import { runMeteredOrPreview } from "@/lib/ai";
import { getToolHandler } from "@/lib/tool-handlers";
import { STUDIO_TOOLS, getStudioTool } from "@/lib/tools";
import { getToolFields } from "@/lib/tool-forms";
import { searchOpportunities, keywordScore } from "@/lib/samgov";
import { getBalance } from "@/lib/wallet";
import { getActivePlan } from "@/lib/entitlements";
import { SITE_URL } from "@/lib/app";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * RFPScribe MCP server (BUILD-SPEC §3.9) — minimal JSON-RPC over HTTP:
 * initialize, tools/list, tools/call. At parity with the public REST API: every
 * studio tool is a metered MCP tool (keyed + per-key rate-limited, charged
 * against the key owner's wallet), and the two free REST GET endpoints are
 * mirrored as free MCP tools — `search-opportunities` (GET /api/v1/opportunities)
 * and `account` (GET /api/v1/account). Same auth + metering + rate limit as the
 * app and REST API. Add as a Claude connector at {SITE_URL}/api/mcp.
 */
interface JsonSchema {
  type: "object";
  properties: Record<string, { type: string; description: string }>;
  required: string[];
}
type McpToolDef = { name: string; description: string; inputSchema: JsonSchema };

/**
 * Free (non-metered) read tools mirroring the public REST GET endpoints, so an
 * MCP client has the same surface as a REST client. Still keyed + rate-limited
 * like every tools/call, but they never spend tokens.
 */
const FREE_TOOL_DEFS: McpToolDef[] = [
  {
    name: "search-opportunities",
    description:
      "Search federal opportunities (SAM.gov contracts + Grants.gov grants). Free — not metered. Mirrors GET /api/v1/opportunities.",
    inputSchema: {
      type: "object",
      properties: {
        q: { type: "string", description: "Keywords." },
        naics: { type: "string", description: "6-digit NAICS code (contracts)." },
        setAside: { type: "string", description: "Set-aside filter (e.g. SBA, 8A, WOSB)." },
        profile: { type: "string", description: "Company profile text — scores each opportunity's fit (0-100)." },
        limit: { type: "number", description: "Max results (default 20)." },
      },
      required: [],
    },
  },
  {
    name: "account",
    description:
      "Your RFPScribe plan and token balance (whoami). Free — not metered. Mirrors GET /api/v1/account.",
    inputSchema: { type: "object", properties: {}, required: [] },
  },
];

function toolDefs(): McpToolDef[] {
  const studio: McpToolDef[] = STUDIO_TOOLS.map((t) => {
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
  return [...studio, ...FREE_TOOL_DEFS];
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
      instructions:
        "RFPScribe tools for government proposals, grants, and capture. search-opportunities and account are free; the capture tools are metered against your token balance. Every call is keyed (Authorization: Bearer <api key>) and rate-limited per key; when you're out of tokens a metered tool returns a payment-required error (code -32002) — add tokens to run it.",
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

    // Free (non-metered) read tools — MCP parity with the public REST GET endpoints.
    if (name === "search-opportunities") {
      try {
        const result = await searchOpportunities({
          q: args.q || undefined,
          naics: args.naics || undefined,
          setAside: args.setAside || undefined,
          limit: args.limit ? Number(args.limit) : 20,
        });
        const profile = (args.profile || "").trim();
        const opportunities = profile
          ? result.opportunities.map((o) => ({ ...o, match: keywordScore(o, profile) }))
          : result.opportunities;
        return rpcResult(id, {
          content: [{ type: "text", text: JSON.stringify({ ...result, opportunities }, null, 2) }],
          isError: false,
        });
      } catch (e) {
        return rpcError(id, -32603, (e as Error).message);
      }
    }
    if (name === "account") {
      const [plan, tokens] = await Promise.all([
        getActivePlan(auth.userId).catch(() => "free"),
        getBalance(auth.userId),
      ]);
      return rpcResult(id, {
        content: [{ type: "text", text: JSON.stringify({ userId: auth.userId, plan, tokens }, null, 2) }],
        isError: false,
      });
    }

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
    tools: "11 metered capture tools + 2 free read tools (search-opportunities, account) — call tools/list for schemas",
    auth: "Authorization: Bearer <api key> (create one at /account)",
  });
}
