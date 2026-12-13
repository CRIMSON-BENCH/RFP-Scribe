import { NextResponse, type NextRequest } from "next/server";
import {
  apiAuth,
  rateLimit,
  rateLimitHeaders,
  meteredHttpStatus,
} from "@/lib/api-auth";
import { runMeteredOrPreview } from "@/lib/ai";
import { getToolHandler } from "@/lib/tool-handlers";
import { getStudioTool } from "@/lib/tools";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Public REST: POST /api/v1/tools/{tool} (BUILD-SPEC §3.9). Keyed, per-key
 * rate-limited, and METERED-ONLY: the paid pass runs against the key owner's
 * wallet; an unfunded call returns 402 Payment Required (never the free in-app
 * preview). Engine unconfigured / paused → 503.
 */
export async function POST(
  req: NextRequest,
  ctx: { params: Promise<{ tool: string }> },
) {
  const auth = await apiAuth(req);
  if (!auth) {
    return NextResponse.json(
      { error: "unauthorized", hint: "Send Authorization: Bearer <api key>." },
      { status: 401 },
    );
  }

  const rl = await rateLimit(auth.keyPrefix);
  const headers = rateLimitHeaders(rl);
  if (!rl.ok) {
    return NextResponse.json(
      { error: "rate_limited", message: `Rate limit ${rl.limit}/min exceeded. Retry in ${rl.retryAfter}s.` },
      { status: 429, headers: { ...headers, "Retry-After": String(rl.retryAfter) } },
    );
  }

  const { tool } = await ctx.params;
  const handler = getToolHandler(tool);
  const meta = getStudioTool(tool);
  if (!handler || !meta) {
    return NextResponse.json({ error: "unknown_tool" }, { status: 404, headers });
  }

  const input = (await req.json().catch(() => ({}))) as Record<string, string>;
  try {
    const enriched = handler.enrich ? await handler.enrich(input, { userId: auth.userId }) : input;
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

    // Metered-only: never return the free preview body over the API.
    if (outcome.mode === "preview") {
      const status = meteredHttpStatus(outcome.reason);
      return NextResponse.json(
        {
          error: status === 402 ? "payment_required" : "service_unavailable",
          reason: outcome.reason,
          message: outcome.note,
          upsell: outcome.upsellUrl,
        },
        { status, headers },
      );
    }
    return NextResponse.json(outcome, { headers });
  } catch (e) {
    return NextResponse.json(
      { error: "run_failed", message: (e as Error).message },
      { status: 500, headers },
    );
  }
}
