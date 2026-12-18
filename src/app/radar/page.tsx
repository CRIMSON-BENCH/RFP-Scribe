import type { Metadata } from "next";
import RadarClient from "@/components/RadarClient";
import JsonLd from "@/components/JsonLd";
import { RIDER_SHORT, SITE_URL, APP_NAME } from "@/lib/app";
import { webApplicationLd, faqLd, breadcrumbLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Opportunity Radar — SAM.gov + Grants.gov, Win-Scored",
  description:
    "One free radar across federal contracts (SAM.gov) and grants (Grants.gov). Every match gets a transparent win-probability score with calibrated confidence, the single action that most raises your odds, the real award-history price band, and a matching proposal template. Built for small businesses and nonprofits.",
  alternates: { canonical: `${SITE_URL}/radar` },
};

const FAQ = [
  {
    question: "How is the win-probability score calculated?",
    answer:
      "A transparent six-factor model scores set-aside/eligibility fit, domain/NAICS fit, relevant past performance, incumbency, price position, and capacity. Every factor and its points are shown — it is not a black box — and each score carries a confidence level based on how much rests on confirmed signals versus inferred ones. The score is free; the AI pass adds reasoned narrative and cited award history.",
  },
  {
    question: "Does the radar cover grants as well as contracts?",
    answer:
      "Yes. The radar merges SAM.gov federal contracts and Grants.gov grants into one win-scored list — most tools do one or the other.",
  },
  {
    question: "What does 'what moves the needle most' mean?",
    answer:
      "The engine surfaces the one or two factors with the most points left on the table and the concrete action that closes each — so the score tells you what to do next, not just where you stand.",
  },
  {
    question: "Is scanning the radar free?",
    answer:
      "Yes. Scanning, the win-probability score, the confidence rating, the award-history band, and the matching-template links are all free and deterministic. Only the AI first-pass draft is metered against your tokens.",
  },
];

export default function RadarPage() {
  return (
    <section className="mx-auto max-w-5xl px-6 py-14">
      <JsonLd
        data={[
          webApplicationLd({
            name: `${APP_NAME} Opportunity Radar`,
            url: `${SITE_URL}/radar`,
            description:
              "Free win-scored radar across SAM.gov contracts and Grants.gov grants, with calibrated confidence, top-lever guidance, real award-history price bands, and matching proposal templates.",
            category: "BusinessApplication",
            offers: [{ price: "0", priceCurrency: "USD" }],
          }),
          faqLd(FAQ),
          breadcrumbLd([
            { name: APP_NAME, url: SITE_URL },
            { name: "Opportunity Radar", url: `${SITE_URL}/radar` },
          ]),
        ]}
      />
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

      <div className="mt-16">
        <h2 className="font-display text-2xl font-bold text-navy dark:text-white">Questions about the radar</h2>
        <dl className="mt-6 space-y-5">
          {FAQ.map((f) => (
            <div key={f.question}>
              <dt className="font-semibold text-navy dark:text-white">{f.question}</dt>
              <dd className="mt-1 text-sm leading-relaxed text-gray-600 dark:text-gray-300">{f.answer}</dd>
            </div>
          ))}
        </dl>
      </div>

      <p className="mt-12 max-w-3xl text-xs leading-relaxed text-gray-400">{RIDER_SHORT}</p>
    </section>
  );
}
