import { NextResponse, type NextRequest } from "next/server";
import { apiAuth, rateLimit, rateLimitHeaders } from "@/lib/api-auth";
import { searchOpportunities, keywordScore } from "@/lib/samgov";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Public REST: GET /api/v1/opportunities?q=&naics=&profile= (BUILD-SPEC §3.9).
 * Keyed + per-key rate-limited; free search (no tokens). Feeds GovCon CRMs and agents.
 */
export async function GET(req: NextRequest) {
  const auth = await apiAuth(req);
  if (!auth) {
    return NextResponse.json({ error: "unauthorized", hint: "Send Authorization: Bearer <api key>." }, { status: 401 });
  }
  const rl = await rateLimit(auth.keyPrefix);
  const headers = rateLimitHeaders(rl);
  if (!rl.ok) {
    return NextResponse.json(
      { error: "rate_limited", message: `Rate limit ${rl.limit}/min exceeded. Retry in ${rl.retryAfter}s.` },
      { status: 429, headers: { ...headers, "Retry-After": String(rl.retryAfter) } },
    );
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
    return NextResponse.json({ ...result, opportunities }, { headers });
  } catch (e) {
    return NextResponse.json({ error: "search_failed", message: (e as Error).message }, { status: 502, headers });
  }
}
