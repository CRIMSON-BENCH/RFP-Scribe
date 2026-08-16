import Link from "next/link";
import { getGlossaryByCategory } from "@/data/glossary";
import type { Metadata } from "next";
import ServiceUpsell from "@/components/ServiceUpsell";

export const metadata: Metadata = {
  title: "Government Contracting Glossary — 125 Terms Explained",
  description: "Plain-English definitions of every government contracting acronym and term you'll encounter in RFPs, from FAR clauses to NAICS codes to past performance.",
};

const categories = getGlossaryByCategory();
const categoryOrder = Object.keys(categories).sort();

export default function GlossaryHub() {
  return (
    <>
      <section className="bg-white py-16 dark:bg-navy-dark">
        <div className="mx-auto max-w-7xl px-6">
          <h1 className="font-display text-4xl font-bold text-navy dark:text-white">Government Contracting Glossary</h1>
          <p className="mt-4 max-w-2xl text-lg text-gray-600 dark:text-gray-300">
            Plain-English definitions of every acronym, clause, and concept you'll encounter in federal and state RFPs.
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
                {categories[cat].map((term) => (
                  <Link key={term.slug} href={`/glossary/${term.slug}`} className="group rounded-lg border border-border-light bg-white p-4 transition hover:shadow-md dark:border-border-dark dark:bg-surface-dark">
                    <h3 className="font-semibold text-navy group-hover:text-slate dark:text-white">{term.term}</h3>
                    <p className="mt-1 text-sm text-gray-500 line-clamp-2">{term.definition}</p>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <ServiceUpsell
        headline="Beyond Definitions"
        subheadline="AI tools that turn govcon knowledge into contract wins."
        services={[
          { name: "RFP Summary", price: "$3", desc: "Translate any RFP into plain English with actionable checklists.", href: "/services/rfp-plain-english-summary" },
          { name: "Compliance Scan", price: "$2", desc: "Verify your proposal addresses every stated requirement.", href: "/services/compliance-readability-scan" },
          { name: "Proposal Draft", price: "$2", desc: "Full AI-generated proposal from any solicitation.", href: "/signup" },
        ]}
      />
    </>
  );
}
