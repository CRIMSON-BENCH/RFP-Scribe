import type { Metadata } from "next";
import Link from "next/link";
import { catalogFamilies, CATALOG_TOTAL } from "@/data/catalog";
import { RIDER_SHORT } from "@/lib/app";

export const metadata: Metadata = {
  title: "Template Catalog — Proposals, Capability Statements, Grants & More",
  description:
    "Browse the RFPScribe catalog: agency- and NAICS-specific proposal templates, capability statements, past performance, SBIR/STTR, grants, contract-vehicle kits, and compliance deep-dives.",
};

export default function CatalogIndex() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-14">
      <h1 className="font-display text-4xl font-bold text-navy dark:text-white">Template catalog</h1>
      <p className="mt-3 max-w-2xl text-gray-600 dark:text-gray-300">
        {CATALOG_TOTAL.toLocaleString("en-US")} ready-to-edit templates across proposals, capability
        statements, past performance, grants, and compliance — organized by agency, NAICS, set-aside,
        and contract vehicle. Buy once, download instantly, edit freely.
      </p>

      <div className="mt-10 grid gap-5 md:grid-cols-2">
        {catalogFamilies.map((f) => (
          <Link
            key={f.slug}
            href={`/catalog/${f.slug}`}
            className="group rounded-xl border border-border-light bg-white p-6 transition hover:border-slate hover:shadow-sm dark:border-border-dark dark:bg-surface-dark"
          >
            <div className="flex items-center justify-between">
              <h2 className="font-display text-xl font-bold text-navy group-hover:text-slate dark:text-white dark:group-hover:text-slate-light">{f.name}</h2>
              <span className="rounded-full bg-sky px-2 py-0.5 text-[11px] font-medium text-slate dark:bg-sky-dark dark:text-slate-light">
                {f.count.toLocaleString("en-US")}
              </span>
            </div>
            <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">{f.blurb}</p>
            <span className="mt-4 inline-block text-sm font-medium text-slate group-hover:underline dark:text-slate-light">Browse family →</span>
          </Link>
        ))}
      </div>

      <p className="mt-10 max-w-3xl text-xs leading-relaxed text-gray-400">{RIDER_SHORT}</p>
    </section>
  );
}
