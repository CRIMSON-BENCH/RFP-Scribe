"use client";

import { useState } from "react";
import Link from "next/link";

interface Hit {
  sku: string;
  name: string;
  family: string;
  slug: string;
  agency: string;
  naics: string;
  type: string;
  tier: string;
}

/** Free catalog search over the committed slice (full 260K once DB-loaded). */
export default function CatalogSearch() {
  const [q, setQ] = useState("");
  const [hits, setHits] = useState<Hit[]>([]);
  const [state, setState] = useState<"idle" | "loading" | "done">("idle");

  async function run(e: React.FormEvent) {
    e.preventDefault();
    if (!q.trim()) return;
    setState("loading");
    try {
      const res = await fetch(`/api/catalog/search?q=${encodeURIComponent(q)}`);
      const body = (await res.json()) as { results: Hit[] };
      setHits(body.results);
      setState("done");
    } catch {
      setHits([]);
      setState("done");
    }
  }

  return (
    <div id="search" className="scroll-mt-24">
      <form onSubmit={run} className="flex gap-2">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search by agency, NAICS, or type — e.g. 'DoD IT RFP' or 'NIH grant'"
          className="flex-1 rounded-lg border border-border-light bg-white px-4 py-3 text-sm text-navy placeholder:text-gray-400 focus:border-slate focus:outline-none dark:border-border-dark dark:bg-surface-dark dark:text-white"
          aria-label="Search the catalog"
        />
        <button
          type="submit"
          className="rounded-lg bg-navy px-6 py-3 font-semibold text-white hover:bg-navy-light dark:bg-slate dark:hover:bg-slate-light"
        >
          Search
        </button>
      </form>

      {state === "loading" && <p className="mt-4 text-sm text-gray-500">Searching…</p>}
      {state === "done" && hits.length === 0 && (
        <p className="mt-4 text-sm text-gray-500">
          No matches in the live sample. The full 260,970-template catalog becomes searchable here as
          it comes online — or{" "}
          <Link href="/studio/draft" className="text-slate underline dark:text-slate-light">
            generate a custom draft with AI
          </Link>
          .
        </p>
      )}
      {state === "done" && hits.length > 0 && (
        <div className="mt-4 grid gap-2 sm:grid-cols-2">
          {hits.map((h) => (
            <Link
              key={h.sku}
              href={`/catalog/${h.family}/${h.slug}`}
              className="group rounded-lg border border-border-light bg-white p-3 transition hover:border-slate dark:border-border-dark dark:bg-surface-dark"
            >
              <p className="text-sm font-semibold text-navy group-hover:text-slate dark:text-white dark:group-hover:text-slate-light">
                {h.name}
              </p>
              <p className="mt-0.5 text-xs text-gray-500 dark:text-gray-400">
                {h.agency}
                {h.naics ? ` · ${h.naics}` : ""} · {h.tier}
              </p>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
