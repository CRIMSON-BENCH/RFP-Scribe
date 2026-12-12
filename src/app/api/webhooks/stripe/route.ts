import { NextResponse, type NextRequest } from "next/server";
import type Stripe from "stripe";
import {
  stripe,
  isStripeConfigured,
  TOKEN_PACKS,
  PLANS,
  BUNDLES,
  DFY_PACKAGES,
  MATCH_PLANS,
} from "@/lib/stripe";
import {
  grantSubscription,
  recordTokenGrant,
  creditTokenGrant,
  type PlanId,
} from "@/lib/entitlements";
import { sendTransactional, emailUrl } from "@/lib/email";
import { track } from "@vercel/analytics/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Stripe webhook (BUILD-SPEC §3.4/§3.5). Verifies the signature from the RAW
 * body, grants the entitlement/token credit, then sends the matching
 * transactional email through @crimson-bench/core/email (receipt on checkout,
 * welcome on a new subscription, payment-failed on a failed charge). Email sends
 * carry the Stripe event id as the idempotency key, so a webhook replay never
 * double-sends, and a mail failure never fails the webhook (Stripe would retry
 * and re-grant). Env-guarded.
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
          await grantSubscription({ userId, plan: md.id as PlanId });
        } else if (md.kind === "tokens" && md.id) {
          const pack = TOKEN_PACKS.find((t) => t.id === md.id);
          if (pack) {
            // Ledger row (idempotent on the session id) …
            await recordTokenGrant({
              userId,
              packId: pack.id,
              tokens: pack.tokens,
              stripeSessionId: s.id,
            });
            // … then apply the actual wallet credit (cb-core 0.3.1 credit()),
            // idempotent on the Stripe payment id so a replay never double-credits.
            // This is the top-up that makes paid tokens spendable.
            const ref =
              typeof s.payment_intent === "string" ? s.payment_intent : s.id;
            await creditTokenGrant({
              userId,
              tokens: pack.tokens,
              ref,
              stripeSessionId: s.id,
            });
          }
        }
      }

      // Purchase receipt (§2.1) — the legal record, to any buyer with an email.
      const to = s.customer_details?.email ?? s.customer_email ?? null;
      if (to) {
        await safeSend(
          sendTransactional({
            to,
            template: "receipt",
            idempotencyKey: event.id,
            data: {
              name: s.customer_details?.name ?? undefined,
              orderId: s.id,
              items: [
                {
                  name: itemLabel(md),
                  amount: money(s.amount_total, s.currency),
                },
              ],
              total: money(s.amount_total, s.currency),
              currency: (s.currency ?? "usd").toUpperCase(),
            },
          }),
        );
      }

      // Conversion funnel (step 3 of signup → checkout → paid). Best-effort.
      try {
        await track("paid", { kind: md.kind ?? "", id: md.id ?? "" });
      } catch {
        /* analytics is best-effort */
      }
    } else if (event.type === "customer.subscription.created") {
      // Subscription welcome (§1.3) — orient the new subscriber.
      const sub = event.data.object as Stripe.Subscription;
      const { email, name } = await customerContact(sub.customer);
      if (email) {
        await safeSend(
          sendTransactional({
            to: email,
            template: "welcome",
            idempotencyKey: event.id,
            data: {
              name,
              firstActionLabel: "Run your first compliance check",
              firstActionUrl: emailUrl("/studio/compliance-matrix"),
              dashboardUrl: emailUrl("/dashboard"),
            },
          }),
        );
      }
    } else if (event.type === "invoice.payment_failed") {
      // Payment failed (§2.5) — immediate, factual, non-marketing alert.
      const inv = event.data.object as Stripe.Invoice;
      const to = inv.customer_email ?? null;
      if (to) {
        await safeSend(
          sendTransactional({
            to,
            template: "payment-failed",
            idempotencyKey: event.id,
            data: {
              name: inv.customer_name ?? undefined,
              amount: money(inv.amount_due, inv.currency),
              reason: "Your most recent payment could not be processed.",
              updateUrl: inv.hosted_invoice_url ?? emailUrl("/pricing"),
            },
          }),
        );
      }
    } else if (event.type === "customer.subscription.deleted") {
      const sub = event.data.object as Stripe.Subscription;
      const userId = (sub.metadata as Record<string, string>)?.userId;
      if (userId) {
        await grantSubscription({ userId, plan: "free", cancelAtPeriodEnd: true });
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

/** Await a send but never let a mail failure fail the webhook (→ Stripe retry). */
async function safeSend(p: Promise<unknown>): Promise<void> {
  try {
    await p;
  } catch (e) {
    console.error("[stripe webhook] email send failed:", (e as Error).message);
  }
}

/** Format minor units + ISO currency as a display string, e.g. "$29.00". */
function money(amountMinor: number | null | undefined, currency?: string | null): string {
  const value = (amountMinor ?? 0) / 100;
  const code = (currency ?? "usd").toUpperCase();
  try {
    return new Intl.NumberFormat("en-US", { style: "currency", currency: code }).format(value);
  } catch {
    return `$${value.toFixed(2)}`;
  }
}

/** A human label for the purchased item, from the checkout metadata. */
function itemLabel(md: Record<string, string>): string {
  switch (md.kind) {
    case "plan":
      return `${PLANS.find((p) => p.id === md.id)?.name ?? "Plan"} plan`;
    case "tokens":
      return TOKEN_PACKS.find((t) => t.id === md.id)?.name ?? "Token pack";
    case "bundle":
      return BUNDLES.find((b) => b.id === md.id)?.name ?? "Template bundle";
    case "dfy":
      return DFY_PACKAGES.find((d) => d.id === md.id)?.name ?? "Done-for-you package";
    case "match":
      return MATCH_PLANS.find((m) => m.id === md.id)?.name ?? "Funder Match";
    default:
      return "RFPScribe purchase";
  }
}

/** Resolve a Stripe customer's email + name (handles id, object, or deleted). */
async function customerContact(
  customer: string | Stripe.Customer | Stripe.DeletedCustomer,
): Promise<{ email: string | null; name: string | undefined }> {
  try {
    const resolved =
      typeof customer === "string"
        ? await stripe().customers.retrieve(customer)
        : customer;
    const cust = resolved as Stripe.Customer & { deleted?: boolean };
    if (cust.deleted) return { email: null, name: undefined };
    return { email: cust.email ?? null, name: cust.name ?? undefined };
  } catch {
    return { email: null, name: undefined };
  }
}
