/**
 * The RFPScribe AI tool registry (BUILD-SPEC §6.4). Every tool runs through the
 * metered gate in lib/ai.ts (wallet-gated Claude, tiered haiku/sonnet/opus).
 * Free users get a deterministic preview + upsell — never a paid call.
 * Shared by the studio UI, the dashboard, the public API, and the MCP server.
 */
import type { ModelTier } from "./ai";

export interface StudioTool {
  slug: string;
  name: string;
  blurb: string;
  price: string;
  /** Claude tier used for the paid pass. */
  tier: ModelTier;
  /** Wallet telemetry feature key. */
  feature: string;
}

export const STUDIO_TOOLS: StudioTool[] = [
  {
    slug: "win-probability",
    name: "Win-Probability + Price-to-Win",
    blurb:
      "A transparent win-probability score — every factor shown, not a black box — plus a price-to-win band for any contract or grant. Built for small orgs and nonprofits.",
    price: "$10–$25",
    tier: "standard",
    feature: "win-probability",
  },
  {
    slug: "compliance-matrix",
    name: "Compliance Matrix",
    blurb:
      "Parse an RFP into a Shall/Should/Will matrix and verify every requirement is addressed, with section mapping.",
    price: "$5 / check",
    tier: "standard",
    feature: "compliance-matrix",
  },
  {
    slug: "compliance-audit",
    name: "Compliance Auto-Audit",
    blurb:
      "Upload the RFP and your draft — the AI scores compliance-matrix coverage, flags every unaddressed Shall/Must, and tells you what to fix before you submit.",
    price: "$10–$25",
    tier: "premium",
    feature: "compliance-audit",
  },
  {
    slug: "draft",
    name: "Proposal Drafter",
    blurb:
      "Draft compliant proposal and grant sections from your capabilities and the solicitation — tech, management, past performance. Or let our writers do it for you.",
    price: "Metered + DFY",
    tier: "standard",
    feature: "proposal-draft",
  },
  {
    slug: "funder-match",
    name: "Funder Match",
    blurb:
      "Your profile in, ranked grants and RFPs out — matched across SAM.gov and Grants.gov, scored on fit, and auto-drafted. The subscription that replaces the listing sites.",
    price: "Subscription",
    tier: "standard",
    feature: "funder-match",
  },
  {
    slug: "win-loss",
    name: "Win/Loss + Price-to-Win",
    blurb:
      "Analyze award history and your inputs for a defensible price-to-win and the themes that separate winners from losers.",
    price: "$10–$25",
    tier: "standard",
    feature: "win-loss",
  },
  {
    slug: "teaming",
    name: "Teaming-Partner Finder",
    blurb:
      "Match set-aside, NAICS, and capability gaps to ideal teaming partners and prime/sub structures for a pursuit.",
    price: "Metered",
    tier: "standard",
    feature: "teaming",
  },
  {
    slug: "opportunities",
    name: "Opportunity Feed (SAM.gov)",
    blurb:
      "Search live federal opportunities from SAM.gov, get an AI fit score against your profile, and a daily digest.",
    price: "Free search",
    tier: "cheap",
    feature: "opportunity-scan",
  },
  {
    slug: "red-team",
    name: "Pink / Red-Team Review",
    blurb:
      "An adversarial AI review scores your draft against the evaluation criteria and flags every weakness before submission.",
    price: "$25–$75",
    tier: "premium",
    feature: "red-team",
  },
  {
    slug: "past-performance",
    name: "Past-Performance Library",
    blurb:
      "Turn your prior contracts into a reusable, relevance-matched past-performance library — CPARS-style write-ups the AI tailors to each new pursuit.",
    price: "Metered",
    tier: "standard",
    feature: "past-performance",
  },
  {
    slug: "post-mortem",
    name: "Rejection Post-Mortem",
    blurb:
      "Paste a losing proposal and the debrief — the AI tells you why you lost, which factors cost you, and exactly what to fix so the next bid wins.",
    price: "$10–$25",
    tier: "standard",
    feature: "post-mortem",
  },
];

export function getStudioTool(slug: string): StudioTool | undefined {
  return STUDIO_TOOLS.find((t) => t.slug === slug);
}
