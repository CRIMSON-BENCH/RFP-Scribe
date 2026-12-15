import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { faqLd } from "@/lib/seo";
import PricingTable, { type PlanView } from "@/components/PricingTable";
import TokenPacks, { type PackView } from "@/components/TokenPacks";
import { MobileTokenStoreRfp } from "@/components/MobileTokenStoreRfp";
import { PLANS, TOKEN_PACKS, BUNDLES, DFY_PACKAGES, MATCH_PLANS, dollars, yearlyPerMonth } from "@/lib/stripe";
import { RIDER_SHORT, APP_NAME } from "@/lib/app";
import { acknowledgementText } from "@crimson-bench/core/legal";

export const metadata: Metadata = {
  title: "Pricing — Plans & Tokens",
  description:
    "Free to search opportunities and preview every tool. Plans from $29/mo (−20% yearly). AI runs on prepaid tokens — buy a pack, spend it on any tool. Free tools never use tokens.",
};

const FAQS = [
  {
    question: "How does billing work — plans vs tokens?",
    answer:
      "Plans unlock features and seats; the AI tools themselves run on prepaid tokens. Buy a token pack (or get an allotment with your plan) and spend it on any AI tool across RFPScribe. Free search, templates, and tool previews never use tokens.",
  },
  {
    question: "Is there a free plan?",
    answer:
      "Yes. Free includes opportunity search, templates, the glossary and FAR reference, and a no-AI preview of every tool. You add tokens only when you want to run the full AI pass.",
  },
  {
    question: "What does yearly billing save?",
    answer: "Yearly plans are billed once a year at a 20% discount versus paying monthly.",
  },
  {
    question: "Can I cancel anytime?",
    answer:
      "Yes. Subscriptions renew automatically and you can cancel at any time; access continues to the end of the paid period. Spent tokens are non-refundable.",
  },
];

