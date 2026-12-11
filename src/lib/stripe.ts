/**
 * Stripe = first-time monetization for RFPScribe (BUILD-SPEC §6.4). Six
 * subscription tiers + token packs, all on the §3.4 catalog convention
 * ({appId}_{family}_{slug}, monthly + yearly prices). Checkout + ids come from
 * @crimson-bench/core/stripe. Env-guarded so the app builds without keys.
 */
import Stripe from "stripe";
import {
  catalogId,
  priceLookupKeys,
  yearlyFromMonthlyCents,
  productMetadata,
  createCheckoutSession,
} from "@crimson-bench/core/stripe";
import { APP_ID } from "./app";
import type { PlanId } from "./entitlements";

export {
  catalogId,
  priceLookupKeys,
  yearlyFromMonthlyCents,
  productMetadata,
  createCheckoutSession,
};

let _stripe: Stripe | null = null;

export function isStripeConfigured(): boolean {
  return Boolean(process.env.STRIPE_SECRET_KEY);
}

export function stripe(): Stripe {
  if (!isStripeConfigured()) {
    throw new Error(
      "STRIPE_SECRET_KEY is not set — payments are unavailable. Add it in the RFPScribe Vercel env.",
    );
  }
  if (!_stripe) {
    _stripe = new Stripe(process.env.STRIPE_SECRET_KEY as string);
  }
  return _stripe;
}

export interface PlanDef {
  id: PlanId;
  name: string;
  monthlyCents: number; // 0 = free, -1 = custom/enterprise
  blurb: string;
  features: string[];
  cta: string;
  highlight?: boolean;
}

/** The six tiers (BUILD-SPEC §6.4). Yearly = monthly × 12 × 0.8 (−20%). */
export const PLANS: PlanDef[] = [
  {
    id: "free",
    name: "Free",
    monthlyCents: 0,
    blurb: "Explore opportunities and templates.",
    features: [
      "Opportunity search (SAM.gov)",
      "Basic proposal templates",
      "RFP glossary + FAR reference",
      "No-AI previews of every tool",
    ],
    cta: "Start free",
  },
  {
    id: "starter",
    name: "Starter",
    monthlyCents: 2900,
    blurb: "For solo contractors and first bids.",
    features: [
      "Everything in Free",
      "5 AI checks / month",
      "AI proposal drafting",
      "Compliance-matrix checker",
    ],
    cta: "Choose Starter",
  },
  {
    id: "pro",
    name: "Pro",
    monthlyCents: 7900,
    blurb: "Unlimited drafting + compliance.",
    features: [
      "Everything in Starter",
      "Unlimited AI drafting",
      "Unlimited compliance checks",
      "Win/loss + price-to-win",
    ],
    cta: "Choose Pro",
    highlight: true,
  },
  {
    id: "team",
    name: "Team",
    monthlyCents: 19900,
    blurb: "Teaming + capture reviews.",
    features: [
      "Everything in Pro",
      "Teaming-partner finder",
      "Pink / Red-team AI review",
      "Up to 5 seats",
    ],
    cta: "Choose Team",
  },
  {
    id: "agency",
    name: "Agency",
    monthlyCents: 39900,
    blurb: "Multi-client + white-label.",
    features: [
      "Everything in Team",
      "Multi-client workspaces",
      "White-label proposals",
      "Priority support",
    ],
    cta: "Choose Agency",
  },
  {
    id: "enterprise",
    name: "Enterprise",
    monthlyCents: -1,
    blurb: "API, SSO, dedicated capture.",
    features: [
      "Everything in Agency",
      "Public API + MCP access",
      "SSO + custom roles",
      "Dedicated capture support",
    ],
    cta: "Contact sales",
  },
];

export interface TokenPack {
  id: string;
  name: string;
  tokens: number;
  priceCents: number;
  blurb: string;
}

/** Token packs fund the metered AI tools (BUILD-SPEC §3.3). */
export const TOKEN_PACKS: TokenPack[] = [
  { id: "starter", name: "Starter pack", tokens: 50_000, priceCents: 900, blurb: "~10 compliance checks" },
  { id: "pro", name: "Pro pack", tokens: 250_000, priceCents: 3900, blurb: "~55 checks or 20 full drafts" },
  { id: "bulk", name: "Capture pack", tokens: 1_000_000, priceCents: 12900, blurb: "Full capture season" },
];

/** Canonical product id for a plan, e.g. rfp_plan_pro. */
export function planProductId(plan: PlanId): string {
  return catalogId({ appId: APP_ID, family: "plan", slug: plan });
}

/** Canonical product id for a token pack, e.g. rfp_tokens_pro. */
export function tokenPackProductId(packId: string): string {
  return catalogId({ appId: APP_ID, family: "tokens", slug: packId });
}

export function dollars(cents: number): string {
  return `$${Math.round(cents / 100).toLocaleString("en-US")}`;
}

/** Monthly-equivalent price when billed yearly, as a display string. */
export function yearlyPerMonth(monthlyCents: number): string {
  if (monthlyCents <= 0) return "—";
  const yearly = yearlyFromMonthlyCents(monthlyCents);
  return `$${Math.round(yearly / 12 / 100).toLocaleString("en-US")}/mo`;
}
