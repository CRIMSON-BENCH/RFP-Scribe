import Link from "next/link";
import { agencies } from "@/data/agencies";
import { states } from "@/data/states";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Federal Government Contracts by Agency & State",
  description:
    "Browse federal contract opportunities by agency and state. Find RFPs from DHS, DOD, NASA, HHS, VA, and 20+ agencies across all 50 states.",
};

export default function WinHub() {
  return (
    <>
      <section className="bg-white py-16 dark:bg-navy-dark">
        <div className="mx-auto max-w-7xl px-6">
          <h1 className="font-display text-4xl font-bold text-navy dark:text-white">
            Federal Government Contracts
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-gray-600 dark:text-gray-300">
            Browse federal contract opportunities by agency and state. Find RFPs, score
            the fit against your Company Brain, and generate a winning proposal in minutes.
          </p>
        </div>
      </section>

      <section className="bg-warm py-16 dark:bg-navy-dark/50">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="mb-8 font-display text-2xl font-bold text-navy dark:text-white">
            Browse by Agency
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {agencies.map((agency) => (
              <div key={agency.code} className="rounded-lg border border-border-light bg-white p-4 dark:border-border-dark dark:bg-surface-dark">
                <h3 className="font-semibold text-navy dark:text-white">{agency.shortName}</h3>
                <p className="mt-1 text-xs text-gray-500">{agency.name}</p>
                <div className="mt-3 flex flex-wrap gap-1">
                  {states.slice(0, 5).map((state) => (
                    <Link
                      key={state.code}
                      href={`/win/${agency.code}-contracts-${state.slug}`}
                      className="text-xs text-slate hover:underline dark:text-slate-light"
                    >
                      {state.code}
                    </Link>
                  ))}
                  <Link
                    href={`#${agency.code}-states`}
                    className="text-xs text-gray-400 hover:text-slate"
                  >
                    +{states.length - 5} more
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16 dark:bg-navy-dark">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="mb-8 font-display text-2xl font-bold text-navy dark:text-white">
            Browse by State
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {states.map((state) => (
              <div key={state.code} className="rounded-lg border border-border-light bg-warm p-4 dark:border-border-dark dark:bg-surface-dark">
                <h3 className="font-semibold text-navy dark:text-white">{state.name}</h3>
                <p className="mt-1 text-xs text-gray-500">{state.region}</p>
                <div className="mt-3 flex flex-wrap gap-1">
                  {agencies.slice(0, 6).map((agency) => (
                    <Link
                      key={agency.code}
                      href={`/win/${agency.code}-contracts-${state.slug}`}
                      className="text-xs text-slate hover:underline dark:text-slate-light"
                    >
                      {agency.shortName}
                    </Link>
                  ))}
                  <span className="text-xs text-gray-400">+{agencies.length - 6} more</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: "Federal Government Contracts by Agency & State",
            description: "Browse federal contract opportunities by agency and state.",
            url: "https://www.rfpscribe.com/win",
          }),
        }}
      />
    </>
  );
}
