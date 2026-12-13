import type { Metadata } from "next";
import Link from "next/link";
import { blogPosts } from "@/data/blog";

export const metadata: Metadata = {
  title: "Blog — The GovCon & Grants Playbook",
  description:
    "Practical, no-fluff guides to winning government contracts and grants: Section L/M, capability statements, SAM.gov, price-to-win, teaming, SBIR, and more.",
};

function fmt(date: string): string {
  return new Date(date + "T00:00:00Z").toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });
}

export default function BlogIndex() {
  const posts = [...blogPosts].sort((a, b) => b.date.localeCompare(a.date));
  return (
    <section className="mx-auto max-w-5xl px-6 py-14">
      <h1 className="font-display text-4xl font-bold text-navy dark:text-white">The GovCon &amp; Grants Playbook</h1>
      <p className="mt-3 max-w-2xl text-gray-600 dark:text-gray-300">
        Practical guides to finding, writing, and winning government work — and the AI tools that do the heavy lifting.
      </p>

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {posts.map((p) => (
          <Link
            key={p.slug}
            href={`/blog/${p.slug}`}
            className="group flex flex-col rounded-xl border border-border-light bg-white p-6 transition hover:border-slate hover:shadow-sm dark:border-border-dark dark:bg-surface-dark"
          >
            <div className="flex items-center gap-3 text-xs text-gray-400">
              <span className="rounded-full bg-sky px-2 py-0.5 font-medium text-slate dark:bg-sky-dark dark:text-slate-light">{p.category}</span>
              <span>{fmt(p.date)}</span>
              <span>· {p.readTime}</span>
            </div>
            <h2 className="mt-3 font-display text-xl font-bold text-navy group-hover:text-slate dark:text-white dark:group-hover:text-slate-light">{p.title}</h2>
            <p className="mt-2 flex-1 text-sm text-gray-600 dark:text-gray-400">{p.excerpt}</p>
            <span className="mt-4 text-sm font-medium text-slate group-hover:underline dark:text-slate-light">Read →</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
