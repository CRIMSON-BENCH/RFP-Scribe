/**
 * The six shared legal pages (BUILD-SPEC §3.6) rendered from
 * @crimson-bench/core/legal over the Delaware master Terms, with RFPScribe's
 * canonical operative rider pulled in by appId ("rfp" → no award guarantee /
 * no agency affiliation / not advice). The rider is the single source of truth
 * in cb-core (APP_RIDERS.rfp) and stays in step with the email footer.
 */
import { getLegalPages, type LegalPage } from "@crimson-bench/core/legal";
import { APP_NAME, COMPANY, DOMAIN, SUPPORT_EMAIL } from "./app";

export type { LegalPage };

export const LEGAL_SLUGS = [
  "terms",
  "privacy",
  "cookies",
  "acceptable-use",
  "refunds",
  "dmca",
] as const;

export function legalPages(): LegalPage[] {
  return getLegalPages({
    appName: APP_NAME,
    company: COMPANY,
    domain: DOMAIN,
    contactEmail: SUPPORT_EMAIL,
    governingLaw: "State of Delaware, USA",
    appId: "rfp",
  });
}

export function getLegalPage(slug: string): LegalPage | undefined {
  return legalPages().find((p) => p.slug === slug);
}
