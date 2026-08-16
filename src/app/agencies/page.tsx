import Link from "next/link";
import { agencies } from "@/data/agencies";
import type { Metadata } from "next";
import ServiceUpsell from "@/components/ServiceUpsell";

export const metadata: Metadata = {
  title: "Federal Agency Contract Guide — RFP Scribe",
  description: "How each federal agency buys, what evaluators weigh, and how to position your proposal to win. Explore 25+ agency profiles with NAICS codes, set-asides, and tips.",
};

export default function AgenciesHub() {
  return (
    <>
      <section className="bg-white py-16 dark:bg-navy-dark">
        <div className="mx-auto max-w-7xl px-6">
          <h1 className="font-display text-4xl font-bold text-navy dark:text-white">Federal Agency Contract Guide</h1>
          <p className="mt-4 max-w-2xl text-lg text-gray-600 dark:text-gray-300">
            How each agency buys, what evaluators weigh, and how to position your proposal to win.
          </p>
        </div>
      </section>
      <section className="bg-warm py-16 dark:bg-navy-dark/50">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {agencies.map((agency) => (
              <Link key={agency.slug} href={`/agencies/${agency.slug}`} className="group rounded-xl border border-border-light bg-white p-6 transition hover:shadow-md dark:border-border-dark dark:bg-surface-dark">
                <p className="text-sm font-semibold text-green">{agency.abbreviation}</p>
                <h2 className="mt-1 text-lg font-bold text-navy group-hover:text-slate dark:text-white">{agency.name}</h2>
                <div className="mt-3 flex flex-wrap gap-x-6 gap-y-1 text-sm text-gray-500">
                  <span>Budget: {agency.annualBudget}</span>
                  <span>Contracts: {agency.contractSpending}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <ServiceUpsell
        headline="Go Beyond Research"
        subheadline="Turn agency intelligence into winning proposals with AI-powered tools."
        services={[
          { name: "Competitive Intelligence", price: "$20", desc: "See who wins contracts at any agency and their pricing patterns.", href: "/services/competitive-intelligence" },
          { name: "Procurement Calendar", price: "$29/yr", desc: "Know when agencies plan to release solicitations before they hit SAM.gov.", href: "/services/procurement-calendar" },
          { name: "Past Performance Writer", price: "$5", desc: "Turn contract history into evaluator-ready narratives in minutes.", href: "/services/past-performance-writer" },
        ]}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: "https://rfpscribe.com/" },
              { "@type": "ListItem", position: 2, name: "Agencies", item: "https://rfpscribe.com/agencies" },
            ],
          }),
        }}
      />
    </>
  );
}
