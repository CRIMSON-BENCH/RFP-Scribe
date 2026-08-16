import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getNaicsPage, getAllNaicsSlugs, naicsPages } from "@/data/naics-pages";
import ServiceUpsell from "@/components/ServiceUpsell";

export async function generateStaticParams() {
  return getAllNaicsSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const page = getNaicsPage(slug);
  if (!page) return {};
  return { title: page.title, description: page.metaDescription };
}

export default async function NaicsDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = getNaicsPage(slug);
  if (!page) notFound();

  const related = naicsPages.filter((n) => page.relatedCodes.includes(n.code));

  return (
    <>
      <section className="bg-white py-16 dark:bg-navy-dark">
        <div className="mx-auto max-w-4xl px-6">
          <nav className="mb-6 text-sm text-gray-400">
            <Link href="/" className="hover:text-navy dark:hover:text-white">Home</Link>{" / "}
            <Link href="/naics" className="hover:text-navy dark:hover:text-white">NAICS Codes</Link>{" / "}
            <span className="text-navy dark:text-white">{page.code}</span>
          </nav>

          <div className="flex items-center gap-4">
            <span className="rounded-lg bg-sky px-3 py-1 font-mono text-lg font-bold text-slate dark:bg-sky-dark dark:text-slate-light">{page.code}</span>
            <span className="rounded-full border border-border-light px-3 py-1 text-xs text-gray-500 dark:border-border-dark">{page.sizeStandard}</span>
          </div>
          <h1 className="mt-4 font-display text-3xl font-bold text-navy md:text-4xl dark:text-white">{page.name}</h1>
          <p className="mt-4 text-lg text-gray-600 dark:text-gray-300">{page.description}</p>
        </div>
      </section>

      <section className="bg-warm py-16 dark:bg-navy-dark/50">
        <div className="mx-auto max-w-4xl px-6">
          <div className="grid gap-8 md:grid-cols-2">
            <div>
              <h2 className="mb-4 font-display text-xl font-bold text-navy dark:text-white">Top Agencies</h2>
              <ul className="space-y-2">
                {page.commonAgencies.map((a) => (
                  <li key={a} className="flex items-center gap-2 rounded-lg border border-border-light bg-white p-3 text-sm dark:border-border-dark dark:bg-surface-dark">
                    <span className="text-slate dark:text-slate-light">{a}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="mb-4 font-display text-xl font-bold text-navy dark:text-white">Example Contracts</h2>
              <ul className="space-y-2">
                {page.exampleContracts.map((c) => (
                  <li key={c} className="flex items-center gap-2 rounded-lg border border-border-light bg-white p-3 text-sm dark:border-border-dark dark:bg-surface-dark">
                    <span className="text-gray-600 dark:text-gray-300">{c}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 dark:bg-navy-dark">
        <div className="mx-auto max-w-4xl px-6">
          <h2 className="mb-6 font-display text-xl font-bold text-navy dark:text-white">Tips for Winning NAICS {page.code} Contracts</h2>
          <div className="space-y-4">
            {page.tips.map((tip) => (
              <div key={tip} className="flex items-start gap-3 rounded-lg border border-border-light bg-warm p-4 dark:border-border-dark dark:bg-surface-dark">
                <svg className="mt-0.5 h-5 w-5 shrink-0 text-green" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                </svg>
                <span className="text-gray-600 dark:text-gray-300">{tip}</span>
              </div>
            ))}
          </div>

          {related.length > 0 && (
            <div className="mt-12">
              <h2 className="mb-4 font-display text-xl font-bold text-navy dark:text-white">Related NAICS Codes</h2>
              <div className="flex flex-wrap gap-3">
                {related.map((r) => (
                  <Link key={r.slug} href={`/naics/${r.slug}`} className="rounded-full border border-border-light bg-warm px-4 py-2 text-sm text-slate hover:bg-sky dark:border-border-dark dark:bg-surface-dark dark:text-slate-light">
                    {r.code} — {r.name}
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      <ServiceUpsell
        headline="Win Contracts in Your NAICS Code"
        subheadline="AI-powered tools built for contractors competing in your industry."
        services={[
          { name: "Competitive Intelligence", price: "$20", desc: "See who wins contracts under this NAICS code and their pricing.", href: "/services/competitive-intelligence" },
          { name: "Solicitation Monitor", price: "$12/mo", desc: "Get alerts when new RFPs are posted under this NAICS code.", href: "/services/solicitation-monitor" },
          { name: "Proposal Draft", price: "$2", desc: "Generate a full proposal from any solicitation in this space.", href: "/signup" },
        ]}
      />

      <section className="bg-navy py-16 dark:bg-navy-light/20">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <h2 className="font-display text-2xl font-bold text-white">Find {page.code} RFPs Now</h2>
          <p className="mt-3 text-gray-300">Search live {page.name} opportunities on SAM.gov and generate a winning proposal in minutes.</p>
          <Link href="/signup" className="mt-6 inline-block rounded-lg bg-white px-8 py-3.5 font-semibold text-navy transition hover:bg-gray-100">Get Started Free</Link>
        </div>
      </section>
    </>
  );
}
