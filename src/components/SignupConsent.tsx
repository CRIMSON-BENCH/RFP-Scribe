"use client";

import { useState } from "react";
import Link from "next/link";
import { SignUp } from "@clerk/nextjs";

/**
 * Click-to-agree gate (BUILD-SPEC §3.6, guardrail #5). The user must accept the
 * versioned Terms + the RFPScribe rider before Clerk's signup form is revealed;
 * the authoritative, timestamped consent row is written server-side on first
 * authenticated load (see /dashboard + /api/consent).
 */
export default function SignupConsent({ version }: { version: string }) {
  const [agreed, setAgreed] = useState(false);

  return (
    <div className="mt-6 text-left">
      <label className="flex cursor-pointer items-start gap-3 rounded-lg border border-border-light bg-white p-4 text-sm text-navy dark:border-border-dark dark:bg-surface-dark dark:text-gray-200">
        <input
          type="checkbox"
          checked={agreed}
          onChange={(e) => setAgreed(e.target.checked)}
          className="mt-0.5 h-4 w-4 shrink-0 rounded border-border-light text-slate focus:ring-slate"
        />
        <span>
          I agree to RFPScribe&rsquo;s{" "}
          <Link href="/terms" className="font-medium text-slate underline dark:text-slate-light">
            Terms
          </Link>
          ,{" "}
          <Link href="/privacy" className="font-medium text-slate underline dark:text-slate-light">
            Privacy Policy
          </Link>
          , and the operative rider — <strong>no award is guaranteed</strong> and RFPScribe is{" "}
          <strong>not affiliated with any government agency</strong>.{" "}
          <span className="text-gray-400">(v{version})</span>
        </span>
      </label>

      {agreed ? (
        <div className="mt-6 flex justify-center">
          <SignUp
            routing="hash"
            signInUrl="/login"
            fallbackRedirectUrl="/dashboard"
          />
        </div>
      ) : (
        <p className="mt-4 text-center text-xs text-gray-400">
          Check the box above to continue to account creation.
        </p>
      )}
    </div>
  );
}
