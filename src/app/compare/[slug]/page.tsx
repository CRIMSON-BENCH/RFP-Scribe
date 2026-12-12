import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getComparison, getAllComparisonSlugs } from "@/data/comparisons";
import ServiceUpsell from "@/components/ServiceUpsell";

export async function generateStaticParams() {
  return getAllComparisonSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const comp = getComparison(slug);
  if (!comp) return {};
  return { title: comp.title, description: comp.metaDescription };
}

export default async function CompareDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const comp = getComparison(slug);
  if (!comp) notFound();

  const faqs = [
    {
      question: `Is RFPScribe better than ${comp.competitorName}?`,
      answer: comp.verdict,
    },
    {
      question: `How much can I save switching from ${comp.competitorName} to RFPScribe?`,
      answer: `${comp.savings}. RFPScribe starts with a free tier, then plans from $29/mo (to $399 Agency) plus pay-as-you-go token packs from $9, compared to ${comp.competitorName} at ${comp.competitorPricing}.`,
    },
    {
      question: `What does RFPScribe offer that ${comp.competitorName} doesn't?`,
      answer: comp.rfpScribeAdvantages.join(". ") + ".",
    },
  ];

  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />

      <section className="bg-white py-16 dark:bg-navy-dark">
        <div className="mx-auto max-w-4xl px-6">
          <nav className="mb-6 text-sm text-gray-400">
            <Link href="/" className="hover:text-navy dark:hover:text-white">Home</Link>{" / "}
            <Link href="/compare" className="hover:text-navy dark:hover:text-white">Compare</Link>{" / "}
            <span className="text-navy dark:text-white">RFPScribe vs {comp.competitorName}</span>
          </nav>
          <h1 className="font-display text-3xl font-bold text-navy md:text-4xl dark:text-white">RFPScribe vs {comp.competitorName}</h1>
          <p className="mt-4 text-lg text-gray-600 dark:text-gray-300">{comp.intro}</p>
        </div>
      </section>

      <section className="bg-warm py-10 dark:bg-navy-dark/50">
        <div className="mx-auto max-w-4xl px-6">
          <div className="grid grid-cols-3 gap-4 rounded-xl border border-border-light bg-white p-6 text-center dark:border-border-dark dark:bg-surface-dark">
            <div>
              <span className="block text-sm text-gray-400">{comp.competitorName}</span>
              <span className="mt-1 block text-2xl font-bold text-gray-600 dark:text-gray-300">{comp.competitorPricing}</span>
            </div>
            <div>
              <span className="block text-sm text-gray-400">RFPScribe</span>
              <span className="mt-1 block text-2xl font-bold text-green">{comp.rfpScribePricing}</span>
            </div>
            <div>
              <span className="block text-sm text-gray-400">You Save</span>
              <span className="mt-1 block text-2xl font-bold text-navy dark:text-white">{comp.savings}</span>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 dark:bg-navy-dark">
        <div className="mx-auto max-w-4xl px-6">
          <h2 className="mb-6 font-display text-xl font-bold text-navy dark:text-white">Feature Comparison</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border-light dark:border-border-dark">
                  <th className="py-3 pr-4 text-left font-semibold text-navy dark:text-white">Feature</th>
                  <th className="py-3 px-4 text-left font-semibold text-navy dark:text-white">RFPScribe</th>
                  <th className="py-3 px-4 text-left font-semibold text-navy dark:text-white">{comp.competitorName}</th>
                  <th className="py-3 pl-4 text-center font-semibold text-navy dark:text-white">Winner</th>
                </tr>
              </thead>
              <tbody>
                {comp.features.map((f) => (
                  <tr key={f.feature} className="border-b border-border-light dark:border-border-dark">
                    <td className="py-3 pr-4 font-medium text-gray-700 dark:text-gray-200">{f.feature}</td>
                    <td className="py-3 px-4 text-gray-600 dark:text-gray-300">{f.rfpScribe}</td>
                    <td className="py-3 px-4 text-gray-600 dark:text-gray-300">{f.competitor}</td>
                    <td className="py-3 pl-4 text-center">
                      {f.winner === "rfpscribe" && (
                        <span className="inline-block rounded-full bg-green/10 px-2 py-0.5 text-xs font-semibold text-green">RFPScribe</span>
                      )}
                      {f.winner === "competitor" && (
                        <span className="inline-block rounded-full bg-gray-100 px-2 py-0.5 text-xs font-semibold text-gray-600 dark:bg-gray-700 dark:text-gray-300">{comp.competitorName}</span>
                      )}
                      {f.winner === "tie" && (
                        <span className="inline-block rounded-full bg-sky px-2 py-0.5 text-xs font-semibold text-slate dark:bg-sky-dark dark:text-slate-light">Tie</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="bg-warm py-16 dark:bg-navy-dark/50">
        <div className="mx-auto max-w-4xl px-6 grid gap-8 md:grid-cols-2">
          <div>
            <h2 className="mb-4 font-display text-xl font-bold text-navy dark:text-white">RFPScribe Advantages</h2>
            <ul className="space-y-2">
              {comp.rfpScribeAdvantages.map((adv) => (
                <li key={adv} className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-300">
                  <svg className="mt-0.5 h-4 w-4 shrink-0 text-green" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" /></svg>
                  {adv}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="mb-4 font-display text-xl font-bold text-navy dark:text-white">Where {comp.competitorName} Is Stronger</h2>
            <ul className="space-y-2">
              {comp.competitorAdvantages.map((adv) => (
                <li key={adv} className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-300">
                  <svg className="mt-0.5 h-4 w-4 shrink-0 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" /></svg>
                  {adv}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 dark:bg-navy-dark">
        <div className="mx-auto max-w-4xl px-6 grid gap-8 md:grid-cols-2">
          <div className="rounded-xl border border-border-light bg-warm p-6 dark:border-border-dark dark:bg-surface-dark">
            <h3 className="font-display text-lg font-bold text-navy dark:text-white">RFPScribe Is Best For</h3>
            <p className="mt-2 text-sm text-gray-600 leading-relaxed dark:text-gray-300">{comp.bestFor.rfpScribe}</p>
          </div>
          <div className="rounded-xl border border-border-light bg-warm p-6 dark:border-border-dark dark:bg-surface-dark">
            <h3 className="font-display text-lg font-bold text-navy dark:text-white">{comp.competitorName} Is Best For</h3>
            <p className="mt-2 text-sm text-gray-600 leading-relaxed dark:text-gray-300">{comp.bestFor.competitor}</p>
          </div>
        </div>
      </section>

      <section className="bg-warm py-12 dark:bg-navy-dark/50">
        <div className="mx-auto max-w-4xl px-6">
          <h2 className="mb-4 font-display text-xl font-bold text-navy dark:text-white">The Verdict</h2>
          <p className="text-gray-600 leading-relaxed dark:text-gray-300">{comp.verdict}</p>
        </div>
      </section>

      <section className="bg-white py-16 dark:bg-navy-dark">
        <div className="mx-auto max-w-4xl px-6">
          <h2 className="mb-6 font-display text-xl font-bold text-navy dark:text-white">Frequently Asked Questions</h2>
          <div className="space-y-6">
            {faqs.map((faq) => (
              <div key={faq.question} className="rounded-xl border border-border-light bg-warm p-6 dark:border-border-dark dark:bg-surface-dark">
                <h3 className="font-semibold text-navy dark:text-white">{faq.question}</h3>
                <p className="mt-2 text-sm text-gray-600 leading-relaxed dark:text-gray-300">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ServiceUpsell
        headline="See RFPScribe in Action"
        subheadline="Try the AI-powered tools that set us apart from the competition."
        services={[
          { name: "Free Proposal Draft", price: "Free", desc: "Generate your first full proposal draft — on the house.", href: "/signup" },
          { name: "Source Selection Simulator", price: "$8", desc: "Test how your proposal would score against evaluation criteria.", href: "/services/source-selection-simulator" },
          { name: "Bulk Credit Packs", price: "From $75", desc: "50-250 draft credits at up to 50% off. Credits never expire.", href: "/services/bulk-credit-packs" },
        ]}
      />

      <section className="bg-navy py-12 dark:bg-navy-light/20">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <h2 className="font-display text-2xl font-bold text-white">Try RFPScribe Free</h2>
          <p className="mt-3 text-gray-300">See why teams switch from {comp.competitorName} to RFPScribe for their proposal work.</p>
          <Link href="/signup" className="mt-6 inline-block rounded-lg bg-white px-8 py-3.5 font-semibold text-navy transition hover:bg-gray-100">Get Started Free</Link>
        </div>
      </section>
    </>
  );
}
