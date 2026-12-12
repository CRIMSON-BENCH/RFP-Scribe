"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";

const STAGES = ["identify", "qualify", "capture", "proposal", "submitted", "won", "lost"] as const;
type Stage = (typeof STAGES)[number];
const LABEL: Record<Stage, string> = {
  identify: "Identify",
  qualify: "Qualify",
  capture: "Capture",
  proposal: "Proposal",
  submitted: "Submitted",
  won: "Won",
  lost: "Lost",
};

interface Pursuit {
  id: string;
  title: string;
  agency: string | null;
  stage: Stage;
  valueCents: number | null;
  dueDate: string | null;
  sourceUrl: string | null;
  notes: string | null;
}

type Status = "loading" | "needs_auth" | "unprovisioned" | "ready" | "error";

function usd(cents: number): string {
  return `$${Math.round(cents / 100).toLocaleString("en-US")}`;
}

function dueMeta(due: string | null): { label: string; cls: string } | null {
  if (!due) return null;
  const days = Math.ceil((new Date(due + "T00:00:00").getTime() - Date.now()) / 86_400_000);
  if (days < 0) return { label: `Overdue ${-days}d`, cls: "text-red" };
  if (days <= 7) return { label: `Due in ${days}d`, cls: "text-amber" };
  return { label: `Due ${due}`, cls: "text-gray-400" };
}

