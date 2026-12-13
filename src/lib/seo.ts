/**
 * SEO + AI-readability helpers (BUILD-SPEC §3.8), from @crimson-bench/core/seo.
 * JSON-LD + llms.txt so AI search engines cite RFPScribe.
 */
import { organizationLd } from "@crimson-bench/core/seo";
import { SITE_URL, APP_NAME } from "./app";

export {
  llmsTxt,
  organizationLd,
  webApplicationLd,
  productLd,
  faqLd,
  howToLd,
  breadcrumbLd,
  jsonLdString,
  type JsonLd,
} from "@crimson-bench/core/seo";

export function rfpOrganizationLd() {
  return organizationLd({
    name: APP_NAME,
    url: SITE_URL,
    logo: `${SITE_URL}/icon.png`,
    sameAs: [],
  });
}
