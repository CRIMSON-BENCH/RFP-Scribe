/**
 * RFPScribe app identity + portfolio constants.
 * The one place app-wide strings live so routes/metering/SEO never guess.
 * BUILD-SPEC §1 (NEXT_PUBLIC_APP_ID), §3.10 (cross-app funnels).
 */

export const APP_ID = process.env.NEXT_PUBLIC_APP_ID || "rfp";
export const APP_NAME = "RFPScribe";
export const APP_TAGLINE =
  "RFPs, grants, and government contracts in one — affordable for SMBs.";
export const DOMAIN = "rfpscribe.com";
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.rfpscribe.com";
export const SUPPORT_EMAIL = "support@rfpscribe.com";
export const COMPANY = "Crimson Bench";

/** Operative rider clauses appended to the shared Terms (BUILD-SPEC §6.4). */
export const RIDERS = [
  {
    heading: "No award guarantee",
    body:
      "RFPScribe is a drafting, research, and workflow tool. We do not guarantee that any proposal, grant application, bid, or response produced with the Service will be shortlisted, awarded, funded, or found compliant by any agency, sponsor, or buyer. Award decisions rest solely with the issuing authority. You are responsible for reviewing every output for accuracy, completeness, and compliance before submission.",
  },
  {
    heading: "No agency affiliation or endorsement",
    body:
      "RFPScribe is an independent service. We are not affiliated with, authorized by, or endorsed by SAM.gov, GSA, the U.S. General Services Administration, the System for Award Management, Grants.gov, or any federal, state, local, tribal, or foreign government agency, department, or program. Agency names, NAICS codes, contract-vehicle names, and FAR/DFARS references are used for identification and educational purposes only.",
  },
  {
    heading: "Not legal, financial, or procurement advice",
    body:
      "Content, templates, checklists, and AI-generated output are provided for general informational purposes and do not constitute legal, financial, accounting, or procurement advice. Regulations and thresholds change frequently. Always consult the official FAR/DFARS, SAM.gov, Grants.gov, the relevant solicitation, and qualified counsel before relying on any output.",
  },
];

/** The short rider line reused in footers and content-page disclaimers. */
export const RIDER_SHORT =
  "RFPScribe is an independent tool, not affiliated with or endorsed by any government agency, and does not guarantee any award. Output is informational, not legal, financial, or procurement advice.";

/** Sibling apps for cross-app nav + funnels (BUILD-SPEC §3.10). */
export const CROSS_APP_LINKS = [
  { label: "Crimson Bench", href: "https://crimsonbench.com" },
  { label: "PitchReadyAI", href: "https://pitchreadyai.com" },
  { label: "PolySim OS", href: "https://polysimos.com" },
];

/** Append the portfolio UTM to a cross-app link (BUILD-SPEC §3.10). */
export function xlink(href: string, campaign = "nav"): string {
  const sep = href.includes("?") ? "&" : "?";
  return `${href}${sep}utm_source=${APP_ID}&utm_medium=xlink&utm_campaign=${campaign}`;
}
