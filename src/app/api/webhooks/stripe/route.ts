import { NextResponse, type NextRequest } from "next/server";
import type Stripe from "stripe";
import { stripe, isStripeConfigured, planProductId, TOKEN_PACKS } from "@/lib/stripe";
import {
  grantSubscription,
  recordTokenGrant,
  type PlanId,
} from "@/lib/entitlements";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Stripe webhook (BUILD-SPEC §3.4/§3.5). Verifies the signature from the RAW
 * body, then grants the entitlement/token credit. Plans → subscription
 * entitlement; token packs → a token_grants row (the shared wallet service
 * applies the actual credit — cb-core wallet needs a credit() method, flagged
 * upstream). Env-guarded.
 */
export async function POST(req: NextRequest) {
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!isStripeConfigured() || !secret) {
    return NextResponse.json({ error: "stripe_unconfigured" }, { status: 503 });
  }

  const sig = req.headers.get("stripe-signature");
  const raw = await req.text();
  let event: Stripe.Event;
  try {
    event = stripe().webhooks.constructEvent(raw, sig ?? "", secret);
  } catch (e) {
    return NextResponse.json(
      { error: "invalid_signature", message: (e as Error).message },
      { status: 400 },
    );
  }

  try {
    if (event.type === "checkout.session.completed") {
      const s = event.data.object as Stripe.Checkout.Session;
      const userId = s.client_reference_id ?? undefined;
      const md = (s.metadata ?? {}) as Record<string, string>;
      if (userId) {
        if (md.kind === "plan" && md.id) {
          const plan = md.id as PlanId;
          await grantSubscription({
            userId,
            plan,
            productId: planProductId(plan),
            stripeRef: s.id,
          });
        } else if (md.kind === "tokens" && md.id) {
          const pack = TOKEN_PACKS.find((t) => t.id === md.id);
          const tokens = pack?.tokens ?? Number(md.tokens ?? 0);
          await recordTokenGrant({
            userId,
            tokens,
            stripeRef: s.id,
            reason: `token_pack:${md.id}`,
          });
          // TODO(cb-core): call wallet.credit(userId, tokens) once the shared
          // wallet client exposes a credit/grant method (flagged to mother).
        }
      }
    } else if (event.type === "customer.subscription.deleted") {
      const sub = event.data.object as Stripe.Subscription;
      const userId = (sub.metadata as Record<string, string>)?.userId;
      if (userId) {
        await grantSubscription({
          userId,
          plan: "free",
          productId: planProductId("free"),
          status: "canceled",
        });
      }
    }
    return NextResponse.json({ received: true });
  } catch (e) {
    return NextResponse.json(
      { error: "handler_failed", message: (e as Error).message },
      { status: 500 },
    );
  }
}
