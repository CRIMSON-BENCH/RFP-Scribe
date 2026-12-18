import Link from "next/link";
import { PLANS, dollars } from "@/lib/stripe";

const stats = [
  { label: "Active RFPs on SAM.gov", value: "50,000+" },
  { label: "Avg. draft time", value: "7 min" },
  { label: "Writers & BD teams", value: "500+" },
  { label: "Avg. rating", value: "4.9/5" },
];

const agencies = [
  "NASA", "Department of Defense", "DHS", "Veterans Affairs", "GSA",
  "HHS", "Department of Energy", "DOT", "Air Force", "Navy",
  "Army Corps of Engineers", "FEMA", "EPA", "USDA", "NIH",
  "CDC", "NOAA", "FAA", "DARPA", "NSF",
];

const features = [
  {
    icon: "search",
    title: "Live SAM.gov Discovery",
    desc: "Search 50,000+ active federal solicitations in real time. Filter by keyword, agency, NAICS code, and deadline.",
  },
  {
    icon: "score",
    title: "Match-Score Before You Bid",
    desc: "Every RFP gets a fit score against your Company Brain before you commit. Stop wasting hours on proposals you won't win.",
  },
  {
    icon: "brain",
    title: "Company Brain Memory",
    desc: "Store your corporate history, bios, case studies, and past performance. The AI retains context across every proposal.",
  },
  {
    icon: "format",
    title: "Hyper-Compliant Formatting",
    desc: "Automatically structures responses to match scoring rubrics, section requirements, and page limits.",
  },
  {
    icon: "profiles",
    title: "Multi-Client Profiles",
    desc: "Manage separate Company Brains for every client or division. Switch contexts instantly.",
  },
  {
    icon: "export",
    title: "Word & PDF Export",
    desc: "Download fully formatted documents ready for submission with your branding, headers, and appendices.",
  },
];

const testimonials = [
  {
    quote: "We went from spending 3 weeks on a proposal to submitting in 2 days. RFPScribe paid for itself on the first contract we won.",
    name: "Marcus T.",
    role: "BD Director, GovCon firm",
    result: "Won $4.2M DOD contract",
  },
  {
    quote: "The Company Brain feature is a game-changer. It remembers our past performance, our key personnel, everything. Each proposal gets better.",
    name: "Sarah K.",
    role: "Freelance Grant Writer",
    result: "12 proposals/month, 40% win rate",
  },
  {
    quote: "As a small business, we couldn't afford a full proposal team. RFPScribe levels the playing field against the big primes.",
    name: "James L.",
    role: "CEO, 8(a) certified firm",
    result: "Won first $1.8M federal contract",
  },
];

/**
 * Pricing cards render straight from the canonical tiers in lib/stripe.ts — the
 * single source of truth (Free / Starter $29 / Pro $79 / Team $199 / Agency
 * $399 / Enterprise). No prices are hardcoded here.
 */
const pricingPlans = PLANS.map((p) => ({
  name: p.name,
  price: p.monthlyCents === 0 ? "$0" : p.monthlyCents < 0 ? "Custom" : dollars(p.monthlyCents),
  period: p.monthlyCents > 0 ? "/mo" : "",
  subtitle: p.blurb,
  features: p.features,
  cta: p.cta,
  href: p.id === "free" ? "/signup" : "/pricing",
  popular: Boolean(p.highlight),
}));

const faqs = [
  {
    q: "Can I really start drafting before I pay?",
    a: "Yes. Search live SAM.gov RFPs, save one to your workspace, and see a match-score and outline — all free. You only pay when you want the full generated draft.",
  },
  {
    q: "How does pricing work?",
    a: "Start free — every tool has a no-AI preview, and SAM.gov search is open. When you're ready to run the full AI, pick a plan (Starter $29/mo through Agency $399/mo, Enterprise custom) or buy pay-as-you-go token packs from $9. Plans and packs both fund the metered AI tools.",
  },
  {
    q: "What counts as a proposal generation?",
    a: "One full draft from a SAM.gov opportunity or uploaded RFP, including Executive Summary, Technical Approach, Past Performance, Management Plan, and Price Volume sections.",
  },
  {
    q: "Do you offer non-profit or education discounts?",
    a: "Yes. Registered 501(c)(3) non-profits and accredited universities get 30% off Agency and Enterprise plans.",
  },
  {
    q: "What happens to my Company Brain if I cancel?",
    a: "You keep full export access for 90 days. We never sell or train third-party models on your data.",
  },
  {
    q: "Is my data secure?",
    a: "Yes. SOC 2 compliant hosting, encrypted at rest and in transit. Your proposals and Company Brain data are never used to train models.",
  },
];

