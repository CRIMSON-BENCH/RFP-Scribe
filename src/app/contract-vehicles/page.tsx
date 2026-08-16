import Link from "next/link";
import { contractVehicles } from "@/data/contract-vehicles";
import type { Metadata } from "next";
import ServiceUpsell from "@/components/ServiceUpsell";

export const metadata: Metadata = {
  title: "Government Contract Vehicles — RFP Scribe",
  description: "GWACs, IDIQs, BPAs, and schedules — what each vehicle covers, who can use it, and how to get on. A complete guide to federal contract vehicles.",
};

export default function ContractVehiclesHub() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://rfpscribe.com/" },
      { "@type": "ListItem", position: 2, name: "Contract Vehicles", item: "https://rfpscribe.com/contract-vehicles" },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="bg-white py-16 dark:bg-navy-dark">
        <div className="mx-auto max-w-7xl px-6">
          <h1 className="font-display text-4xl font-bold text-navy dark:text-white">Government Contract Vehicles</h1>
          <p className="mt-4 max-w-2xl text-lg text-gray-600 dark:text-gray-300">
            GWACs, IDIQs, BPAs, and schedules — what each vehicle covers, who can use it, and how to get on.
          </p>
        </div>
      </section>

      <section className="bg-warm py-16 dark:bg-navy-dark/50">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {contractVehicles.map((vehicle) => (
              <Link key={vehicle.slug} href={`/contract-vehicles/${vehicle.slug}`} className="group rounded-xl border border-border-light bg-white p-6 transition hover:shadow-md dark:border-border-dark dark:bg-surface-dark">
                <span className="inline-block rounded-full bg-sky px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-slate dark:bg-sky-dark dark:text-slate-light">{vehicle.abbreviation}</span>
                <h2 className="mt-3 text-lg font-bold text-navy group-hover:text-slate dark:text-white">{vehicle.name}</h2>
                <p className="mt-1 text-sm font-semibold text-green">{vehicle.ceiling}</p>
                <p className="mt-2 text-sm text-gray-500 line-clamp-3">{vehicle.description}</p>
                <div className="mt-3 flex flex-wrap gap-1">
                  <span className="rounded-full bg-warm px-2.5 py-0.5 text-[10px] font-medium text-gray-600 dark:bg-surface-dark dark:text-gray-400">{vehicle.managingAgency}</span>
                </div>
                <span className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-slate dark:text-slate-light">
                  Learn more <span>&rarr;</span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <ServiceUpsell
        headline="Win More Task Orders"
        subheadline="AI-powered tools to help you compete on any contract vehicle."
        services={[
          { name: "Pricing Volume Builder", price: "$10", desc: "Compliant B-1/B-2 pricing tables with loaded labor rates.", href: "/services/pricing-volume-builder" },
          { name: "Incumbent Tracker", price: "$29/mo", desc: "Track current contract holders and recompete dates.", href: "/services/incumbent-tracker" },
          { name: "Proposal Draft", price: "$2", desc: "Full AI proposal draft from any task order RFP.", href: "/signup" },
        ]}
      />
    </>
  );
}
