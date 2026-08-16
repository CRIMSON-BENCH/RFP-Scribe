import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getSetAside, getAllSetAsideSlugs, setAsides } from "@/data/set-asides";
import Disclaimer from "@/components/Disclaimer";
import ServiceUpsell from "@/components/ServiceUpsell";

export async function generateStaticParams() {
  return getAllSetAsideSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const sa = getSetAside(slug);
  if (!sa) return {};
  return { title: sa.title, description: sa.metaDescription };
}

export default async function SetAsideDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const sa = getSetAside(slug);
  if (!sa) notFound();

  const related = setAsides.filter((s) => s.slug !== slug).slice(0, 6);

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://rfpscribe.com/" },
      { "@type": "ListItem", position: 2, name: "Set-Asides", item: "https://rfpscribe.com/set-asides" },
      { "@type": "ListItem", position: 3, name: sa.name, item: `https://rfpscribe.com/set-asides/${sa.slug}` },
    ],
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: `Who is eligible for ${sa.name} contracts?`,
        acceptedAnswer: { "@type": "Answer", text: sa.eligibilityCriteria.join(" ") },
      },
      {
        "@type": "Question",
        name: `What are the dollar thresholds for ${sa.name}?`,
        acceptedAnswer: { "@type": "Answer", text: sa.thresholds },
      },
      {
        "@type": "Question",
        name: `What FAR clause governs ${sa.name}?`,
        acceptedAnswer: { "@type": "Answer", text: `${sa.name} is governed by ${sa.farReference}. ${sa.description.split(". ").slice(0, 2).join(". ")}.` },
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />

      <section className="bg-white py-16 dark:bg-navy-dark">
        <div className="mx-auto max-w-4xl px-6">
          <nav className="mb-6 text-sm text-gray-400">
            <Link href="/" className="hover:text-navy dark:hover:text-white">Home</Link>{" / "}
            <Link href="/set-asides" className="hover:text-navy dark:hover:text-white">Set-Asides</Link>{" / "}
            <span className="text-navy dark:text-white">{sa.name}</span>
          </nav>
          <h1 className="font-display text-3xl font-bold text-navy md:text-4xl dark:text-white">{sa.name}</h1>
          <div className="mt-3 flex flex-wrap gap-2">
            <span className="rounded-full bg-sky px-3 py-1 text-xs font-semibold text-slate dark:bg-sky-dark dark:text-slate-light">{sa.farReference}</span>
          </div>
          <p className="mt-4 text-lg text-gray-600 dark:text-gray-300">{sa.description}</p>
          <div className="mt-4 rounded-lg border border-border-light bg-warm p-4 dark:border-border-dark dark:bg-surface-dark">
            <h2 className="text-sm font-bold text-navy dark:text-white">Thresholds</h2>
            <p className="mt-1 text-sm text-gray-600 dark:text-gray-300">{sa.thresholds}</p>
          </div>
          <Link href="/signup" className="mt-8 inline-block rounded-lg bg-navy px-8 py-3.5 font-semibold text-white hover:bg-navy-light dark:bg-slate dark:hover:bg-slate-light">
            Find {sa.abbreviation} opportunities
          </Link>
        </div>
      </section>

      <section className="bg-warm py-16 dark:bg-navy-dark/50">
        <div className="mx-auto max-w-4xl px-6 grid gap-8 md:grid-cols-2">
          <div>
            <h2 className="mb-4 font-display text-xl font-bold text-navy dark:text-white">Eligibility Criteria</h2>
            <ul className="space-y-2">
              {sa.eligibilityCriteria.map((req) => (
                <li key={req} className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-300">
                  <svg className="mt-0.5 h-4 w-4 shrink-0 text-green" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" /></svg>
                  {req}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="mb-4 font-display text-xl font-bold text-navy dark:text-white">Advantages</h2>
            <ul className="space-y-2">
              {sa.advantages.map((a) => (
                <li key={a} className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-300">
                  <svg className="mt-0.5 h-4 w-4 shrink-0 text-green" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" /></svg>
                  {a}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 dark:bg-navy-dark">
        <div className="mx-auto max-w-4xl px-6">
          <h2 className="mb-6 font-display text-xl font-bold text-navy dark:text-white">Tips for Winning {sa.name} Contracts</h2>
          <div className="grid gap-4 md:grid-cols-2">
            {sa.tips.map((tip) => (
              <div key={tip} className="flex items-start gap-3 rounded-lg border border-border-light bg-white p-4 dark:border-border-dark dark:bg-surface-dark">
                <svg className="mt-0.5 h-5 w-5 shrink-0 text-green" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" /></svg>
                <span className="text-sm text-gray-600 dark:text-gray-300">{tip}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-warm py-12 dark:bg-navy-dark/50">
        <div className="mx-auto max-w-4xl px-6">
          <h2 className="mb-4 text-lg font-bold text-navy dark:text-white">Explore other set-aside types</h2>
          <div className="flex flex-wrap gap-2">
            {related.map((r) => (
              <Link key={r.slug} href={`/set-asides/${r.slug}`} className="rounded-full border border-border-light bg-white px-4 py-2 text-sm text-slate hover:bg-sky dark:border-border-dark dark:bg-surface-dark dark:text-slate-light">{r.name}</Link>
            ))}
          </div>
        </div>
      </section>

      <ServiceUpsell
        headline="Win More Set-Aside Contracts"
        subheadline="AI-powered tools built for small businesses competing in set-aside procurements."
        services={[
          { name: "Capability Statement", price: "$10", desc: "Professional cap statement highlighting your set-aside eligibility.", href: "/services/capability-statement-generator" },
          { name: "Competitive Intelligence", price: "$20", desc: "See who else competes for set-aside contracts in your NAICS.", href: "/services/competitive-intelligence" },
          { name: "Proposal Draft", price: "$2", desc: "Generate a full proposal from any set-aside solicitation.", href: "/signup" },
        ]}
      />

      <Disclaimer />

      <section className="bg-navy py-12 dark:bg-navy-light/20">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <h2 className="font-display text-2xl font-bold text-white">Start Winning {sa.abbreviation} Contracts</h2>
          <p className="mt-3 text-gray-300">Upload your next RFP and let RFP Scribe draft a compliant, compelling proposal.</p>
          <Link href="/signup" className="mt-6 inline-block rounded-lg bg-white px-8 py-3.5 font-semibold text-navy transition hover:bg-gray-100">Get Started Free</Link>
        </div>
      </section>
    </>
  );
}
