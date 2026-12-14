import { NextResponse, type NextRequest } from "next/server";
import {
  stripe,
  isStripeConfigured,
  createCheckoutSession,
  priceLookupKeys,
  planProductId,
  tokenPackProductId,
  PLANS,
  TOKEN_PACKS,
} from "@/lib/stripe";
import { requireUser, isAuthConfigured } from "@/lib/auth";
import { SITE_URL } from "@/lib/app";
import { recordConsent } from "@/lib/consent";
import { track } from "@vercel/analytics/server";
import { isIOSCompanionUA } from "@/lib/companion";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Create a Stripe Checkout Session (BUILD-SPEC §3.4). Plans are subscriptions
 * (monthly or yearly); token packs are one-time payments that the webhook turns
 * into a wallet credit. Env-guarded: without keys this returns 503, never crashes.
 *
 * The Stripe Prices must be created with lookup_keys matching the §3.4 scheme:
 *   plans:  priceLookupKeys(rfp_plan_<id>).monthly / .yearly
 *   tokens: rfp_tokens_<id>  (single one-time price)
 */
export async function POST(req: NextRequest) {
  // Free-companion (iOS): no in-app purchase path (Apple App Store Guideline
  // 3.1.1). Plans and token packs are bought on the web; the app only consumes
  // tokens. Android and web are unaffected.
  if (isIOSCompanionUA(req.headers.get("user-agent"))) {
    return NextResponse.json({ error: "not_available_in_app" }, { status: 403 });
  }
  if (!isStripeConfigured()) {
    return NextResponse.json({ error: "stripe_unconfigured" }, { status: 503 });
  }
  if (!isAuthConfigured()) {
    return NextResponse.json({ error: "auth_unconfigured" }, { status: 503 });
  }

  let userId: string;
  try {
    userId = await requireUser();
  } catch {
    return NextResponse.json({ error: "unauthenticated" }, { status: 401 });
  }

  const body = (await req.json().catch(() => ({}))) as {
    kind?: "plan" | "tokens";
    id?: string;
    cadence?: "monthly" | "yearly";
  };

  let lookupKey: string;
  let mode: "subscription" | "payment";
  const metadata: Record<string, string> = { kind: body.kind ?? "", id: body.id ?? "" };

  if (body.kind === "plan") {
    const plan = PLANS.find((p) => p.id === body.id);
    if (!plan || plan.monthlyCents <= 0) {
      return NextResponse.json({ error: "invalid_plan" }, { status: 400 });
    }
    const keys = priceLookupKeys(planProductId(plan.id));
    lookupKey = body.cadence === "yearly" ? keys.yearly : keys.monthly;
    mode = "subscription";
    metadata.cadence = body.cadence ?? "monthly";
  } else if (body.kind === "tokens") {
    const pack = TOKEN_PACKS.find((t) => t.id === body.id);
    if (!pack) {
      return NextResponse.json({ error: "invalid_pack" }, { status: 400 });
    }
    lookupKey = tokenPackProductId(pack.id);
    mode = "payment";
    metadata.tokens = String(pack.tokens);
  } else {
    return NextResponse.json({ error: "invalid_kind" }, { status: 400 });
  }

  try {
    const session = await createCheckoutSession(stripe(), {
      mode,
      lookupKey,
      successUrl: `${SITE_URL}/dashboard?checkout=success`,
      cancelUrl: `${SITE_URL}/pricing?checkout=cancelled`,
      clientReferenceId: userId,
      allowPromotionCodes: true,
      metadata,
    });
    // Per-purchase clickwrap: record the consent the buyer accepted at checkout,
    // versioned + tied to this order (session id). Best-effort — never block.
    try {
      const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || undefined;
      const userAgent = req.headers.get("user-agent") || undefined;
      await recordConsent({ userId, kind: "purchase", ref: session.id, ip, userAgent });
    } catch {
      /* consent logging is best-effort */
    }
    // Conversion funnel (step 2 of signup → checkout → paid). Best-effort.
    try {
      await track("checkout_started", {
        kind: body.kind ?? "",
        id: body.id ?? "",
        mode,
        cadence: metadata.cadence ?? "",
      });
    } catch {
      /* analytics is best-effort — never fail checkout on it */
    }
    return NextResponse.json({ url: session.url });
  } catch (e) {
    return NextResponse.json(
      { error: "checkout_failed", message: (e as Error).message },
      { status: 500 },
    );
  }
}