function FeatureIcon({ type }: { type: string }) {
  const icons: Record<string, React.ReactNode> = {
    search: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
      </svg>
    ),
    score: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 0 1 3 19.875v-6.75ZM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V8.625ZM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V4.125Z" />
      </svg>
    ),
    brain: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09ZM18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 0 0-2.455 2.456ZM16.894 20.567 16.5 21.75l-.394-1.183a2.25 2.25 0 0 0-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 0 0 1.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 0 0 1.423 1.423l1.183.394-1.183.394a2.25 2.25 0 0 0-1.423 1.423Z" />
      </svg>
    ),
    format: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 0 0 2.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 0 0-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 0 0 .75-.75 2.25 2.25 0 0 0-.1-.664m-5.8 0A2.251 2.251 0 0 1 13.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25ZM6.75 12h.008v.008H6.75V12Zm0 3h.008v.008H6.75V15Zm0 3h.008v.008H6.75V18Z" />
      </svg>
    ),
    profiles: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 0 0 3.741-.479 3 3 0 0 0-4.682-2.72m.94 3.198.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0 1 12 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 0 1 6 18.719m12 0a5.971 5.971 0 0 0-.941-3.197m0 0A5.995 5.995 0 0 0 12 12.75a5.995 5.995 0 0 0-5.058 2.772m0 0a3 3 0 0 0-4.681 2.72 8.986 8.986 0 0 0 3.74.477m.94-3.197a5.971 5.971 0 0 0-.94 3.197M15 6.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm6 3a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Zm-13.5 0a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Z" />
      </svg>
    ),
    export: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5M16.5 12 12 16.5m0 0L7.5 12m4.5 4.5V3" />
      </svg>
    ),
  };
  return <>{icons[type]}</>;
}

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-white dark:bg-navy-dark">
        <div className="mx-auto max-w-7xl px-6 pb-20 pt-16 md:pb-28 md:pt-24">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-green/20 bg-green-bg px-4 py-1.5 text-sm font-medium text-green dark:border-green/30 dark:bg-green/10">
                <span className="h-2 w-2 rounded-full bg-green animate-pulse" />
                Live: 50,000+ federal RFPs on SAM.gov today
              </div>

              <h1 className="font-display text-4xl font-bold leading-tight tracking-tight text-navy md:text-5xl lg:text-6xl dark:text-white">
                Win More Government Contracts —{" "}
                <span className="text-slate">in Hours, Not Weeks.</span>
              </h1>

              <p className="mt-6 max-w-xl text-lg text-gray-600 dark:text-gray-300">
                Search live federal opportunities, score the fit against your Company Brain,
                and generate a hyper-compliant proposal draft —{" "}
                <strong className="text-navy dark:text-white">all before you pay a cent.</strong>
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/signup"
                  className="rounded-lg bg-navy px-8 py-3.5 text-center text-base font-semibold text-white shadow-lg transition hover:bg-navy-light hover:shadow-xl dark:bg-slate dark:hover:bg-slate-light"
                >
                  Start Free — No Card Required
                </Link>
                <Link
                  data-commerce
                  href="/pricing"
                  className="rounded-lg border border-border-light px-8 py-3.5 text-center text-base font-semibold text-navy transition hover:bg-gray-50 dark:border-border-dark dark:text-white dark:hover:bg-navy-light/30"
                >
                  See plans &amp; pricing &rarr;
                </Link>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-6 text-sm text-gray-500 dark:text-gray-400">
                {stats.map((stat) => (
                  <div key={stat.label} className="flex items-center gap-2">
                    <span className="font-semibold text-navy dark:text-white">{stat.value}</span>
                    <span>{stat.label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Product mockup */}
            <div className="relative">
              <div className="rounded-xl border border-border-light bg-white p-6 shadow-2xl dark:border-border-dark dark:bg-surface-dark">
                <div className="mb-4 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-green animate-pulse" />
                    <span className="text-xs font-semibold uppercase tracking-wider text-gray-400">Live SAM.gov Feed</span>
                  </div>
                  <span className="text-xs text-gray-400">Updated just now</span>
                </div>

                <div className="mb-4 grid grid-cols-3 gap-3">
                  <div className="rounded-lg bg-warm p-3 dark:bg-navy-light/30">
                    <div className="text-xs text-gray-400">Open today</div>
                    <div className="text-xl font-bold text-navy dark:text-white">1,284</div>
                  </div>
                  <div className="rounded-lg bg-warm p-3 dark:bg-navy-light/30">
                    <div className="text-xs text-gray-400">Scored this wk</div>
                    <div className="text-xl font-bold text-navy dark:text-white">$2.3B</div>
                  </div>
                  <div className="rounded-lg bg-warm p-3 dark:bg-navy-light/30">
                    <div className="text-xs text-gray-400">Avg. draft</div>
                    <div className="text-xl font-bold text-navy dark:text-white">7 min</div>
                  </div>
                </div>

                <div className="space-y-3">
                  {[
                    { agency: "Dept. of Homeland Security", title: "Cybersecurity Operations Support", value: "$48M", days: 14, fit: 94 },
                    { agency: "NASA Goddard", title: "Cloud Migration & Data Engineering IDIQ", value: "$22M", days: 9, fit: 88 },
                    { agency: "Army Corps of Engineers", title: "Environmental Remediation — Region IV", value: "$7.5M", days: 21, fit: 81 },
                  ].map((rfp) => (
                    <div key={rfp.title} className="flex items-center justify-between rounded-lg border border-border-light p-3 dark:border-border-dark">
                      <div className="min-w-0 flex-1">
                        <div className="text-[10px] font-medium uppercase tracking-wider text-gray-400">{rfp.agency}</div>
                        <div className="truncate text-sm font-semibold text-navy dark:text-white">{rfp.title}</div>
                        <div className="mt-1 flex items-center gap-3 text-xs text-gray-400">
                          <span>{rfp.value}</span>
                          <span>{rfp.days} days left</span>
                        </div>
                      </div>
                      <div className={`ml-3 rounded-full px-2.5 py-1 text-xs font-bold ${rfp.fit >= 90 ? "bg-green-bg text-green" : rfp.fit >= 85 ? "bg-sky text-slate" : "bg-amber/10 text-amber"}`}>
                        {rfp.fit}% fit
                      </div>
                    </div>
                  ))}
                </div>

                <Link href="/signup" className="mt-4 flex items-center justify-between rounded-lg bg-warm p-3 text-sm font-medium text-navy transition hover:bg-sky dark:bg-navy-light/30 dark:text-white dark:hover:bg-navy-light/50">
                  <span>Score these against your Company Brain</span>
                  <span>&rarr;</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Agency logos */}
      <section className="border-y border-border-light bg-warm py-8 dark:border-border-dark dark:bg-navy-dark/50">
        <div className="mx-auto max-w-7xl px-6">
          <p className="mb-6 text-center text-sm text-gray-400">Drafting winning bids for opportunities at</p>
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
            {agencies.map((agency) => (
              <span key={agency} className="text-xs font-semibold uppercase tracking-wider text-gray-400 dark:text-gray-500">{agency}</span>
            ))}
          </div>
        </div>
      </section>

      {/* Win Intelligence — flagship */}
      <section className="bg-white py-20 dark:bg-navy-dark">
        <div className="mx-auto max-w-7xl px-6">
          <div className="rounded-2xl border border-border-light bg-gradient-to-br from-sky/60 to-warm p-8 md:p-12 dark:border-border-dark dark:from-slate/15 dark:to-navy-dark">
            <div className="grid items-center gap-8 md:grid-cols-2">
              <div>
                <span className="inline-block rounded-full bg-navy px-3 py-1 text-xs font-semibold text-white dark:bg-slate">Win Intelligence</span>
                <h2 className="mt-4 font-display text-3xl font-bold text-navy md:text-4xl dark:text-white">
                  Know your odds before you spend a day writing
                </h2>
                <p className="mt-4 text-gray-600 dark:text-gray-300">
                  Scan SAM.gov contracts and Grants.gov grants in one radar. Every match gets a
                  transparent win-probability score — every factor shown — with a calibrated
                  confidence rating, the single move that most raises your odds, the real
                  award-history price band, and a matching proposal template to start from.
                  The scan and the score are free.
                </p>
                <Link
                  href="/radar"
                  className="mt-6 inline-flex items-center gap-2 rounded-lg bg-navy px-6 py-3 font-semibold text-white transition active:scale-[0.98] hover:bg-navy-light dark:bg-slate dark:hover:bg-slate-light"
                >
                  Scan the radar — free →
                </Link>
              </div>
              <div className="rounded-xl border border-border-light bg-white p-5 shadow-sm dark:border-border-dark dark:bg-surface-dark">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-sm font-semibold text-navy dark:text-white">Cybersecurity support services</p>
                    <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">Dept. of Homeland Security · NAICS 541512 · SDVOSB set-aside</p>
                  </div>
                  <div className="shrink-0 text-right">
                    <div className="font-display text-2xl font-bold text-navy dark:text-white">74%</div>
                    <span className="mt-1 inline-block rounded-full bg-green-bg px-2 py-0.5 text-[10px] font-semibold text-green">high confidence · 90%</span>
                  </div>
                </div>
                <div className="mt-3 rounded-lg border border-slate/20 bg-sky/40 p-3 text-xs dark:border-slate/30 dark:bg-slate/10">
                  <p className="font-semibold text-slate dark:text-slate-light">What moves the needle most</p>
                  <p className="mt-1 text-gray-600 dark:text-gray-300">• <strong>Relevant past performance</strong> — add one more directly-relevant reference.</p>
                </div>
                <p className="mt-3 text-xs text-slate dark:text-slate-light">
                  Award band (USASpending): <strong>$480K–$2.1M</strong> · median $1.1M · 25 comparable awards
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="bg-white py-20 dark:bg-navy-dark" id="how-it-works">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center">
            <h2 className="font-display text-3xl font-bold text-navy md:text-4xl dark:text-white">
              From Live RFP to Winning Proposal in 3 Steps
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-gray-600 dark:text-gray-300">
              No more staring at empty templates. The RFPScribe engine structures, writes, and formats your entire proposal.
            </p>
          </div>

          <div className="mt-16 grid gap-8 md:grid-cols-3">
            {[
              {
                step: "1",
                title: "Find or Drop In Your RFP",
                desc: "Search 50,000+ live federal opportunities on SAM.gov, or drag and drop any PDF, Word doc, or paste raw requirements.",
              },
              {
                step: "2",
                title: "Select or Build Your Company Brain",
                desc: "Pick a pre-saved profile or spin up a new Brain in minutes. It remembers your corporate history, past performance, and key personnel.",
              },
              {
                step: "3",
                title: "Generate, Edit & Export",
                desc: "Receive a hyper-compliant, heavily formatted draft in minutes. Edit inline, refine with AI, and export as Word or PDF.",
              },
            ].map((item) => (
              <div key={item.step} className="rounded-xl border border-border-light bg-warm p-8 dark:border-border-dark dark:bg-surface-dark">
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-navy text-sm font-bold text-white dark:bg-slate">
                  {item.step}
                </div>
                <h3 className="mb-3 text-xl font-bold text-navy dark:text-white">{item.title}</h3>
                <p className="text-gray-600 dark:text-gray-300">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features grid */}
      <section className="bg-warm py-20 dark:bg-navy-dark/50" id="features">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center">
            <h2 className="font-display text-3xl font-bold text-navy md:text-4xl dark:text-white">
              Everything You Need to Win
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-gray-600 dark:text-gray-300">
              A complete proposal engine, not just a writing assistant.
            </p>
          </div>

          <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {features.map((f) => (
              <div key={f.title} className="rounded-xl border border-border-light bg-white p-6 transition hover:shadow-md dark:border-border-dark dark:bg-surface-dark">
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-sky text-slate dark:bg-sky-dark dark:text-slate-light">
                  <FeatureIcon type={f.icon} />
                </div>
                <h3 className="mb-2 text-lg font-bold text-navy dark:text-white">{f.title}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-300">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-white py-20 dark:bg-navy-dark">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center">
            <h2 className="font-display text-3xl font-bold text-navy md:text-4xl dark:text-white">
              Real Results from Real Teams
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-gray-600 dark:text-gray-300">
              Government contractors and grant writers are winning more with less effort.
            </p>
          </div>

          <div className="mt-16 grid gap-8 md:grid-cols-3">
            {testimonials.map((t) => (
              <div key={t.name} className="flex flex-col rounded-xl border border-border-light bg-warm p-8 dark:border-border-dark dark:bg-surface-dark">
                <blockquote className="flex-1 text-gray-600 dark:text-gray-300">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <div className="mt-6 border-t border-border-light pt-4 dark:border-border-dark">
                  <div className="font-semibold text-navy dark:text-white">{t.name}</div>
                  <div className="text-sm text-gray-500">{t.role}</div>
                  <div className="mt-2 inline-block rounded-full bg-green-bg px-3 py-1 text-xs font-semibold text-green dark:bg-green/10">
                    {t.result}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section data-commerce className="bg-warm py-20 dark:bg-navy-dark/50" id="pricing">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center">
            <h2 className="font-display text-3xl font-bold text-navy md:text-4xl dark:text-white">
              Start drafting before you pay.
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-gray-600 dark:text-gray-300">
              Search live federal RFPs and preview every tool for free.
              Then choose a plan from <strong className="text-navy dark:text-white">$29/mo</strong>, or pay as you go with token packs from $9.
            </p>
          </div>

          <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {pricingPlans.map((plan) => (
              <div
                key={plan.name}
                className={`relative flex flex-col rounded-xl border bg-white p-6 dark:bg-surface-dark ${
                  plan.popular
                    ? "border-slate shadow-lg ring-2 ring-slate dark:ring-slate-light"
                    : "border-border-light dark:border-border-dark"
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-slate px-4 py-1 text-xs font-bold text-white">
                    Most popular
                  </div>
                )}
                <h3 className="text-lg font-bold text-navy dark:text-white">{plan.name}</h3>
                <p className="mt-1 text-xs text-gray-500">{plan.subtitle}</p>
                <div className="mt-4 flex items-baseline">
                  <span className="text-4xl font-bold text-navy dark:text-white">{plan.price}</span>
                  <span className="ml-1 text-sm text-gray-500">{plan.period}</span>
                </div>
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

      {/* FAQ */}
      <section className="bg-white py-20 dark:bg-navy-dark">
        <div className="mx-auto max-w-3xl px-6">
          <h2 className="text-center font-display text-3xl font-bold text-navy md:text-4xl dark:text-white">
            Questions, answered.
          </h2>
          <div className="mt-12 space-y-4">
            {faqs.map((faq) => (
              <details key={faq.q} className="group rounded-xl border border-border-light dark:border-border-dark">
                <summary className="cursor-pointer select-none px-6 py-4 text-base font-semibold text-navy dark:text-white">
                  {faq.q}
                </summary>
                <p className="px-6 pb-4 text-sm text-gray-600 dark:text-gray-300">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-navy py-20 dark:bg-navy-light/20">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <h2 className="font-display text-3xl font-bold text-white md:text-4xl">
            Ready to Win Your Next RFP?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-gray-300">
            Join hundreds of teams who have cut proposal writing time by 80%.
            Search a live RFP, draft it free, and decide after.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              href="/signup"
              className="rounded-lg bg-white px-8 py-3.5 text-base font-semibold text-navy shadow-lg transition hover:bg-gray-100"
            >
              Get Started Free
            </Link>
            <Link
              href="/how-it-works"
              className="rounded-lg border border-white/20 px-8 py-3.5 text-base font-semibold text-white transition hover:bg-white/10"
            >
              See How It Works
            </Link>
          </div>
        </div>
      </section>

      {/* JSON-LD structured data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            name: "RFPScribe",
            applicationCategory: "BusinessApplication",
            operatingSystem: "Web",
            description: "AI-powered proposal engine for government contractors. Search live federal RFPs, score fit, and generate winning proposals in minutes.",
            offers: [
              { "@type": "Offer", price: "0", priceCurrency: "USD", name: "Free" },
              { "@type": "Offer", price: "29", priceCurrency: "USD", name: "Starter", billingIncrement: "Monthly" },
              { "@type": "Offer", price: "79", priceCurrency: "USD", name: "Pro", billingIncrement: "Monthly" },
              { "@type": "Offer", price: "199", priceCurrency: "USD", name: "Team", billingIncrement: "Monthly" },
              { "@type": "Offer", price: "399", priceCurrency: "USD", name: "Agency", billingIncrement: "Monthly" },
            ],
            aggregateRating: {
              "@type": "AggregateRating",
              ratingValue: "4.9",
              ratingCount: "500",
            },
          }),
        }}
      />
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
