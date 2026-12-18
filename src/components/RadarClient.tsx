"use client";

import { useState } from "react";
import Link from "next/link";
import Markdown from "@/components/Markdown";
import AiDisclaimer from "@/components/AiDisclaimer";
import { tapFeedback } from "@/lib/haptics";

interface Factor { name: string; weight: number; points: number; note: string }
interface Confidence { level: "high" | "medium" | "low"; pct: number; note: string }
interface Lever { name: string; gap: number; action: string }
interface Win { score: number; band: string; factors: Factor[]; confidence?: Confidence; topLevers?: Lever[] }
interface Band { lowCents: number; medianCents: number; highCents: number; count: number; source: string }
interface Template { name: string; href: string; family: string }
interface Item {
  id: string; title: string; agency: string; type: string; naics: string;
  setAside: string; posted: string; deadline: string; url: string; description?: string;
  source: "sam" | "grants"; win: Win; band?: Band; templates?: Template[];
}

const CONFIDENCE_STYLE: Record<Confidence["level"], string> = {
  high: "bg-green-bg text-green",
  medium: "bg-sky text-slate dark:bg-sky-dark dark:text-slate-light",
  low: "bg-amber/10 text-amber",
};

function usd(cents: number): string {
  return `$${Math.round(cents / 100).toLocaleString("en-US")}`;
}
type DraftOutcome =
  | { mode: "ai"; text: string; model: string; tokensCharged: number }
  | { mode: "preview"; note: string; preview: string; upsellUrl: string };

