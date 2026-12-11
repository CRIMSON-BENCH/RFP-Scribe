/**
 * Stripe entitlements + plan lookup (BUILD-SPEC §3.5 gating). A paid download or
 * gated feature is unlocked only against a row here, written by the Stripe
 * webhook. With no DB the app treats everyone as Free (public SEO still works).
 */
import { query, isDbConfigured } from "./db";

export type PlanId =
  | "free"
  | "starter"
  | "pro"
  | "team"
  | "agency"
  | "enterprise";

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
  const r = await query<{ plan: PlanId }>(
    `SELECT plan FROM entitlements
     WHERE user_id = $1 AND kind = 'subscription' AND status = 'active' AND plan IS NOT NULL
     ORDER BY granted_at DESC LIMIT 1`,
    [userId],
  );
  return r.rows[0]?.plan ?? "free";
}

/** True when the user owns this product (one-time) or holds it via subscription. */
export async function hasEntitlement(
  userId: string,
  productId: string,
): Promise<boolean> {
  if (!isDbConfigured()) return false;
  const r = await query(
    `SELECT 1 FROM entitlements
     WHERE user_id = $1 AND product_id = $2 AND status = 'active'
       AND (expires_at IS NULL OR expires_at > now())
     LIMIT 1`,
    [userId, productId],
  );
  return (r.rowCount ?? 0) > 0;
}

export async function planAtLeast(
  userId: string,
  min: PlanId,
): Promise<boolean> {
  const plan = await getActivePlan(userId);
  return PLAN_RANK[plan] >= PLAN_RANK[min];
}

export async function grantSubscription(args: {
  userId: string;
  plan: PlanId;
  productId: string;
  stripeRef?: string;
  status?: "active" | "canceled" | "past_due";
}): Promise<void> {
  await query(
    `INSERT INTO entitlements (user_id, product_id, kind, plan, status, stripe_ref)
     VALUES ($1, $2, 'subscription', $3, $4, $5)
     ON CONFLICT (user_id, product_id)
     DO UPDATE SET plan = EXCLUDED.plan, status = EXCLUDED.status,
       stripe_ref = EXCLUDED.stripe_ref, granted_at = now()`,
    [args.userId, args.productId, args.plan, args.status ?? "active", args.stripeRef ?? null],
  );
}

export async function grantOneTime(args: {
  userId: string;
  productId: string;
  stripeRef?: string;
}): Promise<void> {
  await query(
    `INSERT INTO entitlements (user_id, product_id, kind, status, stripe_ref)
     VALUES ($1, $2, 'one_time', 'active', $3)
     ON CONFLICT (user_id, product_id)
     DO UPDATE SET status = 'active', stripe_ref = EXCLUDED.stripe_ref, granted_at = now()`,
    [args.userId, args.productId, args.stripeRef ?? null],
  );
}

/** Log a token-pack grant. The shared wallet service applies the actual credit. */
export async function recordTokenGrant(args: {
  userId: string;
  tokens: number;
  stripeRef?: string;
  reason?: string;
}): Promise<void> {
  await query(
    `INSERT INTO token_grants (user_id, tokens, stripe_ref, reason)
     VALUES ($1, $2, $3, $4)`,
    [args.userId, args.tokens, args.stripeRef ?? null, args.reason ?? "token_pack"],
  );
}
