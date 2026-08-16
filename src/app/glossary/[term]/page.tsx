import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getGlossaryTerm, getAllGlossarySlugs, glossaryTerms } from "@/data/glossary";
import ServiceUpsell from "@/components/ServiceUpsell";

export async function generateStaticParams() {
  return getAllGlossarySlugs().map((term) => ({ term }));
}

export async function generateMetadata({ params }: { params: Promise<{ term: string }> }): Promise<Metadata> {
  const { term } = await params;
  const entry = getGlossaryTerm(term);
  if (!entry) return {};
  return { title: entry.title, description: entry.metaDescription };
}

export default async function GlossaryDetail({ params }: { params: Promise<{ term: string }> }) {
  const { term } = await params;
  const entry = getGlossaryTerm(term);
  if (!entry) notFound();

  const related = glossaryTerms.filter((t) => entry.relatedTerms.includes(t.slug));

  return (
    <>
      <section className="bg-white py-16 dark:bg-navy-dark">
        <div className="mx-auto max-w-3xl px-6">
          <nav className="mb-6 text-sm text-gray-400">
            <Link href="/" className="hover:text-navy dark:hover:text-white">Home</Link>{" / "}
            <Link href="/glossary" className="hover:text-navy dark:hover:text-white">Glossary</Link>{" / "}
            <span className="text-navy dark:text-white">{entry.term}</span>
          </nav>

          <span className="inline-block rounded-full bg-sky px-3 py-1 text-xs font-semibold text-slate dark:bg-sky-dark dark:text-slate-light">{entry.category}</span>
          <h1 className="mt-4 font-display text-3xl font-bold text-navy md:text-4xl dark:text-white">{entry.term}</h1>
        </div>
      </section>

      <section className="bg-warm py-16 dark:bg-navy-dark/50">
        <div className="mx-auto max-w-3xl px-6 space-y-10">
          <div>
            <h2 className="mb-3 font-display text-xl font-bold text-navy dark:text-white">Definition</h2>
            <p className="text-gray-600 leading-relaxed dark:text-gray-300">{entry.definition}</p>
          </div>

          <div>
            <h2 className="mb-3 font-display text-xl font-bold text-navy dark:text-white">Why It Matters</h2>
            <p className="text-gray-600 leading-relaxed dark:text-gray-300">{entry.whyItMatters}</p>
          </div>

          <div className="rounded-xl border border-border-light bg-white p-6 dark:border-border-dark dark:bg-surface-dark">
            <h2 className="mb-3 font-display text-lg font-bold text-navy dark:text-white">Example</h2>
            <p className="text-sm text-gray-600 italic leading-relaxed dark:text-gray-300">{entry.example}</p>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="bg-white py-12 dark:bg-navy-dark">
          <div className="mx-auto max-w-3xl px-6">
            <h2 className="mb-4 text-lg font-bold text-navy dark:text-white">Related Terms</h2>
            <div className="flex flex-wrap gap-2">
              {related.map((r) => (
                <Link key={r.slug} href={`/glossary/${r.slug}`} className="rounded-full border border-border-light bg-warm px-4 py-2 text-sm text-slate hover:bg-sky dark:border-border-dark dark:bg-surface-dark dark:text-slate-light">
                  {r.term}
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <ServiceUpsell
        headline="From Knowledge to Action"
        subheadline="Turn govcon expertise into winning proposals with AI-powered tools."
        services={[
          { name: "RFP Plain-English Summary", price: "$3", desc: "Translate jargon-heavy solicitations into clear, actionable language.", href: "/services/rfp-plain-english-summary" },
          { name: "Proposal Draft", price: "$2", desc: "Generate a full, compliance-mapped proposal from any RFP.", href: "/signup" },
          { name: "GovCon Masterclass", price: "From $99", desc: "Video courses on capture, proposals, and pricing strategy.", href: "/services/govcon-masterclass" },
        ]}
      />

      <section className="bg-navy py-12 dark:bg-navy-light/20">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <h2 className="font-display text-2xl font-bold text-white">Stop Guessing, Start Winning</h2>
          <p className="mt-3 text-gray-300">RFP Scribe explains every acronym in your RFP and drafts a compliant response.</p>
          <Link href="/signup" className="mt-6 inline-block rounded-lg bg-white px-8 py-3.5 font-semibold text-navy transition hover:bg-gray-100">Get Started Free</Link>
        </div>
      </section>
    </>
  );
}
