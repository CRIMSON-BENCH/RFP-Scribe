"use client";

import { useState } from "react";
import Link from "next/link";

/**
 * Free catalog-template download button. The template is a lead magnet: it
 * requires sign-in (never anonymous) but no payment. Handles the not-yet-
 * activated state gracefully so the page is honest before the Blob upload.
 */
export default function CatalogDownload({
  sku,
  priceUsd,
}: {
  sku: string;
  priceUsd: number;
}) {
  const [state, setState] = useState<"idle" | "loading" | "needauth" | "pending" | "error">("idle");
  const [msg, setMsg] = useState("");

  async function download() {
    setState("loading");
    setMsg("");
    try {
      const res = await fetch("/api/download", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ kind: "template", sku }),
      });
      if (res.status === 401 || res.status === 503) {
        const body = await res.json().catch(() => ({}));
        if (res.status === 401 || body.error === "auth_unconfigured") {
          setState("needauth");
          return;
        }
        setState("pending");
        setMsg(body.message || "This download activates at launch.");
        return;
      }
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        if (body.error === "not_available") {
          setState("pending");
          setMsg("This template activates at launch.");
          return;
        }
        setState("error");
        setMsg(body.message || "Download failed. Please try again.");
        return;
      }
      const { url } = (await res.json()) as { url: string };
      setState("idle");
      window.location.href = url;
    } catch {
      setState("error");
      setMsg("Download failed. Please try again.");
    }
  }

  const value =
    priceUsd > 0
      ? `Normally $${priceUsd.toFixed(2).replace(/\.00$/, "")} — free with a free account`
      : "Free with a free account";

  return (
    <div className="rounded-xl border border-border-light bg-white p-5 dark:border-border-dark dark:bg-surface-dark">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="font-semibold text-navy dark:text-white">Download this template — free</p>
          <p className="text-xs text-gray-500 dark:text-gray-400">{value}</p>
        </div>
        {state === "needauth" ? (
          <Link
            href="/signup"
            className="rounded-lg bg-navy px-6 py-3 font-semibold text-white hover:bg-navy-light dark:bg-slate dark:hover:bg-slate-light"
          >
            Sign in to download
          </Link>
        ) : (
          <button
            onClick={download}
            disabled={state === "loading"}
            className="rounded-lg bg-navy px-6 py-3 font-semibold text-white hover:bg-navy-light disabled:opacity-60 dark:bg-slate dark:hover:bg-slate-light"
          >
            {state === "loading" ? "Preparing…" : "Download free"}
          </button>
        )}
      </div>
      {state === "pending" && <p className="mt-3 text-sm text-slate dark:text-slate-light">{msg}</p>}
      {state === "error" && <p className="mt-3 text-sm text-red-600 dark:text-red-400">{msg}</p>}
      <p className="mt-3 text-[11px] leading-relaxed text-gray-400">
        Editable Word + PDF. Yours to customize per bid. A free account keeps your downloads and
        powers the AI tools when you add tokens. Licensed for single-business use — no resale or
        redistribution (each download includes a LICENSE.txt);{" "}
        <Link href="/license" className="underline hover:text-slate dark:hover:text-slate-light">
          see the License
        </Link>
        .
      </p>
    </div>
  );
}
