import type { Metadata } from "next";
import Markdown from "@/components/Markdown";
import { licenseMarkdown } from "@/lib/license";
import { RIDER_SHORT, SITE_URL } from "@/lib/app";

export const metadata: Metadata = {
  title: "Template License Terms — RFPScribe",
  description:
    "The commercial-use license for RFPScribe's free proposal, grant, and compliance templates: single-business use, permitted uses, restrictions, and ownership.",
  alternates: { canonical: `${SITE_URL}/license` },
};

export default function LicensePage() {
  return (
    <article className="mx-auto max-w-3xl px-6 py-16">
      <Markdown source={licenseMarkdown()} />
      <p className="mt-12 rounded-lg border border-border-light bg-warm px-4 py-3 text-xs leading-relaxed text-gray-500 dark:border-border-dark dark:bg-surface-dark dark:text-gray-400">
        {RIDER_SHORT}
      </p>
    </article>
  );
}
