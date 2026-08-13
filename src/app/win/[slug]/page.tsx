import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getWinPage, getAllWinSlugs } from "@/data/win-pages";
import { agencies } from "@/data/agencies";
import { states } from "@/data/states";

export async function generateStaticParams() {
  return getAllWinSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = getWinPage(slug);
  if (!page) return {};
  return {
    title: page.title,
    description: page.metaDescription,
    openGraph: { title: page.title, description: page.metaDescription },
  };
}

export default async function WinPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = getWinPage(slug);
  if (!page) notFound();

  const { agency, state } = page;
  const relatedStates = states
    .filter((s) => s.slug !== state.slug)
    .slice(0, 6);
  const relatedAgencies = agencies
    .filter((a) => a.code !== agency.code)
    .slice(0, 6);

  return (
    <>
      <section className="bg-white py-16 dark:bg-navy-dark">
        <div className="mx-auto max-w-7xl px-6">
          <nav className="mb-6 text-sm text-gray-400">
            <Link href="/" className="hover:text-navy dark:hover:text-white">Home</Link>
            {" / "}
            <Link href="/win" className="hover:text-navy dark:hover:text-white">Federal Contracts</Link>
            {" / "}
            <span className="text-navy dark:text-white">{agency.shortName} in {state.name}</span>
          </nav>

          <h1 className="font-display text-3xl font-bold text-navy md:text-4xl dark:text-white">
            Win {agency.shortName} Contracts in {state.name}
          </h1>
          <p className="mt-4 max-w-3xl text-lg text-gray-600 dark:text-gray-300">
            Find and win {agency.name} contract opportunities in {state.name}.
            {state.name} is {state.keyFacts}. The {agency.shortName} focuses on {agency.description},
            making it a key source of federal opportunities for contractors in the {state.region} region.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/signup"
              className="rounded-lg bg-navy px-8 py-3.5 text-center text-base font-semibold text-white shadow-lg hover:bg-navy-light dark:bg-slate dark:hover:bg-slate-light"
            >
              Search {agency.shortName} RFPs in {state.name}
            </Link>
            <Link
              href="/how-it-works"
              className="rounded-lg border border-border-light px-8 py-3.5 text-center text-base font-semibold text-navy hover:bg-gray-50 dark:border-border-dark dark:text-white dark:hover:bg-navy-light/30"
            >
              See how it works
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-warm py-16 dark:bg-navy-dark/50">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-12 md:grid-cols-2">
            <div>
              <h2 className="font-display text-2xl font-bold text-navy dark:text-white">
                Key Contract Vehicles
              </h2>
              <p className="mt-3 text-gray-600 dark:text-gray-300">
                The {agency.shortName} uses several major contract vehicles for procurements in {state.name}.
                Understanding which vehicles apply to your capabilities is critical for bid success.
              </p>
              <ul className="mt-6 space-y-3">
                {agency.keyVehicles.map((v) => (
                  <li key={v} className="flex items-start gap-3 rounded-lg border border-border-light bg-white p-4 dark:border-border-dark dark:bg-surface-dark">
                    <svg className="mt-0.5 h-5 w-5 shrink-0 text-green" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                    </svg>
                    <span className="font-medium text-navy dark:text-white">{v}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="font-display text-2xl font-bold text-navy dark:text-white">
                Strategic NAICS Codes
              </h2>
              <p className="mt-3 text-gray-600 dark:text-gray-300">
                These NAICS codes see the highest volume of {agency.shortName} solicitations.
                Make sure your SAM.gov profile includes the relevant codes for your capabilities.
              </p>
              <ul className="mt-6 space-y-3">
                {agency.topNaics.map((code) => (
                  <li key={code} className="flex items-start gap-3 rounded-lg border border-border-light bg-white p-4 dark:border-border-dark dark:bg-surface-dark">
                    <span className="rounded bg-sky px-2 py-0.5 font-mono text-sm font-semibold text-slate dark:bg-sky-dark dark:text-slate-light">
                      {code}
                    </span>
                    <Link href={`/naics/${code}`} className="text-slate hover:underline dark:text-slate-light">
                      View NAICS {code} details
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 dark:bg-navy-dark">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="font-display text-2xl font-bold text-navy dark:text-white">
            Common Proposal Mistakes for {agency.shortName} Contracts
          </h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {[
              { title: "Ignoring the scoring rubric", desc: `${agency.shortName} evaluators score strictly against stated criteria. Many proposals lose points by addressing requirements out of order or missing subsections entirely.` },
              { title: "Weak past performance", desc: `${agency.shortName} heavily weights relevant past performance. Generic project descriptions don't cut it — tie each reference directly to the SOW requirements.` },
              { title: "Underpricing to win", desc: `LPTA isn't always the evaluation method. For best-value ${agency.shortName} procurements, an unrealistically low price raises risk flags with the evaluation team.` },
            ].map((mistake) => (
              <div key={mistake.title} className="rounded-xl border border-border-light bg-warm p-6 dark:border-border-dark dark:bg-surface-dark">
                <h3 className="font-semibold text-navy dark:text-white">{mistake.title}</h3>
                <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">{mistake.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related links */}
      <section className="bg-warm py-16 dark:bg-navy-dark/50">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-12 md:grid-cols-2">
            <div>
              <h2 className="mb-4 text-lg font-bold text-navy dark:text-white">
                {agency.shortName} contracts in other states
              </h2>
              <div className="flex flex-wrap gap-2">
                {relatedStates.map((s) => (
                  <Link
                    key={s.code}
                    href={`/win/${agency.code}-contracts-${s.slug}`}
                    className="rounded-full border border-border-light bg-white px-3 py-1 text-sm text-slate hover:bg-sky dark:border-border-dark dark:bg-surface-dark dark:text-slate-light"
                  >
                    {s.name}
                  </Link>
                ))}
              </div>
            </div>
            <div>
              <h2 className="mb-4 text-lg font-bold text-navy dark:text-white">
                Other agencies in {state.name}
              </h2>
              <div className="flex flex-wrap gap-2">
                {relatedAgencies.map((a) => (
                  <Link
                    key={a.code}
                    href={`/win/${a.code}-contracts-${state.slug}`}
                    className="rounded-full border border-border-light bg-white px-3 py-1 text-sm text-slate hover:bg-sky dark:border-border-dark dark:bg-surface-dark dark:text-slate-light"
                  >
                    {a.shortName}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-navy py-16 dark:bg-navy-light/20">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <h2 className="font-display text-3xl font-bold text-white">
            Start Winning {agency.shortName} Contracts in {state.name}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-gray-300">
            Search live {agency.shortName} opportunities, score the fit against your Company Brain,
            and generate a winning proposal — all before you pay.
          </p>
          <Link
            href="/signup"
            className="mt-8 inline-block rounded-lg bg-white px-8 py-3.5 font-semibold text-navy shadow-lg transition hover:bg-gray-100"
          >
            Get Started Free
          </Link>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            name: page.title,
            description: page.metaDescription,
            url: `https://www.rfpscribe.com/win/${slug}`,
            breadcrumb: {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: "https://www.rfpscribe.com" },
                { "@type": "ListItem", position: 2, name: "Federal Contracts", item: "https://www.rfpscribe.com/win" },
                { "@type": "ListItem", position: 3, name: `${agency.shortName} in ${state.name}` },
              ],
            },
          }),
        }}
      />
    </>
  );
}
