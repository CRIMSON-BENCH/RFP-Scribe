import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Features — A Proposal Engine, Not a Writing Assistant",
  description:
    "Live SAM.gov search, Company Brain memory, match-scoring, hyper-compliant formatting, multi-client profiles, and Word/PDF export. Everything you need to win.",
};

const features = [
  {
    id: "sam-gov-search",
    title: "Live SAM.gov Discovery",
    desc: "Search 50,000+ active federal solicitations in real time. Filter by keyword, agency, NAICS code, set-aside type, and deadline. See new opportunities the moment they drop — no more refreshing SAM.gov manually.",
    details: ["Real-time sync with SAM.gov API", "Filter by agency, NAICS, set-aside, deadline", "Save searches and get email alerts", "Upload state, local, or private RFPs too"],
  },
  {
    id: "match-score",
    title: "Match-Score Before You Bid",
    desc: "Every RFP gets a fit score against your Company Brain before you commit. See exactly which requirements you meet, which are a stretch, and which are dealbreakers — so you stop wasting hours on proposals you won't win.",
    details: ["Automatic requirement extraction", "Fit score based on your capabilities", "Go/no-go recommendation", "Competitive positioning analysis"],
  },
  {
    id: "company-brain",
    title: "Company Brain Memory",
    desc: "Store your corporate history, founder bios, case studies, certifications, past performance, and key personnel resumes. The AI retains context across every proposal — no more copy-pasting from old submissions.",
    details: ["Persistent memory across sessions", "Past performance library", "Key personnel resume bank", "Certification and capability tracking"],
  },
  {
    id: "compliant-formatting",
    title: "Hyper-Compliant Formatting",
    desc: "Automatically structures responses to match scoring rubrics, section requirements, and page limits. Generates a compliance matrix showing exactly where each requirement is addressed in your proposal.",
    details: ["Auto-structured to match SOW sections", "Compliance matrix generation", "Page limit enforcement", "Cross-reference validation"],
  },
  {
    id: "multi-client",
    title: "Multi-Client Profiles",
    desc: "Manage separate Company Brains for every client or division. Switch contexts instantly without mixing up past performance, key personnel, or capability statements across clients.",
    details: ["Unlimited Brain profiles (Agency+)", "One-click context switching", "Client-specific tone and branding", "Isolated data per client"],
  },
  {
    id: "ai-tone",
    title: "Custom AI Tone of Voice",
    desc: "Dial the writing style from formal government-speak to persuasive corporate voice. Match the funder's expectations and your organization's brand in every proposal section.",
    details: ["Formal, professional, or persuasive", "Agency-specific language patterns", "Consistent voice across sections", "Adjustable per proposal"],
  },
  {
    id: "export",
    title: "Word & PDF Export",
    desc: "Download fully formatted documents ready for submission. Keep your branding, headers, footers, and appendices intact. No reformatting needed — just review, sign, and submit.",
    details: ["Branded cover pages", "Custom headers and footers", "Table of contents generation", "Appendix formatting"],
  },
  {
    id: "security",
    title: "Secure & Private",
    desc: "Your proposals and Company Brain data are encrypted at rest and in transit. We never use your data to train models. SOC 2 compliant hosting with optional custom data residency for enterprise customers.",
    details: ["SOC 2 compliant infrastructure", "Encrypted at rest and in transit", "Never used for model training", "Custom data residency (Enterprise)"],
  },
];

export default function FeaturesPage() {
  return (
    <>
      <section className="bg-white py-16 dark:bg-navy-dark">
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-slate dark:text-slate-light">Features</p>
            <h1 className="mt-3 font-display text-4xl font-bold text-navy md:text-5xl dark:text-white">
              A proposal engine, not a writing assistant.
            </h1>
            <p className="mt-4 text-lg text-gray-600 dark:text-gray-300">
              RFP Scribe replaces five tools: your SAM.gov browser, your capability database,
              your proposal template library, your formatting tool, and your compliance checker.
            </p>
            <Link
              href="/signup"
              className="mt-8 inline-block rounded-lg bg-navy px-8 py-3.5 font-semibold text-white shadow-lg hover:bg-navy-light dark:bg-slate dark:hover:bg-slate-light"
            >
              Get started free
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-warm py-16 dark:bg-navy-dark/50">
        <div className="mx-auto max-w-7xl px-6">
          <div className="space-y-12">
            {features.map((f, i) => (
              <div
                key={f.id}
                id={f.id}
                className={`grid items-center gap-8 rounded-2xl border border-border-light bg-white p-8 md:grid-cols-2 dark:border-border-dark dark:bg-surface-dark ${
                  i % 2 === 1 ? "md:direction-rtl" : ""
                }`}
              >
                <div>
                  <h2 className="font-display text-2xl font-bold text-navy dark:text-white">{f.title}</h2>
                  <p className="mt-3 text-gray-600 dark:text-gray-300">{f.desc}</p>
                </div>
                <ul className="space-y-3">
                  {f.details.map((d) => (
                    <li key={d} className="flex items-start gap-3 text-sm">
                      <svg className="mt-0.5 h-4 w-4 shrink-0 text-green" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                      </svg>
                      <span className="text-gray-600 dark:text-gray-300">{d}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-navy py-16 dark:bg-navy-light/20">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <h2 className="font-display text-3xl font-bold text-white">See it in action.</h2>
          <p className="mt-4 text-gray-300">
            Free to start. Generate your first draft for $29 — no subscription required.
          </p>
          <Link
            href="/signup"
            className="mt-8 inline-block rounded-lg bg-white px-8 py-3.5 font-semibold text-navy shadow-lg transition hover:bg-gray-100"
          >
            Get started free
          </Link>
        </div>
      </section>
    </>
  );
}
