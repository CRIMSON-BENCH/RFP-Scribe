import Link from "next/link";
import { getFarClausesByCategory } from "@/data/far-clauses";
import type { Metadata } from "next";
import ServiceUpsell from "@/components/ServiceUpsell";

export const metadata: Metadata = {
  title: "FAR & DFARS Clause Reference — RFP Scribe",
  description: "Plain-English explanations of the clauses that show up in every government solicitation — what they mean for your proposal.",
};

const categories = getFarClausesByCategory();
const categoryOrder = Object.keys(categories).sort();

export default function FarHub() {
  return (
    <>
      <section className="bg-white py-16 dark:bg-navy-dark">
        <div className="mx-auto max-w-7xl px-6">
          <h1 className="font-display text-4xl font-bold text-navy dark:text-white">FAR &amp; DFARS Clause Reference</h1>
          <p className="mt-4 max-w-2xl text-lg text-gray-600 dark:text-gray-300">
            Plain-English explanations of the clauses that show up in every government solicitation — what they mean for your proposal.
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {categoryOrder.map((cat) => (
              <a key={cat} href={`#${cat.toLowerCase().replace(/\s+/g, "-")}`} className="rounded-full border border-border-light px-3 py-1 text-xs font-medium text-slate hover:bg-sky dark:border-border-dark dark:text-slate-light dark:hover:bg-sky-dark">
                {cat} ({categories[cat].length})
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-warm py-16 dark:bg-navy-dark/50">
        <div className="mx-auto max-w-7xl px-6">
          {categoryOrder.map((cat) => (
            <div key={cat} id={cat.toLowerCase().replace(/\s+/g, "-")} className="mb-12 last:mb-0 scroll-mt-24">
              <h2 className="mb-4 font-display text-2xl font-bold text-navy dark:text-white">{cat}</h2>
              <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
                {categories[cat].map((clause) => (
                  <Link key={clause.slug} href={`/far/${clause.slug}`} className="group rounded-lg border border-border-light bg-white p-4 transition hover:shadow-md dark:border-border-dark dark:bg-surface-dark">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-semibold text-navy group-hover:text-slate dark:text-white">{clause.number}</h3>
                      <span className="shrink-0 rounded-full bg-sky px-2 py-0.5 text-xs font-medium text-slate dark:bg-sky-dark dark:text-slate-light">{clause.category}</span>
                    </div>
                    <p className="mt-1 text-sm font-medium text-gray-700 dark:text-gray-200">{clause.title}</p>
                    <p className="mt-1 text-sm text-gray-500 line-clamp-2">{clause.summary}</p>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <ServiceUpsell
        headline="From Clauses to Compliance"
        subheadline="AI tools that turn FAR knowledge into winning, compliant proposals."
        services={[
          { name: "Compliance Scan", price: "$2", desc: "Cross-reference your proposal against every stated requirement.", href: "/services/compliance-readability-scan" },
          { name: "Source Selection Simulator", price: "$8", desc: "Simulate how evaluators score your proposal against criteria.", href: "/services/source-selection-simulator" },
          { name: "Boilerplate Library", price: "$9/mo", desc: "500+ pre-written, FAR-compliant proposal sections.", href: "/services/boilerplate-library" },
        ]}
      />
    </>
  );
}
