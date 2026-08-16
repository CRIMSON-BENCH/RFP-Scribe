import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getFarClause, getAllFarClauseSlugs, farClauses } from "@/data/far-clauses";
import Disclaimer from "@/components/Disclaimer";
import ServiceUpsell from "@/components/ServiceUpsell";

export async function generateStaticParams() {
  return getAllFarClauseSlugs().map((clause) => ({ clause }));
}

export async function generateMetadata({ params }: { params: Promise<{ clause: string }> }): Promise<Metadata> {
  const { clause } = await params;
  const entry = getFarClause(clause);
  if (!entry) return {};
  return { title: entry.metaTitle, description: entry.metaDescription };
}

export default async function FarClauseDetail({ params }: { params: Promise<{ clause: string }> }) {
  const { clause } = await params;
  const entry = getFarClause(clause);
  if (!entry) notFound();

  const related = farClauses.filter((c) => entry.relatedClauses.includes(c.slug));

  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://rfpscribe.com/" },
      { "@type": "ListItem", position: 2, name: "FAR Reference", item: "https://rfpscribe.com/far" },
      { "@type": "ListItem", position: 3, name: entry.number },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />

      <section className="bg-white py-16 dark:bg-navy-dark">
        <div className="mx-auto max-w-3xl px-6">
          <nav className="mb-6 text-sm text-gray-400">
            <Link href="/" className="hover:text-navy dark:hover:text-white">Home</Link>{" / "}
            <Link href="/far" className="hover:text-navy dark:hover:text-white">FAR Reference</Link>{" / "}
            <span className="text-navy dark:text-white">{entry.number}</span>
          </nav>

          <span className="inline-block rounded-full bg-sky px-3 py-1 text-xs font-semibold text-slate dark:bg-sky-dark dark:text-slate-light">{entry.category}</span>
          <h1 className="mt-4 font-display text-3xl font-bold text-navy md:text-4xl dark:text-white">FAR {entry.number} — {entry.title}</h1>
          <p className="mt-4 text-lg text-gray-600 leading-relaxed dark:text-gray-300">{entry.summary}</p>
        </div>
      </section>

      <section className="bg-warm py-16 dark:bg-navy-dark/50">
        <div className="mx-auto max-w-3xl px-6 space-y-10">
          <div>
            <h2 className="mb-3 font-display text-xl font-bold text-navy dark:text-white">When It Applies</h2>
            <p className="text-gray-600 leading-relaxed dark:text-gray-300">{entry.whenItApplies}</p>
          </div>

          <div>
            <h2 className="mb-3 font-display text-xl font-bold text-navy dark:text-white">Key Requirements</h2>
            <ul className="space-y-2">
              {entry.keyRequirements.map((req) => (
                <li key={req} className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-300">
                  <svg className="mt-0.5 h-4 w-4 shrink-0 text-green" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" /></svg>
                  {req}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-border-light bg-white p-6 dark:border-border-dark dark:bg-surface-dark">
            <h2 className="mb-3 font-display text-lg font-bold text-navy dark:text-white">Proposal Impact</h2>
            <p className="text-sm text-gray-600 leading-relaxed dark:text-gray-300">{entry.proposalImpact}</p>
          </div>

          <div>
            <h2 className="mb-3 font-display text-xl font-bold text-navy dark:text-white">Common Mistakes</h2>
            <ul className="space-y-2">
              {entry.commonMistakes.map((mistake) => (
                <li key={mistake} className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-300">
                  <svg className="mt-0.5 h-4 w-4 shrink-0 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" /></svg>
                  {mistake}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="bg-white py-12 dark:bg-navy-dark">
          <div className="mx-auto max-w-3xl px-6">
            <h2 className="mb-4 text-lg font-bold text-navy dark:text-white">Related Clauses</h2>
            <div className="flex flex-wrap gap-2">
              {related.map((r) => (
                <Link key={r.slug} href={`/far/${r.slug}`} className="rounded-full border border-border-light bg-warm px-4 py-2 text-sm text-slate hover:bg-sky dark:border-border-dark dark:bg-surface-dark dark:text-slate-light">
                  {r.number} — {r.title}
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <ServiceUpsell
        headline="Stay Compliant, Win More"
        subheadline="AI tools that check your proposal against FAR requirements automatically."
        services={[
          { name: "Compliance & Readability Scan", price: "$2", desc: "Verify every FAR requirement is addressed in your proposal.", href: "/services/compliance-readability-scan" },
          { name: "RFP Plain-English Summary", price: "$3", desc: "Translate dense solicitations with FAR references into actionable checklists.", href: "/services/rfp-plain-english-summary" },
          { name: "Contract Mod Writer", price: "$10", desc: "Generate compliant modification requests with proper FAR citations.", href: "/services/contract-modification-writer" },
        ]}
      />

      <Disclaimer />

      <section className="bg-navy py-12 dark:bg-navy-light/20">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <h2 className="font-display text-2xl font-bold text-white">Check Your Proposal&apos;s Compliance</h2>
          <p className="mt-3 text-gray-300">RFP Scribe checks every FAR and DFARS clause in your solicitation and helps you draft a compliant response.</p>
          <Link href="/signup" className="mt-6 inline-block rounded-lg bg-white px-8 py-3.5 font-semibold text-navy transition hover:bg-gray-100">Get Started Free</Link>
        </div>
      </section>
    </>
  );
}
