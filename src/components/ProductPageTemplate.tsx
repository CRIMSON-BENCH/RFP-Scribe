import type { ReactNode } from "react";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { productLd, faqLd, breadcrumbLd } from "@/lib/seo";
import { RIDER_SHORT } from "@/lib/app";

/**
 * The canonical "every product page" template (BUILD-SPEC §3.7): who-it's-for,
 * what's-inside, outcomes, sample/preview, FAQ, related, JSON-LD. Reused by the
 * /templates pages and the catalog (Products lane) so no page is thin.
 */
export interface ProductSection {
  heading: string;
  content: string;
  items?: string[];
}
export interface ProductPageData {
  kind: string;
  category: string;
  title: string;
  excerpt: string;
  whoFor: string;
  readTime?: string;
  sections: ProductSection[];
  outcomes?: string[];
  sample?: string;
  faqs: { question: string; answer: string }[];
  related: { title: string; href: string }[];
  breadcrumb: { name: string; url: string }[];
  priceUsd?: string;
  url: string;
  cta: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
  /** Monetization cards (e.g. the catalog item's 8 revenue hooks). */
  upsells?: { title: string; desc?: string; href: string; badge?: string }[];
  /** Commercial-use license notice for downloadable template products. */
  license?: { summary: string; href: string };
}

