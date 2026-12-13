/**
 * The single metered-AI gate every RFPScribe AI tool goes through.
 *
 * HOUSE RULE (BUILD-SPEC §3.3, guardrail #3): free tools never call paid AI.
 * `runMeteredOrPreview` resolves the Clerk user, then calls the ONLY sanctioned
 * paid path — @crimson-bench/core/ai.meteredGenerate (wallet debit → run →
 * settle). If the user is anonymous, out of tokens, or Claude/the wallet is
 * unconfigured, it returns a deterministic, no-AI preview plus an upsell — it
 * never fires a paid call for a free user.
 */
import {
  meteredGenerate,
  MODELS,
  AiNotConfiguredError,
  isClaudeConfigured,
  type ModelTier,
  type ChatMessage,
} from "@crimson-bench/core/ai";
import { InsufficientTokensError } from "@crimson-bench/core/wallet";
import { getAuthedUserId, isAuthConfigured } from "./auth";
import { isAiPaused } from "./flags";
import { APP_ID } from "./app";

export { MODELS, type ModelTier, type ChatMessage };

/** Where the upsell points when a user has no tokens. */
export const UPSELL_URL = "/pricing#tokens";

export type GateReason =
  | "unauthenticated"
  | "insufficient_tokens"
  | "ai_unconfigured"
  | "paused";

const GATE_NOTE: Record<GateReason, string> = {
  unauthenticated:
    "Sign in and add tokens to run the full AI pass. This is a free, no-AI preview.",
  insufficient_tokens:
    "You're out of tokens. Add a token pack or upgrade your plan to run the full AI pass — this is a free preview.",
  ai_unconfigured:
    "The AI engine isn't live yet. This is the free, deterministic preview.",
  paused:
    "AI runs are briefly paused for maintenance. This is the free, deterministic preview — try the full pass again shortly.",
};

export type MeteredOutcome<T> =
  | {
      mode: "ai";
      text: string;
      data?: T;
      model: string;
      tokensCharged: number;
      ref: string;
    }
  | {
      mode: "preview";
      reason: GateReason;
      preview: T;
      note: string;
      upsellUrl: string;
    };

export interface RunArgs<T> {
  /** Feature key for wallet telemetry, e.g. "compliance-matrix". */
  feature: string;
  tier?: ModelTier;
  system?: string;
  prompt?: string;
  messages?: ChatMessage[];
  json?: boolean;
  maxTokens?: number;
  temperature?: number;
  estTokens?: number;
  /**
   * Deterministic preview for free/unfunded/anonymous users.
   * MUST be pure/templated — it must never call paid AI.
   */
  preview: () => T | Promise<T>;
  /** Pre-resolved Clerk user id (optional; otherwise read from the session). */
  userId?: string | null;
}

/**
 * Run a paid, metered Claude generation — or return a free preview + upsell.
 * The paid branch is reached only for a signed-in user with a token balance.
 */
export async function runMeteredOrPreview<T = string>(
  args: RunArgs<T>,
): Promise<MeteredOutcome<T>> {
  let userId: string | null;
  if (args.userId !== undefined) {
    userId = args.userId;
  } else if (isAuthConfigured()) {
    userId = await getAuthedUserId().catch(() => null);
  } else {
    userId = null;
  }

  const asPreview = async (reason: GateReason, upsellUrl = UPSELL_URL) => ({
    mode: "preview" as const,
    reason,
    preview: await args.preview(),
    note: GATE_NOTE[reason],
    upsellUrl,
  });

  // Gate 1: paid AI is never anonymous.
  if (!userId) return asPreview("unauthenticated");
  // Gate 2: no key → no paid path. (meteredGenerate also enforces this.)
  if (!isClaudeConfigured()) return asPreview("ai_unconfigured");
  // Gate 3: Command Center kill-switch (app_flags.ai_paused) — pause paid AI.
  if (await isAiPaused()) return asPreview("paused");

  try {
    const res = await meteredGenerate<T>({
      userId,
      appId: APP_ID,
      feature: args.feature,
      tier: args.tier ?? "standard",
      system: args.system,
      prompt: args.prompt,
      messages: args.messages,
      json: args.json,
      maxTokens: args.maxTokens,
      temperature: args.temperature,
      estTokens: args.estTokens,
    });
    return {
      mode: "ai",
      text: res.text,
      data: res.data,
      model: res.model,
      tokensCharged: res.tokensCharged,
      ref: res.ref,
    };
  } catch (err) {
    if (err instanceof InsufficientTokensError) {
      return asPreview("insufficient_tokens", err.upsellUrl ?? UPSELL_URL);
    }
    if (err instanceof AiNotConfiguredError) {
      return asPreview("ai_unconfigured");
    }
    throw err;
  }
}
