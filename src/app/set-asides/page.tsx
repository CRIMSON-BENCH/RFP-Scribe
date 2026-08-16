import Link from "next/link";
import { setAsides } from "@/data/set-asides";
import type { Metadata } from "next";
import ServiceUpsell from "@/components/ServiceUpsell";

export const metadata: Metadata = {
  title: "Set-Aside Types for Federal Contracts — RFP Scribe",
  description: "How each federal set-aside works, who qualifies, and the FAR references that govern them. Covers small business, 8(a), SDVOSB, WOSB, HUBZone, and more.",
};

export default function SetAsidesHub() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://rfpscribe.com/" },
      { "@type": "ListItem", position: 2, name: "Set-Asides", item: "https://rfpscribe.com/set-asides" },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="bg-white py-16 dark:bg-navy-dark">
        <div className="mx-auto max-w-7xl px-6">
          <h1 className="font-display text-4xl font-bold text-navy dark:text-white">Federal Contract Set-Aside Types</h1>
          <p className="mt-4 max-w-2xl text-lg text-gray-600 dark:text-gray-300">
            How each set-aside works, who qualifies, and the FAR references that govern them.
          </p>
        </div>
      </section>

      <section className="bg-warm py-16 dark:bg-navy-dark/50">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {setAsides.map((sa) => (
              <Link key={sa.slug} href={`/set-asides/${sa.slug}`} className="group rounded-xl border border-border-light bg-white p-6 transition hover:shadow-md dark:border-border-dark dark:bg-surface-dark">
                <div className="flex items-center gap-2">
                  <span className="inline-block rounded-full bg-sky px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-slate dark:bg-sky-dark dark:text-slate-light">{sa.abbreviation}</span>
                  <span className="text-[10px] font-mono text-gray-400">{sa.farReference}</span>
                </div>
                <h2 className="mt-3 text-lg font-bold text-navy group-hover:text-slate dark:text-white">{sa.name}</h2>
                <p className="mt-2 text-sm text-gray-500 line-clamp-3">{sa.thresholds}</p>
                <span className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-slate dark:text-slate-light">
                  Learn more <span>&rarr;</span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <ServiceUpsell
        headline="Turn Eligibility Into Awards"
        subheadline="AI tools that help certified small businesses compete and win."
        services={[
          { name: "Capability Statement", price: "$10", desc: "Showcase your set-aside certifications in a professional PDF.", href: "/services/capability-statement-generator" },
          { name: "Past Performance Writer", price: "$5", desc: "Narratives that prove your track record on similar set-asides.", href: "/services/past-performance-writer" },
          { name: "RFP Match Score", price: "Free", desc: "Find set-aside opportunities that match your company profile.", href: "/signup" },
        ]}
      />
    </>
  );
}
