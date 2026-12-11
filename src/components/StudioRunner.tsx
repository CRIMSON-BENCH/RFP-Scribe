"use client";

import { useState } from "react";
import Link from "next/link";
import Markdown from "@/components/Markdown";
import AiDisclaimer from "@/components/AiDisclaimer";
import type { ToolField } from "@/lib/tool-forms";

type Outcome =
  | { mode: "ai"; text: string; model: string; tokensCharged: number }
  | { mode: "preview"; reason: string; preview: string; note: string; upsellUrl: string };

interface Props {
  slug: string;
  name: string;
  blurb: string;
  price: string;
  fields: ToolField[];
}

export default function StudioRunner({ slug, name, blurb, price, fields }: Props) {
  const [values, setValues] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [outcome, setOutcome] = useState<Outcome | null>(null);
  const [error, setError] = useState<string | null>(null);

  const set = (n: string, val: string) => setValues((v) => ({ ...v, [n]: val }));

  async function run(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setOutcome(null);
    try {
      const res = await fetch(`/api/tools/${slug}`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = await res.json();
      if (!res.ok) setError(data.message || data.error || "Something went wrong.");
      else setOutcome(data as Outcome);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <form onSubmit={run} className="space-y-4">
        {fields.map((f) => (
          <div key={f.name}>
            <label className="mb-1 block text-sm font-medium text-navy dark:text-gray-200">
              {f.label}
              {f.required && <span className="text-red"> *</span>}
            </label>
            {f.type === "textarea" ? (
              <textarea
                required={f.required}
                rows={6}
                placeholder={f.placeholder}
                value={values[f.name] ?? ""}
                onChange={(e) => set(f.name, e.target.value)}
                className="w-full rounded-lg border border-border-light bg-white px-3 py-2 text-sm text-navy placeholder:text-gray-400 focus:border-slate focus:outline-none dark:border-border-dark dark:bg-surface-dark dark:text-white"
              />
            ) : f.type === "select" ? (
              <select
                required={f.required}
                value={values[f.name] ?? ""}
                onChange={(e) => set(f.name, e.target.value)}
                className="w-full rounded-lg border border-border-light bg-white px-3 py-2 text-sm text-navy focus:border-slate focus:outline-none dark:border-border-dark dark:bg-surface-dark dark:text-white"
              >
                <option value="">Select…</option>
                {f.options?.map((o) => (
                  <option key={o} value={o}>
                    {o}
                  </option>
                ))}
              </select>
            ) : (
              <input
                type="text"
                required={f.required}
                placeholder={f.placeholder}
                value={values[f.name] ?? ""}
                onChange={(e) => set(f.name, e.target.value)}
                className="w-full rounded-lg border border-border-light bg-white px-3 py-2 text-sm text-navy placeholder:text-gray-400 focus:border-slate focus:outline-none dark:border-border-dark dark:bg-surface-dark dark:text-white"
              />
            )}
          </div>
        ))}
        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-lg bg-navy px-5 py-3 font-semibold text-white transition hover:bg-navy-light disabled:opacity-60 dark:bg-slate dark:hover:bg-slate-light"
        >
          {loading ? "Running…" : `Run ${name}`}
        </button>
        <p className="text-center text-xs text-gray-400">
          {price} · metered against your token balance. Free preview if you&rsquo;re not signed in or out of tokens.
        </p>
      </form>

      <div className="min-h-[12rem] rounded-xl border border-border-light bg-white p-5 dark:border-border-dark dark:bg-surface-dark">
        {!outcome && !error && !loading && (
          <p className="text-sm text-gray-400">{blurb} Results appear here.</p>
        )}
        {loading && <p className="text-sm text-gray-500">Working…</p>}
        {error && (
          <p className="rounded-lg bg-red/10 px-4 py-3 text-sm text-red">{error}</p>
        )}
        {outcome?.mode === "ai" && (
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-green-bg px-3 py-1 text-xs font-medium text-green">
              AI pass · {outcome.model} · {outcome.tokensCharged.toLocaleString()} tokens
            </div>
            <div className="text-sm"><Markdown source={outcome.text} /></div>
          </div>
        )}
        {outcome?.mode === "preview" && (
          <div>
            <div className="mb-3 rounded-lg border border-amber/40 bg-amber/10 px-4 py-3 text-sm text-amber">
              {outcome.note}{" "}
              <Link href={outcome.upsellUrl} className="font-semibold underline">
                Add tokens →
              </Link>
            </div>
            <div className="text-sm"><Markdown source={outcome.preview} /></div>
          </div>
        )}
        {outcome && <AiDisclaimer />}
      </div>
    </div>
  );
}
