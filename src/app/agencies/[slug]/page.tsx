import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getAgency, getAllAgencySlugs } from "@/data/agencies";
import Disclaimer from "@/components/Disclaimer";
import ServiceUpsell from "@/components/ServiceUpsell";

export async function generateStaticParams() {
  return getAllAgencySlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const agency = getAgency(slug);
  if (!agency) return {};
  return { title: agency.title, description: agency.metaDescription };
}

export default async function AgencyDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const agency = getAgency(slug);
  if (!agency) notFound();

  const faqs = [
    {
      question: `What types of contracts does ${agency.abbreviation} award most frequently?`,
      answer: `${agency.name} (${agency.abbreviation}) primarily contracts for ${agency.description.split(".")[0]}. The agency's most-used procurement types include ${agency.topContractTypes.join(", ")}. Most opportunities are posted on SAM.gov under NAICS codes such as ${agency.topNaicsCodes.map((n) => n.code).join(", ")}.`,
    },
    {
      question: `How can a small business win ${agency.abbreviation} contracts?`,
      answer: `Small businesses can compete for ${agency.abbreviation} contracts through set-aside programs including ${agency.commonSetAsides.slice(0, 3).join(", ")}. Start by registering in SAM.gov, obtaining relevant certifications, and monitoring ${agency.abbreviation} opportunities. Building past performance on smaller task orders is the most reliable path to larger awards.`,
    },
    {
      question: `What do ${agency.abbreviation} proposal evaluators prioritize?`,
      answer: `${agency.abbreviation} evaluators typically weight ${agency.evaluationPriorities.slice(0, 3).join("; ").toLowerCase()}. Proposals that demonstrate specific experience with measurable outcomes consistently outscore those relying on generic government contracting credentials.`,
    },
  ];

  return (
    <>
      <section className="bg-white py-16 dark:bg-navy-dark">
        <div className="mx-auto max-w-4xl px-6">
          <nav className="mb-6 text-sm text-gray-400">
            <Link href="/" className="hover:text-navy dark:hover:text-white">Home</Link>{" / "}
            <Link href="/agencies" className="hover:text-navy dark:hover:text-white">Agencies</Link>{" / "}
            <span className="text-navy dark:text-white">{agency.name}</span>
          </nav>
          <h1 className="font-display text-3xl font-bold text-navy md:text-4xl dark:text-white">{agency.name} Contracts</h1>
          <p className="mt-4 text-lg text-gray-600 dark:text-gray-300">{agency.description}</p>
        </div>
      </section>

      <section className="bg-warm py-16 dark:bg-navy-dark/50">
        <div className="mx-auto max-w-4xl px-6 grid gap-8 md:grid-cols-2">
          <div className="rounded-lg border border-border-light bg-white p-6 dark:border-border-dark dark:bg-surface-dark">
            <h2 className="mb-2 font-display text-xl font-bold text-navy dark:text-white">Annual Budget</h2>
            <p className="text-2xl font-semibold text-green">{agency.annualBudget}</p>
          </div>
          <div className="rounded-lg border border-border-light bg-white p-6 dark:border-border-dark dark:bg-surface-dark">
            <h2 className="mb-2 font-display text-xl font-bold text-navy dark:text-white">Contract Spending</h2>
            <p className="text-2xl font-semibold text-green">{agency.contractSpending}</p>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 dark:bg-navy-dark">
        <div className="mx-auto max-w-4xl px-6 grid gap-8 md:grid-cols-2">
          <div>
            <h2 className="mb-4 font-display text-xl font-bold text-navy dark:text-white">Top NAICS Codes</h2>
            <ul className="space-y-2">
              {agency.topNaicsCodes.map((n) => (
                <li key={n.code} className="rounded-lg border border-border-light bg-white p-3 text-sm font-mono text-gray-600 dark:border-border-dark dark:bg-surface-dark dark:text-gray-300">
                  {n.code} &mdash; {n.name}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="mb-4 font-display text-xl font-bold text-navy dark:text-white">Common Set-Asides</h2>
            <ul className="space-y-2">
              {agency.commonSetAsides.map((s) => (
                <li key={s} className="rounded-lg border border-border-light bg-white p-3 text-sm text-gray-600 dark:border-border-dark dark:bg-surface-dark dark:text-gray-300">{s}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-warm py-16 dark:bg-navy-dark/50">
        <div className="mx-auto max-w-4xl px-6 grid gap-8 md:grid-cols-2">
          <div>
            <h2 className="mb-4 font-display text-xl font-bold text-navy dark:text-white">Evaluation Priorities</h2>
            <ul className="space-y-2">
              {agency.evaluationPriorities.map((e) => (
                <li key={e} className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-300">
                  <svg className="mt-0.5 h-4 w-4 shrink-0 text-green" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" /></svg>
                  {e}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="mb-4 font-display text-xl font-bold text-navy dark:text-white">Proposal Tips</h2>
            <ul className="space-y-2">
              {agency.tips.map((tip) => (
                <li key={tip} className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-300">
                  <svg className="mt-0.5 h-4 w-4 shrink-0 text-green" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" /></svg>
                  {tip}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <ServiceUpsell
        headline={`Win More ${agency.abbreviation} Contracts`}
        subheadline={`AI-powered tools to help you compete for ${agency.name} opportunities.`}
        services={[
          { name: "Competitive Intelligence", price: "$20", desc: "See who else wins contracts at this agency and their pricing patterns.", href: "/services/competitive-intelligence" },
          { name: "Incumbent Tracker", price: "$29/mo", desc: "Know when current contracts recompete so you can position early.", href: "/services/incumbent-tracker" },
          { name: "Source Selection Simulator", price: "$8", desc: "Test how evaluators would score your proposal before you submit.", href: "/services/source-selection-simulator" },
        ]}
      />

      <Disclaimer />

      <section className="bg-navy py-12 dark:bg-navy-light/20">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <h2 className="font-display text-2xl font-bold text-white">Draft your {agency.abbreviation} proposal &mdash; free</h2>
          <Link href="/signup" className="mt-6 inline-block rounded-lg bg-white px-8 py-3.5 font-semibold text-navy transition hover:bg-gray-100">Get Started Free</Link>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.map((faq) => ({
              "@type": "Question",
              name: faq.question,
              acceptedAnswer: { "@type": "Answer", text: faq.answer },
            })),
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: "https://rfpscribe.com/" },
              { "@type": "ListItem", position: 2, name: "Agencies", item: "https://rfpscribe.com/agencies" },
              { "@type": "ListItem", position: 3, name: agency.name, item: `https://rfpscribe.com/agencies/${agency.slug}` },
            ],
          }),
        }}
      />
    </>
  );
}
