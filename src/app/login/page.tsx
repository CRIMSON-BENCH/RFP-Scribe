import type { Metadata } from "next";
import Link from "next/link";
import { isAuthConfigured } from "@/lib/auth";
import LoginWidget from "@/components/LoginWidget";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Sign In",
  description: "Sign in to RFPScribe to manage proposals, run AI checks, and track opportunities.",
  robots: { index: false, follow: true },
};

export default function LoginPage() {
  return (
    <section className="flex min-h-[70vh] items-center justify-center bg-white py-20 dark:bg-navy-dark">
      <div className="mx-auto w-full max-w-md px-6 text-center">
        <h1 className="font-display text-3xl font-bold text-navy dark:text-white">Welcome Back</h1>
        <p className="mt-3 text-gray-600 dark:text-gray-300">Sign in to your RFPScribe account.</p>

        {isAuthConfigured() ? (
          <LoginWidget />
        ) : (
          <div className="mt-8 rounded-xl border border-border-light bg-warm p-6 dark:border-border-dark dark:bg-surface-dark">
            <p className="text-sm text-navy dark:text-gray-200">Sign-in is being finalized. Check back shortly.</p>
          </div>
        )}

        <p className="mt-6 text-xs text-gray-400">
          New here?{" "}
          <Link href="/signup" className="font-medium text-slate hover:underline dark:text-slate-light">Create an account</Link>
        </p>
      </div>
    </section>
  );
}
