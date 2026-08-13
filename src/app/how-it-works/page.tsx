import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "How It Works — Federal RFPs to Winning Drafts in Under 10 Minutes",
  description:
    "Search live SAM.gov RFPs, build your Company Brain, and generate a hyper-compliant proposal draft in 3 simple steps. Start free.",
};

const steps = [
  {
    number: "1",
    title: "Find or Drop In Your RFP",
    description: "Search 50,000+ live federal opportunities on SAM.gov, or drag and drop any PDF, Word doc, or paste raw requirements. RFP Scribe automatically extracts every section, requirement, and evaluation criterion from the solicitation.",
    details: [
      "Search by keyword, agency, NAICS code, or set-aside type",
      "Upload state, local, or private-sector RFPs in any format",
      "Automatic requirement extraction and section mapping",
      "See the full solicitation summary before committing",
    ],
  },
  {
    number: "2",
    title: "Select or Build Your Company Brain",
    description: "Pick a pre-saved profile or spin up a new Brain in minutes. Each Brain remembers your corporate history, past performance narratives, key personnel resumes, certifications, and awards — so every proposal starts with your strongest material.",
    details: [
      "Input your company history, capabilities, and differentiators",
      "Upload past performance citations and case studies",
      "Store key personnel resumes and org charts",
      "Save certifications: 8(a), SDVOSB, WOSB, HUBZone, FedRAMP",
    ],
  },
  {
    number: "3",
    title: "Generate, Edit & Export",
    description: "Receive a hyper-compliant, heavily formatted draft in minutes. Every section is structured to match the solicitation's scoring rubric. Edit inline, refine specific sections with AI, add your own content, and export as a submission-ready Word or PDF document.",
    details: [
      "Full proposal draft: Executive Summary through Price Volume",
      "Compliance matrix showing where each requirement is addressed",
      "Inline AI editing — refine any section with a prompt",
      "Export as branded Word doc or PDF, ready for submission",
    ],
  },
];

export default function HowItWorksPage() {
  return (
    <>
      <section className="bg-white py-16 dark:bg-navy-dark">
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-slate dark:text-slate-light">How It Works</p>
            <h1 className="mt-3 font-display text-4xl font-bold text-navy md:text-5xl dark:text-white">
              Federal RFPs to winning drafts — in under 10 minutes.
            </h1>
            <p className="mt-4 text-lg text-gray-600 dark:text-gray-300">
              RFP Scribe connects directly to SAM.gov, scores every opportunity against your
              Company Brain, and generates a compliant proposal draft you can edit and export.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-warm py-16 dark:bg-navy-dark/50">
        <div className="mx-auto max-w-4xl px-6">
          <div className="space-y-8">
            {steps.map((step) => (
              <div key={step.number} className="rounded-2xl border border-border-light bg-white p-8 dark:border-border-dark dark:bg-surface-dark">
                <div className="flex items-start gap-6">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-navy text-lg font-bold text-white dark:bg-slate">
                    {step.number}
                  </div>
                  <div className="flex-1">
                    <h2 className="font-display text-2xl font-bold text-navy dark:text-white">{step.title}</h2>
                    <p className="mt-3 text-gray-600 dark:text-gray-300">{step.description}</p>
                    <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                      {step.details.map((d) => (
                        <li key={d} className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-300">
                          <svg className="mt-0.5 h-4 w-4 shrink-0 text-green" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                          </svg>
                          {d}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-navy py-16 dark:bg-navy-light/20">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <h2 className="font-display text-3xl font-bold text-white">
            Try it on a real RFP — before you pay.
          </h2>
          <p className="mt-4 text-gray-300">
            Search live SAM.gov opportunities, see your match score, and preview the outline — all free.
            Pay $29 only when you want the full draft.
          </p>
          <Link
            href="/signup"
            className="mt-8 inline-block rounded-lg bg-white px-8 py-3.5 font-semibold text-navy shadow-lg transition hover:bg-gray-100"
          >
            Start free — no card required
          </Link>
        </div>
      </section>
    </>
  );
}
