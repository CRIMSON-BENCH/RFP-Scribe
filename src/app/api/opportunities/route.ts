import { NextResponse, type NextRequest } from "next/server";
import { searchOpportunities, keywordScore, type SamSearchParams } from "@/lib/samgov";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * FREE SAM.gov opportunity search (guardrail #3 — no paid AI here). Returns a
 * deterministic keyword-match score when a profile is supplied. The AI fit
 * analysis is a separate, metered call to /api/tools/opportunities.
 */
export async function POST(req: NextRequest) {
  let body: SamSearchParams & { profile?: string } = {};
  try {
    body = (await req.json()) as SamSearchParams & { profile?: string };
  } catch {
    body = {};
  }
  try {
    const result = await searchOpportunities(body);
    const profile = body.profile ?? "";
    const opportunities = result.opportunities.map((o) => ({
      ...o,
      match: profile ? keywordScore(o, profile) : null,
    }));
    return NextResponse.json({ ...result, opportunities });
  } catch (e) {
    return NextResponse.json(
      { error: "search_failed", message: (e as Error).message },
      { status: 502 },
    );
  }
}
