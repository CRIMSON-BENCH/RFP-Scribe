import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getTemplate, getAllTemplateSlugs, templates } from "@/data/templates";
import ProductPageTemplate, { type ProductPageData } from "@/components/ProductPageTemplate";
import { SITE_URL } from "@/lib/app";
import { LICENSE_SUMMARY, LICENSE_HREF } from "@/lib/license";

export async function generateStaticParams() {
  return getAllTemplateSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const t = getTemplate(slug);
  if (!t) return {};
  return { title: t.title, description: t.metaDescription };
}

export default async function TemplateDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const t = getTemplate(slug);
  if (!t) notFound();

  const related = templates
    .filter((r) => t.relatedTemplates.includes(r.slug))
    .map((r) => ({ title: r.title, href: `/templates/${r.slug}` }));

  const first = t.sections[0];
  const sample = first
    ? `${first.heading}\n\n${first.content}${first.items?.length ? "\n\n• " + first.items.join("\n• ") : ""}`
    : undefined;

  const data: ProductPageData = {
    kind: "Proposal Template",
    category: t.category,
    title: t.title,
    excerpt: t.excerpt,
    whoFor: t.targetAudience,
    readTime: t.readTime,
    sections: t.sections,
    outcomes: [
      "A compliant, evaluator-ready structure",
      "Every requirement mapped to a section",
      "Faster first draft, fewer rewrites",
      "A clear compliance story for reviewers",
    ],
    sample,
    faqs: t.faqs,
    related,
    breadcrumb: [
      { name: "Home", url: `${SITE_URL}/` },
      { name: "Templates", url: `${SITE_URL}/templates` },
      { name: t.title, url: `${SITE_URL}/templates/${t.slug}` },
    ],
    url: `${SITE_URL}/templates/${t.slug}`,
    cta: { label: "Generate this with AI", href: "/studio/draft" },
    secondaryCta: { label: "Check it with AI", href: "/studio/compliance-matrix" },
    license: { summary: LICENSE_SUMMARY, href: LICENSE_HREF },
  };

  return <ProductPageTemplate data={data} />;
}
