import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import { faqLd } from "@/lib/seo";
import PricingTable, { type PlanView } from "@/components/PricingTable";
import TokenPacks, { type PackView } from "@/components/TokenPacks";
import { PLANS, TOKEN_PACKS, dollars, yearlyPerMonth } from "@/lib/stripe";
import { RIDER_SHORT } from "@/lib/app";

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

  return (
    <>
      <JsonLd data={faqLd(FAQS)} />
      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="text-center">
          <h1 className="font-display text-4xl font-bold text-navy dark:text-white">Simple pricing for winning work</h1>
          <p className="mx-auto mt-3 max-w-2xl text-gray-600 dark:text-gray-300">
            Start free. Upgrade for unlimited drafting and capture tools. AI runs on prepaid tokens, so you only pay for what you run — and free tools never spend them.
          </p>
        </div>

        <div className="mt-12">
          <PricingTable plans={plans} />
        </div>

        <div id="tokens" className="mt-20 scroll-mt-24">
          <div className="text-center">
            <h2 className="font-display text-3xl font-bold text-navy dark:text-white">Token packs</h2>
            <p className="mx-auto mt-3 max-w-2xl text-gray-600 dark:text-gray-300">
              One balance, every AI tool. Buy a pack and spend it on compliance checks, drafting, price-to-win, teaming, and red-team reviews. Tokens never expire.
            </p>
          </div>
          <div className="mt-10">
            <TokenPacks packs={packs} />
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
