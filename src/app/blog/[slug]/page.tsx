import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getBlogPost, getAllBlogSlugs } from "@/data/blog";
import Markdown from "@/components/Markdown";
import JsonLd from "@/components/JsonLd";
import { breadcrumbLd } from "@/lib/seo";
import { SITE_URL, RIDER_SHORT } from "@/lib/app";

export function generateStaticParams() {
  return getAllBlogSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const p = getBlogPost(slug);
  if (!p) return {};
  return { title: p.title, description: p.excerpt };
}

function fmt(date: string): string {
  return new Date(date + "T00:00:00Z").toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const p = getBlogPost(slug);
  if (!p) notFound();

  const related = p.related
    .map((s) => getBlogPost(s))
    .filter((x): x is NonNullable<typeof x> => Boolean(x));

  const articleLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: p.title,
    description: p.excerpt,
    datePublished: p.date,
    dateModified: p.date,
    author: { "@type": "Organization", name: p.author },
    publisher: { "@type": "Organization", name: "RFPScribe" },
    mainEntityOfPage: `${SITE_URL}/blog/${p.slug}`,
  };

  return (
    <>
      <JsonLd
        data={[
          articleLd,
          breadcrumbLd([
            { name: "Home", url: `${SITE_URL}/` },
            { name: "Blog", url: `${SITE_URL}/blog` },
            { name: p.title, url: `${SITE_URL}/blog/${p.slug}` },
          ]),
        ]}
      />
      <article className="mx-auto max-w-3xl px-6 py-14">
        <nav className="mb-6 text-sm text-gray-400" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-navy dark:hover:text-white">Home</Link>
          {" / "}
          <Link href="/blog" className="hover:text-navy dark:hover:text-white">Blog</Link>
          {" / "}
          <span className="text-navy dark:text-white">{p.category}</span>
        </nav>

        <div className="flex items-center gap-3 text-xs text-gray-400">
          <span className="rounded-full bg-sky px-2 py-0.5 font-medium text-slate dark:bg-sky-dark dark:text-slate-light">{p.category}</span>
          <span>{fmt(p.date)}</span>
          <span>· {p.readTime}</span>
        </div>
        <h1 className="mt-3 font-display text-3xl font-bold text-navy md:text-4xl dark:text-white">{p.title}</h1>
        <p className="mt-4 text-lg text-gray-600 dark:text-gray-300">{p.excerpt}</p>

        <div className="mt-8">
          <Markdown source={p.body} />
        </div>

        <div className="mt-10 rounded-xl border border-border-light bg-warm p-6 text-center dark:border-border-dark dark:bg-surface-dark">
          <p className="font-semibold text-navy dark:text-white">Put this to work in RFPScribe.</p>
          <Link href="/studio" className="mt-4 inline-block rounded-lg bg-navy px-6 py-3 font-semibold text-white hover:bg-navy-light dark:bg-slate dark:hover:bg-slate-light">
            Open the AI Studio
          </Link>
        </div>

        {related.length > 0 && (
          <div className="mt-12">
            <h2 className="mb-4 text-lg font-bold text-navy dark:text-white">Keep reading</h2>
            <div className="grid gap-3 sm:grid-cols-2">
              {related.map((r) => (
                <Link key={r.slug} href={`/blog/${r.slug}`} className="rounded-lg border border-border-light bg-white p-4 text-sm font-medium text-slate hover:shadow-sm dark:border-border-dark dark:bg-surface-dark dark:text-slate-light">
                  {r.title}
                </Link>
              ))}
            </div>
          </div>
        )}

        <p className="mt-12 text-xs leading-relaxed text-gray-400">{RIDER_SHORT}</p>
      </article>
    </>
  );
}
