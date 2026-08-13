import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Pricing — Your First Draft Is Free",
  description:
    "Search live federal RFPs free. First proposal free, then $2/draft or subscribe from $19/mo. No card required to start.",
};

const plans = [
  {
    name: "Free Trial",
    price: "$0",
    period: "",
    subtitle: "Your first draft is on us.",
    desc: "Sign up, search RFPs, and generate one full proposal draft — completely free. See it before you spend a cent.",
    features: ["1 free proposal draft", "Match-score before you draft", "Word & PDF export", "Full SAM.gov search access", "No credit card required"],
    cta: "Get your free draft",
    href: "/signup",
    popular: false,
  },
  {
    name: "Pay-Per-Draft",
    price: "$2",
    period: "/draft",
    subtitle: "No subscription. Just win.",
    desc: "Need another draft? Two bucks. No commitment, no card stored between uses.",
    features: ["1 complete proposal draft", "Match-score before you pay", "Word & PDF export", "Search & start before paying", "No recurring charges"],
    cta: "Buy a draft — $2",
    href: "/signup",
    popular: false,
  },
  {
    name: "Solo",
    price: "$19",
    period: "/mo",
    subtitle: "For freelance grant writers",
    desc: "Cheaper than 10 pay-per-drafts. One Brain, all your proposals.",
    features: ["10 proposals / month", "1 Company Brain profile", "Word & PDF export", "Match-score on every RFP", "Standard support"],
    cta: "Start Solo",
    href: "/signup?plan=solo",
    popular: false,
  },
  {
    name: "Pro",
    price: "$49",
    period: "/mo",
    subtitle: "For full-time consultants",
    desc: "Unlimited drafts, custom voice, and everything serious bidders need.",
    features: ["Unlimited proposals", "2 Company Brain profiles", "Custom AI tone of voice", "Priority generation queue", "Snippets library", "Email support"],
    cta: "Start Pro",
    href: "/signup?plan=pro",
    popular: true,
  },
  {
    name: "Agency",
    price: "$149",
    period: "/mo",
    subtitle: "For boutique agencies & non-profits",
    desc: "Run a full proposal pipeline across multiple clients.",
    features: ["Unlimited proposals", "5 Company Brain profiles", "Multi-client switching", "Pipeline value dashboard", "Priority queue + support", "Reviewer rubric scoring"],
    cta: "Start Agency",
    href: "/signup?plan=agency",
    popular: false,
  },
];

const faqs = [
  { q: "Is the first draft really free?", a: "Yes. Sign up, search SAM.gov, and generate one complete proposal draft — Executive Summary, Technical Approach, Past Performance, and more. No credit card, no catch." },
  { q: "Why is it only $2 per draft?", a: "We want you to try it on real RFPs without hesitating. At $2, just use it. If you're doing more than a few a month, Solo ($19/mo for 10) is the obvious upgrade." },
  { q: "What counts as a proposal generation?", a: "One full draft from a SAM.gov opportunity or uploaded RFP, including Executive Summary, Technical Approach, Past Performance, Management Plan, and Price Volume sections." },
  { q: "Can I change plans later?", a: "Yes — upgrade or downgrade anytime. Monthly plans switch on the next billing cycle. You can always go back to pay-per-draft." },
  { q: "Do you offer non-profit or education discounts?", a: "Yes. Registered 501(c)(3) non-profits and accredited universities get 30% off Pro and Agency plans." },
  { q: "What happens to my Company Brain if I cancel?", a: "You keep full export access for 90 days. We never sell or train third-party models on your data." },
];

export default function PricingPage() {
  return (
    <>
      <section className="bg-white py-16 dark:bg-navy-dark">
        <div className="mx-auto max-w-7xl px-6 text-center">
          <h1 className="font-display text-4xl font-bold text-navy md:text-5xl dark:text-white">
            Your first draft is free.
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-600 dark:text-gray-300">
            Sign up and generate one full proposal — on the house.
            After that, pay <strong className="text-navy dark:text-white">$2 per draft</strong> or subscribe from $19/mo.
          </p>
        </div>
      </section>

      <section className="bg-warm py-16 dark:bg-navy-dark/50">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {plans.map((plan) => (
              <div
                key={plan.name}
                className={`relative flex flex-col rounded-xl border bg-white p-6 dark:bg-surface-dark ${
                  plan.popular ? "border-slate shadow-lg ring-2 ring-slate dark:ring-slate-light" : "border-border-light dark:border-border-dark"
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-slate px-4 py-1 text-xs font-bold text-white">
                    Most popular
                  </div>
                )}
                <h2 className="text-lg font-bold text-navy dark:text-white">{plan.name}</h2>
                <p className="mt-1 text-xs text-gray-500">{plan.subtitle}</p>
                <div className="mt-4 flex items-baseline">
                  <span className="text-4xl font-bold text-navy dark:text-white">{plan.price}</span>
                  <span className="ml-1 text-sm text-gray-500">{plan.period}</span>
                </div>
                <p className="mt-3 text-sm text-gray-600 dark:text-gray-300">{plan.desc}</p>
                <ul className="mt-6 flex-1 space-y-3">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-300">
                      <svg className="mt-0.5 h-4 w-4 shrink-0 text-green" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                      </svg>
                      {f}
                    </li>
                  ))}
                </ul>
                <Link
                  href={plan.href}
                  className={`mt-6 block rounded-lg py-3 text-center text-sm font-semibold transition ${
                    plan.popular
                      ? "bg-navy text-white hover:bg-navy-light dark:bg-slate dark:hover:bg-slate-light"
                      : "border border-border-light text-navy hover:bg-gray-50 dark:border-border-dark dark:text-white dark:hover:bg-navy-light/30"
                  }`}
                >
                  {plan.cta}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16 dark:bg-navy-dark">
        <div className="mx-auto max-w-3xl px-6">
          <h2 className="text-center font-display text-3xl font-bold text-navy dark:text-white">
            Pricing questions, answered.
          </h2>
          <div className="mt-12 space-y-4">
            {faqs.map((faq) => (
              <details key={faq.q} className="group rounded-xl border border-border-light dark:border-border-dark">
                <summary className="cursor-pointer px-6 py-4 font-semibold text-navy dark:text-white">{faq.q}</summary>
                <p className="px-6 pb-4 text-sm text-gray-600 dark:text-gray-300">{faq.a}</p>
              </details>
            ))}
          </div>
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
              name: faq.q,
              acceptedAnswer: { "@type": "Answer", text: faq.a },
            })),
          }),
        }}
      />
    </>
  );
}
