/**
 * Plan + purchase state against the shared public schema (app_id='rfp').
 * - public.entitlements: one row per (user_id, app_id) = current subscription
 *   plan/pro/period (BUILD-SPEC §3.4).
 * - public.purchases: one row per (user_id, product_id) = one-time ownership,
 *   gates paid downloads + token packs (§3.5).
 * With no DB everyone is treated as Free (public SEO still works).
 */
import { randomUUID } from "node:crypto";
import { queryRaw, query, isDbConfigured } from "./db";
import { APP_ID } from "./app";

export type PlanId = "free" | "starter" | "pro" | "team" | "agency" | "enterprise";

export const PLAN_RANK: Record<PlanId, number> = {
  free: 0,
  starter: 1,
  pro: 2,
  team: 3,
  agency: 4,
  enterprise: 5,
};

/** The signed-in user's active subscription plan (defaults to Free). */
export async function getActivePlan(userId: string): Promise<PlanId> {
  if (!isDbConfigured()) return "free";
  const r = await queryRaw<{ plan: PlanId; current_period_end: string | null }>(
    `SELECT plan, current_period_end FROM public.entitlements
     WHERE user_id = $1 AND app_id = $2 LIMIT 1`,
    [userId, APP_ID],
  );
  return r.rows[0]?.plan ?? "free";
}

/** True when the user owns this product (one-time purchase). */
export async function hasEntitlement(userId: string, productId: string): Promise<boolean> {
  if (!isDbConfigured()) return false;
  const r = await queryRaw(
    `SELECT 1 FROM public.purchases WHERE user_id = $1 AND product_id = $2 AND app_id = $3 LIMIT 1`,
    [userId, productId, APP_ID],
  );
  return (r.rowCount ?? 0) > 0;
}

export async function planAtLeast(userId: string, min: PlanId): Promise<boolean> {
  const plan = await getActivePlan(userId);
  return PLAN_RANK[plan] >= PLAN_RANK[min];
}

export async function grantSubscription(args: {
  userId: string;
  plan: PlanId;
  currentPeriodEnd?: string | null;
  cancelAtPeriodEnd?: boolean;
}): Promise<void> {
  await queryRaw(
    `INSERT INTO public.entitlements (user_id, app_id, plan, pro, current_period_end, cancel_at_period_end, updated_at)
     VALUES ($1, $2, $3, $4, $5, $6, now())
     ON CONFLICT (user_id, app_id)
     DO UPDATE SET plan = EXCLUDED.plan, pro = EXCLUDED.pro,
       current_period_end = EXCLUDED.current_period_end,
       cancel_at_period_end = EXCLUDED.cancel_at_period_end, updated_at = now()`,
    [args.userId, APP_ID, args.plan, args.plan !== "free", args.currentPeriodEnd ?? null, args.cancelAtPeriodEnd ?? false],
  );
}

/** Record one-time ownership of a product (template, token pack, kit). */
export async function grantOneTime(args: {
  userId: string;
  productId: string;
  stripeSessionId?: string;
}): Promise<void> {
  await queryRaw(
    `INSERT INTO public.purchases (user_id, product_id, app_id, stripe_session_id)
     VALUES ($1, $2, $3, $4)
     ON CONFLICT (user_id, product_id)
     DO UPDATE SET stripe_session_id = EXCLUDED.stripe_session_id, created_at = now()`,
    [args.userId, args.productId, APP_ID, args.stripeSessionId ?? null],
  );
}

/**
 * Token-pack fulfillment ledger (rfp.token_grants). Token packs are consumable
 * and repeatable, so they get a per-transaction ledger row — NOT a one-time
 * ownership row. Idempotent on the Stripe session id, so webhook retries never
 * double-grant. Records the exact token amount as 'pending'; the shared wallet
 * applies the credit once cb-core's wallet client exposes a credit() method
 * (flagged upstream — see STRIPE-GOLIVE.md).
 */
export async function recordTokenGrant(args: {
  userId: string;
  packId: string;
  tokens: number;
  stripeSessionId?: string;
}): Promise<void> {
  if (!isDbConfigured()) return;
  await query(
    `INSERT INTO rfp.token_grants (id, user_id, pack_id, tokens, stripe_session_id, status)
     VALUES ($1, $2, $3, $4, $5, 'pending')
     ON CONFLICT (stripe_session_id) DO NOTHING`,
    [randomUUID(), args.userId, args.packId, args.tokens, args.stripeSessionId ?? randomUUID()],
  );
}

/** Tokens purchased but not yet credited to the wallet (pending activation). */
export async function pendingTokenTotal(userId: string): Promise<number> {
  if (!isDbConfigured()) return 0;
  try {
    const r = await query<{ sum: string | null }>(
      `SELECT COALESCE(SUM(tokens), 0)::text AS sum FROM rfp.token_grants
       WHERE user_id = $1 AND status = 'pending'`,
      [userId],
    );
    return Number(r.rows[0]?.sum ?? 0);
  } catch {
    return 0;
  }
}
