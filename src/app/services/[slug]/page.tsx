import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getService, getAllServiceSlugs, services } from "@/data/services";
import Disclaimer from "@/components/Disclaimer";

export async function generateStaticParams() {
  return getAllServiceSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return { title: service.title, description: service.metaDescription };
}

const priceTypeLabels: Record<string, string> = {
  "one-time": "One-Time",
  subscription: "Subscription",
  "per-use": "Per Use",
  commission: "Commission",
};

export default async function ServiceDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const related = services
    .filter((s) => s.category === service.category && s.slug !== slug)
    .slice(0, 4);

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://rfpscribe.com/" },
      { "@type": "ListItem", position: 2, name: "Services", item: "https://rfpscribe.com/services" },
      { "@type": "ListItem", position: 3, name: service.name, item: `https://rfpscribe.com/services/${service.slug}` },
    ],
  };

  const faqs = [
    {
      question: `What is ${service.name}?`,
      answer: service.description,
    },
    {
      question: `How does ${service.name} work?`,
      answer: service.howItWorks.join(" "),
    },
    {
      question: `What are the benefits of ${service.name}?`,
      answer: service.benefits.join(" "),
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
            <Link href="/services" className="hover:text-navy dark:hover:text-white">Services</Link>{" / "}
            <span className="text-navy dark:text-white">{service.name}</span>
          </nav>

          <h1 className="font-display text-3xl font-bold text-navy md:text-4xl dark:text-white">{service.name}</h1>

          <div className="mt-3 flex flex-wrap gap-2">
            <span className="rounded-full bg-sky px-3 py-1 text-xs font-semibold text-slate dark:bg-sky-dark dark:text-slate-light">{service.price}</span>
            <span className="rounded-full bg-sky px-3 py-1 text-xs font-semibold text-slate dark:bg-sky-dark dark:text-slate-light">{priceTypeLabels[service.priceType] ?? service.priceType}</span>
          </div>

          <p className="mt-4 text-lg text-gray-600 leading-relaxed dark:text-gray-300">{service.description}</p>

          <Link href={service.ctaHref} className="mt-8 inline-block rounded-lg bg-navy px-8 py-3.5 font-semibold text-white hover:bg-navy-light dark:bg-slate dark:hover:bg-slate-light">
            {service.cta}
          </Link>
        </div>
      </section>

      <section className="bg-warm py-16 dark:bg-navy-dark/50">
        <div className="mx-auto max-w-4xl px-6 grid gap-8 md:grid-cols-2">
          <div>
            <h2 className="mb-4 font-display text-xl font-bold text-navy dark:text-white">How It Works</h2>
            <ol className="space-y-3">
              {service.howItWorks.map((step, i) => (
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
              {service.benefits.map((benefit) => (
                <li key={benefit} className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-300">
                  <svg className="mt-0.5 h-4 w-4 shrink-0 text-green" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" /></svg>
                  {benefit}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 dark:bg-navy-dark">
        <div className="mx-auto max-w-4xl px-6">
          <h2 className="mb-4 font-display text-xl font-bold text-navy dark:text-white">Included In</h2>
          {service.includedIn.length > 0 ? (
            <div className="flex flex-wrap gap-2">
              {service.includedIn.map((plan) => (
                <span key={plan} className="rounded-lg border border-border-light bg-warm px-4 py-2 text-sm text-gray-600 dark:border-border-dark dark:bg-surface-dark dark:text-gray-300">{plan}</span>
              ))}
            </div>
          ) : (
            <p className="rounded-lg border border-border-light bg-warm px-4 py-3 text-sm text-gray-600 dark:border-border-dark dark:bg-surface-dark dark:text-gray-300">Available as add-on</p>
          )}
        </div>
      </section>

      {related.length > 0 && (
        <section className="bg-warm py-12 dark:bg-navy-dark/50">
          <div className="mx-auto max-w-4xl px-6">
            <h2 className="mb-4 text-lg font-bold text-navy dark:text-white">Related Services</h2>
            <div className="flex flex-wrap gap-2">
              {related.map((r) => (
                <Link key={r.slug} href={`/services/${r.slug}`} className="rounded-full border border-border-light bg-white px-4 py-2 text-sm text-slate hover:bg-sky dark:border-border-dark dark:bg-surface-dark dark:text-slate-light">{r.name}</Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <Disclaimer />

      <section className="bg-navy py-12 dark:bg-navy-light/20">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <h2 className="font-display text-2xl font-bold text-white">Ready to Get Started?</h2>
          <p className="mt-3 text-gray-300">RFP Scribe gives you AI-powered proposal drafting, compliance checking, and expert services to help you win more contracts.</p>
          <Link href="/signup" className="mt-6 inline-block rounded-lg bg-white px-8 py-3.5 font-semibold text-navy transition hover:bg-gray-100">Get Started Free</Link>
        </div>
      </section>
    </>
  );
}
