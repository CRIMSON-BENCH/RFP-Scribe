import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About RFPScribe",
  description:
    "RFPScribe is an AI-powered proposal engine for government contractors. Learn how we help BD teams win more federal contracts.",
};

const stats = [
  { label: "Active federal RFPs tracked", value: "50,000+" },
  { label: "Average proposal draft time", value: "7 min" },
  { label: "BD teams using RFPScribe", value: "500+" },
  { label: "Average user rating", value: "4.9/5" },
];

export default function AboutPage() {
  return (
    <main>
      <section className="bg-navy py-20 text-white">
        <div className="mx-auto max-w-4xl px-6">
          <p className="text-sm font-semibold uppercase tracking-widest text-gold">Company</p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">
            The AI proposal engine built for federal contractors.
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-white/80">
            RFPScribe helps government contractors, BD teams, and small businesses find, evaluate, and win federal contracts faster. We connect directly to SAM.gov, score every opportunity against your company profile, and generate compliant, structured proposals in minutes — not weeks.
          </p>
        </div>
      </section>

      <section className="py-14">
        <div className="mx-auto max-w-6xl px-6">
          <dl className="grid grid-cols-2 gap-6 sm:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="rounded-xl border border-slate-200 dark:border-slate-800 p-6 text-center">
                <dd className="text-3xl font-bold text-navy dark:text-white">{s.value}</dd>
                <dt className="mt-1 text-sm text-slate-500 dark:text-slate-400">{s.label}</dt>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="py-14 bg-slate-50 dark:bg-slate-900">
        <div className="mx-auto max-w-3xl px-6 prose prose-slate dark:prose-invert lg:prose-lg">
          <h2>Why we built this</h2>
          <p>
            Federal procurement is broken for small and mid-market contractors. The same agencies that need diverse suppliers put up walls of jargon, compliance requirements, and formatting rules that favor incumbents with large BD teams. We built RFPScribe to level that field — give a 5-person firm the same proposal horsepower as a 500-person one.
          </p>
          <h2>How it works</h2>
          <p>
            Your Company Brain stores your corporate history, key personnel bios, past performance, and certifications. When you search SAM.gov and find an opportunity, RFPScribe scores it against your profile before you spend a minute writing. When you decide to bid, it generates a compliant first draft structured to the solicitation&apos;s evaluation criteria in under 10 minutes. Word and PDF export, fully formatted, ready for submission.
          </p>
          <h2>Who uses RFPScribe</h2>
          <p>
            Contractors bidding on DOD, NASA, DHS, VA, GSA, and civilian agency contracts. 8(a), WOSB, SDVOSB, and HUBZone certified firms. Capture managers, technical writers, and BD directors who want to focus on strategy, not formatting.
          </p>
        </div>
      </section>
    </main>
  );
}
