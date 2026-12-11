import type { Metadata } from "next";
import RadarClient from "@/components/RadarClient";
import { RIDER_SHORT } from "@/lib/app";

export const metadata: Metadata = {
  title: "Opportunity Radar — SAM.gov + Grants.gov, Win-Scored",
  description:
    "One radar across federal contracts (SAM.gov) and grants (Grants.gov), each match scored with a transparent win-probability model, with one-click AI first-pass drafts. Built for small orgs and nonprofits.",
};

export default function RadarPage() {
  return (
    <section className="mx-auto max-w-5xl px-6 py-14">
      <h1 className="font-display text-4xl font-bold text-navy dark:text-white">Opportunity Radar</h1>
      <p className="mt-3 max-w-2xl text-gray-600 dark:text-gray-300">
        Scan <strong>contracts and grants together</strong> — SAM.gov and Grants.gov in one place.
        Every match gets a transparent win-probability score (the factors are shown), and you can
        auto-draft a first-pass proposal or capability statement in one click. The scan and the
        score are free; drafting is metered against your tokens.
      </p>
      <div className="mt-8">
        <RadarClient />
      </div>
      <p className="mt-12 max-w-3xl text-xs leading-relaxed text-gray-400">{RIDER_SHORT}</p>
    </section>
  );
}
