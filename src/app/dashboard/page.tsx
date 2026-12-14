import type { Metadata } from "next";
import Link from "next/link";
import { getAuthedUserId, isAuthConfigured } from "@/lib/auth";
import { recordConsent, hasConsented } from "@/lib/consent";
import { getBalance, isWalletConfigured } from "@/lib/wallet";
import { getActivePlan } from "@/lib/entitlements";
import { STUDIO_TOOLS } from "@/lib/tools";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Dashboard",
  robots: { index: false, follow: false },
};

function Notice({ title, body, cta }: { title: string; body: string; cta?: boolean }) {
  return (
    <section className="mx-auto max-w-2xl px-6 py-24 text-center">
      <h1 className="font-display text-3xl font-bold text-navy dark:text-white">{title}</h1>
      <p className="mt-3 text-gray-600 dark:text-gray-300">{body}</p>
      {cta && (
        <Link
          href="/login"
          className="mt-8 inline-block rounded-lg bg-navy px-6 py-3 font-semibold text-white hover:bg-navy-light dark:bg-slate dark:hover:bg-slate-light"
        >
          Sign in
        </Link>
      )}
    </section>
  );
}

export default async function DashboardPage() {
  if (!isAuthConfigured()) {
    return <Notice title="Dashboard" body="Accounts aren't live yet — check back shortly." />;
  }

  const userId = await getAuthedUserId();
  if (!userId) {
    return <Notice title="Sign in required" body="Sign in to see your workspace." cta />;
  }

  // Ensure a versioned consent record exists for this user (idempotent, §3.6).
  try {
    if (!(await hasConsented(userId))) await recordConsent({ userId });
  } catch {
    /* DB not configured yet — consent captured once DATABASE_URL is set. */
  }

  const [balance, plan] = await Promise.all([getBalance(userId), getActivePlan(userId)]);

  return (
    <section className="mx-auto max-w-6xl px-6 py-14">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <h1 className="font-display text-3xl font-bold text-navy dark:text-white">Your workspace</h1>
          <p className="mt-2 text-gray-600 dark:text-gray-300">
            Draft, check, and win. Every AI tool is metered against your token balance.
          </p>
        </div>
        <div className="flex gap-4">
          <div className="rounded-xl border border-border-light bg-white px-5 py-3 text-center dark:border-border-dark dark:bg-surface-dark">
            <div className="text-xs uppercase tracking-wide text-gray-400">Plan</div>
            <div className="mt-1 text-lg font-semibold capitalize text-navy dark:text-white">{plan}</div>
          </div>
          <div className="rounded-xl border border-border-light bg-white px-5 py-3 text-center dark:border-border-dark dark:bg-surface-dark">
            <div className="text-xs uppercase tracking-wide text-gray-400">Tokens</div>
            <div className="mt-1 text-lg font-semibold text-navy dark:text-white">
              {isWalletConfigured() ? balance.toLocaleString("en-US") : "—"}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap gap-3">
        <Link data-commerce href="/pricing#tokens" className="rounded-lg bg-slate px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-light">
          Add tokens
        </Link>
        <Link data-commerce href="/pricing" className="rounded-lg border border-border-light px-5 py-2.5 text-sm font-semibold text-navy hover:bg-warm dark:border-border-dark dark:text-white dark:hover:bg-surface-dark">
          Upgrade plan
        </Link>
        <Link href="/account" className="rounded-lg border border-border-light px-5 py-2.5 text-sm font-semibold text-navy hover:bg-warm dark:border-border-dark dark:text-white dark:hover:bg-surface-dark">
          API keys
        </Link>
      </div>

      <h2 className="mt-12 text-sm font-semibold uppercase tracking-wider text-gray-400">AI tools</h2>
      <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {STUDIO_TOOLS.map((t) => (
          <Link
            key={t.slug}
            href={`/studio/${t.slug}`}
            className="group rounded-xl border border-border-light bg-white p-5 transition hover:border-slate hover:shadow-sm dark:border-border-dark dark:bg-surface-dark"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-navy dark:text-white">{t.name}</h3>
              <span className="rounded-full bg-sky px-2 py-0.5 text-[11px] font-medium text-slate dark:bg-sky-dark dark:text-slate-light">
                {t.price}
              </span>
            </div>
            <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">{t.blurb}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
