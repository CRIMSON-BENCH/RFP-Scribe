/**
 * Catalog serving layer (BUILD-SPEC §6.4, Products lane). Two sources:
 *   1. A committed SLICE (src/data/catalog-items.json) parsed from the V1+V2
 *      inventories — ~1,460 agency-varied items so §3.7 item pages render and
 *      index-sample NOW, with no DB.
 *   2. The FULL 260,970 — resolved from Supabase once the owner runs the
 *      catalog loader (public.catalog_items) + Blob upload (public.product_files).
 *
 * Monetization: individual templates are FREE lead magnets (sign-in gated, not
 * payment). The paid surface is each item's revenue hooks + bundles + metered
 * AI + DFY + the funder-match subscription (owner intake 2026-12-11).
 */
import rawItems from "@/data/catalog-items.json";
import { getCatalogFamily, catalogFamilies, type CatalogFamily } from "@/data/catalog";
import { queryRaw, isDbConfigured, APP_ID } from "./db";

export interface CatalogItem {
  sku: string;
  name: string;
  family: string;
  subfamily: string;
  agencyCode: string;
  agencyName: string;
  naics: string;
  naicsName: string;
  proposalType: string;
  proposalTypeName: string;
  tier: string;
  tierName: string;
  priceUsd: number;
  seoSlug: string;
  seoTitle: string;
  seoDescription: string;
  keywords: string;
  pageMin: number;
  pageMax: number;
  sectionCount: number;
  certification: string;
  state: string;
  sbirPhase: string;
  grantProgram: string;
  hooks: string[];
  zip: string;
  zipKb: number;
}

// `as unknown as` avoids a structural comparison against the large JSON literal
// type (slow to check) and keeps CatalogItem as the single source of truth.
const items = rawItems as unknown as CatalogItem[];

const bySlug = new Map<string, CatalogItem>();
const bySku = new Map<string, CatalogItem>();
const byFamily = new Map<string, CatalogItem[]>();
for (const it of items) {
  bySlug.set(`${it.family}/${it.seoSlug}`, it);
  bySku.set(it.sku, it);
  const arr = byFamily.get(it.family) ?? [];
  arr.push(it);
  byFamily.set(it.family, arr);
}

/** Owner decision: individual templates download free (sign-in gated). */
export function isTemplateFree(): boolean {
  return true;
}

/** Total catalog size (BUILD-SPEC §6.4). */
export { CATALOG_TOTAL } from "@/data/catalog";

/** How many committed sample items we hold for a family (local, no DB). */
export function committedCount(familySlug: string): number {
  return byFamily.get(familySlug)?.length ?? 0;
}

/** The exact, full per-family total (serves once the loader has run). */
export function familyTotal(familySlug: string): number {
  return getCatalogFamily(familySlug)?.count ?? 0;
}

export function getItemBySlug(familySlug: string, itemSlug: string): CatalogItem | undefined {
  return bySlug.get(`${familySlug}/${itemSlug}`);
}

export function getItemBySku(sku: string): CatalogItem | undefined {
  return bySku.get(sku);
}

export function listFamilyItems(
  familySlug: string,
  page = 1,
  perPage = 24,
): { items: CatalogItem[]; total: number; committed: number; fullTotal: number } {
  const all = byFamily.get(familySlug) ?? [];
  const start = (page - 1) * perPage;
  return {
    items: all.slice(start, start + perPage),
    total: all.length,
    committed: all.length,
    fullTotal: familyTotal(familySlug),
  };
}

/** A few sibling items for the "Related" rail on an item page. */
export function relatedItems(item: CatalogItem, limit = 4): CatalogItem[] {
  const sibs = (byFamily.get(item.family) ?? []).filter((i) => i.sku !== item.sku);
  // prefer same agency, then same proposal type
  sibs.sort((a, b) => {
    const as = (a.agencyCode === item.agencyCode ? 0 : 1) + (a.proposalType === item.proposalType ? 0 : 1);
    const bs = (b.agencyCode === item.agencyCode ? 0 : 1) + (b.proposalType === item.proposalType ? 0 : 1);
    return as - bs;
  });
  return sibs.slice(0, limit);
}

