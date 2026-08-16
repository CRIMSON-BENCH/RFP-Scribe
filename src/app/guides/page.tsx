import Link from "next/link";
import { guides } from "@/data/guides";
import type { Metadata } from "next";
import ServiceUpsell from "@/components/ServiceUpsell";

export const metadata: Metadata = {
  title: "Government Contracting Guides — From Registration to Win",
  description: "Step-by-step guides for winning government contracts. Learn SAM.gov registration, proposal writing, pricing strategy, past performance, and more.",
};

const categories = [...new Set(guides.map((g) => g.category))];

export default function GuidesHub() {
  return (
    <>
      <section className="bg-white py-16 dark:bg-navy-dark">
        <div className="mx-auto max-w-7xl px-6">
          <p className="text-xs font-semibold uppercase tracking-widest text-slate dark:text-slate-light">Learn Center</p>
          <h1 className="mt-3 font-display text-4xl font-bold text-navy dark:text-white">Government Contracting Guides</h1>
          <p className="mt-4 max-w-2xl text-lg text-gray-600 dark:text-gray-300">
            Practical, step-by-step guides written for contractors who want to win, not just compete.
          </p>
        </div>
      </section>

      <section className="bg-warm py-16 dark:bg-navy-dark/50">
        <div className="mx-auto max-w-7xl px-6">
          {categories.map((cat) => (
            <div key={cat} className="mb-12 last:mb-0">
              <h2 className="mb-6 font-display text-2xl font-bold text-navy dark:text-white">{cat}</h2>
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {guides.filter((g) => g.category === cat).map((g) => (
                  <Link key={g.slug} href={`/guides/${g.slug}`} className="group rounded-xl border border-border-light bg-white p-6 transition hover:shadow-md dark:border-border-dark dark:bg-surface-dark">
                    <span className="inline-block rounded-full bg-sky px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-slate dark:bg-sky-dark dark:text-slate-light">{g.readTime}</span>
                    <h3 className="mt-3 font-semibold text-navy group-hover:text-slate dark:text-white">{g.title}</h3>
                    <p className="mt-2 text-sm text-gray-500 line-clamp-2">{g.excerpt}</p>
                    <span className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-slate dark:text-slate-light">
                      Read guide <span>&rarr;</span>
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <ServiceUpsell
        headline="Learn, Then Win"
        subheadline="Pair our guides with AI tools that do the heavy lifting."
        services={[
          { name: "GovCon Masterclass", price: "From $99", desc: "Structured video courses from first bid to agency-level pipelines.", href: "/services/govcon-masterclass" },
          { name: "Proposal Writing Certification", price: "$199", desc: "Get certified and stand out to primes and agencies.", href: "/services/proposal-writing-certification" },
          { name: "Live Webinars", price: "$19/mo", desc: "Weekly live sessions with Q&A from experienced proposal managers.", href: "/services/live-webinars" },
        ]}
      />
    </>
  );
}
