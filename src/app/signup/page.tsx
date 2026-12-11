import type { Metadata } from "next";
import Link from "next/link";
import { isAuthConfigured } from "@/lib/auth";
import { LEGAL_VERSION } from "@/lib/consent";
import SignupConsent from "@/components/SignupConsent";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Get Started Free",
  description:
    "Create your RFPScribe account and start searching opportunities and drafting winning government proposals in minutes.",
  robots: { index: false, follow: true },
};

export default function SignupPage() {
  return (
    <section className="flex min-h-[70vh] items-center justify-center bg-white py-20 dark:bg-navy-dark">
      <div className="mx-auto w-full max-w-md px-6 text-center">
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-sky dark:bg-sky-dark">
          <svg className="h-8 w-8 text-slate dark:text-slate-light" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />
          </svg>
        </div>
        <h1 className="font-display text-3xl font-bold text-navy dark:text-white">Create Your Account</h1>
        <p className="mt-3 text-gray-600 dark:text-gray-300">
          Start free. Search opportunities and preview every AI tool — add tokens when you&rsquo;re ready to run them.
        </p>

        {isAuthConfigured() ? (
          <SignupConsent version={LEGAL_VERSION} />
        ) : (
          <div className="mt-8 rounded-xl border border-border-light bg-warm p-6 text-left dark:border-border-dark dark:bg-surface-dark">
            <p className="text-sm text-navy dark:text-gray-200">
              Account sign-up is being finalized. By creating an account you will agree to our{" "}
              <Link href="/terms" className="font-medium text-slate underline dark:text-slate-light">Terms</Link>{" "}
              and{" "}
              <Link href="/privacy" className="font-medium text-slate underline dark:text-slate-light">Privacy Policy</Link>
              . RFPScribe does not guarantee any award and is not affiliated with any government agency.{" "}
              <span className="text-gray-400">(terms v{LEGAL_VERSION})</span>
            </p>
          </div>
        )}

        <p className="mt-6 text-xs text-gray-400">
          Already have an account?{" "}
          <Link href="/login" className="font-medium text-slate hover:underline dark:text-slate-light">Sign in</Link>
        </p>
      </div>
    </section>
  );
}
