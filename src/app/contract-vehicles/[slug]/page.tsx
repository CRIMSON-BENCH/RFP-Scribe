import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getContractVehicle, getAllContractVehicleSlugs, contractVehicles } from "@/data/contract-vehicles";
import Disclaimer from "@/components/Disclaimer";
import ServiceUpsell from "@/components/ServiceUpsell";

export async function generateStaticParams() {
  return getAllContractVehicleSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const vehicle = getContractVehicle(slug);
  if (!vehicle) return {};
  return { title: vehicle.title, description: vehicle.metaDescription };
}

export default async function ContractVehicleDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const vehicle = getContractVehicle(slug);
  if (!vehicle) notFound();

  const related = contractVehicles.filter((v) => v.slug !== slug).slice(0, 4);

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://rfpscribe.com/" },
      { "@type": "ListItem", position: 2, name: "Contract Vehicles", item: "https://rfpscribe.com/contract-vehicles" },
      { "@type": "ListItem", position: 3, name: vehicle.name, item: `https://rfpscribe.com/contract-vehicles/${vehicle.slug}` },
    ],
  };

  const faqs = [
    {
      question: `What is ${vehicle.name}?`,
      answer: vehicle.description,
    },
    {
      question: `How do I get on ${vehicle.abbreviation}?`,
      answer: vehicle.howToGetOn.join(" "),
    },
    {
      question: `Who manages ${vehicle.abbreviation}?`,
      answer: `${vehicle.name} is managed by ${vehicle.managingAgency}. The contract has a ceiling of ${vehicle.ceiling} over a period of ${vehicle.period}.`,
    },
  ];

  const faqJsonLd = {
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
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />

      <section className="bg-white py-16 dark:bg-navy-dark">
        <div className="mx-auto max-w-4xl px-6">
          <nav className="mb-6 text-sm text-gray-400">
            <Link href="/" className="hover:text-navy dark:hover:text-white">Home</Link>{" / "}
            <Link href="/contract-vehicles" className="hover:text-navy dark:hover:text-white">Contract Vehicles</Link>{" / "}
            <span className="text-navy dark:text-white">{vehicle.name}</span>
          </nav>
          <h1 className="font-display text-3xl font-bold text-navy md:text-4xl dark:text-white">{vehicle.name} ({vehicle.abbreviation})</h1>
          <div className="mt-3 flex flex-wrap gap-2">
            <span className="rounded-full bg-sky px-3 py-1 text-xs font-semibold text-slate dark:bg-sky-dark dark:text-slate-light">{vehicle.managingAgency}</span>
            <span className="rounded-full bg-sky px-3 py-1 text-xs font-semibold text-slate dark:bg-sky-dark dark:text-slate-light">Ceiling: {vehicle.ceiling}</span>
            <span className="rounded-full bg-sky px-3 py-1 text-xs font-semibold text-slate dark:bg-sky-dark dark:text-slate-light">{vehicle.period}</span>
          </div>
          <p className="mt-4 text-lg text-gray-600 dark:text-gray-300">{vehicle.description}</p>
          <Link href="/signup" className="mt-8 inline-block rounded-lg bg-navy px-8 py-3.5 font-semibold text-white hover:bg-navy-light dark:bg-slate dark:hover:bg-slate-light">
            Find task orders on {vehicle.abbreviation}
          </Link>
        </div>
      </section>

      <section className="bg-warm py-16 dark:bg-navy-dark/50">
        <div className="mx-auto max-w-4xl px-6 grid gap-8 md:grid-cols-2">
          <div>
            <h2 className="mb-4 font-display text-xl font-bold text-navy dark:text-white">NAICS Codes</h2>
            <ul className="space-y-2">
              {vehicle.naicsCodes.map((n) => (
                <li key={n} className="rounded-lg border border-border-light bg-white p-3 text-sm font-mono text-gray-600 dark:border-border-dark dark:bg-surface-dark dark:text-gray-300">{n}</li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="mb-4 font-display text-xl font-bold text-navy dark:text-white">Eligibility</h2>
            <ul className="space-y-2">
              {vehicle.eligibility.map((req) => (
                <li key={req} className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-300">
                  <svg className="mt-0.5 h-4 w-4 shrink-0 text-green" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" /></svg>
                  {req}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 dark:bg-navy-dark">
        <div className="mx-auto max-w-4xl px-6 grid gap-8 md:grid-cols-2">
          <div>
            <h2 className="mb-4 font-display text-xl font-bold text-navy dark:text-white">Benefits</h2>
            <ul className="space-y-2">
              {vehicle.benefits.map((b) => (
                <li key={b} className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-300">
                  <svg className="mt-0.5 h-4 w-4 shrink-0 text-green" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" /></svg>
                  {b}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="mb-4 font-display text-xl font-bold text-navy dark:text-white">How to Get On</h2>
            <ol className="space-y-2">
              {vehicle.howToGetOn.map((step, i) => (
                <li key={step} className="flex items-start gap-3 text-sm text-gray-600 dark:text-gray-300">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-navy text-xs font-bold text-white dark:bg-slate">{i + 1}</span>
                  {step}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="bg-warm py-16 dark:bg-navy-dark/50">
        <div className="mx-auto max-w-4xl px-6">
          <h2 className="mb-6 font-display text-xl font-bold text-navy dark:text-white">Tips for {vehicle.abbreviation}</h2>
          <div className="grid gap-4 md:grid-cols-2">
            {vehicle.tips.map((tip) => (
              <div key={tip} className="flex items-start gap-3 rounded-lg border border-border-light bg-white p-4 dark:border-border-dark dark:bg-surface-dark">
                <svg className="mt-0.5 h-5 w-5 shrink-0 text-green" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" /></svg>
                <span className="text-sm text-gray-600 dark:text-gray-300">{tip}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-12 dark:bg-navy-dark">
        <div className="mx-auto max-w-4xl px-6">
          <h2 className="mb-4 text-lg font-bold text-navy dark:text-white">Explore other contract vehicles</h2>
          <div className="flex flex-wrap gap-2">
            {related.map((r) => (
              <Link key={r.slug} href={`/contract-vehicles/${r.slug}`} className="rounded-full border border-border-light bg-warm px-4 py-2 text-sm text-slate hover:bg-sky dark:border-border-dark dark:bg-surface-dark dark:text-slate-light">{r.name}</Link>
            ))}
          </div>
        </div>
      </section>

      <ServiceUpsell
        headline={`Compete on ${vehicle.abbreviation}`}
        subheadline="AI tools to help you find and win task orders on this vehicle."
        services={[
          { name: "Pricing Volume Builder", price: "$10", desc: "Generate compliant pricing tables with labor categories and rates.", href: "/services/pricing-volume-builder" },
          { name: "Technical Volume Outline", price: "$5", desc: "AI-mapped outline with page allocations for your proposal.", href: "/services/technical-volume-outline" },
          { name: "Price-to-Win Estimator", price: "$12", desc: "See competitive pricing ranges from historical award data.", href: "/services/price-to-win-estimator" },
        ]}
      />

      <Disclaimer />

      <section className="bg-navy py-12 dark:bg-navy-light/20">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <h2 className="font-display text-2xl font-bold text-white">Start Winning on {vehicle.abbreviation}</h2>
          <p className="mt-3 text-gray-300">Upload your next RFP and let RFP Scribe draft a compliant, compelling proposal.</p>
          <Link href="/signup" className="mt-6 inline-block rounded-lg bg-white px-8 py-3.5 font-semibold text-navy transition hover:bg-gray-100">Get Started Free</Link>
        </div>
      </section>
    </>
  );
}