export default function ProductPageTemplate({
  data,
  downloadSlot,
  extraSection,
}: {
  data: ProductPageData;
  downloadSlot?: ReactNode;
  extraSection?: ReactNode;
}) {
  return (
    <>
      <JsonLd
        data={[
          productLd({
            name: data.title,
            description: data.excerpt,
            url: data.url,
            priceUsd: data.priceUsd,
            brand: "RFPScribe",
          }),
          faqLd(data.faqs),
          breadcrumbLd(data.breadcrumb),
        ]}
      />

      <section className="bg-white py-14 dark:bg-navy-dark">
        <div className="mx-auto max-w-3xl px-6">
          <nav className="mb-6 text-sm text-gray-400" aria-label="Breadcrumb">
            {data.breadcrumb.map((b, i) => (
              <span key={b.url}>
                {i > 0 && " / "}
                {i < data.breadcrumb.length - 1 ? (
                  <Link href={b.url} className="hover:text-navy dark:hover:text-white">{b.name}</Link>
                ) : (
                  <span className="text-navy dark:text-white">{b.name}</span>
                )}
              </span>
            ))}
          </nav>

          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-full bg-sky px-3 py-1 text-xs font-semibold text-slate dark:bg-sky-dark dark:text-slate-light">{data.kind}</span>
            <span className="rounded-full border border-border-light px-3 py-1 text-xs font-medium text-gray-500 dark:border-border-dark dark:text-gray-400">{data.category}</span>
            {data.readTime && <span className="text-xs text-gray-400">{data.readTime}</span>}
          </div>

          <h1 className="mt-4 font-display text-3xl font-bold text-navy md:text-4xl dark:text-white">{data.title}</h1>
          <p className="mt-3 text-sm font-medium text-slate dark:text-slate-light">Who it&rsquo;s for: {data.whoFor}</p>
          <p className="mt-4 text-lg text-gray-600 dark:text-gray-300">{data.excerpt}</p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link href={data.cta.href} className="rounded-lg bg-navy px-7 py-3.5 font-semibold text-white hover:bg-navy-light dark:bg-slate dark:hover:bg-slate-light">
              {data.cta.label}
            </Link>
            {data.secondaryCta && (
              <Link href={data.secondaryCta.href} className="rounded-lg border border-border-light px-7 py-3.5 font-semibold text-navy hover:bg-warm dark:border-border-dark dark:text-white dark:hover:bg-surface-dark">
                {data.secondaryCta.label}
              </Link>
            )}
          </div>

          {downloadSlot && <div className="mt-8">{downloadSlot}</div>}
        </div>
      </section>

      <section className="bg-warm py-14 dark:bg-navy-dark/50">
        <div className="mx-auto max-w-3xl space-y-10 px-6">
          <h2 className="font-display text-2xl font-bold text-navy dark:text-white">What&rsquo;s inside</h2>
          {data.sections.map((s, i) => (
            <div key={i}>
              <h3 className="font-display text-xl font-semibold text-navy dark:text-white">{s.heading}</h3>
              <p className="mt-3 leading-relaxed text-gray-600 dark:text-gray-300">{s.content}</p>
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

      {extraSection}

      {data.outcomes && data.outcomes.length > 0 && (
        <section className="bg-white py-14 dark:bg-navy-dark">
          <div className="mx-auto max-w-3xl px-6">
            <h2 className="font-display text-2xl font-bold text-navy dark:text-white">Outcomes</h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {data.outcomes.map((o) => (
                <li key={o} className="rounded-lg border border-border-light bg-warm p-4 text-sm text-gray-700 dark:border-border-dark dark:bg-surface-dark dark:text-gray-300">{o}</li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {data.upsells && data.upsells.length > 0 && (
        <section className="bg-white py-14 dark:bg-navy-dark">
          <div className="mx-auto max-w-3xl px-6">
            <h2 className="font-display text-2xl font-bold text-navy dark:text-white">Go further</h2>
            <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
              The template is free. These add the AI, the bundle, and the done-for-you help that win the bid.
            </p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {data.upsells.map((u) => (
                <Link
                  key={u.title}
                  href={u.href}
                  className="group rounded-lg border border-border-light bg-warm p-4 transition hover:border-slate hover:shadow-sm dark:border-border-dark dark:bg-surface-dark"
                >
                  {u.badge && (
                    <span className="inline-block rounded-full bg-sky px-2 py-0.5 text-[10px] font-semibold text-slate dark:bg-sky-dark dark:text-slate-light">
                      {u.badge}
                    </span>
                  )}
                  <p className="mt-1 text-sm font-semibold text-navy group-hover:text-slate dark:text-white dark:group-hover:text-slate-light">
                    {u.title}
                  </p>
                  {u.desc && <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">{u.desc}</p>}
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {data.sample && (
        <section className="bg-warm py-14 dark:bg-navy-dark/50">
          <div className="mx-auto max-w-3xl px-6">
            <h2 className="font-display text-2xl font-bold text-navy dark:text-white">Sample preview</h2>
            <pre className="mt-4 overflow-x-auto whitespace-pre-wrap rounded-xl border border-border-light bg-white p-5 text-sm leading-relaxed text-gray-700 dark:border-border-dark dark:bg-surface-dark dark:text-gray-300">{data.sample}</pre>
          </div>
        </section>
      )}

      {data.faqs.length > 0 && (
        <section className="bg-white py-14 dark:bg-navy-dark">
          <div className="mx-auto max-w-3xl px-6">
            <h2 className="mb-6 font-display text-2xl font-bold text-navy dark:text-white">Frequently asked questions</h2>
            <div className="space-y-4">
              {data.faqs.map((faq) => (
                <details key={faq.question} className="group rounded-lg border border-border-light bg-warm p-4 dark:border-border-dark dark:bg-surface-dark">
                  <summary className="cursor-pointer font-medium text-navy dark:text-white">{faq.question}</summary>
                  <p className="mt-3 text-sm text-gray-600 dark:text-gray-300">{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      )}

      {data.related.length > 0 && (
        <section className="bg-warm py-12 dark:bg-navy-dark/50">
          <div className="mx-auto max-w-3xl px-6">
            <h2 className="mb-4 text-lg font-bold text-navy dark:text-white">Related</h2>
            <div className="grid gap-3 sm:grid-cols-2">
              {data.related.map((r) => (
                <Link key={r.href} href={r.href} className="rounded-lg border border-border-light bg-white p-4 text-sm font-medium text-slate hover:shadow-sm dark:border-border-dark dark:bg-surface-dark dark:text-slate-light">
                  {r.title}
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="bg-navy py-12 dark:bg-navy-light/20">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <h2 className="font-display text-2xl font-bold text-white">{data.cta.label}</h2>
          <p className="mt-3 text-gray-300">Draft it, check it against the requirements, and win — all in RFPScribe.</p>
          <Link href={data.cta.href} className="mt-6 inline-block rounded-lg bg-white px-8 py-3.5 font-semibold text-navy transition hover:bg-gray-100">
            {data.cta.label}
          </Link>
          {data.license && (
            <p className="mx-auto mt-6 max-w-2xl text-xs text-gray-400">
              {data.license.summary}{" "}
              <Link href={data.license.href} className="text-gray-300 underline hover:text-white">
                See the License
              </Link>
              .
            </p>
          )}
          <p className="mx-auto mt-8 max-w-2xl text-xs leading-relaxed text-gray-400">{RIDER_SHORT}</p>
        </div>
      </section>
    </>
  );
}
