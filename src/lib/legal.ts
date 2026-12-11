/**
 * The six shared legal pages (BUILD-SPEC §3.6) rendered from
 * @crimson-bench/core/legal with RFPScribe's operative riders (no award
 * guarantee, no agency affiliation, not advice — BUILD-SPEC §6.4).
 */
import { getLegalPages, type LegalPage } from "@crimson-bench/core/legal";
import { APP_NAME, COMPANY, DOMAIN, SUPPORT_EMAIL, RIDERS } from "./app";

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
    riders: RIDERS,
  });
}

export function getLegalPage(slug: string): LegalPage | undefined {
  return legalPages().find((p) => p.slug === slug);
}
