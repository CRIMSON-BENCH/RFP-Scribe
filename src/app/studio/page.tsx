import type { Metadata } from "next";
import Link from "next/link";
import { STUDIO_TOOLS } from "@/lib/tools";
import { RIDER_SHORT } from "@/lib/app";

export const metadata: Metadata = {
  title: "AI Studio — Proposal, Grant & Capture Tools",
  description:
    "Draft proposals and grants, build compliance matrices, estimate price-to-win, find teaming partners, scan SAM.gov, and run Pink/Red-team reviews. Every tool has a free preview.",
};

export default function StudioIndex() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-14">
      <h1 className="font-display text-4xl font-bold text-navy dark:text-white">AI Studio</h1>
      <p className="mt-3 max-w-2xl text-gray-600 dark:text-gray-300">
        {STUDIO_TOOLS.length} capture tools, one token balance. Try any of them free — you&rsquo;ll get a
        deterministic preview and an upsell. Add tokens to run the full AI pass. Free tools never
        spend tokens.
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {STUDIO_TOOLS.map((t) => (
          <Link
            key={t.slug}
            href={`/studio/${t.slug}`}
            className="group rounded-xl border border-border-light bg-white p-6 transition hover:border-slate hover:shadow-sm dark:border-border-dark dark:bg-surface-dark"
          >
            <div className="flex items-center justify-between">
              <h2 className="font-semibold text-navy dark:text-white">{t.name}</h2>
              <span className="rounded-full bg-sky px-2 py-0.5 text-[11px] font-medium text-slate dark:bg-sky-dark dark:text-slate-light">
                {t.price}
              </span>
            </div>
            <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">{t.blurb}</p>
            <span className="mt-4 inline-block text-sm font-medium text-slate group-hover:underline dark:text-slate-light">
              Open tool →
            </span>
          </Link>
        ))}
      </div>

      <p className="mt-10 max-w-3xl text-xs leading-relaxed text-gray-400">{RIDER_SHORT}</p>
    </section>
  );
}
