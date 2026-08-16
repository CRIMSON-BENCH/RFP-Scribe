import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Pricing — Your First Draft Is Free",
  description:
    "Search live federal RFPs free. First proposal free, then $2/draft or subscribe from $19/mo. 30+ AI services for government contractors. No card required to start.",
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
    features: ["10 proposals / month", "1 Company Brain profile", "5 bid scores / month", "1 compliance matrix / month", "3 saved alerts", "Standard support"],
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
    features: ["Unlimited proposals", "2 Company Brain profiles", "10 bid scores / month", "3 compliance matrices / month", "10 saved alerts", "Priority generation queue", "Boilerplate library access", "Email support"],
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
    features: ["Unlimited proposals", "5 Company Brain profiles", "Unlimited bid scores", "Unlimited compliance matrices", "Unlimited saved alerts", "3 team seats included", "10 branded reports / month", "Pipeline value dashboard", "Priority queue + support"],
    cta: "Start Agency",
    href: "/signup?plan=agency",
    popular: false,
  },
];

const addOnCategories = [
  {
    title: "AI Document Services",
    subtitle: "Generate proposal-ready documents in minutes, not days.",
    items: [
      { name: "Past Performance Writer", price: "$5", unit: "each", desc: "CPARS-ready past performance narratives from bullet points", href: "/services/past-performance-writer" },
      { name: "Capability Statement", price: "$10", unit: "each", desc: "Professional, formatted PDF capability statements", href: "/services/capability-statement-generator" },
      { name: "RFP Plain-English Summary", price: "$3", unit: "per RFP", desc: "Dense RFP → 2-page actionable checklist", href: "/services/rfp-plain-english-summary" },
      { name: "Pricing Volume Builder", price: "$10", unit: "per volume", desc: "Compliant B-1/B-2 pricing tables with labor categories", href: "/services/pricing-volume-builder" },
      { name: "Oral Presentation Script", price: "$25", unit: "each", desc: "Timed oral presentation with speaker notes from your proposal", href: "/services/oral-presentation-script" },
      { name: "Q&A Response Generator", price: "$2", unit: "each", desc: "Draft answers to RFP amendment questions", href: "/services/qa-response-generator" },
      { name: "Contract Mod Writer", price: "$10", unit: "each", desc: "Mod requests, REAs, and change order justifications", href: "/services/contract-modification-writer" },
      { name: "Resume Formatter", price: "$3", unit: "per resume", desc: "Reformat resumes to agency specs (SF-330, Section H)", href: "/services/resume-formatter" },
      { name: "Cost Volume Calculator", price: "$15", unit: "per volume", desc: "Wrap rates, indirect rates, fully-loaded labor costs", href: "/services/cost-volume-calculator" },
      { name: "Tech Volume Outline", price: "$5", unit: "each", desc: "Section-by-section outline with page allocations", href: "/services/technical-volume-outline" },
    ],
  },
  {
    title: "Intelligence & Analytics",
    subtitle: "Know who you're competing against and when contracts recompete.",
    items: [
      { name: "Incumbent Tracker", price: "$29", unit: "/mo", desc: "Track current contract holders and recompete dates", href: "/services/incumbent-tracker" },
      { name: "Solicitation Monitor", price: "$12", unit: "/mo", desc: "Amendments, Q&A postings, and due date changes", href: "/services/solicitation-monitor" },
      { name: "Competitive Intel Report", price: "$20", unit: "per report", desc: "Who bids on your contracts and their win rates", href: "/services/competitive-intelligence" },
      { name: "Procurement Calendar", price: "$29", unit: "/year", desc: "Agency-specific forecasted procurement timelines", href: "/services/procurement-calendar" },
      { name: "Win/Loss Analysis", price: "$15", unit: "per report", desc: "AI analysis of debrief notes + your proposal", href: "/services/win-loss-analysis" },
    ],
  },
  {
    title: "Evaluation & Scoring",
    subtitle: "Test your proposal before the evaluators do.",
    items: [
      { name: "Source Selection Simulator", price: "$8", unit: "per sim", desc: "Simulate evaluator scoring against stated criteria", href: "/services/source-selection-simulator" },
      { name: "Compliance & Readability Scan", price: "$2", unit: "per scan", desc: "Readability grade, passive voice %, compliance check", href: "/services/compliance-readability-scan" },
      { name: "Price-to-Win Estimator", price: "$12", unit: "per estimate", desc: "Competitive price range from historical FPDS data", href: "/services/price-to-win-estimator" },
    ],
  },
  {
    title: "Team & Collaboration",
    subtitle: "Scale your proposal operation without scaling your headcount.",
    items: [
      { name: "Additional Team Seats", price: "$15", unit: "/seat/mo", desc: "Add BD managers, writers, and reviewers", href: "/services/team-seats" },
      { name: "Priority Processing", price: "$5", unit: "per use", desc: "Skip the queue — drafts in under 2 minutes", href: "/services/priority-processing" },
      { name: "Proposal Review Marketplace", price: "20%", unit: "commission", desc: "Connect with vetted human reviewers (former COs, APMP-certified)", href: "/services/proposal-review-marketplace" },
    ],
  },
  {
    title: "Training & Certification",
    subtitle: "Learn to win — from first bid to agency-level pipeline management.",
    items: [
      { name: "GovCon Masterclass", price: "$99–$299", unit: "per course", desc: "Video courses from basics to expert-level strategy", href: "/services/govcon-masterclass" },
      { name: "Live Webinar Series", price: "$19", unit: "/mo", desc: "Monthly sessions with GovCon experts + Q&A", href: "/services/live-webinars" },
      { name: "Proposal Writing Certification", price: "$199", unit: "one-time", desc: "Complete track → badge for LinkedIn and cap statements", href: "/services/proposal-writing-certification" },
    ],
  },
  {
    title: "Premium Data",
    subtitle: "The data that separates guessing from knowing.",
    items: [
      { name: "Boilerplate Library", price: "$9", unit: "/mo", desc: "500+ curated reusable proposal sections by NAICS", href: "/services/boilerplate-library" },
      { name: "Evaluation Criteria Database", price: "$19", unit: "/mo", desc: "How each agency actually scores proposals", href: "/services/evaluation-criteria-database" },
      { name: "Wage Determination Lookup", price: "$7", unit: "/mo", desc: "Auto-pull SCA and Davis-Bacon rates by location", href: "/services/wage-determination-lookup" },
    ],
  },
];

