import type { MetadataRoute } from "next";
import { getAllWinSlugs } from "@/data/win-pages";
import { getAllNaicsSlugs } from "@/data/naics-pages";
import { getAllIndustrySlugs } from "@/data/industries";
import { getAllTemplateSlugs } from "@/data/templates";
import { getAllGlossarySlugs } from "@/data/glossary";
import { getAllGuideSlugs } from "@/data/guides";

const BASE = "https://www.rfpscribe.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticPages: MetadataRoute.Sitemap = [
    { url: BASE, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${BASE}/pricing`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE}/features`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/how-it-works`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/win`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${BASE}/naics`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/industries`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/templates`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/glossary`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/guides`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/privacy`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    { url: `${BASE}/terms`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
  ];

  const winPages: MetadataRoute.Sitemap = getAllWinSlugs().map((slug) => ({
    url: `${BASE}/win/${slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  const naicsPages: MetadataRoute.Sitemap = getAllNaicsSlugs().map((slug) => ({
    url: `${BASE}/naics/${slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  const industryPages: MetadataRoute.Sitemap = getAllIndustrySlugs().map((slug) => ({
    url: `${BASE}/industries/${slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  const templatePages: MetadataRoute.Sitemap = getAllTemplateSlugs().map((slug) => ({
    url: `${BASE}/templates/${slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  const glossaryPages: MetadataRoute.Sitemap = getAllGlossarySlugs().map((slug) => ({
    url: `${BASE}/glossary/${slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.5,
  }));

  const guidePages: MetadataRoute.Sitemap = getAllGuideSlugs().map((slug) => ({
    url: `${BASE}/guides/${slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  return [
    ...staticPages,
    ...winPages,
    ...naicsPages,
    ...industryPages,
    ...templatePages,
    ...glossaryPages,
    ...guidePages,
  ];
}
