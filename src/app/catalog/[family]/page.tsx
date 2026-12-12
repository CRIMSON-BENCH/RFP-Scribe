import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getCatalogFamily, getAllCatalogSlugs, INDEXED_FAMILY_SLUGS } from "@/data/catalog";
import { listFamilyItems } from "@/lib/catalog";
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
  const indexed = INDEXED_FAMILY_SLUGS.includes(family);
  return {
    title: `${f.name} — RFPScribe Catalog`,
    description: f.blurb,
    robots: indexed ? undefined : { index: false, follow: true },
    alternates: { canonical: `${SITE_URL}/catalog/${family}` },
  };
}

export default async function CatalogFamilyPage({
  params,
}: {
  params: Promise<{ family: string }>;
}) {
  const { family } = await params;
  const f = getCatalogFamily(family);
  if (!f) notFound();

  const { items, committed, fullTotal } = listFamilyItems(family, 1, 24);

  const data: ProductPageData = {
    kind: `${fullTotal.toLocaleString("en-US")} templates`,
    category: f.category,
    title: f.name,
    excerpt: f.blurb,
    whoFor: f.whoFor,
    sections: f.sections ?? [
      { heading: "What's inside", content: f.blurb },
    ],
    outcomes: f.outcomes,
    sample: f.sample,
    faqs: f.faqs ?? [],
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
    cta: { label: "Start free", href: "/signup" },
    secondaryCta: { label: "Generate with AI instead", href: "/studio/draft" },
  };

  const itemsGrid =
    items.length > 0 ? (
      <section className="bg-white py-14 dark:bg-navy-dark">
        <div className="mx-auto max-w-5xl px-6">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <h2 className="font-display text-2xl font-bold text-navy dark:text-white">
              Browse templates
            </h2>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Showing {committed.toLocaleString("en-US")} of {fullTotal.toLocaleString("en-US")} —{" "}
              <Link href="/catalog#search" className="text-slate underline dark:text-slate-light">
                search the full catalog
              </Link>
            </p>
          </div>
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((it) => (
              <Link
                key={it.sku}
                href={`/catalog/${it.family}/${it.seoSlug}`}
                className="group rounded-lg border border-border-light bg-warm p-4 transition hover:border-slate hover:shadow-sm dark:border-border-dark dark:bg-surface-dark"
              >
                <p className="text-sm font-semibold text-navy group-hover:text-slate dark:text-white dark:group-hover:text-slate-light">
                  {it.name}
                </p>
                <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                  {it.agencyName}
                  {it.naicsName ? ` · ${it.naicsName}` : ""}
                </p>
                <span className="mt-2 inline-block text-xs font-medium text-green">Free template →</span>
              </Link>
            ))}
          </div>
          <p className="mt-6 text-xs text-gray-400">
            Every template is free with a free account. {fullTotal.toLocaleString("en-US")}{" "}
            {f.name.toLowerCase()} activate as the full catalog comes online.
          </p>
        </div>
      </section>
    ) : null;

  return <ProductPageTemplate data={data} extraSection={itemsGrid} />;
}