const enterprisePlans = [
  {
    name: "White-Label Platform",
    price: "$499",
    period: "/mo",
    desc: "Rebrand RFP Scribe as your own tool. For PTACs, consultancies, and BD firms.",
    features: ["Your logo and domain", "Custom branding", "Client management dashboard", "All AI services included", "Dedicated support"],
    href: "/services/white-label-platform",
  },
  {
    name: "PTAC/SBDC Partnership",
    price: "$99",
    period: "/mo per center",
    desc: "Institutional licenses for counseling centers. Unlimited drafts for your clients.",
    features: ["Unlimited client drafts", "Counselor dashboard", "Client progress tracking", "Co-branded experience", "Quarterly business reviews"],
    href: "/services/ptac-partnership",
  },
  {
    name: "Bulk Credit Packs",
    price: "From $75",
    period: "",
    desc: "Buy drafts in bulk and save up to 37%. Never worry about per-use costs.",
    features: ["50 drafts — $75 (25% off)", "100 drafts — $125 (37% off)", "250 drafts — $250 (50% off)", "Credits never expire", "Share across team"],
    href: "/signup",
  },
];

const faqs = [
  { q: "Is the first draft really free?", a: "Yes. Sign up, search SAM.gov, and generate one complete proposal draft — Executive Summary, Technical Approach, Past Performance, and more. No credit card, no catch." },
  { q: "Why is it only $2 per draft?", a: "We want you to try it on real RFPs without hesitating. At $2, just use it. If you're doing more than a few a month, Solo ($19/mo for 10) is the obvious upgrade." },
  { q: "What counts as a proposal generation?", a: "One full draft from a SAM.gov opportunity or uploaded RFP, including Executive Summary, Technical Approach, Past Performance, Management Plan, and Price Volume sections." },
  { q: "Can I change plans later?", a: "Yes — upgrade or downgrade anytime. Monthly plans switch on the next billing cycle. You can always go back to pay-per-draft." },
  { q: "Do you offer non-profit or education discounts?", a: "Yes. Registered 501(c)(3) non-profits and accredited universities get 30% off Pro and Agency plans." },
  { q: "What happens to my Company Brain if I cancel?", a: "You keep full export access for 90 days. We never sell or train third-party models on your data." },
  { q: "Can I use add-on services without a subscription?", a: "Yes. Every AI document service, evaluation tool, and intelligence report is available as a one-time purchase. No subscription required — just sign up and pay per use." },
  { q: "How do Bulk Credit Packs work?", a: "Buy 50, 100, or 250 draft credits at a discount. Credits never expire and can be shared across your team. Use them for proposals, past performance narratives, or any AI document service." },
  { q: "What is the Proposal Review Marketplace?", a: "It connects you with vetted human reviewers — former Contracting Officers, APMP-certified professionals, and subject-matter experts. You pay the reviewer directly; RFP Scribe takes a 20% platform fee." },
  { q: "How does Priority Processing work?", a: "Pay $5 per use or $29/mo for unlimited. Your AI generations skip the standard queue and complete in under 2 minutes. Available for all document types." },
];

