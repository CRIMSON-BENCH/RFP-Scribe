import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getGrantProgram, getAllGrantProgramSlugs } from "@/data/grant-programs";
import ProductPageTemplate, { type ProductPageData } from "@/components/ProductPageTemplate";
import { SITE_URL } from "@/lib/app";

export function generateStaticParams() {
  return getAllGrantProgramSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const p = getGrantProgram(slug);
  if (!p) return {};
  return {
    title: `How to Win the ${p.name} — ${p.agency} Grant Proposal Template`,
    description: `A how-to-win guide and proposal template for the ${p.name} (${p.agency}): what it funds, what reviewers score, and a winning structure. Score your fit and draft with AI.`,
  };
}

export default async function GrantProgramPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const p = getGrantProgram(slug);
  if (!p) notFound();

  const data: ProductPageData = {
    kind: "Grant guide + template",
    category: p.agency,
    title: `How to Win the ${p.name}`,
    excerpt: `A how-to-win guide and proposal template for the ${p.name} (${p.agency}) — ${p.focus.toLowerCase()}. Built for ${p.whoFor.toLowerCase()}.`,
    whoFor: p.whoFor,
    sections: [
      {
        heading: "What this grant funds",
        content: `The ${p.name}, administered by ${p.agency}${p.aln ? ` (ALN ${p.aln})` : ""}, supports ${p.focus.toLowerCase()}. Typical awards fund:`,
        items: p.funds,
      },
      {
        heading: "What reviewers score",
        content: "Write to the review criteria, not around them. A reviewer scores each factor against a rubric — map a section of your narrative to every one:",
        items: p.reviewers,
      },
      {
        heading: "A winning structure",
        content:
          "Lead with a tight statement of need in the funder's own language, then an approach that visibly satisfies each review factor, measurable outcomes with an evaluation plan, and a budget narrative that reads as realistic and mission-aligned. Mirror the funder's priorities; don't make the reviewer hunt.",
        items: [
          "Statement of need (in the funder's language)",
          "Project design mapped to every review factor",
          "Outcomes + evaluation plan",
          "Budget narrative that proves realism",
        ],
      },
    ],
    outcomes: [
      "A narrative mapped to the review rubric",
      "A defensible, mission-aligned budget story",
      "A faster, fundable first draft",
    ],
    sample: `${p.name} — outline\n1. Statement of Need\n2. Project Design & Approach\n3. Outcomes & Evaluation\n4. Budget Narrative\n[each mapped to: ${p.reviewers.join(", ")}]`,
    faqs: [
      { question: `Who is eligible for the ${p.name}?`, answer: `${p.whoFor}. Always confirm eligibility against the specific NOFO/solicitation on Grants.gov.` },
      { question: "Does RFPScribe guarantee funding?", answer: "No. RFPScribe helps you find, score, and draft. Award decisions rest solely with the sponsor, and RFPScribe is not affiliated with any agency." },
      { question: "Can AI draft my narrative?", answer: "Yes — generate a first-pass narrative in the AI Studio, then tailor it. AI runs on prepaid tokens; the win-probability score and opportunity search are free." },
    ],
    related: [
      { title: "Scan the opportunity radar", href: "/radar" },
      { title: "Score your win probability", href: "/studio/win-probability" },
      { title: "Browse all grant programs", href: "/grants" },
    ],
    breadcrumb: [
      { name: "Home", url: `${SITE_URL}/` },
      { name: "Grants", url: `${SITE_URL}/grants` },
      { name: p.name, url: `${SITE_URL}/grants/${p.slug}` },
    ],
    url: `${SITE_URL}/grants/${p.slug}`,
    cta: { label: "Draft this grant with AI", href: "/studio/draft" },
    secondaryCta: { label: "Score my win probability", href: "/studio/win-probability" },
  };

  return <ProductPageTemplate data={data} />;
}
