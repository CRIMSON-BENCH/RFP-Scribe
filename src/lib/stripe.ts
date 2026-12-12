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

/**
 * Catalog bundles (owner intake 2026-12-11). Individual templates are free; the
 * paid one-off on-ramp is bundles — a premium single template, a per-agency /
 * category pack, and all-access. Priced to undercut incumbents 40–60%.
 */
export interface Bundle {
  id: string;
  name: string;
  priceCents: number;
  blurb: string;
  kind: "single" | "category" | "all-access";
}

export const BUNDLES: Bundle[] = [
  { id: "premium-template", name: "Premium template", priceCents: 1900, blurb: "A single premium / agency-specific template, polished and ready.", kind: "single" },
  { id: "category-pack", name: "Category bundle", priceCents: 4900, blurb: "Every template for one agency or category in one download.", kind: "category" },
  { id: "all-access", name: "All-access catalog", priceCents: 9900, blurb: "All 260,970 templates across every family — one price, forever.", kind: "all-access" },
];

/**
 * Done-for-you packages (owner intake): productized, fixed-scope high-ticket.
 * Our expert writers complete the response. Priced below proposal-writing
 * services ($5k–$20k+) by design.
 */
export interface DfyPackage {
  id: string;
  name: string;
  priceCents: number;
  blurb: string;
  turnaround: string;
}

export const DFY_PACKAGES: DfyPackage[] = [
  { id: "capability-statement", name: "Capability statement", priceCents: 50000, blurb: "A buyer-ready, agency-tailored one-pager, written for you.", turnaround: "3–5 business days" },
  { id: "grant-application", name: "Grant application", priceCents: 150000, blurb: "A complete, reviewer-aligned grant narrative with budget narrative.", turnaround: "7–10 business days" },
  { id: "full-rfp-response", name: "Full RFP response", priceCents: 250000, blurb: "A compliant, submission-ready federal proposal — all volumes.", turnaround: "10–15 business days" },
];

/**
 * Funder Match — the subscription that replaces the listing sites (owner
 * intake). Ranked, profile-scored grant + RFP matches across SAM.gov and
 * Grants.gov, auto-drafted. Undercuts Instrumentl ($179–$799/mo).
 */
export interface MatchPlan {
  id: string;
  name: string;
  monthlyCents: number;
  blurb: string;
  features: string[];
}

export const MATCH_PLANS: MatchPlan[] = [
  {
    id: "match-starter",
    name: "Funder Match",
    monthlyCents: 1900,
    blurb: "Ranked matches for one profile.",
    features: ["Daily SAM.gov + Grants.gov scan", "Profile-scored fit ranking", "Weekly match digest", "Eligibility checks"],
  },
  {
    id: "match-pro",
    name: "Funder Match Pro",
    monthlyCents: 4900,
    blurb: "Multi-profile + auto-draft.",
    features: ["Everything in Funder Match", "Up to 5 profiles", "Auto-drafted first response", "Priority opportunity alerts"],
  },
];

/** Canonical product id for a plan, e.g. rfp_plan_pro. */
export function planProductId(plan: PlanId): string {
  return catalogId({ appId: APP_ID, family: "plan", slug: plan });
}

/** Canonical product id for a token pack, e.g. rfp_tokens_pro. */
export function tokenPackProductId(packId: string): string {
  return catalogId({ appId: APP_ID, family: "tokens", slug: packId });
}

/** Canonical product id for a bundle, e.g. rfp_bundle_all-access. */
export function bundleProductId(bundleId: string): string {
  return catalogId({ appId: APP_ID, family: "bundle", slug: bundleId });
}

/** Canonical product id for a DFY package, e.g. rfp_dfy_grant-application. */
export function dfyProductId(pkgId: string): string {
  return catalogId({ appId: APP_ID, family: "dfy", slug: pkgId });
}

/** Canonical product id for a Funder Match plan, e.g. rfp_match_match-pro. */
export function matchProductId(planId: string): string {
  return catalogId({ appId: APP_ID, family: "match", slug: planId });
}

/** Canonical product id for a single catalog item, e.g. rfp_catalog_<sku>. */
export function catalogItemProductId(sku: string): string {
  return catalogId({ appId: APP_ID, family: "catalog", slug: sku.toLowerCase() });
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
