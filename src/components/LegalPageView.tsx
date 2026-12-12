import { notFound } from "next/navigation";
import { getLegalPage } from "@/lib/legal";
import { RIDER_SHORT } from "@/lib/app";
import Markdown from "./Markdown";

/** Renders one shared legal page (BUILD-SPEC §3.6) with the RFPScribe rider note. */
export default function LegalPageView({ slug }: { slug: string }) {
  const page = getLegalPage(slug);
  if (!page) notFound();

  return (
    <article className="mx-auto max-w-3xl px-6 py-16">
      <Markdown source={page.markdown} />
      <p className="mt-12 rounded-lg border border-border-light bg-warm px-4 py-3 text-xs leading-relaxed text-gray-500 dark:border-border-dark dark:bg-surface-dark dark:text-gray-400">
        {RIDER_SHORT}
      </p>
    </article>
  );
}
