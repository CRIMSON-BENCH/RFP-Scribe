import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getGuide, getAllGuideSlugs, guides } from "@/data/guides";
import ServiceUpsell from "@/components/ServiceUpsell";

export async function generateStaticParams() {
  return getAllGuideSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const g = getGuide(slug);
  if (!g) return {};
  return { title: g.title, description: g.metaDescription };
}

export default async function GuideDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const g = getGuide(slug);
  if (!g) notFound();

  const related = guides.filter((r) => g.relatedGuides.includes(r.slug));

  return (
    <>
      <section className="bg-white py-16 dark:bg-navy-dark">
        <div className="mx-auto max-w-3xl px-6">
          <nav className="mb-6 text-sm text-gray-400">
            <Link href="/" className="hover:text-navy dark:hover:text-white">Home</Link>{" / "}
            <Link href="/guides" className="hover:text-navy dark:hover:text-white">Guides</Link>{" / "}
            <span className="text-navy dark:text-white">{g.title}</span>
          </nav>

          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-full bg-sky px-3 py-1 text-xs font-semibold text-slate dark:bg-sky-dark dark:text-slate-light">{g.category}</span>
            <span className="text-xs text-gray-400">{g.readTime}</span>
          </div>

          <h1 className="mt-4 font-display text-3xl font-bold text-navy md:text-4xl dark:text-white">{g.title}</h1>
          <p className="mt-4 text-lg text-gray-600 dark:text-gray-300">{g.excerpt}</p>
        </div>
      </section>

      <section className="bg-warm py-16 dark:bg-navy-dark/50">
        <div className="mx-auto max-w-3xl px-6 space-y-10">
          {g.sections.map((s, i) => (
            <div key={i}>
              <h2 className="font-display text-xl font-bold text-navy dark:text-white">{s.heading}</h2>
              <div className="mt-3 text-gray-600 leading-relaxed whitespace-pre-line dark:text-gray-300">{s.content}</div>
            </div>
          ))}
        </div>
      </section>

      {related.length > 0 && (
        <section className="bg-white py-12 dark:bg-navy-dark">
          <div className="mx-auto max-w-3xl px-6">
            <h2 className="mb-4 text-lg font-bold text-navy dark:text-white">Related Guides</h2>
            <div className="grid gap-3 sm:grid-cols-2">
              {related.map((r) => (
                <Link key={r.slug} href={`/guides/${r.slug}`} className="rounded-lg border border-border-light bg-warm p-4 text-sm font-medium text-slate hover:shadow-sm dark:border-border-dark dark:bg-surface-dark dark:text-slate-light">
                  {r.title}
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <ServiceUpsell
        headline="Put This Guide Into Practice"
        subheadline="AI tools that do the work this guide teaches you about."
        services={[
          { name: "Proposal Draft", price: "$2", desc: "Apply what you've learned — generate a full AI proposal from any RFP.", href: "/signup" },
          { name: "Source Selection Simulator", price: "$8", desc: "Test how evaluators would score your proposal.", href: "/services/source-selection-simulator" },
          { name: "GovCon Masterclass", price: "From $99", desc: "Go deeper with structured video courses and certification.", href: "/services/govcon-masterclass" },
        ]}
      />

      <section className="bg-navy py-12 dark:bg-navy-light/20">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <h2 className="font-display text-2xl font-bold text-white">Put This Into Practice</h2>
          <p className="mt-3 text-gray-300">Upload your next RFP and let RFP Scribe draft a compliant, compelling proposal.</p>
          <Link href="/signup" className="mt-6 inline-block rounded-lg bg-white px-8 py-3.5 font-semibold text-navy transition hover:bg-gray-100">Get Started Free</Link>
        </div>
      </section>
    </>
  );
}
