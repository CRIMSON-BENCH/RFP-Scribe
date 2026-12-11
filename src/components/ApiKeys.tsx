"use client";

import { useCallback, useEffect, useState } from "react";

interface KeyRow {
  key_prefix: string | null;
  name: string | null;
  active: boolean;
  created_at: string;
  last_used_at: string | null;
}

export default function ApiKeys() {
  const [keys, setKeys] = useState<KeyRow[]>([]);
  const [name, setName] = useState("default");
  const [newKey, setNewKey] = useState<string | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    try {
      const r = await fetch("/api/keys");
      const d = await r.json();
      if (r.ok) setKeys(d.keys || []);
      else setErr(d.error || "unavailable");
    } catch {
      setErr("unavailable");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  async function create() {
    setErr(null);
    const r = await fetch("/api/keys", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ name }),
    });
    const d = await r.json();
    if (r.ok) {
      setNewKey(d.key);
      load();
    } else setErr(d.error || "failed");
  }

  async function revoke(prefix: string) {
    await fetch("/api/keys", {
      method: "DELETE",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ prefix }),
    });
    load();
  }

  if (err === "db_unconfigured" || err === "auth_unconfigured") {
    return (
      <p className="text-sm text-gray-500 dark:text-gray-400">
        API keys unlock once the backend is configured (Clerk + database). Your developer plan is ready on Pro and above.
      </p>
    );
  }

  return (
    <div>
      {newKey && (
        <div className="mb-4 rounded-lg border border-green/40 bg-green-bg px-4 py-3 text-sm text-green">
          <p className="font-semibold">Copy your key now — it won&rsquo;t be shown again:</p>
          <code className="mt-2 block break-all rounded bg-white/60 px-2 py-1 font-mono text-xs text-navy">{newKey}</code>
        </div>
      )}

      <div className="flex flex-wrap items-end gap-3">
        <div>
          <label className="mb-1 block text-xs font-medium text-gray-500">Key name</label>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="rounded-lg border border-border-light bg-white px-3 py-2 text-sm text-navy focus:border-slate focus:outline-none dark:border-border-dark dark:bg-surface-dark dark:text-white"
          />
        </div>
        <button onClick={create} className="rounded-lg bg-slate px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-light">
          Create key
        </button>
      </div>

      <div className="mt-6">
        {loading ? (
          <p className="text-sm text-gray-400">Loading…</p>
        ) : keys.length === 0 ? (
          <p className="text-sm text-gray-400">No keys yet.</p>
        ) : (
          <ul className="divide-y divide-border-light dark:divide-border-dark">
            {keys.map((k) => (
              <li key={k.key_prefix} className="flex items-center justify-between py-3">
                <div>
                  <span className="font-mono text-sm text-navy dark:text-white">{k.key_prefix}…</span>
                  <span className="ml-2 text-xs text-gray-400">{k.name}{k.active ? "" : " · revoked"}</span>
                </div>
                {k.active && k.key_prefix && (
                  <button onClick={() => revoke(k.key_prefix!)} className="text-xs font-medium text-red hover:underline">
                    Revoke
                  </button>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
