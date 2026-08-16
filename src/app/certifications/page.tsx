import Link from "next/link";
import { certifications } from "@/data/certifications";
import type { Metadata } from "next";
import ServiceUpsell from "@/components/ServiceUpsell";

export const metadata: Metadata = {
  title: "Small Business Certifications for Government Contracting — RFP Scribe",
  description: "Every small business certification for federal contracting: 8(a), HUBZone, WOSB, SDVOSB, SDB, and Mentor-Protege. Eligibility, benefits, and how to apply.",
};

export default function CertificationsHub() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://rfpscribe.com/" },
      { "@type": "ListItem", position: 2, name: "Certifications", item: "https://rfpscribe.com/certifications" },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="bg-white py-16 dark:bg-navy-dark">
        <div className="mx-auto max-w-7xl px-6">
          <h1 className="font-display text-4xl font-bold text-navy dark:text-white">Small Business Certifications</h1>
          <p className="mt-4 max-w-2xl text-lg text-gray-600 dark:text-gray-300">
            Every certification that unlocks set-aside contracts, sole-source awards, and competitive advantages in federal procurement.
          </p>
        </div>
      </section>

      <section className="bg-warm py-16 dark:bg-navy-dark/50">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {certifications.map((cert) => (
              <Link key={cert.slug} href={`/certifications/${cert.slug}`} className="group rounded-xl border border-border-light bg-white p-6 transition hover:shadow-md dark:border-border-dark dark:bg-surface-dark">
                <div className="flex items-center gap-2">
                  <h2 className="text-lg font-bold text-navy group-hover:text-slate dark:text-white">{cert.name}</h2>
                </div>
                <span className="mt-1 inline-block rounded-full bg-sky px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-slate dark:bg-sky-dark dark:text-slate-light">{cert.abbreviation}</span>
                <p className="mt-3 text-sm text-gray-500 line-clamp-3">{cert.description}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <span className="rounded-full bg-warm px-2.5 py-0.5 text-[10px] font-medium text-gray-600 dark:bg-surface-dark dark:text-gray-400">{cert.managingAgency}</span>
                  <span className="rounded-full bg-warm px-2.5 py-0.5 text-[10px] font-medium text-gray-600 dark:bg-surface-dark dark:text-gray-400">{cert.renewalPeriod}</span>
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
        headline="Put Your Certifications to Work"
        subheadline="AI tools that help certified businesses compete and win set-aside contracts."
        services={[
          { name: "Capability Statement", price: "$10", desc: "Professional cap statements that highlight your certifications.", href: "/services/capability-statement-generator" },
          { name: "Past Performance Writer", price: "$5", desc: "Write CPARS-ready narratives that prove your certified track record.", href: "/services/past-performance-writer" },
          { name: "Proposal Draft", price: "$2", desc: "Generate a full proposal draft from any RFP in minutes.", href: "/signup" },
        ]}
      />
    </>
  );
}
