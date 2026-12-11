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
    slug: "draft",
    name: "Proposal Drafter",
    blurb:
      "Draft compliant proposal and grant sections from your capabilities and the solicitation — tech, management, past performance.",
    price: "Metered",
    tier: "standard",
    feature: "proposal-draft",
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
];

export function getStudioTool(slug: string): StudioTool | undefined {
  return STUDIO_TOOLS.find((t) => t.slug === slug);
}
