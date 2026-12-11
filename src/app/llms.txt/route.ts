import { llmsTxt } from "@/lib/seo";
import { APP_NAME, APP_TAGLINE, SITE_URL } from "@/lib/app";

export const dynamic = "force-static";

/** /llms.txt — AI-readability standard (BUILD-SPEC §3.8). */
export function GET() {
  const body = llmsTxt({
    name: APP_NAME,
    summary: `${APP_TAGLINE} Search live federal opportunities, draft compliant proposals and grants, check every requirement against a compliance matrix, and run Pink/Red-team reviews — all metered and affordable for small businesses.`,
    sections: [
      {
        title: "Start here",
        links: [
          { label: "Home", href: SITE_URL },
          { label: "How it works", href: `${SITE_URL}/how-it-works` },
          { label: "Pricing", href: `${SITE_URL}/pricing` },
          { label: "Features", href: `${SITE_URL}/features` },
        ],
      },
      {
        title: "Browse government contracting",
        links: [
          { label: "Agencies", href: `${SITE_URL}/agencies` },
          { label: "NAICS codes", href: `${SITE_URL}/naics` },
          { label: "Set-asides", href: `${SITE_URL}/set-asides` },
          { label: "Contract vehicles", href: `${SITE_URL}/contract-vehicles` },
          { label: "FAR reference", href: `${SITE_URL}/far` },
        ],
      },
      {
        title: "Resources",
        links: [
          { label: "Proposal templates", href: `${SITE_URL}/templates` },
          { label: "Guides", href: `${SITE_URL}/guides` },
          { label: "Glossary", href: `${SITE_URL}/glossary` },
          { label: "Free tools", href: `${SITE_URL}/tools` },
          { label: "Blog", href: `${SITE_URL}/blog` },
        ],
      },
      {
        title: "Legal",
        links: [
          { label: "Terms", href: `${SITE_URL}/terms` },
          { label: "Privacy", href: `${SITE_URL}/privacy` },
          { label: "Acceptable use", href: `${SITE_URL}/acceptable-use` },
        ],
      },
    ],
  });

  return new Response(body, {
    headers: { "content-type": "text/plain; charset=utf-8" },
  });
}
