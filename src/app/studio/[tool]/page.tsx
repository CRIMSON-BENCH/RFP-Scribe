import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { STUDIO_TOOLS, getStudioTool } from "@/lib/tools";
import { getToolFields } from "@/lib/tool-forms";
import StudioRunner from "@/components/StudioRunner";
import OpportunitySearch from "@/components/OpportunitySearch";
import { RIDER_SHORT } from "@/lib/app";

export function generateStaticParams() {
  return STUDIO_TOOLS.map((t) => ({ tool: t.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ tool: string }>;
}): Promise<Metadata> {
  const { tool } = await params;
  const t = getStudioTool(tool);
  if (!t) return {};
  return {
    title: `${t.name} — RFPScribe AI Studio`,
    description: t.blurb,
  };
}

export default async function ToolPage({
  params,
}: {
  params: Promise<{ tool: string }>;
}) {
  const { tool } = await params;
  const t = getStudioTool(tool);
  if (!t) notFound();

  return (
    <section className="mx-auto max-w-6xl px-6 py-12">
      <Link href="/studio" className="text-sm text-slate hover:underline dark:text-slate-light">
        ← All tools
      </Link>
      <div className="mt-3 flex flex-wrap items-center gap-3">
        <h1 className="font-display text-3xl font-bold text-navy dark:text-white">{t.name}</h1>
        <span className="rounded-full bg-sky px-3 py-1 text-xs font-medium text-slate dark:bg-sky-dark dark:text-slate-light">
          {t.price}
        </span>
      </div>
      <p className="mt-2 max-w-2xl text-gray-600 dark:text-gray-300">{t.blurb}</p>

      <div className="mt-8">
        {tool === "opportunities" ? (
          <OpportunitySearch />
        ) : (
          <StudioRunner
            slug={t.slug}
            name={t.name}
            blurb={t.blurb}
            price={t.price}
            fields={getToolFields(t.slug)}
          />
        )}
      </div>

      <p className="mt-12 max-w-3xl text-xs leading-relaxed text-gray-400">{RIDER_SHORT}</p>
    </section>
  );
}