export default function PipelineBoard() {
  const [status, setStatus] = useState<Status>("loading");
  const [items, setItems] = useState<Pursuit[]>([]);
  const [title, setTitle] = useState("");
  const [agency, setAgency] = useState("");
  const [value, setValue] = useState("");
  const [due, setDue] = useState("");

  const load = useCallback(async () => {
    try {
      const res = await fetch("/api/pipeline", { cache: "no-store" });
      if (res.status === 401 || res.status === 503) return setStatus("needs_auth");
      const data = (await res.json()) as { error?: string; pursuits?: Pursuit[] };
      if (data.error === "storage_unprovisioned") return setStatus("unprovisioned");
      setItems(data.pursuits ?? []);
      setStatus("ready");
    } catch {
      setStatus("error");
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  async function add(e: FormEvent) {
    e.preventDefault();
    if (!title.trim()) return;
    const num = parseFloat(value.replace(/[^0-9.]/g, ""));
    const res = await fetch("/api/pipeline", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        title,
        agency,
        valueCents: Number.isFinite(num) && num > 0 ? Math.round(num * 100) : null,
        dueDate: due || null,
      }),
    });
    const data = (await res.json()) as { pursuit?: Pursuit };
    if (data.pursuit) {
      setItems((p) => [data.pursuit!, ...p]);
      setTitle("");
      setAgency("");
      setValue("");
      setDue("");
    }
  }

  async function move(id: string, stage: Stage) {
    setItems((p) => p.map((it) => (it.id === id ? { ...it, stage } : it)));
    await fetch("/api/pipeline", {
      method: "PATCH",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ id, stage }),
    });
  }

  async function remove(id: string) {
    setItems((p) => p.filter((it) => it.id !== id));
    await fetch(`/api/pipeline?id=${encodeURIComponent(id)}`, { method: "DELETE" });
  }

  if (status === "loading") return <p className="text-sm text-gray-400">Loading your pipeline…</p>;
  if (status === "needs_auth")
    return (
      <div className="rounded-lg border border-border-light p-4 text-sm dark:border-border-dark">
        Your pipeline is private.{" "}
        <a href="/signup" className="font-semibold underline">
          Sign in
        </a>{" "}
        to track pursuits and deadlines.
      </div>
    );
  if (status === "unprovisioned")
    return (
      <div className="rounded-lg border border-amber/40 bg-amber/10 p-4 text-sm text-amber">
        The pipeline activates once the database is connected (<code>DATABASE_URL</code> in the RFPScribe Vercel env).
      </div>
    );
  if (status === "error") return <p className="text-sm text-red">Couldn&apos;t load your pipeline. Refresh to try again.</p>;

  return (
    <div className="space-y-6">
      <form onSubmit={add} className="grid gap-3 rounded-xl border border-border-light p-4 sm:grid-cols-4 dark:border-border-dark">
        <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Opportunity title *" className="sm:col-span-2 rounded-md border border-border-light bg-white px-3 py-2 text-sm text-navy placeholder:text-gray-400 dark:border-border-dark dark:bg-surface-dark dark:text-white" />
        <input value={agency} onChange={(e) => setAgency(e.target.value)} placeholder="Agency" className="rounded-md border border-border-light bg-white px-3 py-2 text-sm text-navy placeholder:text-gray-400 dark:border-border-dark dark:bg-surface-dark dark:text-white" />
        <input value={value} onChange={(e) => setValue(e.target.value)} placeholder="Value (e.g. 450000)" className="rounded-md border border-border-light bg-white px-3 py-2 text-sm text-navy placeholder:text-gray-400 dark:border-border-dark dark:bg-surface-dark dark:text-white" />
        <input type="date" value={due} onChange={(e) => setDue(e.target.value)} className="rounded-md border border-border-light bg-white px-3 py-2 text-sm text-navy dark:border-border-dark dark:bg-surface-dark dark:text-white" />
        <button type="submit" disabled={!title.trim()} className="rounded-md bg-navy px-4 py-2 text-sm font-semibold text-white disabled:opacity-50 sm:col-span-3 dark:bg-slate">
          Add pursuit
        </button>
      </form>

      <div className="flex gap-4 overflow-x-auto pb-4">
        {STAGES.map((stage) => {
          const col = items.filter((it) => it.stage === stage);
          const total = col.reduce((a, it) => a + (it.valueCents ?? 0), 0);
          return (
            <div key={stage} className="w-64 shrink-0">
              <div className="mb-2 flex items-center justify-between">
                <h3 className="text-sm font-semibold text-navy dark:text-white">{LABEL[stage]}</h3>
                <span className="text-xs text-gray-400">{col.length}{total > 0 ? ` · ${usd(total)}` : ""}</span>
              </div>
              <div className="space-y-2">
                {col.map((it) => {
                  const dm = dueMeta(it.dueDate);
                  return (
                    <div key={it.id} className="rounded-lg border border-border-light bg-white p-3 text-sm dark:border-border-dark dark:bg-surface-dark">
                      <div className="flex items-start justify-between gap-2">
                        {it.sourceUrl ? (
                          <a href={it.sourceUrl} target="_blank" rel="noreferrer" className="font-medium text-navy hover:underline dark:text-white">{it.title}</a>
                        ) : (
                          <span className="font-medium text-navy dark:text-white">{it.title}</span>
                        )}
                        <button onClick={() => remove(it.id)} className="text-xs text-gray-300 hover:text-red" aria-label="Delete">×</button>
                      </div>
                      {it.agency && <p className="mt-0.5 text-xs text-gray-500">{it.agency}</p>}
                      <p className="mt-1 flex items-center justify-between text-xs">
                        <span className="text-gray-500">{it.valueCents ? usd(it.valueCents) : ""}</span>
                        {dm && <span className={dm.cls}>{dm.label}</span>}
                      </p>
                      <select
                        value={it.stage}
                        onChange={(e) => move(it.id, e.target.value as Stage)}
                        className="mt-2 w-full rounded border border-border-light bg-transparent px-2 py-1 text-xs dark:border-border-dark"
                        aria-label="Move stage"
                      >
                        {STAGES.map((s) => (
                          <option key={s} value={s}>
                            {LABEL[s]}
                          </option>
                        ))}
                      </select>
                    </div>
                  );
                })}
                {col.length === 0 && <p className="text-xs text-gray-300">—</p>}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
