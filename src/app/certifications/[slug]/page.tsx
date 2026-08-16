import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getCertification, getAllCertificationSlugs, certifications } from "@/data/certifications";
import Disclaimer from "@/components/Disclaimer";
import ServiceUpsell from "@/components/ServiceUpsell";

export async function generateStaticParams() {
  return getAllCertificationSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const cert = getCertification(slug);
  if (!cert) return {};
  return { title: cert.title, description: cert.metaDescription };
}

export default async function CertificationDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const cert = getCertification(slug);
  if (!cert) notFound();

  const related = certifications.filter((c) => c.slug !== slug).slice(0, 4);

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://rfpscribe.com/" },
      { "@type": "ListItem", position: 2, name: "Certifications", item: "https://rfpscribe.com/certifications" },
      { "@type": "ListItem", position: 3, name: cert.name, item: `https://rfpscribe.com/certifications/${cert.slug}` },
    ],
  };

  const faqs = [
    {
      question: `What is the ${cert.name}?`,
      answer: cert.description,
    },
    {
      question: `Who is eligible for ${cert.abbreviation}?`,
      answer: cert.eligibility.join(" "),
    },
    {
      question: `How do I apply for ${cert.abbreviation}?`,
      answer: cert.howToApply.join(" "),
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
            <Link href="/certifications" className="hover:text-navy dark:hover:text-white">Certifications</Link>{" / "}
            <span className="text-navy dark:text-white">{cert.name}</span>
          </nav>
          <h1 className="font-display text-3xl font-bold text-navy md:text-4xl dark:text-white">{cert.name}</h1>
          <div className="mt-3 flex flex-wrap gap-2">
            <span className="rounded-full bg-sky px-3 py-1 text-xs font-semibold text-slate dark:bg-sky-dark dark:text-slate-light">{cert.managingAgency}</span>
            <span className="rounded-full bg-sky px-3 py-1 text-xs font-semibold text-slate dark:bg-sky-dark dark:text-slate-light">{cert.renewalPeriod}</span>
          </div>
          <p className="mt-4 text-lg text-gray-600 dark:text-gray-300">{cert.description}</p>
          <Link href="/signup" className="mt-8 inline-block rounded-lg bg-navy px-8 py-3.5 font-semibold text-white hover:bg-navy-light dark:bg-slate dark:hover:bg-slate-light">
            Find {cert.abbreviation} set-aside contracts
          </Link>
        </div>
      </section>

      <section className="bg-warm py-16 dark:bg-navy-dark/50">
        <div className="mx-auto max-w-4xl px-6 grid gap-8 md:grid-cols-2">
          <div>
            <h2 className="mb-4 font-display text-xl font-bold text-navy dark:text-white">Eligibility Requirements</h2>
            <ul className="space-y-2">
              {cert.eligibility.map((req) => (
                <li key={req} className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-300">
                  <svg className="mt-0.5 h-4 w-4 shrink-0 text-green" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" /></svg>
                  {req}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="mb-4 font-display text-xl font-bold text-navy dark:text-white">Benefits</h2>
            <ul className="space-y-2">
              {cert.benefits.map((b) => (
                <li key={b} className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-300">
                  <svg className="mt-0.5 h-4 w-4 shrink-0 text-green" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" /></svg>
                  {b}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 dark:bg-navy-dark">
        <div className="mx-auto max-w-4xl px-6 grid gap-8 md:grid-cols-2">
          <div>
            <h2 className="mb-4 font-display text-xl font-bold text-navy dark:text-white">How to Apply</h2>
            <ol className="space-y-2">
              {cert.howToApply.map((step, i) => (
                <li key={step} className="flex items-start gap-3 text-sm text-gray-600 dark:text-gray-300">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-navy text-xs font-bold text-white dark:bg-slate">{i + 1}</span>
                  {step}
                </li>
              ))}
            </ol>
          </div>
          <div>
            <h2 className="mb-4 font-display text-xl font-bold text-navy dark:text-white">Related Set-Asides</h2>
            <ul className="space-y-2">
              {cert.relatedSetAsides.map((sa) => (
                <li key={sa} className="rounded-lg border border-border-light bg-warm p-3 text-sm text-gray-600 dark:border-border-dark dark:bg-surface-dark dark:text-gray-300">{sa}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-warm py-16 dark:bg-navy-dark/50">
        <div className="mx-auto max-w-4xl px-6">
          <h2 className="mb-6 font-display text-xl font-bold text-navy dark:text-white">Tips for {cert.abbreviation} Success</h2>
          <div className="grid gap-4 md:grid-cols-2">
            {cert.tips.map((tip) => (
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
          <h2 className="mb-4 text-lg font-bold text-navy dark:text-white">Explore other certifications</h2>
          <div className="flex flex-wrap gap-2">
            {related.map((r) => (
              <Link key={r.slug} href={`/certifications/${r.slug}`} className="rounded-full border border-border-light bg-warm px-4 py-2 text-sm text-slate hover:bg-sky dark:border-border-dark dark:bg-surface-dark dark:text-slate-light">{r.name}</Link>
            ))}
          </div>
        </div>
      </section>

      <ServiceUpsell
        headline={`Leverage Your ${cert.abbreviation} Certification`}
        subheadline="Turn your certification into contract wins with AI-powered proposal tools."
        services={[
          { name: "Capability Statement", price: "$10", desc: "Generate a professional cap statement highlighting your certification.", href: "/services/capability-statement-generator" },
          { name: "RFP Match Score", price: "Free", desc: "See which set-aside opportunities match your certified status.", href: "/signup" },
          { name: "Compliance Scan", price: "$2", desc: "Verify your proposal meets all certification-related requirements.", href: "/services/compliance-readability-scan" },
        ]}
      />

      <Disclaimer />

      <section className="bg-navy py-12 dark:bg-navy-light/20">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <h2 className="font-display text-2xl font-bold text-white">Start Winning {cert.abbreviation} Contracts</h2>
          <p className="mt-3 text-gray-300">Upload your next RFP and let RFP Scribe draft a compliant, compelling proposal.</p>
          <Link href="/signup" className="mt-6 inline-block rounded-lg bg-white px-8 py-3.5 font-semibold text-navy transition hover:bg-gray-100">Get Started Free</Link>
        </div>
      </section>
    </>
  );
}