export default function PricingPage() {
  const plans: PlanView[] = PLANS.map((p) => ({
    id: p.id,
    name: p.name,
    blurb: p.blurb,
    features: p.features,
    cta: p.cta,
    highlight: p.highlight,
    priceMonthly: p.monthlyCents === 0 ? "$0" : p.monthlyCents < 0 ? "Custom" : dollars(p.monthlyCents),
    priceYearly: p.monthlyCents === 0 ? "$0" : p.monthlyCents < 0 ? "Custom" : yearlyPerMonth(p.monthlyCents),
    isFree: p.monthlyCents === 0,
    isEnterprise: p.monthlyCents < 0,
  }));

  const packs: PackView[] = TOKEN_PACKS.map((t) => ({
    id: t.id,
    name: t.name,
    tokens: t.tokens,
    price: dollars(t.priceCents),
    blurb: t.blurb,
  }));

  // Per-purchase clickwrap copy, shown at the point of purchase; the checkout
  // route records the matching ConsentRecord to public.legal_consents.
  const purchaseAck = acknowledgementText({ appName: APP_NAME, context: "purchase" });

  return (
    <>
      <JsonLd data={faqLd(FAQS)} />
      {/* Capacitor iOS: real StoreKit 2 in-app purchases crediting the shared token
          wallet (same ledger as Stripe), rendered OUTSIDE the data-commerce web gate.
          On iOS → buy buttons; on web + Android → the fallback below. The fallback is
          the web/companion notice, which the free-companion CSS hides on web + Android
          (the full grid shows instead, unchanged) and shows on iOS only when IAP is
          unavailable. */}
      <MobileTokenStoreRfp
        fallback={
          <section data-companion-only className="mx-auto max-w-2xl px-6 py-24 text-center">
            <h1 className="font-display text-3xl font-bold text-navy dark:text-white">Plans &amp; tokens are managed on the web</h1>
            <p className="mx-auto mt-4 max-w-xl text-gray-600 dark:text-gray-300">
              RFPScribe is free on iPhone and iPad. To start a plan, buy a token pack, or change your
              subscription, open <strong className="text-navy dark:text-white">rfpscribe.com</strong> in your
              browser. Your balance and plan sync automatically &mdash; sign in here to put them to work.
            </p>
          </section>
        }
      />
      <section data-commerce className="mx-auto max-w-6xl px-6 py-16">
        <div className="text-center">
          <h1 className="font-display text-4xl font-bold text-navy dark:text-white">Simple pricing for winning work</h1>
          <p className="mx-auto mt-3 max-w-2xl text-gray-600 dark:text-gray-300">
            Start free. Upgrade for unlimited drafting and capture tools. AI runs on prepaid tokens, so you only pay for what you run — and free tools never spend them.
          </p>
        </div>

        <div className="mt-12">
          <PricingTable plans={plans} acknowledgement={purchaseAck} />
        </div>

        <div id="tokens" className="mt-20 scroll-mt-24">
          <div className="text-center">
            <h2 className="font-display text-3xl font-bold text-navy dark:text-white">Token packs</h2>
            <p className="mx-auto mt-3 max-w-2xl text-gray-600 dark:text-gray-300">
              One balance, every AI tool. Buy a pack and spend it on compliance checks, drafting, price-to-win, teaming, and red-team reviews. Tokens never expire.
            </p>
          </div>
          <div className="mt-10">
            <TokenPacks packs={packs} acknowledgement={purchaseAck} />
          </div>
        </div>

        <div id="bundles" className="mt-20 scroll-mt-24">
          <div className="text-center">
            <h2 className="font-display text-3xl font-bold text-navy dark:text-white">Template bundles</h2>
            <p className="mx-auto mt-3 max-w-2xl text-gray-600 dark:text-gray-300">
              Every one of the 260,970 templates is free with a free account. Bundles are the
              one-off on-ramp: grab a whole agency in one download, or unlock the entire catalog.
            </p>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {BUNDLES.map((b) => (
              <div key={b.id} className="rounded-xl border border-border-light bg-white p-6 dark:border-border-dark dark:bg-surface-dark">
                <div className="flex items-baseline justify-between">
                  <h3 className="font-display text-lg font-bold text-navy dark:text-white">{b.name}</h3>
                  <span className="font-display text-2xl font-bold text-navy dark:text-white">{dollars(b.priceCents)}</span>
                </div>
                <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">{b.blurb}</p>
                <Link href="/signup" className="mt-5 inline-block rounded-lg bg-navy px-5 py-2.5 text-sm font-semibold text-white hover:bg-navy-light dark:bg-slate dark:hover:bg-slate-light">
                  Get {b.name.toLowerCase()}
                </Link>
              </div>
            ))}
          </div>
        </div>

        <div id="match" className="mt-20 scroll-mt-24">
          <div className="text-center">
            <h2 className="font-display text-3xl font-bold text-navy dark:text-white">Funder Match</h2>
            <p className="mx-auto mt-3 max-w-2xl text-gray-600 dark:text-gray-300">
              The subscription that replaces the listing sites. Your profile in, ranked grants and
              RFPs out — scored on fit across SAM.gov and Grants.gov, with eligibility checks and an
              auto-drafted first response. A fraction of what Instrumentl charges.
            </p>
          </div>
          <div className="mx-auto mt-10 grid max-w-3xl gap-5 md:grid-cols-2">
            {MATCH_PLANS.map((m) => (
              <div key={m.id} className="rounded-xl border border-border-light bg-white p-6 dark:border-border-dark dark:bg-surface-dark">
                <div className="flex items-baseline justify-between">
                  <h3 className="font-display text-lg font-bold text-navy dark:text-white">{m.name}</h3>
                  <span className="font-display text-2xl font-bold text-navy dark:text-white">{dollars(m.monthlyCents)}<span className="text-sm font-normal text-gray-400">/mo</span></span>
                </div>
                <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">{m.blurb}</p>
                <ul className="mt-4 space-y-2">
                  {m.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-300">
                      <svg className="mt-0.5 h-4 w-4 shrink-0 text-green" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" /></svg>
                      {feat}
                    </li>
                  ))}
                </ul>
                <Link href="/signup" className="mt-5 inline-block rounded-lg bg-navy px-5 py-2.5 text-sm font-semibold text-white hover:bg-navy-light dark:bg-slate dark:hover:bg-slate-light">
                  Start {m.name}
                </Link>
              </div>
            ))}
          </div>
        </div>

        <div id="dfy" className="mt-20 scroll-mt-24">
          <div className="text-center">
            <h2 className="font-display text-3xl font-bold text-navy dark:text-white">Done-for-you</h2>
            <p className="mx-auto mt-3 max-w-2xl text-gray-600 dark:text-gray-300">
              No time to write it? Our expert writers complete your response — fixed scope, fixed
              price, well below what proposal-writing firms charge.
            </p>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {DFY_PACKAGES.map((d) => (
              <div key={d.id} className="rounded-xl border border-border-light bg-white p-6 dark:border-border-dark dark:bg-surface-dark">
                <div className="flex items-baseline justify-between">
                  <h3 className="font-display text-lg font-bold text-navy dark:text-white">{d.name}</h3>
                  <span className="font-display text-xl font-bold text-navy dark:text-white">{dollars(d.priceCents)}</span>
                </div>
                <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">{d.blurb}</p>
                <p className="mt-3 text-xs text-gray-400">Turnaround: {d.turnaround}</p>
                <Link href="/signup" className="mt-5 inline-block rounded-lg border border-border-light px-5 py-2.5 text-sm font-semibold text-navy hover:bg-warm dark:border-border-dark dark:text-white dark:hover:bg-surface-dark">
                  Request this package
                </Link>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-20">
          <h2 className="font-display text-3xl font-bold text-navy dark:text-white">Questions</h2>
          <div className="mt-6 space-y-4">
            {FAQS.map((f) => (
              <details key={f.question} className="group rounded-lg border border-border-light bg-white p-4 dark:border-border-dark dark:bg-surface-dark">
                <summary className="cursor-pointer font-medium text-navy dark:text-white">{f.question}</summary>
                <p className="mt-3 text-sm text-gray-600 dark:text-gray-300">{f.answer}</p>
              </details>
            ))}
          </div>
        </div>

        <p className="mt-12 text-center text-xs leading-relaxed text-gray-400">{RIDER_SHORT}</p>
      </section>
    </>
  );
}
