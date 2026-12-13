import { NextResponse, type NextRequest } from "next/server";
import { runMeteredOrPreview } from "@/lib/ai";
import { getAuthedUserId, getCurrentUser, isAuthConfigured } from "@/lib/auth";
import { getToolHandler } from "@/lib/tool-handlers";
import { getStudioTool } from "@/lib/tools";
import { sendTransactional, emailUrl, primaryEmail } from "@/lib/email";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * One metered endpoint for every studio tool. runMeteredOrPreview enforces the
 * house rule: a paid Claude call happens only for a signed-in user with tokens;
 * everyone else gets the handler's deterministic preview + upsell (§3.3).
 */
export async function POST(
  req: NextRequest,
  ctx: { params: Promise<{ tool: string }> },
) {
  const { tool } = await ctx.params;
  const handler = getToolHandler(tool);
  const meta = getStudioTool(tool);
  if (!handler || !meta) {
    return NextResponse.json({ error: "unknown_tool" }, { status: 404 });
  }

  let input: Record<string, string> = {};
  try {
    input = (await req.json()) as Record<string, string>;
  } catch {
    input = {};
  }

  try {
    const userId = isAuthConfigured() ? await getAuthedUserId().catch(() => null) : null;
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

    // "Your {artifact} is ready" (§2.2) — the payoff email of the metered-AI
    // model. Fires only on a successful paid run for a signed-in user; keyed on
    // the run ref so a client retry never double-sends. Never blocks or fails
    // the tool response.
    if (outcome.mode === "ai" && userId) {
      try {
        const user = await getCurrentUser().catch(() => null);
        const to = primaryEmail(user);
        if (to) {
          await sendTransactional({
            to,
            template: "asset-ready",
            idempotencyKey: `tool_${tool}_${outcome.ref}`,
            data: {
              name: user?.firstName ?? undefined,
              artifactLabel: meta.name,
              resultUrl: emailUrl(`/studio/${tool}`),
              summary: `Charged ${outcome.tokensCharged.toLocaleString()} tokens · ${outcome.model} · ref ${outcome.ref}`,
            },
          });
        }
      } catch (e) {
        console.error("[tools] asset-ready email failed:", (e as Error).message);
      }
    }

    return NextResponse.json(outcome);
  } catch (e) {
    return NextResponse.json(
      { error: "run_failed", message: (e as Error).message },
      { status: 500 },
    );
  }
}