export default function RadarClient() {
  const [q, setQ] = useState("");
  const [naics, setNaics] = useState("");
  const [profile, setProfile] = useState("");
  const [sam, setSam] = useState(true);
  const [grants, setGrants] = useState(true);
  const [items, setItems] = useState<Item[]>([]);
  const [flags, setFlags] = useState<{ sam: boolean; grants: boolean } | null>(null);
  const [loading, setLoading] = useState(false);
  const [drafts, setDrafts] = useState<Record<string, DraftOutcome>>({});
  const [busy, setBusy] = useState<string | null>(null);

  async function search(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    const sources = [sam ? "sam" : null, grants ? "grants" : null].filter(Boolean);
    try {
      const res = await fetch("/api/radar", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ q, naics, profile, sources }),
      });
      const data = await res.json();
      setItems(data.items ?? []);
      setFlags({ sam: data.sam?.sample, grants: data.grants?.sample });
    } finally {
      setLoading(false);
    }
  }

  async function autoDraft(item: Item, sectionType: string, tag: string) {
    const bkey = `${item.id}:${tag}`;
    setBusy(bkey);
    try {
      const res = await fetch("/api/tools/draft", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          sectionType,
          solicitation: `${item.title}\nAgency: ${item.agency}\nType: ${item.type}\nNAICS/Program: ${item.naics}\nSet-aside: ${item.setAside}\n${item.description ?? ""}`,
          capabilities: profile,
        }),
      });
      const data = await res.json();
      setDrafts((d) => ({ ...d, [bkey]: data }));
    } finally {
      setBusy(null);
    }
  }

  function renderDraft(key: string) {
    const o = drafts[key];
    if (!o) return null;
    return (
      <div className="mt-3 rounded-lg border border-border-light bg-warm p-4 text-sm dark:border-border-dark dark:bg-navy-dark/40">
        {o.mode === "preview" ? (
          <>
            <p className="mb-2 text-xs text-amber">{o.note}</p>
            <Markdown source={o.preview} />
          </>
        ) : (
          <Markdown source={o.text} />
        )}
        <AiDisclaimer />
      </div>
    );
  }

  return (
    <div>
      <form onSubmit={search} className="grid gap-3 sm:grid-cols-2">
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Keywords (e.g. cybersecurity, community health)" className="rounded-lg border border-border-light bg-white px-3 py-2 text-sm text-navy placeholder:text-gray-400 focus:border-slate focus:outline-none dark:border-border-dark dark:bg-surface-dark dark:text-white" />
        <input value={naics} onChange={(e) => setNaics(e.target.value)} placeholder="NAICS (contracts, optional)" className="rounded-lg border border-border-light bg-white px-3 py-2 text-sm text-navy placeholder:text-gray-400 focus:border-slate focus:outline-none dark:border-border-dark dark:bg-surface-dark dark:text-white" />
        <textarea value={profile} onChange={(e) => setProfile(e.target.value)} rows={2} placeholder="Your organization — capabilities, eligibility/set-aside, past performance. Powers the win-probability score and auto-draft." className="sm:col-span-2 rounded-lg border border-border-light bg-white px-3 py-2 text-sm text-navy placeholder:text-gray-400 focus:border-slate focus:outline-none dark:border-border-dark dark:bg-surface-dark dark:text-white" />
        <div className="flex items-center gap-4 text-sm text-navy dark:text-gray-200">
          <label className="flex items-center gap-2"><input type="checkbox" checked={sam} onChange={(e) => setSam(e.target.checked)} /> SAM.gov (contracts)</label>
          <label className="flex items-center gap-2"><input type="checkbox" checked={grants} onChange={(e) => setGrants(e.target.checked)} /> Grants.gov (grants)</label>
        </div>
        <button type="submit" onClick={() => tapFeedback()} disabled={loading} className="rounded-lg bg-navy px-5 py-3 font-semibold text-white transition active:scale-[0.98] hover:bg-navy-light disabled:opacity-60 dark:bg-slate dark:hover:bg-slate-light">
          {loading ? "Scanning…" : "Scan the radar (free)"}
        </button>
      </form>

      {flags && (flags.sam || flags.grants) && (
        <p className="mt-4 rounded-lg border border-amber/40 bg-amber/10 px-4 py-2 text-xs text-amber">
          Showing sample data for {[flags.sam && "SAM.gov", flags.grants && "Grants.gov"].filter(Boolean).join(" & ")}. Set the API keys to pull live.
        </p>
      )}

      <div className="mt-6 space-y-4">
        {items.map((o) => (
          <div key={o.source + o.id} className="rounded-xl border border-border-light bg-white p-5 dark:border-border-dark dark:bg-surface-dark">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <span className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${o.source === "grants" ? "bg-green-bg text-green" : "bg-sky text-slate dark:bg-sky-dark dark:text-slate-light"}`}>
                    {o.source === "grants" ? "Grant" : "Contract"}
                  </span>
                  <a href={o.url} target="_blank" rel="noreferrer" className="font-semibold text-navy hover:underline dark:text-white">{o.title}</a>
                </div>
                <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">{o.agency} · {o.naics} · {o.setAside}</p>
                <p className="mt-1 text-xs text-gray-400">Posted {o.posted || "—"} · Due {o.deadline || "—"}</p>
                {o.band && (
                  <p className="mt-1 text-xs text-slate dark:text-slate-light">
                    Award history ({o.band.source}): <strong>{usd(o.band.lowCents)}–{usd(o.band.highCents)}</strong> competitive band · median {usd(o.band.medianCents)} · {o.band.count} comparable awards
                  </p>
                )}
              </div>
              <div className="shrink-0 text-right">
                <div className="font-display text-2xl font-bold text-navy dark:text-white">{o.win.score}%</div>
                <div className="text-[11px] text-gray-400">{o.win.band}</div>
                {o.win.confidence && (
                  <span className={`mt-1 inline-block rounded-full px-2 py-0.5 text-[10px] font-semibold ${CONFIDENCE_STYLE[o.win.confidence.level]}`}>
                    {o.win.confidence.level} confidence · {o.win.confidence.pct}%
                  </span>
                )}
              </div>
            </div>

            {o.win.topLevers && o.win.topLevers.length > 0 && (
              <div className="mt-3 rounded-lg border border-slate/20 bg-sky/40 p-3 text-xs dark:border-slate/30 dark:bg-slate/10">
                <p className="font-semibold text-slate dark:text-slate-light">What moves the needle most</p>
                <ul className="mt-1 space-y-1 text-gray-600 dark:text-gray-300">
                  {o.win.topLevers.map((l) => (
                    <li key={l.name}>• <strong>{l.name}</strong> (+{l.gap} available) — {l.action}</li>
                  ))}
                </ul>
              </div>
            )}

            {o.templates && o.templates.length > 0 && (
              <div className="mt-3">
                <p className="text-xs font-semibold text-navy dark:text-gray-200">Start from a matching template</p>
                <div className="mt-1 flex flex-wrap gap-2">
                  {o.templates.map((t) => (
                    <Link
                      key={t.href}
                      href={t.href}
                      onClick={() => tapFeedback()}
                      className="rounded-full border border-border-light bg-white px-3 py-1 text-[11px] text-slate transition active:scale-95 hover:border-slate hover:bg-warm dark:border-border-dark dark:bg-surface-dark dark:text-slate-light dark:hover:bg-navy-light"
                    >
                      {t.name} ↗
                    </Link>
                  ))}
                </div>
              </div>
            )}

            <details className="mt-3">
              <summary className="cursor-pointer text-xs font-medium text-slate dark:text-slate-light">Why this score</summary>
              <ul className="mt-2 space-y-1 text-xs text-gray-600 dark:text-gray-400">
                {o.win.factors.map((f) => (
                  <li key={f.name}>• {f.name}: {f.points}/{f.weight} — {f.note}</li>
                ))}
              </ul>
              {o.win.confidence && <p className="mt-2 text-[11px] text-gray-400">{o.win.confidence.note}</p>}
            </details>

            <div className="mt-4 flex flex-wrap gap-2">
              <button onClick={() => { tapFeedback(); autoDraft(o, "Executive Summary", "draft"); }} disabled={busy === `${o.id}:draft`} className="rounded-lg bg-slate px-4 py-2 text-xs font-semibold text-white transition active:scale-95 hover:bg-slate-light disabled:opacity-60">
                {busy === `${o.id}:draft` ? "Drafting…" : "Auto-draft first pass"}
              </button>
              <button onClick={() => { tapFeedback(); autoDraft(o, "Capability Statement", "cap"); }} disabled={busy === `${o.id}:cap`} className="rounded-lg border border-border-light px-4 py-2 text-xs font-semibold text-navy transition active:scale-95 hover:bg-warm disabled:opacity-60 dark:border-border-dark dark:text-white dark:hover:bg-navy-light">
                {busy === `${o.id}:cap` ? "Drafting…" : "Capability statement"}
              </button>
            </div>
            {renderDraft(`${o.id}:draft`)}
            {renderDraft(`${o.id}:cap`)}
          </div>
        ))}
      </div>
    </div>
  );
}
