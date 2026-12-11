import type { Metadata } from "next";
import Link from "next/link";
import { grantPrograms } from "@/data/grant-programs";
import { RIDER_SHORT } from "@/lib/app";

export const metadata: Metadata = {
  title: "Grants — Win Federal & Foundation Funding",
  description:
    "How to win federal grants: program-by-program guides and proposal templates for NIH, NSF, SBIR/STTR, USDA, DOE, HRSA, education, and more. Score your fit and draft with AI.",
};

export default function GrantsHub() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-14">
      <h1 className="font-display text-4xl font-bold text-navy dark:text-white">Win the grant</h1>
      <p className="mt-3 max-w-2xl text-gray-600 dark:text-gray-300">
        Grants are where the incumbents don&rsquo;t compete. Pick a program for a how-to-win guide
        and a proposal template, score your fit with the transparent win-probability model, then
        draft your first pass with AI. Built for nonprofits and small organizations.
      </p>

      <div className="mt-6 flex flex-wrap gap-3">
        <Link href="/radar" className="rounded-lg bg-navy px-6 py-3 font-semibold text-white hover:bg-navy-light dark:bg-slate dark:hover:bg-slate-light">
          Scan the opportunity radar
        </Link>
        <Link href="/studio/win-probability" className="rounded-lg border border-border-light px-6 py-3 font-semibold text-navy hover:bg-warm dark:border-border-dark dark:text-white dark:hover:bg-surface-dark">
          Score your win probability
        </Link>
      </div>

      <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {grantPrograms.map((p) => (
          <Link key={p.slug} href={`/grants/${p.slug}`} className="group rounded-xl border border-border-light bg-white p-5 transition hover:border-slate hover:shadow-sm dark:border-border-dark dark:bg-surface-dark">
            <h2 className="font-semibold text-navy group-hover:text-slate dark:text-white dark:group-hover:text-slate-light">{p.name}</h2>
            <p className="mt-1 text-xs text-gray-400">{p.agency}</p>
            <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">{p.focus}</p>
          </Link>
        ))}
      </div>

      <p className="mt-10 max-w-3xl text-xs leading-relaxed text-gray-400">{RIDER_SHORT}</p>
    </section>
  );
}
