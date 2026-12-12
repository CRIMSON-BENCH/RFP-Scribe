import type { MetadataRoute } from "next";
import { getAllNaicsSlugs } from "@/data/naics-pages";
import { getAllIndustrySlugs } from "@/data/industries";
import { getAllTemplateSlugs } from "@/data/templates";
import { getAllGlossarySlugs } from "@/data/glossary";
import { getAllGuideSlugs } from "@/data/guides";
import { getAllAgencySlugs } from "@/data/agencies";
import { getAllCertificationSlugs } from "@/data/certifications";
import { getAllContractVehicleSlugs } from "@/data/contract-vehicles";
import { getAllSetAsideSlugs } from "@/data/set-asides";
import { getAllFarClauseSlugs } from "@/data/far-clauses";
import { getAllComparisonSlugs } from "@/data/comparisons";
import { getAllToolPageSlugs } from "@/data/tools-pages";
import { getAllServiceSlugs } from "@/data/services";
import { getAllBlogSlugs } from "@/data/blog";
import { INDEXED_FAMILY_SLUGS } from "@/data/catalog";
import { getAllGrantProgramSlugs } from "@/data/grant-programs";
import { STUDIO_TOOLS } from "@/lib/tools";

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
    { url: `${BASE}/agencies`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/certifications`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/contract-vehicles`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/set-asides`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/far`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/compare`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/tools`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/services`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/studio`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${BASE}/radar`, lastModified: now, changeFrequency: "daily", priority: 0.9 },
    { url: `${BASE}/grants`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${BASE}/catalog`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${BASE}/developers`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE}/blog`, lastModified: now, changeFrequency: "weekly", priority: 0.7 },
    { url: `${BASE}/privacy`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    { url: `${BASE}/terms`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    { url: `${BASE}/license`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    { url: `${BASE}/cookies`, lastModified: now, changeFrequency: "yearly", priority: 0.2 },
    { url: `${BASE}/acceptable-use`, lastModified: now, changeFrequency: "yearly", priority: 0.2 },
    { url: `${BASE}/refunds`, lastModified: now, changeFrequency: "yearly", priority: 0.2 },
    { url: `${BASE}/dmca`, lastModified: now, changeFrequency: "yearly", priority: 0.2 },
  ];

  const studioPages: MetadataRoute.Sitemap = STUDIO_TOOLS.map((t) => ({
    url: `${BASE}/studio/${t.slug}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  const blogPages: MetadataRoute.Sitemap = getAllBlogSlugs().map((slug) => ({
    url: `${BASE}/blog/${slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  // Only the strong, curated family hubs are indexed. The other families and
  // every individual /catalog/[family]/[item] page are noindex,follow at 260K
  // scale (SEO-CONTENT-PLAYBOOK §5 anti-thin gate), so they stay out of the map.
  const catalogPages: MetadataRoute.Sitemap = INDEXED_FAMILY_SLUGS.map((slug) => ({
    url: `${BASE}/catalog/${slug}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.7,
  }));

  const grantPages: MetadataRoute.Sitemap = getAllGrantProgramSlugs().map((slug) => ({
    url: `${BASE}/grants/${slug}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.7,
  }));

  // /win/[agency]-contracts-[state] pages are built but NOT indexed yet
  // (SEO-CONTENT-PLAYBOOK §5 anti-thin gate): each combines per-agency data
  // (identical across states) + per-state data (identical across agencies), so
  // they are near-duplicate with no unique per-pair data point. They stay
  // noindex + out of the sitemap until fleshed out with real per-(agency,state)
  // data (e.g. live SAM.gov award volume) in an owner-approved wave.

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

  const agencyPages: MetadataRoute.Sitemap = getAllAgencySlugs().map((slug) => ({
    url: `${BASE}/agencies/${slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  const certPages: MetadataRoute.Sitemap = getAllCertificationSlugs().map((slug) => ({
    url: `${BASE}/certifications/${slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  const vehiclePages: MetadataRoute.Sitemap = getAllContractVehicleSlugs().map((slug) => ({
    url: `${BASE}/contract-vehicles/${slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  const setAsidePages: MetadataRoute.Sitemap = getAllSetAsideSlugs().map((slug) => ({
    url: `${BASE}/set-asides/${slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  const farPages: MetadataRoute.Sitemap = getAllFarClauseSlugs().map((slug) => ({
    url: `${BASE}/far/${slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  const comparePages: MetadataRoute.Sitemap = getAllComparisonSlugs().map((slug) => ({
    url: `${BASE}/compare/${slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  const toolPages: MetadataRoute.Sitemap = getAllToolPageSlugs().map((slug) => ({
    url: `${BASE}/tools/${slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  const servicePages: MetadataRoute.Sitemap = getAllServiceSlugs().map((slug) => ({
    url: `${BASE}/services/${slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [
    ...staticPages,
    ...naicsPages,
    ...industryPages,
    ...templatePages,
    ...glossaryPages,
    ...guidePages,
    ...agencyPages,
    ...certPages,
    ...vehiclePages,
    ...setAsidePages,
    ...farPages,
    ...comparePages,
    ...toolPages,
    ...servicePages,
    ...studioPages,
    ...blogPages,
    ...catalogPages,
    ...grantPages,
  ];
}
