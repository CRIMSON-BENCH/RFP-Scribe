import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getCatalogFamily } from "@/data/catalog";
import {
  committedItemParams,
  resolveItem,
  relatedItems,
  itemUpsells,
  itemSample,
  isTemplateFree,
  type CatalogItem,
} from "@/lib/catalog";
import ProductPageTemplate, { type ProductPageData } from "@/components/ProductPageTemplate";
import CatalogDownload from "@/components/CatalogDownload";
import { SITE_URL } from "@/lib/app";
import { LICENSE_SUMMARY, LICENSE_HREF } from "@/lib/license";

// Prerender the committed slice; everything else renders on demand from the DB
// once the full catalog is loaded.
export function generateStaticParams() {
  return committedItemParams();
}
export const dynamicParams = true;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ family: string; item: string }>;
}): Promise<Metadata> {
  const { family, item } = await params;
  const it = await resolveItem(family, item);
  if (!it) return {};
  return {
    title: it.seoTitle || `${it.name} | RFPScribe`,
    description: it.seoDescription,
    keywords: it.keywords || undefined,
    // SEO anti-thin gate (SEO-CONTENT-PLAYBOOK §5): individual item pages are
    // near-duplicate at 260K scale, so they are noindex/follow. The family and
    // category hubs carry the indexable weight.
    robots: { index: false, follow: true },
    alternates: { canonical: `${SITE_URL}/catalog/${family}/${item}` },
  };
}

function sections(it: CatalogItem, fam: ReturnType<typeof getCatalogFamily>) {
  const inside = fam?.sections?.[0] ?? {
    heading: "What's inside",
    content: `A ${it.tierName.toLowerCase()} ${it.proposalTypeName.toLowerCase()} template built for ${it.agencyName} in ${it.naicsName} (NAICS ${it.naics}), with both a filled example and a blank working copy.`,
  };
  return [
    {
      heading: "What's inside",
      content: `${it.tierName} ${it.proposalTypeName} template for ${it.agencyName}${it.naicsName ? ` — ${it.naicsName} (NAICS ${it.naics})` : ""}. ${it.pageMin}–${it.pageMax} pages across ${it.sectionCount || 7} sections, with the volume structure and Section L/M cues the evaluation expects.`,
      items: [
        "Filled example + blank working copy (Word + PDF)",
        "Compliance-matrix starter mapped to Section L/M",
        "Agency- and NAICS-tailored evaluation cues",
        "README + preview so you know exactly what you get",
      ],
    },
    {
      heading: "How to use it",
      content:
        inside.content +
        " Start from the filled example, swap in your capabilities and past performance, then run the AI compliance check before you submit.",
    },
  ];
}

export default async function CatalogItemPage({
  params,
}: {
  params: Promise<{ family: string; item: string }>;
}) {
  const { family, item } = await params;
  const it = await resolveItem(family, item);
  if (!it) notFound();

  const fam = getCatalogFamily(family);
  const familyName = fam?.name ?? "Catalog";
  const related = relatedItems(it).map((r) => ({
    title: r.name,
    href: `/catalog/${r.family}/${r.seoSlug}`,
  }));

  const data: ProductPageData = {
    kind: `${it.proposalTypeName || "Template"} · ${it.tierName || "Template"}`,
    category: it.agencyName || fam?.category || "Templates",
    title: it.name,
    excerpt: it.seoDescription,
    whoFor: `Teams pursuing ${it.agencyName || "this agency"} work${it.naicsName ? ` in ${it.naicsName}` : ""}`,
    sections: sections(it, fam),
    outcomes: [
      "A compliant first draft in minutes",
      "Structure matched to the agency's evaluation",
      "Fewer compliance misses at submission",
      "A base your AI drafts and reviews build on",
    ],
    sample: itemSample(it),
    faqs: [
      {
        question: "Is this template really free?",
        answer:
          "Yes — the individual template is free with a free account. The paid options below (AI review, the agency bundle, done-for-you writing) are optional add-ons that help you win.",
      },
      {
        question: "Can I edit it?",
        answer: "Yes — editable Word and PDF, with a filled example and a blank working copy.",
      },
      {
        question: "How am I licensed to use it?",
        answer:
          "Single-business use: prepare unlimited bids for your own business or your employer's/client's, and edit freely. You may not resell, redistribute, or publish the templates. Agencies and resellers need a white-label license. Every download includes a LICENSE.txt; see the License.",
      },
      {
        question: "Does it guarantee an award?",
        answer:
          "No. It's a starting structure; award decisions rest solely with the agency. RFPScribe guarantees no outcome.",
      },
    ],
    related:
      related.length > 0
        ? [...related, { title: `All ${familyName}`, href: `/catalog/${family}` }]
        : [
            { title: `All ${familyName}`, href: `/catalog/${family}` },
            { title: "Generate a custom draft with AI", href: "/studio/draft" },
          ],
    breadcrumb: [
      { name: "Home", url: `${SITE_URL}/` },
      { name: "Catalog", url: `${SITE_URL}/catalog` },
      { name: familyName, url: `${SITE_URL}/catalog/${family}` },
      { name: it.name, url: `${SITE_URL}/catalog/${family}/${item}` },
    ],
    priceUsd: it.priceUsd > 0 ? it.priceUsd.toFixed(2) : undefined,
    url: `${SITE_URL}/catalog/${family}/${item}`,
    cta: { label: "Check your draft with AI", href: "/studio/compliance-audit" },
    secondaryCta: { label: "Generate with AI instead", href: "/studio/draft" },
    upsells: itemUpsells(it),
    license: { summary: LICENSE_SUMMARY, href: LICENSE_HREF },
  };

  return (
    <ProductPageTemplate
      data={data}
      downloadSlot={isTemplateFree() ? <CatalogDownload sku={it.sku} priceUsd={it.priceUsd} /> : undefined}
    />
  );
}
