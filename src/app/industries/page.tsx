import Link from "next/link";
import { industries } from "@/data/industries";
import type { Metadata } from "next";
import ServiceUpsell from "@/components/ServiceUpsell";

export const metadata: Metadata = {
  title: "Government Contracts by Industry",
  description: "Find federal RFP opportunities by industry. Cybersecurity, IT, construction, healthcare, defense, and 20+ verticals with tips for winning.",
};

export default function IndustriesHub() {
  return (
    <>
      <section className="bg-white py-16 dark:bg-navy-dark">
        <div className="mx-auto max-w-7xl px-6">
          <h1 className="font-display text-4xl font-bold text-navy dark:text-white">Government Contracts by Industry</h1>
          <p className="mt-4 max-w-2xl text-lg text-gray-600 dark:text-gray-300">
            Every industry has its own agencies, NAICS codes, certifications, and proposal strategies.
            Find yours and start winning.
          </p>
        </div>
      </section>
      <section className="bg-warm py-16 dark:bg-navy-dark/50">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {industries.map((ind) => (
              <Link key={ind.slug} href={`/industries/${ind.slug}`} className="group rounded-xl border border-border-light bg-white p-6 transition hover:shadow-md dark:border-border-dark dark:bg-surface-dark">
                <h2 className="text-lg font-bold text-navy group-hover:text-slate dark:text-white">{ind.name}</h2>
                <p className="mt-1 text-sm font-semibold text-green">{ind.marketSize}</p>
                <p className="mt-2 text-sm text-gray-500 line-clamp-3">{ind.overview}</p>
                <div className="mt-3 flex flex-wrap gap-1">
                  {ind.topAgencies.slice(0, 3).map((a) => (
                    <span key={a} className="rounded-full bg-sky px-2 py-0.5 text-[10px] font-medium text-slate dark:bg-sky-dark dark:text-slate-light">{a.split("(")[0].trim().split(" ").slice(-1)[0]}</span>
                  ))}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <ServiceUpsell
        headline="Industry-Specific AI Tools"
        subheadline="From intelligence to proposals — tools built for government contractors."
        services={[
          { name: "Competitive Intelligence", price: "$20", desc: "Market analysis for any industry in the federal space.", href: "/services/competitive-intelligence" },
          { name: "Solicitation Monitor", price: "$12/mo", desc: "Automated alerts for new RFPs in your industry.", href: "/services/solicitation-monitor" },
          { name: "Past Performance Writer", price: "$5", desc: "Narrative-ready past performance for your industry wins.", href: "/services/past-performance-writer" },
        ]}
      />
    </>
  );
}
