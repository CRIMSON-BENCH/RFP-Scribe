"use client";

import { useState } from "react";
import Markdown from "@/components/Markdown";
import AiDisclaimer from "@/components/AiDisclaimer";

interface Opp {
  id: string;
  title: string;
  agency: string;
  type: string;
  naics: string;
  setAside: string;
  posted: string;
  deadline: string;
  url: string;
  description?: string;
  match: number | null;
}

type FitOutcome =
  | { mode: "ai"; text: string; model: string; tokensCharged: number }
  | { mode: "preview"; note: string; preview: string; upsellUrl: string };

export default function OpportunitySearch() {
  const [q, setQ] = useState("");
  const [naics, setNaics] = useState("");
  const [profile, setProfile] = useState("");
  const [opps, setOpps] = useState<Opp[]>([]);
  const [sample, setSample] = useState(false);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const [fit, setFit] = useState<Record<string, FitOutcome>>({});
  const [fitLoading, setFitLoading] = useState<string | null>(null);

  async function search(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setErr(null);
    try {
      const res = await fetch("/api/opportunities", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ q, naics, profile }),
      });
      const data = await res.json();
      if (!res.ok) setErr(data.message || data.error || "Search failed.");
      else {
        setOpps(data.opportunities ?? []);
        setSample(Boolean(data.sample));
      }
    } catch (e2) {
      setErr((e2 as Error).message);
    } finally {
      setLoading(false);
    }
  }

  async function analyze(o: Opp) {
    setFitLoading(o.id);
    try {
      const res = await fetch("/api/tools/opportunities", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          opportunity: `${o.title}\nAgency: ${o.agency}\nNAICS: ${o.naics}\nSet-aside: ${o.setAside}\n${o.description ?? ""}`,
          profile,
        }),
      });
      const data = await res.json();
      setFit((f) => ({ ...f, [o.id]: data as FitOutcome }));
    } finally {
      setFitLoading(null);
    }
  }

  return (
    <div>
      <form onSubmit={search} className="grid gap-3 sm:grid-cols-2">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Keywords (e.g. cloud migration)"
          className="rounded-lg border border-border-light bg-white px-3 py-2 text-sm text-navy placeholder:text-gray-400 focus:border-slate focus:outline-none dark:border-border-dark dark:bg-surface-dark dark:text-white"
        />
        <input
          value={naics}
          onChange={(e) => setNaics(e.target.value)}
          placeholder="NAICS (e.g. 541512)"
          className="rounded-lg border border-border-light bg-white px-3 py-2 text-sm text-navy placeholder:text-gray-400 focus:border-slate focus:outline-none dark:border-border-dark dark:bg-surface-dark dark:text-white"
        />
        <textarea
          value={profile}
          onChange={(e) => setProfile(e.target.value)}
          rows={2}
          placeholder="Your company profile (capabilities, NAICS, certifications) — powers the free match score and the AI fit analysis."
          className="sm:col-span-2 rounded-lg border border-border-light bg-white px-3 py-2 text-sm text-navy placeholder:text-gray-400 focus:border-slate focus:outline-none dark:border-border-dark dark:bg-surface-dark dark:text-white"
        />
        <button
          type="submit"
          disabled={loading}
          className="sm:col-span-2 rounded-lg bg-navy px-5 py-3 font-semibold text-white transition hover:bg-navy-light disabled:opacity-60 dark:bg-slate dark:hover:bg-slate-light"
        >
          {loading ? "Searching…" : "Search opportunities (free)"}
        </button>
      </form>

      {sample && (
        <p className="mt-4 rounded-lg border border-amber/40 bg-amber/10 px-4 py-2 text-xs text-amber">
          Showing sample data. Set <code>SAM_GOV_API_KEY</code> to pull live opportunities from SAM.gov.
        </p>
      )}
      {err && <p className="mt-4 rounded-lg bg-red/10 px-4 py-3 text-sm text-red">{err}</p>}

      <div className="mt-6 space-y-4">
        {opps.map((o) => (
          <div key={o.id} className="rounded-xl border border-border-light bg-white p-5 dark:border-border-dark dark:bg-surface-dark">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <a href={o.url} target="_blank" rel="noreferrer" className="font-semibold text-navy underline-offset-2 hover:underline dark:text-white">
                  {o.title}
                </a>
                <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                  {o.agency} · {o.type} · NAICS {o.naics} · {o.setAside}
                </p>
                <p className="mt-1 text-xs text-gray-400">
                  Posted {o.posted || "—"} · Response due {o.deadline || "—"}
                </p>
              </div>
              {o.match !== null && (
                <span className="shrink-0 rounded-full bg-sky px-3 py-1 text-xs font-semibold text-slate dark:bg-sky-dark dark:text-slate-light">
                  {o.match}% match
                </span>
              )}
            </div>
            <button
              onClick={() => analyze(o)}
              disabled={fitLoading === o.id}
              className="mt-4 rounded-lg border border-border-light px-4 py-2 text-xs font-semibold text-navy hover:bg-warm disabled:opacity-60 dark:border-border-dark dark:text-white dark:hover:bg-navy-light"
            >
              {fitLoading === o.id ? "Analyzing…" : "AI fit analysis"}
            </button>
            {fit[o.id] && (
              <div className="mt-4 border-t border-border-light pt-4 text-sm dark:border-border-dark">
                {fit[o.id].mode === "preview" ? (
                  <>
                    <p className="mb-2 text-xs text-amber">
                      {(fit[o.id] as Extract<FitOutcome, { mode: "preview" }>).note}
                    </p>
                    <Markdown source={(fit[o.id] as Extract<FitOutcome, { mode: "preview" }>).preview} />
                  </>
                ) : (
                  <Markdown source={(fit[o.id] as Extract<FitOutcome, { mode: "ai" }>).text} />
                )}
                <AiDisclaimer />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
