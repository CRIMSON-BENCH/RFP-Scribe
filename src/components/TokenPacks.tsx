"use client";

export interface PackView {
  id: string;
  name: string;
  tokens: number;
  price: string;
  blurb: string;
}

async function buyPack(id: string) {
  try {
    const res = await fetch("/api/checkout", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ kind: "tokens", id }),
    });
    if (res.status === 401) {
      window.location.href = "/login";
      return;
    }
    const data = await res.json();
    if (res.ok && data.url) window.location.href = data.url;
    else window.location.href = "/signup";
  } catch {
    window.location.href = "/signup";
  }
}

export default function TokenPacks({
  packs,
  acknowledgement,
}: {
  packs: PackView[];
  acknowledgement?: string;
}) {
  return (
    <div>
    <div className="grid gap-6 sm:grid-cols-3">
      {packs.map((p) => (
        <div key={p.id} className="flex flex-col rounded-2xl border border-border-light bg-white p-6 dark:border-border-dark dark:bg-surface-dark">
          <h3 className="font-display text-lg font-bold text-navy dark:text-white">{p.name}</h3>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">{p.blurb}</p>
          <div className="mt-4">
            <span className="font-display text-3xl font-bold text-navy dark:text-white">{p.price}</span>
          </div>
          <p className="mt-1 text-sm text-gray-400">{p.tokens.toLocaleString("en-US")} tokens</p>
          <button
            onClick={() => buyPack(p.id)}
            className="mt-6 rounded-lg bg-navy px-5 py-3 font-semibold text-white hover:bg-navy-light dark:bg-slate dark:hover:bg-slate-light"
          >
            Buy tokens
          </button>
        </div>
      ))}
      </div>
      {acknowledgement && (
        <p className="mx-auto mt-6 max-w-2xl text-center text-xs leading-relaxed text-gray-400">
          {acknowledgement}
        </p>
      )}
    </div>
  );
}
