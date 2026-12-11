import type { Metadata } from "next";
import Link from "next/link";
import { getAuthedUserId, isAuthConfigured } from "@/lib/auth";
import ApiKeys from "@/components/ApiKeys";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Account",
  robots: { index: false, follow: false },
};

export default async function AccountPage() {
  if (!isAuthConfigured()) {
    return (
      <section className="mx-auto max-w-2xl px-6 py-24 text-center">
        <h1 className="font-display text-3xl font-bold text-navy dark:text-white">Account</h1>
        <p className="mt-3 text-gray-600 dark:text-gray-300">Accounts aren&rsquo;t live yet.</p>
      </section>
    );
  }
  const userId = await getAuthedUserId();
  if (!userId) {
    return (
      <section className="mx-auto max-w-2xl px-6 py-24 text-center">
        <h1 className="font-display text-3xl font-bold text-navy dark:text-white">Account</h1>
        <p className="mt-3 text-gray-600 dark:text-gray-300">Please sign in.</p>
        <Link href="/login" className="mt-6 inline-block rounded-lg bg-navy px-6 py-3 font-semibold text-white hover:bg-navy-light dark:bg-slate">
          Sign in
        </Link>
      </section>
    );
  }
  return (
    <section className="mx-auto max-w-3xl px-6 py-14">
      <h1 className="font-display text-3xl font-bold text-navy dark:text-white">Account &amp; API</h1>
      <p className="mt-3 text-gray-600 dark:text-gray-300">
        Manage your profile, billing, and API keys. Developer access (REST + MCP) is available on Pro and above.
      </p>
      <div className="mt-8 rounded-xl border border-border-light bg-white p-6 dark:border-border-dark dark:bg-surface-dark">
        <div className="flex items-center justify-between">
          <h2 className="font-semibold text-navy dark:text-white">API keys</h2>
          <Link href="/developers" className="text-sm font-medium text-slate hover:underline dark:text-slate-light">API docs →</Link>
        </div>
        <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
          Keyed, metered access to the RFPScribe REST API and MCP server. Keys spend your token balance, same as the app.
        </p>
        <div className="mt-5">
          <ApiKeys />
        </div>
      </div>
    </section>
  );
}
