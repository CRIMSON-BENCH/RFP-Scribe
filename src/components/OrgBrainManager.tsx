"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";

type Kind = "capability" | "past-performance" | "win-theme" | "answer";

interface Entry {
  id: string;
  kind: Kind;
  title: string;
  content: string;
  tags: string[];
  updatedAt: string;
}

const KINDS: { value: Kind; label: string }[] = [
  { value: "capability", label: "Capability statement" },
  { value: "past-performance", label: "Past performance" },
  { value: "win-theme", label: "Win theme" },
  { value: "answer", label: "Reusable answer" },
];

type Status = "loading" | "needs_auth" | "unprovisioned" | "ready" | "error";

export default function OrgBrainManager() {
  const [status, setStatus] = useState<Status>("loading");
  const [entries, setEntries] = useState<Entry[]>([]);
  const [kind, setKind] = useState<Kind>("capability");
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [tags, setTags] = useState("");
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);

  const load = useCallback(async () => {
    try {
      const res = await fetch("/api/org-brain", { cache: "no-store" });
      if (res.status === 401 || res.status === 503) {
        setStatus("needs_auth");
        return;
      }
      const data = (await res.json()) as { error?: string; entries?: Entry[] };
      if (data.error === "storage_unprovisioned") {
        setStatus("unprovisioned");
        return;
      }
      setEntries(data.entries ?? []);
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
    if (!title.trim() || !content.trim()) return;
    setSaving(true);
    setMsg(null);
    try {
      const res = await fetch("/api/org-brain", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          kind,
          title,
          content,
          tags: tags.split(",").map((t) => t.trim()).filter(Boolean),
        }),
      });
      const data = (await res.json()) as { entry?: Entry; message?: string };
      if (!res.ok || !data.entry) {
        setMsg(data.message ?? "Couldn't save that entry.");
      } else {
        setEntries((prev) => [data.entry!, ...prev]);
        setTitle("");
        setContent("");
        setTags("");
      }
    } finally {
      setSaving(false);
    }
  }

  async function remove(id: string) {
    setEntries((prev) => prev.filter((e) => e.id !== id));
    await fetch(`/api/org-brain?id=${encodeURIComponent(id)}`, { method: "DELETE" });
  }

  if (status === "loading") {
    return <p className="text-sm text-neutral-500">Loading your library…</p>;
  }
  if (status === "needs_auth") {
    return (
      <div className="rounded-lg border border-neutral-200 p-4 text-sm dark:border-neutral-800">
        Your Org Brain is private.{" "}
        <a href="/signup" className="font-semibold underline">
          Sign in
        </a>{" "}
        to build a reusable library your proposals draw from.
      </div>
    );
  }
  if (status === "unprovisioned") {
    return (
      <div className="rounded-lg border border-amber-300 bg-amber-50 p-4 text-sm text-amber-900 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-200">
        Org Brain storage activates once the database is connected
        (<code>DATABASE_URL</code> in the RFPScribe Vercel env). You can still use every drafting tool meanwhile.
      </div>
    );
  }
  if (status === "error") {
    return <p className="text-sm text-red-600">Couldn&apos;t load your library. Refresh to try again.</p>;
  }

  return (
    <div className="space-y-8">
      <form onSubmit={add} className="space-y-3 rounded-xl border border-neutral-200 p-4 dark:border-neutral-800">
        <div className="flex flex-wrap gap-3">
          <select
            value={kind}
            onChange={(e) => setKind(e.target.value as Kind)}
            className="rounded-md border border-neutral-300 bg-transparent px-3 py-2 text-sm dark:border-neutral-700"
          >
            {KINDS.map((k) => (
              <option key={k.value} value={k.value}>
                {k.label}
              </option>
            ))}
          </select>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Title (e.g. Cybersecurity capability — CMMC L2)"
            className="min-w-[16rem] flex-1 rounded-md border border-neutral-300 bg-transparent px-3 py-2 text-sm dark:border-neutral-700"
          />
        </div>
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="The reusable content — written in your organization's own voice. Drafts will draw from this."
          rows={4}
          className="w-full rounded-md border border-neutral-300 bg-transparent px-3 py-2 text-sm dark:border-neutral-700"
        />
        <div className="flex flex-wrap items-center gap-3">
          <input
            value={tags}
            onChange={(e) => setTags(e.target.value)}
            placeholder="tags, comma, separated"
            className="flex-1 rounded-md border border-neutral-300 bg-transparent px-3 py-2 text-sm dark:border-neutral-700"
          />
          <button
            type="submit"
            disabled={saving || !title.trim() || !content.trim()}
            className="rounded-md bg-neutral-900 px-4 py-2 text-sm font-semibold text-white disabled:opacity-50 dark:bg-white dark:text-neutral-900"
          >
            {saving ? "Saving…" : "Add to Org Brain"}
          </button>
        </div>
        {msg && <p className="text-sm text-red-600">{msg}</p>}
      </form>

      {entries.length === 0 ? (
        <p className="text-sm text-neutral-500">
          Nothing saved yet. Add your capability statements, past performance, and win themes once — every draft
          reuses them.
        </p>
      ) : (
        <ul className="space-y-3">
          {entries.map((e) => (
            <li key={e.id} className="rounded-lg border border-neutral-200 p-4 dark:border-neutral-800">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="rounded bg-neutral-100 px-2 py-0.5 text-xs font-medium text-neutral-600 dark:bg-neutral-800 dark:text-neutral-300">
                    {KINDS.find((k) => k.value === e.kind)?.label ?? e.kind}
                  </span>
                  <h3 className="mt-2 font-semibold">{e.title}</h3>
                </div>
                <button
                  onClick={() => remove(e.id)}
                  className="text-xs text-neutral-400 underline hover:text-red-600"
                  aria-label={`Delete ${e.title}`}
                >
                  Delete
                </button>
              </div>
              <p className="mt-2 whitespace-pre-wrap text-sm text-neutral-700 dark:text-neutral-300">{e.content}</p>
              {e.tags.length > 0 && (
                <p className="mt-2 text-xs text-neutral-400">{e.tags.map((t) => `#${t}`).join(" ")}</p>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
