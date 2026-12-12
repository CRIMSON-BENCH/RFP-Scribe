"use client";

import { useState } from "react";

export interface PlanView {
  id: string;
  name: string;
  blurb: string;
  features: string[];
  cta: string;
  highlight?: boolean;
  priceMonthly: string;
  priceYearly: string;
  isFree: boolean;
  isEnterprise: boolean;
}

async function startCheckout(id: string, cadence: "monthly" | "yearly") {
  try {
    const res = await fetch("/api/checkout", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ kind: "plan", id, cadence }),
    });
    if (res.status === 401) {
      window.location.href = "/login";
      return;
    }
    const data = await res.json();
    if (res.ok && data.url) window.location.href = data.url;
    else window.location.href = "/signup"; // checkout not live yet → start an account
  } catch {
    window.location.href = "/signup";
  }
}

export default function PricingTable({
  plans,
  acknowledgement,
}: {
  plans: PlanView[];
  acknowledgement?: string;
}) {
  const [yearly, setYearly] = useState(false);

  return (
    <div>
      <div className="flex items-center justify-center gap-3">
        <span className={!yearly ? "font-semibold text-navy dark:text-white" : "text-gray-400"}>Monthly</span>
        <button
          type="button"
          role="switch"
          aria-checked={yearly}
          aria-label="Toggle yearly billing"
          onClick={() => setYearly((y) => !y)}
          className="relative h-6 w-11 rounded-full bg-slate transition"
        >
          <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white transition ${yearly ? "left-5" : "left-0.5"}`} />
        </button>
        <span className={yearly ? "font-semibold text-navy dark:text-white" : "text-gray-400"}>
          Yearly <span className="text-green">−20%</span>
        </span>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {plans.map((p) => (
          <div
            key={p.id}
            className={`flex flex-col rounded-2xl border p-6 ${
              p.highlight
                ? "border-slate shadow-lg ring-1 ring-slate/30"
                : "border-border-light dark:border-border-dark"
            } bg-white dark:bg-surface-dark`}
          >
            {p.highlight && (
              <span className="mb-3 inline-block w-max rounded-full bg-slate px-3 py-1 text-xs font-semibold text-white">Most popular</span>
            )}
            <h3 className="font-display text-xl font-bold text-navy dark:text-white">{p.name}</h3>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">{p.blurb}</p>
            <div className="mt-4">
              <span className="font-display text-4xl font-bold text-navy dark:text-white">
                {p.isEnterprise ? "Custom" : yearly ? p.priceYearly : p.priceMonthly}
              </span>
              {!p.isFree && !p.isEnterprise && (
                <span className="text-sm text-gray-400"> {yearly ? "billed yearly" : "/ month"}</span>
              )}
            </div>
            <ul className="mt-6 flex-1 space-y-2">
              {p.features.map((f) => (
                <li key={f} className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-300">
                  <svg className="mt-0.5 h-4 w-4 shrink-0 text-green" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" /></svg>
                  {f}
                </li>
              ))}
            </ul>
            {p.isFree ? (
              <a href="/signup" className="mt-6 rounded-lg border border-border-light px-5 py-3 text-center font-semibold text-navy hover:bg-warm dark:border-border-dark dark:text-white dark:hover:bg-navy-light">
                {p.cta}
              </a>
            ) : p.isEnterprise ? (
              <a href="mailto:support@rfpscribe.com?subject=Enterprise%20inquiry" className="mt-6 rounded-lg border border-border-light px-5 py-3 text-center font-semibold text-navy hover:bg-warm dark:border-border-dark dark:text-white dark:hover:bg-navy-light">
                {p.cta}
              </a>
            ) : (
              <button
                onClick={() => startCheckout(p.id, yearly ? "yearly" : "monthly")}
                className={`mt-6 rounded-lg px-5 py-3 text-center font-semibold ${
                  p.highlight ? "bg-slate text-white hover:bg-slate-light" : "bg-navy text-white hover:bg-navy-light dark:bg-slate dark:hover:bg-slate-light"
                }`}
              >
                {p.cta}
              </button>
            )}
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