export function searchCatalogItems(q: string, limit = 40): CatalogItem[] {
  const needle = q.trim().toLowerCase();
  if (!needle) return [];
  const terms = needle.split(/\s+/).filter(Boolean);
  const scored: { it: CatalogItem; score: number }[] = [];
  for (const it of items) {
    const hay = `${it.name} ${it.agencyName} ${it.naicsName} ${it.proposalTypeName} ${it.keywords}`.toLowerCase();
    let score = 0;
    for (const t of terms) if (hay.includes(t)) score++;
    if (score === terms.length) scored.push({ it, score });
  }
  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, limit).map((s) => s.it);
}

export interface TemplateMatch {
  name: string;
  href: string;
  family: string;
  agencyName: string;
  proposalTypeName: string;
}

/**
 * Deterministic opportunity → template match (flagship catalog loop). Given a
 * live SAM.gov/Grants.gov opportunity, score the catalog by NAICS, awarding
 * agency, and scope keywords so a bidder goes match → win-odds → matching
 * template → tailored draft in one view. Real catalog data only — returns
 * nothing (never a guess) when no item clears the relevance bar.
 */
export function matchTemplatesForOpportunity(
  opp: { title: string; agency?: string; naics?: string; description?: string; source?: "sam" | "grants" },
  limit = 3,
): TemplateMatch[] {
  const naicsDigits = (opp.naics || "").replace(/[^0-9]/g, "");
  const agency = (opp.agency || "").trim().toLowerCase();
  const text = `${opp.title} ${opp.description ?? ""}`.toLowerCase();
  const terms = Array.from(new Set(text.split(/[^a-z0-9]+/).filter((w) => w.length > 4))).slice(0, 12);
  const grantsFirst = opp.source === "grants";

  const scored: { it: CatalogItem; score: number }[] = [];
  for (const it of items) {
    let score = 0;
    const itNaics = (it.naics || "").replace(/[^0-9]/g, "");
    if (naicsDigits && itNaics) {
      if (itNaics === naicsDigits) score += 6;
      else if (itNaics.slice(0, 4) === naicsDigits.slice(0, 4)) score += 3;
      else if (itNaics.slice(0, 2) === naicsDigits.slice(0, 2)) score += 1;
    }
    const itAgency = (it.agencyName || "").toLowerCase();
    if (agency && itAgency && (itAgency.includes(agency) || agency.includes(itAgency))) score += 4;
    const hay = `${it.name} ${it.naicsName} ${it.proposalTypeName} ${it.keywords}`.toLowerCase();
    for (const t of terms) if (hay.includes(t)) score += 1;
    if (grantsFirst && (it.family.includes("grant") || it.grantProgram)) score += 2;
    if (score >= 3) scored.push({ it, score });
  }
  scored.sort((a, b) => b.score - a.score);

  // De-duplicate by display name so the bidder sees distinct templates, not the
  // same title three times.
  const out: TemplateMatch[] = [];
  const seen = new Set<string>();
  for (const s of scored) {
    const key = s.it.name.trim().toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    out.push({
      name: s.it.name,
      href: `/catalog/${s.it.family}/${s.it.seoSlug}`,
      family: s.it.family,
      agencyName: s.it.agencyName,
      proposalTypeName: s.it.proposalTypeName,
    });
    if (out.length >= limit) break;
  }
  return out;
}

/** Params for generateStaticParams — only the committed slice is prerendered. */
export function committedItemParams(): { family: string; item: string }[] {
  return items.map((it) => ({ family: it.family, item: it.seoSlug }));
}

/** Ordered families for the catalog index (federal + grants first). */
export function orderedFamilies(): CatalogFamily[] {
  return catalogFamilies;
}

// ---------------------------------------------------------------------------
// Full-catalog DB path (active once the loader + Blob upload have run).
// ---------------------------------------------------------------------------

