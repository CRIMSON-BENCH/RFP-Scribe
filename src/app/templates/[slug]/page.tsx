import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getTemplate, getAllTemplateSlugs, templates } from "@/data/templates";
import ServiceUpsell from "@/components/ServiceUpsell";

export async function generateStaticParams() {
  return getAllTemplateSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const t = getTemplate(slug);
  if (!t) return {};
  return { title: t.title, description: t.metaDescription };
}

export default async function TemplateDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const t = getTemplate(slug);
  if (!t) notFound();

  const related = templates.filter((r) => t.relatedTemplates.includes(r.slug));

  return (
    <>
      <section className="bg-white py-16 dark:bg-navy-dark">
        <div className="mx-auto max-w-3xl px-6">
          <nav className="mb-6 text-sm text-gray-400">
            <Link href="/" className="hover:text-navy dark:hover:text-white">Home</Link>{" / "}
            <Link href="/templates" className="hover:text-navy dark:hover:text-white">Templates</Link>{" / "}
            <span className="text-navy dark:text-white">{t.title}</span>
          </nav>

          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-full bg-sky px-3 py-1 text-xs font-semibold text-slate dark:bg-sky-dark dark:text-slate-light">{t.category}</span>
            <span className="text-xs text-gray-400">{t.readTime}</span>
          </div>

          <h1 className="mt-4 font-display text-3xl font-bold text-navy md:text-4xl dark:text-white">{t.title}</h1>
          <p className="mt-2 text-sm text-gray-500">Best for: {t.targetAudience}</p>
          <p className="mt-4 text-lg text-gray-600 dark:text-gray-300">{t.excerpt}</p>

          <Link href="/signup" className="mt-8 inline-block rounded-lg bg-navy px-8 py-3.5 font-semibold text-white hover:bg-navy-light dark:bg-slate dark:hover:bg-slate-light">
            Generate This Template with AI
          </Link>
        </div>
      </section>

      <section className="bg-warm py-16 dark:bg-navy-dark/50">
        <div className="mx-auto max-w-3xl px-6 space-y-10">
          {t.sections.map((s, i) => (
            <div key={i}>
              <h2 className="font-display text-xl font-bold text-navy dark:text-white">{s.heading}</h2>
              <p className="mt-3 text-gray-600 leading-relaxed dark:text-gray-300">{s.content}</p>
              {s.items && s.items.length > 0 && (
                <ul className="mt-4 space-y-2">
                  {s.items.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-300">
                      <svg className="mt-0.5 h-4 w-4 shrink-0 text-green" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" /></svg>
                      {item}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </section>

      {t.faqs.length > 0 && (
        <section className="bg-white py-16 dark:bg-navy-dark">
          <div className="mx-auto max-w-3xl px-6">
            <h2 className="mb-6 font-display text-xl font-bold text-navy dark:text-white">Frequently Asked Questions</h2>
            <div className="space-y-4">
              {t.faqs.map((faq) => (
                <details key={faq.question} className="group rounded-lg border border-border-light bg-warm p-4 dark:border-border-dark dark:bg-surface-dark">
                  <summary className="cursor-pointer font-medium text-navy dark:text-white">{faq.question}</summary>
                  <p className="mt-3 text-sm text-gray-600 dark:text-gray-300">{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      )}

      {related.length > 0 && (
        <section className="bg-warm py-12 dark:bg-navy-dark/50">
          <div className="mx-auto max-w-3xl px-6">
            <h2 className="mb-4 text-lg font-bold text-navy dark:text-white">Related Templates</h2>
            <div className="grid gap-3 sm:grid-cols-2">
              {related.map((r) => (
                <Link key={r.slug} href={`/templates/${r.slug}`} className="rounded-lg border border-border-light bg-white p-4 text-sm font-medium text-slate hover:shadow-sm dark:border-border-dark dark:bg-surface-dark dark:text-slate-light">
                  {r.title}
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <ServiceUpsell
        headline="Beyond Templates"
        subheadline="Let AI generate custom, compliance-mapped content — not just fill-in-the-blank."
        services={[
          { name: "Proposal Draft", price: "$2", desc: "AI generates a full proposal from your RFP — not a template.", href: "/signup" },
          { name: "Past Performance Writer", price: "$5", desc: "Custom narratives, not generic templates, for each contract.", href: "/services/past-performance-writer" },
          { name: "Boilerplate Library", price: "$9/mo", desc: "500+ pre-written sections you can customize and reuse.", href: "/services/boilerplate-library" },
        ]}
      />

      <section className="bg-navy py-12 dark:bg-navy-light/20">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <h2 className="font-display text-2xl font-bold text-white">Generate This Proposal Now</h2>
          <p className="mt-3 text-gray-300">Upload your RFP and get a draft based on this template in minutes.</p>
          <Link href="/signup" className="mt-6 inline-block rounded-lg bg-white px-8 py-3.5 font-semibold text-navy transition hover:bg-gray-100">Get Started Free</Link>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: t.faqs.map((faq) => ({
              "@type": "Question",
              name: faq.question,
              acceptedAnswer: { "@type": "Answer", text: faq.answer },
            })),
          }),
        }}
      />
    </>
  );
}
