import Link from "next/link";
import { toolPages } from "@/data/tools-pages";
import type { Metadata } from "next";
import ServiceUpsell from "@/components/ServiceUpsell";

export const metadata: Metadata = {
  title: "Free Government Contracting Tools — RFP Scribe",
  description: "Search RFPs, score opportunities, generate compliance matrices, and more — no account required.",
};

export default function ToolsHub() {
  return (
    <>
      <section className="bg-white py-16 dark:bg-navy-dark">
        <div className="mx-auto max-w-7xl px-6">
          <h1 className="font-display text-4xl font-bold text-navy dark:text-white">Free GovCon Tools</h1>
          <p className="mt-4 max-w-2xl text-lg text-gray-600 dark:text-gray-300">
            Search RFPs, score opportunities, generate compliance matrices, and more — no account required.
          </p>
        </div>
      </section>

      <section className="bg-warm py-16 dark:bg-navy-dark/50">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {toolPages.map((tool) => (
              <Link key={tool.slug} href={`/tools/${tool.slug}`} className="group rounded-lg border border-border-light bg-white p-6 transition hover:shadow-md dark:border-border-dark dark:bg-surface-dark">
                <h2 className="font-display text-lg font-bold text-navy group-hover:text-slate dark:text-white">{tool.name}</h2>
                <p className="mt-2 text-sm text-gray-500 line-clamp-3">{tool.description}</p>
                <span className="mt-4 inline-block text-sm font-semibold text-slate hover:text-navy dark:text-slate-light">{tool.cta} &rarr;</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <ServiceUpsell
        headline="Need More Power?"
        subheadline="Free tools get you started. Paid services get you winning."
        services={[
          { name: "Full Proposal Draft", price: "$2", desc: "AI generates a complete, compliance-mapped proposal from any RFP.", href: "/signup" },
          { name: "Source Selection Simulator", price: "$8", desc: "Simulate evaluator scoring before you submit.", href: "/services/source-selection-simulator" },
          { name: "GovCon Masterclass", price: "From $99", desc: "Video courses on capture, proposals, and pricing strategy.", href: "/services/govcon-masterclass" },
        ]}
      />
    </>
  );
}
