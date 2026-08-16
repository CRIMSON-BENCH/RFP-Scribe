import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getIndustry, getAllIndustrySlugs, industries } from "@/data/industries";
import ServiceUpsell from "@/components/ServiceUpsell";

export async function generateStaticParams() {
  return getAllIndustrySlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const page = getIndustry(slug);
  if (!page) return {};
  return { title: page.title, description: page.metaDescription };
}

export default async function IndustryDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = getIndustry(slug);
  if (!page) notFound();

  const related = industries.filter((i) => i.slug !== slug).slice(0, 6);

  return (
    <>
      <section className="bg-white py-16 dark:bg-navy-dark">
        <div className="mx-auto max-w-4xl px-6">
          <nav className="mb-6 text-sm text-gray-400">
            <Link href="/" className="hover:text-navy dark:hover:text-white">Home</Link>{" / "}
            <Link href="/industries" className="hover:text-navy dark:hover:text-white">Industries</Link>{" / "}
            <span className="text-navy dark:text-white">{page.name}</span>
          </nav>
          <h1 className="font-display text-3xl font-bold text-navy md:text-4xl dark:text-white">{page.heroHeadline}</h1>
          <p className="mt-1 text-lg font-semibold text-green">{page.marketSize} federal market</p>
          <p className="mt-4 text-lg text-gray-600 dark:text-gray-300">{page.overview}</p>
          <Link href="/signup" className="mt-8 inline-block rounded-lg bg-navy px-8 py-3.5 font-semibold text-white hover:bg-navy-light dark:bg-slate dark:hover:bg-slate-light">
            Search {page.name} RFPs
          </Link>
        </div>
      </section>

      <section className="bg-warm py-16 dark:bg-navy-dark/50">
        <div className="mx-auto max-w-4xl px-6 grid gap-8 md:grid-cols-2">
          <div>
            <h2 className="mb-4 font-display text-xl font-bold text-navy dark:text-white">Top Buying Agencies</h2>
            <ul className="space-y-2">
              {page.topAgencies.map((a) => (
                <li key={a} className="rounded-lg border border-border-light bg-white p-3 text-sm text-gray-600 dark:border-border-dark dark:bg-surface-dark dark:text-gray-300">{a}</li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="mb-4 font-display text-xl font-bold text-navy dark:text-white">Key NAICS Codes</h2>
            <ul className="space-y-2">
              {page.keyNaicsCodes.map((n) => (
                <li key={n} className="rounded-lg border border-border-light bg-white p-3 text-sm font-mono text-gray-600 dark:border-border-dark dark:bg-surface-dark dark:text-gray-300">{n}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 dark:bg-navy-dark">
        <div className="mx-auto max-w-4xl px-6 grid gap-8 md:grid-cols-2">
          <div>
            <h2 className="mb-4 font-display text-xl font-bold text-navy dark:text-white">Required Certifications</h2>
            <ul className="space-y-2">
              {page.certifications.map((c) => (
                <li key={c} className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-300">
                  <svg className="mt-0.5 h-4 w-4 shrink-0 text-green" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" /></svg>
                  {c}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="mb-4 font-display text-xl font-bold text-navy dark:text-white">Common RFP Types</h2>
            <ul className="space-y-2">
              {page.commonRfpTypes.map((r) => (
                <li key={r} className="rounded-lg border border-border-light bg-warm p-3 text-sm text-gray-600 dark:border-border-dark dark:bg-surface-dark dark:text-gray-300">{r}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-warm py-16 dark:bg-navy-dark/50">
        <div className="mx-auto max-w-4xl px-6">
          <h2 className="mb-6 font-display text-xl font-bold text-navy dark:text-white">Tips for Winning {page.name} Contracts</h2>
          <div className="grid gap-4 md:grid-cols-2">
            {page.winTips.map((tip) => (
              <div key={tip} className="flex items-start gap-3 rounded-lg border border-border-light bg-white p-4 dark:border-border-dark dark:bg-surface-dark">
                <svg className="mt-0.5 h-5 w-5 shrink-0 text-green" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" /></svg>
                <span className="text-sm text-gray-600 dark:text-gray-300">{tip}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16 dark:bg-navy-dark">
        <div className="mx-auto max-w-4xl px-6">
          <h2 className="mb-4 text-lg font-bold text-navy dark:text-white">Explore other industries</h2>
          <div className="flex flex-wrap gap-2">
            {related.map((r) => (
              <Link key={r.slug} href={`/industries/${r.slug}`} className="rounded-full border border-border-light bg-warm px-4 py-2 text-sm text-slate hover:bg-sky dark:border-border-dark dark:bg-surface-dark dark:text-slate-light">{r.name}</Link>
            ))}
          </div>
        </div>
      </section>

      <ServiceUpsell
        headline="Win More Contracts in Your Industry"
        subheadline="AI-powered tools tailored to government contractors in your sector."
        services={[
          { name: "Competitive Intelligence", price: "$20", desc: "See who wins contracts in your industry and their pricing patterns.", href: "/services/competitive-intelligence" },
          { name: "Capability Statement", price: "$10", desc: "Generate a professional cap statement highlighting your industry expertise.", href: "/services/capability-statement-generator" },
          { name: "Proposal Draft", price: "$2", desc: "Full AI proposal draft from any solicitation in your industry.", href: "/signup" },
        ]}
      />

      <section className="bg-navy py-12 dark:bg-navy-light/20">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <h2 className="font-display text-2xl font-bold text-white">Start Winning {page.name} Contracts</h2>
          <Link href="/signup" className="mt-6 inline-block rounded-lg bg-white px-8 py-3.5 font-semibold text-navy transition hover:bg-gray-100">Get Started Free</Link>
        </div>
      </section>
    </>
  );
}
