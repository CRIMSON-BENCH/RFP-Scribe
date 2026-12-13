import { NextResponse, type NextRequest } from "next/server";
import { searchCatalogItems } from "@/lib/catalog";

export const runtime = "nodejs";

/**
 * Catalog search over the committed slice (free, no AI, no auth). The full
 * 260K become searchable here once loaded into public.catalog_items.
 */
export async function GET(req: NextRequest) {
  const q = req.nextUrl.searchParams.get("q") ?? "";
  const results = searchCatalogItems(q, 40).map((it) => ({
    sku: it.sku,
    name: it.name,
    family: it.family,
    slug: it.seoSlug,
    agency: it.agencyName,
    naics: it.naicsName,
    type: it.proposalTypeName,
    tier: it.tierName,
  }));
  return NextResponse.json({ q, count: results.length, results });
}