/** Resolve an item from the full catalog table when the slice doesn't hold it. */
export async function getItemFromDb(
  familySlug: string,
  itemSlug: string,
): Promise<CatalogItem | undefined> {
  if (!isDbConfigured()) return undefined;
  try {
    const { rows } = await queryRaw(
      `SELECT sku_id, product_name, family, subfamily, agency_code, agency_name,
              naics_code, naics_name, proposal_type, proposal_type_name,
              complexity_tier, complexity_name, price_usd, seo_slug, seo_title,
              seo_description, keywords, page_count_min, page_count_max,
              section_count, certification, state_code, sbir_phase, grant_program,
              revenue_hooks, zip_filename, zip_size_kb
         FROM public.catalog_items
        WHERE app_id = $1 AND family = $2 AND seo_slug = $3
        LIMIT 1`,
      [APP_ID, familySlug, itemSlug],
    );
    const r = rows[0] as Record<string, unknown> | undefined;
    if (!r) return undefined;
    return {
      sku: String(r.sku_id),
      name: String(r.product_name),
      family: String(r.family),
      subfamily: String(r.subfamily ?? ""),
      agencyCode: String(r.agency_code ?? ""),
      agencyName: String(r.agency_name ?? ""),
      naics: String(r.naics_code ?? ""),
      naicsName: String(r.naics_name ?? ""),
      proposalType: String(r.proposal_type ?? ""),
      proposalTypeName: String(r.proposal_type_name ?? ""),
      tier: String(r.complexity_tier ?? ""),
      tierName: String(r.complexity_name ?? ""),
      priceUsd: Number(r.price_usd ?? 0),
      seoSlug: String(r.seo_slug),
      seoTitle: String(r.seo_title ?? ""),
      seoDescription: String(r.seo_description ?? ""),
      keywords: String(r.keywords ?? ""),
      pageMin: Number(r.page_count_min ?? 0),
      pageMax: Number(r.page_count_max ?? 0),
      sectionCount: Number(r.section_count ?? 0),
      certification: String(r.certification ?? ""),
      state: String(r.state_code ?? ""),
      sbirPhase: String(r.sbir_phase ?? ""),
      grantProgram: String(r.grant_program ?? ""),
      hooks: Array.isArray(r.revenue_hooks) ? (r.revenue_hooks as string[]) : [],
      zip: String(r.zip_filename ?? `${String(r.sku_id)}.zip`),
      zipKb: Number(r.zip_size_kb ?? 0),
    };
  } catch {
    return undefined;
  }
}

/** Slice first, then the full catalog table. */
export async function resolveItem(
  familySlug: string,
  itemSlug: string,
): Promise<CatalogItem | undefined> {
  return getItemBySlug(familySlug, itemSlug) ?? (await getItemFromDb(familySlug, itemSlug));
}

// ---------------------------------------------------------------------------
// Monetization: map each item's revenue hooks to upsell cards.
// ---------------------------------------------------------------------------

export interface Upsell {
  title: string;
  desc?: string;
  href: string;
  badge?: string;
}

function routeHook(hook: string): { href: string; badge: string } {
  const h = hook.toLowerCase();
  if (h.includes("ai review") || h.includes("compliance score")) return { href: "/studio/compliance-audit", badge: "AI" };
  if (h.includes("compliance matrix")) return { href: "/studio/compliance-matrix", badge: "AI" };
  if (h.includes("intelligence pack") || h.includes("win-rate") || h.includes("award history")) return { href: "/studio/win-probability", badge: "Report" };
  if (h.includes("done-for-you") || h.includes("expert writers")) return { href: "/pricing#dfy", badge: "DFY" };
  if (h.includes("white-label")) return { href: "/pricing#dfy", badge: "Agency" };
  if (h.includes("api")) return { href: "/developers", badge: "API" };
  if (h.includes("bundle")) return { href: "/pricing#bundles", badge: "Bundle" };
  if (h.includes("course")) return { href: "/pricing", badge: "Learn" };
  return { href: "/pricing", badge: "Upgrade" };
}

/** Turn the inventory's 8 revenue hooks into routed upsell cards. */
export function itemUpsells(item: CatalogItem): Upsell[] {
  return (item.hooks ?? []).map((hook) => {
    const [titleRaw, ...rest] = hook.split(/\s—\s|\s-\s/);
    const { href, badge } = routeHook(hook);
    return {
      title: (titleRaw ?? hook).trim(),
      desc: rest.join(" — ").trim() || undefined,
      href,
      badge,
    };
  });
}

/** A deterministic sample outline from the item's own metadata (no AI). */
export function itemSample(item: CatalogItem): string {
  const n = Math.max(4, Math.min(item.sectionCount || 7, 9));
  const base = [
    `${item.proposalTypeName || "Response"} — ${item.agencyName || "Agency"}`,
    "1. Understanding of the Requirement",
    "2. Technical / Program Approach",
    "3. Management & Staffing",
    "4. Past Performance",
    "5. Compliance Matrix (Section L/M)",
    "6. Pricing / Basis of Estimate",
    "7. Assumptions & Risks",
    "8. Appendices & Required Forms",
    "9. Executive Summary",
  ];
  return base.slice(0, n + 1).join("\n") + `\n\n[${item.pageMin}–${item.pageMax} pages · ${item.tierName} tier · editable Word + PDF]`;
}
