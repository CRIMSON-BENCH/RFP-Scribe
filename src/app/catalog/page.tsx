import type { Metadata } from "next";
import Link from "next/link";
import { catalogFamilies, CATALOG_TOTAL } from "@/data/catalog";
import CatalogSearch from "@/components/CatalogSearch";
import { RIDER_SHORT } from "@/lib/app";

export const metadata: Metadata = {
  title: "Template Catalog — 260,970 Proposal, Grant & Capture Templates",
  description:
    "Browse 260,970 agency- and NAICS-specific proposal, grant, capability-statement, compliance, and capture templates. Every template is free with a free account; add AI, bundles, and done-for-you help to win.",
};

// Category display order — federal + grants first (owner intake).
const CATEGORY_ORDER = [
  "Proposals",
  "Grants",
  "Capture",
  "Pricing",
  "Compliance",
  "Post-award",
  "Protests",
  "Certifications",
  "Forms",
  "State & Local",
  "Commercial",
  "International",
];

export default function CatalogIndex() {
  const byCategory = new Map<string, typeof catalogFamilies>();
  for (const f of catalogFamilies) {
    const arr = byCategory.get(f.category) ?? [];
    arr.push(f);
    byCategory.set(f.category, arr);
  }
  const categories = [...byCategory.keys()].sort(
    (a, b) => (CATEGORY_ORDER.indexOf(a) + 1 || 99) - (CATEGORY_ORDER.indexOf(b) + 1 || 99),
  );

  return (
    <section className="mx-auto max-w-6xl px-6 py-14">
      <h1 className="font-display text-4xl font-bold text-navy dark:text-white">Template catalog</h1>
      <p className="mt-3 max-w-3xl text-gray-600 dark:text-gray-300">
        {CATALOG_TOTAL.toLocaleString("en-US")} ready-to-edit templates across proposals, grants,
        capability statements, pricing, compliance, and capture — organized by agency, NAICS,
        set-aside, and contract vehicle. <strong className="text-navy dark:text-white">Every
        template is free</strong> with a free account; add the AI review, the agency bundle, or
        done-for-you writing to win the bid.
      </p>

      <div className="mt-8">
        <CatalogSearch />
      </div>

      <div className="mt-12 space-y-12">
        {categories.map((cat) => (
          <div key={cat}>
            <h2 className="mb-4 font-display text-xl font-bold text-navy dark:text-white">{cat}</h2>
            <div className="grid gap-5 md:grid-cols-2">
              {(byCategory.get(cat) ?? []).map((f) => (
                <Link
                  key={f.slug}
                  href={`/catalog/${f.slug}`}
                  className="group rounded-xl border border-border-light bg-white p-6 transition hover:border-slate hover:shadow-sm dark:border-border-dark dark:bg-surface-dark"
                >
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="font-display text-lg font-bold text-navy group-hover:text-slate dark:text-white dark:group-hover:text-slate-light">
                      {f.name}
                    </h3>
                    <span className="shrink-0 rounded-full bg-sky px-2 py-0.5 text-[11px] font-medium text-slate dark:bg-sky-dark dark:text-slate-light">
                      {f.count.toLocaleString("en-US")}
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">{f.blurb}</p>
                  <span className="mt-4 inline-block text-sm font-medium text-slate group-hover:underline dark:text-slate-light">
                    Browse family →
                  </span>
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>

      <p className="mt-12 max-w-3xl text-xs leading-relaxed text-gray-400">{RIDER_SHORT}</p>
    </section>
  );
}