export default function PricingPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-white py-16 dark:bg-navy-dark">
        <div className="mx-auto max-w-7xl px-6 text-center">
          <h1 className="font-display text-4xl font-bold text-navy md:text-5xl dark:text-white">
            Your first draft is free.
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-600 dark:text-gray-300">
            Sign up and generate one full proposal — on the house.
            After that, pay <strong className="text-navy dark:text-white">$2 per draft</strong> or subscribe from $19/mo.
            Plus 30+ AI services to win more contracts.
          </p>
        </div>
      </section>

      {/* Main Plans */}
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

      {/* Add-On Services */}
      <section className="bg-white py-20 dark:bg-navy-dark">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center">
            <h2 className="font-display text-3xl font-bold text-navy md:text-4xl dark:text-white">
              Add-On Services
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-gray-600 dark:text-gray-300">
              Available to everyone — no subscription required. Buy what you need, when you need it.
            </p>
          </div>

          <div className="mt-16 space-y-16">
            {addOnCategories.map((cat) => (
              <div key={cat.title}>
                <h3 className="font-display text-xl font-bold text-navy dark:text-white">{cat.title}</h3>
                <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">{cat.subtitle}</p>
                <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                  {cat.items.map((item) => (
                    <Link
                      key={item.name}
                      href={item.href}
                      className="group flex flex-col rounded-xl border border-border-light bg-warm p-5 transition hover:border-slate hover:shadow-md dark:border-border-dark dark:bg-surface-dark dark:hover:border-slate-light"
                    >
                      <div className="flex items-start justify-between">
                        <h4 className="text-sm font-bold text-navy group-hover:text-slate dark:text-white">{item.name}</h4>
                        <span className="ml-2 shrink-0 rounded-full bg-navy px-2.5 py-0.5 text-xs font-bold text-white dark:bg-slate">
                          {item.price}
                        </span>
                      </div>
                      <span className="mt-0.5 text-xs text-gray-400">{item.unit}</span>
                      <p className="mt-2 flex-1 text-xs text-gray-500 dark:text-gray-400">{item.desc}</p>
                      <span className="mt-3 text-xs font-semibold text-slate dark:text-slate-light">Learn more &rarr;</span>
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Enterprise */}
      <section className="bg-warm py-20 dark:bg-navy-dark/50">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center">
            <h2 className="font-display text-3xl font-bold text-navy md:text-4xl dark:text-white">
              Enterprise & Volume
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-gray-600 dark:text-gray-300">
              For organizations that need scale, white-labeling, or institutional licensing.
            </p>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {enterprisePlans.map((plan) => (
              <div key={plan.name} className="flex flex-col rounded-xl border border-border-light bg-white p-6 dark:border-border-dark dark:bg-surface-dark">
                <h3 className="text-lg font-bold text-navy dark:text-white">{plan.name}</h3>
                <div className="mt-3 flex items-baseline">
                  <span className="text-3xl font-bold text-navy dark:text-white">{plan.price}</span>
                  <span className="ml-1 text-sm text-gray-500">{plan.period}</span>
                </div>
                <p className="mt-3 text-sm text-gray-600 dark:text-gray-300">{plan.desc}</p>
                <ul className="mt-6 flex-1 space-y-2">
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
                  className="mt-6 block rounded-lg border border-border-light py-3 text-center text-sm font-semibold text-navy hover:bg-gray-50 dark:border-border-dark dark:text-white dark:hover:bg-navy-light/30"
                >
                  Get started
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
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

      {/* Bottom CTA */}
      <section className="bg-navy py-12 dark:bg-navy-light/20">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <h2 className="font-display text-2xl font-bold text-white">Ready to win more contracts?</h2>
          <p className="mt-3 text-gray-300">Start with a free draft, add services as you grow.</p>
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
              name: faq.q,
              acceptedAnswer: { "@type": "Answer", text: faq.a },
            })),
          }),
        }}
      />
    </>
  );
}
