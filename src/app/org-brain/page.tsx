import type { Metadata } from "next";
import OrgBrainManager from "@/components/OrgBrainManager";

export const metadata: Metadata = {
  title: "Org Brain — your reusable proposal library | RFPScribe",
  description:
    "Save your capability statements, past performance, win themes, and reusable answers once. Every RFPScribe draft reuses them in your own voice.",
  robots: { index: false, follow: true },
};

export default function OrgBrainPage() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-12">
      <h1 className="text-3xl font-bold tracking-tight">Org Brain</h1>
      <p className="mt-3 text-neutral-600 dark:text-neutral-300">
        Your reusable proposal library. Save your capability statements, past performance, win themes, and
        best answers once — and every draft, past-performance write-up, and compliance response pulls from your
        own words instead of inventing them. The more you add, the sharper every bid gets.
      </p>
      <div className="mt-8">
        <OrgBrainManager />
      </div>
    </main>
  );
}
