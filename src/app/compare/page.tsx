import Link from "next/link";
import { comparisons } from "@/data/comparisons";
import type { Metadata } from "next";
import ServiceUpsell from "@/components/ServiceUpsell";

export const metadata: Metadata = {
  title: "RFP Scribe vs Competitors — See the Difference",
  description: "Side-by-side comparisons with every major proposal tool. See features, pricing, and what you actually get.",
};

export default function CompareHub() {
  return (
    <>
      <section className="bg-white py-16 dark:bg-navy-dark">
        <div className="mx-auto max-w-7xl px-6">
          <h1 className="font-display text-4xl font-bold text-navy dark:text-white">How RFP Scribe Compares</h1>
          <p className="mt-4 max-w-2xl text-lg text-gray-600 dark:text-gray-300">
            Side-by-side comparisons with every major proposal tool. See features, pricing, and what you actually get.
          </p>
        </div>
      </section>

      <section className="bg-warm py-16 dark:bg-navy-dark/50">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {comparisons.map((comp) => (
              <Link key={comp.slug} href={`/compare/${comp.slug}`} className="group rounded-lg border border-border-light bg-white p-6 transition hover:shadow-md dark:border-border-dark dark:bg-surface-dark">
                <h2 className="font-display text-lg font-bold text-navy group-hover:text-slate dark:text-white">
                  RFP Scribe vs {comp.competitorName}
                </h2>
                <div className="mt-4 flex items-center gap-4 text-sm">
                  <div>
                    <span className="block text-xs text-gray-400">Their price</span>
                    <span className="font-semibold text-gray-600 dark:text-gray-300">{comp.competitorPricing}</span>
                  </div>
                  <div>
                    <span className="block text-xs text-gray-400">RFP Scribe</span>
                    <span className="font-semibold text-green">{comp.rfpScribePricing}</span>
                  </div>
                  <div>
                    <span className="block text-xs text-gray-400">You save</span>
                    <span className="font-bold text-navy dark:text-white">{comp.savings}</span>
                  </div>
                </div>
                <p className="mt-3 text-sm text-gray-500 line-clamp-2">{comp.intro}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <ServiceUpsell
        headline="Why Contractors Switch to RFP Scribe"
        subheadline="AI-powered services you won't find anywhere else."
        services={[
          { name: "First Draft Free", price: "$0", desc: "Generate a full compliance-mapped proposal draft — no card needed.", href: "/signup" },
          { name: "Competitive Intelligence", price: "$20", desc: "See who wins contracts in your space and their pricing patterns.", href: "/services/competitive-intelligence" },
          { name: "Priority Processing", price: "$5", desc: "Skip the queue and get drafts in under 2 minutes.", href: "/services/priority-processing" },
        ]}
      />
    </>
  );
}
