import { NextResponse, type NextRequest } from "next/server";
import { apiUserId } from "@/lib/api-auth";
import { searchOpportunities, keywordScore } from "@/lib/samgov";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Public REST: GET /api/v1/opportunities?q=&naics=&profile= (BUILD-SPEC §3.9).
 * Keyed; free search (no tokens). Feeds GovCon CRMs and agents.
 */
export async function GET(req: NextRequest) {
  const userId = await apiUserId(req);
  if (!userId) {
    return NextResponse.json({ error: "unauthorized", hint: "Send Authorization: Bearer <api key>." }, { status: 401 });
  }
  const sp = req.nextUrl.searchParams;
  const profile = sp.get("profile") ?? "";
  try {
    const result = await searchOpportunities({
      q: sp.get("q") ?? undefined,
      naics: sp.get("naics") ?? undefined,
      setAside: sp.get("setAside") ?? undefined,
      limit: Number(sp.get("limit") ?? 20),
    });
    const opportunities = result.opportunities.map((o) => ({
      ...o,
      match: profile ? keywordScore(o, profile) : null,
    }));
    return NextResponse.json({ ...result, opportunities });
  } catch (e) {
    return NextResponse.json({ error: "search_failed", message: (e as Error).message }, { status: 502 });
  }
}
