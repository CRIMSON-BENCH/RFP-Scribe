import Link from "next/link";
import { naicsPages } from "@/data/naics-pages";
import type { Metadata } from "next";
import ServiceUpsell from "@/components/ServiceUpsell";

export const metadata: Metadata = {
  title: "NAICS Codes for Federal Contracting",
  description: "Browse NAICS codes commonly used in federal RFPs. Find size standards, top agencies, and tips for winning contracts under each code.",
};

export default function NaicsHub() {
  return (
    <>
      <section className="bg-white py-16 dark:bg-navy-dark">
        <div className="mx-auto max-w-7xl px-6">
          <h1 className="font-display text-4xl font-bold text-navy dark:text-white">
            NAICS Codes for Federal Contracting
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-gray-600 dark:text-gray-300">
            Understanding NAICS codes is essential for finding and winning federal contracts.
            Each code has specific size standards, common agencies, and proposal strategies.
          </p>
        </div>
      </section>

      <section className="bg-warm py-16 dark:bg-navy-dark/50">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {naicsPages.map((naics) => (
              <Link
                key={naics.slug}
                href={`/naics/${naics.slug}`}
                className="group rounded-lg border border-border-light bg-white p-5 transition hover:shadow-md dark:border-border-dark dark:bg-surface-dark"
              >
                <div className="flex items-center gap-3">
                  <span className="rounded bg-sky px-2 py-0.5 font-mono text-sm font-bold text-slate dark:bg-sky-dark dark:text-slate-light">
                    {naics.code}
                  </span>
                  <span className="text-xs text-gray-400">{naics.sizeStandard}</span>
                </div>
                <h2 className="mt-3 font-semibold text-navy group-hover:text-slate dark:text-white">{naics.name}</h2>
                <p className="mt-1 text-sm text-gray-500 line-clamp-2">{naics.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <ServiceUpsell
        headline="Go Beyond NAICS Lookup"
        subheadline="AI tools to find and win contracts in your industry."
        services={[
          { name: "Solicitation Monitor", price: "$12/mo", desc: "Automated alerts when RFPs match your NAICS codes.", href: "/services/solicitation-monitor" },
          { name: "Incumbent Tracker", price: "$29/mo", desc: "Track current contract holders in your NAICS space.", href: "/services/incumbent-tracker" },
          { name: "Price-to-Win Estimator", price: "$12", desc: "Competitive pricing ranges based on historical NAICS award data.", href: "/services/price-to-win-estimator" },
        ]}
      />
    </>
  );
}
