import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getCatalogFamily, getAllCatalogSlugs } from "@/data/catalog";
import ProductPageTemplate, { type ProductPageData } from "@/components/ProductPageTemplate";
import { SITE_URL } from "@/lib/app";

export function generateStaticParams() {
  return getAllCatalogSlugs().map((family) => ({ family }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ family: string }>;
}): Promise<Metadata> {
  const { family } = await params;
  const f = getCatalogFamily(family);
  if (!f) return {};
  return { title: `${f.name} — RFPScribe Catalog`, description: f.blurb };
}

export default async function CatalogFamilyPage({
  params,
}: {
  params: Promise<{ family: string }>;
}) {
  const { family } = await params;
  const f = getCatalogFamily(family);
  if (!f) notFound();

  const data: ProductPageData = {
    kind: `${f.count.toLocaleString("en-US")} templates`,
    category: f.category,
    title: f.name,
    excerpt: f.blurb,
    whoFor: f.whoFor,
    sections: f.sections,
    outcomes: f.outcomes,
    sample: f.sample,
    faqs: f.faqs,
    related: [
      { title: "Browse the full catalog", href: "/catalog" },
      { title: "Generate a custom draft with AI", href: "/studio/draft" },
    ],
    breadcrumb: [
      { name: "Home", url: `${SITE_URL}/` },
      { name: "Catalog", url: `${SITE_URL}/catalog` },
      { name: f.name, url: `${SITE_URL}/catalog/${f.slug}` },
    ],
    url: `${SITE_URL}/catalog/${f.slug}`,
    cta: { label: "Browse this family", href: "/signup" },
    secondaryCta: { label: "Generate with AI instead", href: "/studio/draft" },
  };

  return <ProductPageTemplate data={data} />;
}
