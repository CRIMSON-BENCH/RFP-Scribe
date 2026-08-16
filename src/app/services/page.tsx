import Link from "next/link";
import { services } from "@/data/services";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AI-Powered Services for Government Contractors | RFP Scribe",
  description:
    "30+ AI services for government contractors — proposal drafts, past performance narratives, bid scoring, competitive intelligence, team collaboration, and training.",
};

const categories = [
  { key: "ai-documents", label: "AI-Powered Documents", subtitle: "Generate proposal-ready documents in minutes, not days." },
  { key: "intelligence", label: "Intelligence & Analytics", subtitle: "Know who you're competing against and when contracts recompete." },
  { key: "evaluation", label: "Evaluation & Scoring", subtitle: "Test your proposal before the evaluators do." },
  { key: "team", label: "Team & Collaboration", subtitle: "Scale your proposal operation without scaling your headcount." },
  { key: "training", label: "Knowledge & Training", subtitle: "Learn to win — from first bid to agency-level pipeline management." },
  { key: "premium-data", label: "Premium Data & Content", subtitle: "The data that separates guessing from knowing." },
  { key: "enterprise", label: "Enterprise & B2B", subtitle: "For organizations that need scale, white-labeling, or institutional licensing." },
];

export default function ServicesHub() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://rfpscribe.com/" },
      { "@type": "ListItem", position: 2, name: "Services", item: "https://rfpscribe.com/services" },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="bg-white py-16 dark:bg-navy-dark">
        <div className="mx-auto max-w-7xl px-6">
          <h1 className="font-display text-4xl font-bold text-navy dark:text-white">
            AI-Powered Services
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-gray-600 dark:text-gray-300">
            {services.length} services designed to help government contractors win more contracts
            — from AI proposal drafts to market intelligence and team collaboration.
          </p>
        </div>
      </section>

      <section className="bg-warm py-16 dark:bg-navy-dark/50">
        <div className="mx-auto max-w-7xl px-6 space-y-16">
          {categories.map((cat) => {
            const items = services.filter((s) => s.category === cat.key);
            if (items.length === 0) return null;
            return (
              <div key={cat.key}>
                <h2 className="font-display text-2xl font-bold text-navy dark:text-white">
                  {cat.label}
                </h2>
                <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">{cat.subtitle}</p>

                <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {items.map((service) => (
                    <Link
                      key={service.slug}
                      href={`/services/${service.slug}`}
                      className="group rounded-xl border border-border-light bg-white p-6 transition hover:shadow-md dark:border-border-dark dark:bg-surface-dark"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <h3 className="font-display text-lg font-bold text-navy group-hover:text-slate dark:text-white">
                          {service.name}
                        </h3>
                        <span className="shrink-0 rounded-full bg-sky px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-slate dark:bg-sky-dark dark:text-slate-light">
                          {service.price}
                        </span>
                      </div>
                      <p className="mt-3 text-sm text-gray-500 line-clamp-3 dark:text-gray-400">
                        {service.description}
                      </p>
                      <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-slate dark:text-slate-light">
                        Learn more &rarr;
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="bg-navy py-12 dark:bg-navy-light/20">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <h2 className="font-display text-2xl font-bold text-white">Ready to Win More Contracts?</h2>
          <p className="mt-3 text-gray-300">Create a free account to access AI-powered proposal tools, bid scoring, and market intelligence.</p>
          <Link href="/signup" className="mt-6 inline-block rounded-lg bg-white px-8 py-3.5 font-semibold text-navy transition hover:bg-gray-100">Get Started Free</Link>
        </div>
      </section>
    </>
  );
}
