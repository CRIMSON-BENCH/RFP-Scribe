import { NextResponse, type NextRequest } from "next/server";
import { apiUserId } from "@/lib/api-auth";
import { runMeteredOrPreview } from "@/lib/ai";
import { getToolHandler } from "@/lib/tool-handlers";
import { getStudioTool } from "@/lib/tools";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Public REST: POST /api/v1/tools/{tool} (BUILD-SPEC §3.9). Keyed + metered
 * against the key owner's wallet — same house rule as the app: no tokens → a
 * deterministic preview, never a paid call.
 */
export async function POST(
  req: NextRequest,
  ctx: { params: Promise<{ tool: string }> },
) {
  const userId = await apiUserId(req);
  if (!userId) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }
  const { tool } = await ctx.params;
  const handler = getToolHandler(tool);
  const meta = getStudioTool(tool);
  if (!handler || !meta) {
    return NextResponse.json({ error: "unknown_tool" }, { status: 404 });
  }

  const input = (await req.json().catch(() => ({}))) as Record<string, string>;
  try {
    const enriched = handler.enrich ? await handler.enrich(input, { userId }) : input;
    const outcome = await runMeteredOrPreview<string>({
      userId,
      feature: meta.feature,
      tier: meta.tier,
      system: handler.system,
      prompt: handler.buildPrompt(enriched),
      maxTokens: handler.maxTokens,
      estTokens: handler.estTokens,
      preview: () => handler.buildPreview(enriched),
    });
    return NextResponse.json(outcome);
  } catch (e) {
    return NextResponse.json({ error: "run_failed", message: (e as Error).message }, { status: 500 });
  }
}
