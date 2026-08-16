import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getToolPage, getAllToolPageSlugs } from "@/data/tools-pages";
import ServiceUpsell from "@/components/ServiceUpsell";

export async function generateStaticParams() {
  return getAllToolPageSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const tool = getToolPage(slug);
  if (!tool) return {};
  return { title: tool.title, description: tool.metaDescription };
}

export default async function ToolDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const tool = getToolPage(slug);
  if (!tool) notFound();

  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://rfpscribe.com/" },
      { "@type": "ListItem", position: 2, name: "Tools", item: "https://rfpscribe.com/tools" },
      { "@type": "ListItem", position: 3, name: tool.name },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />

      <section className="bg-white py-16 dark:bg-navy-dark">
        <div className="mx-auto max-w-3xl px-6">
          <nav className="mb-6 text-sm text-gray-400">
            <Link href="/" className="hover:text-navy dark:hover:text-white">Home</Link>{" / "}
            <Link href="/tools" className="hover:text-navy dark:hover:text-white">Tools</Link>{" / "}
            <span className="text-navy dark:text-white">{tool.name}</span>
          </nav>

          <h1 className="font-display text-3xl font-bold text-navy md:text-4xl dark:text-white">{tool.name}</h1>
          <p className="mt-4 text-lg text-gray-600 leading-relaxed dark:text-gray-300">{tool.description}</p>
        </div>
      </section>

      <section className="bg-warm py-16 dark:bg-navy-dark/50">
        <div className="mx-auto max-w-3xl px-6 space-y-10">
          <div>
            <h2 className="mb-4 font-display text-xl font-bold text-navy dark:text-white">How It Works</h2>
            <ol className="space-y-3">
              {tool.howItWorks.map((step, i) => (
                <li key={step} className="flex items-start gap-3 text-sm text-gray-600 dark:text-gray-300">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-navy text-xs font-bold text-white dark:bg-slate">{i + 1}</span>
                  {step}
                </li>
              ))}
            </ol>
          </div>

          <div>
            <h2 className="mb-4 font-display text-xl font-bold text-navy dark:text-white">Benefits</h2>
            <ul className="space-y-2">
              {tool.benefits.map((benefit) => (
                <li key={benefit} className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-300">
                  <svg className="mt-0.5 h-4 w-4 shrink-0 text-green" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" /></svg>
                  {benefit}
                </li>
              ))}
            </ul>
          </div>

          <div className="text-center">
            <Link href={tool.ctaHref} className="inline-block rounded-lg bg-navy px-8 py-3.5 font-semibold text-white hover:bg-navy-light dark:bg-slate dark:hover:bg-slate-light">
              {tool.cta}
            </Link>
          </div>
        </div>
      </section>

      {tool.relatedGuides.length > 0 && (
        <section className="bg-white py-12 dark:bg-navy-dark">
          <div className="mx-auto max-w-3xl px-6">
            <h2 className="mb-4 text-lg font-bold text-navy dark:text-white">Related Guides</h2>
            <div className="flex flex-wrap gap-2">
              {tool.relatedGuides.map((guide) => (
                <Link key={guide} href={`/guides/${guide}`} className="rounded-full border border-border-light bg-warm px-4 py-2 text-sm text-slate hover:bg-sky dark:border-border-dark dark:bg-surface-dark dark:text-slate-light">
                  {guide.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase())}
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <ServiceUpsell
        headline="Go Beyond Free Tools"
        subheadline="Upgrade to AI-powered services that do the heavy lifting for you."
        services={[
          { name: "Proposal Draft", price: "$2", desc: "Full AI-generated proposal from any RFP — not just an outline.", href: "/signup" },
          { name: "Compliance Matrix", price: "$5", desc: "AI extracts every requirement into a structured compliance matrix.", href: "/signup" },
          { name: "Past Performance Writer", price: "$5", desc: "Turn bullet points into evaluator-ready narratives.", href: "/services/past-performance-writer" },
        ]}
      />

      <section className="bg-navy py-12 dark:bg-navy-light/20">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <h2 className="font-display text-2xl font-bold text-white">Ready for More?</h2>
          <p className="mt-3 text-gray-300">RFP Scribe gives you AI-powered proposal drafting, compliance checking, and all the tools above in one platform.</p>
          <Link href="/signup" className="mt-6 inline-block rounded-lg bg-white px-8 py-3.5 font-semibold text-navy transition hover:bg-gray-100">Get Started Free</Link>
        </div>
      </section>
    </>
  );
}
