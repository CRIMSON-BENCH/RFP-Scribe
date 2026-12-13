import { NextResponse, type NextRequest } from "next/server";
import { searchRadar, type Source } from "@/lib/radar";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * FREE opportunity radar: SAM.gov + Grants.gov merged and win-scored with the
 * transparent model (no paid AI, guardrail #3). Auto-draft is a separate metered
 * call to /api/tools/draft.
 */
export async function POST(req: NextRequest) {
  const body = (await req.json().catch(() => ({}))) as {
    q?: string;
    naics?: string;
    profile?: string;
    sources?: Source[];
  };
  try {
    const result = await searchRadar(body);
    return NextResponse.json(result);
  } catch (e) {
    return NextResponse.json({ error: "radar_failed", message: (e as Error).message }, { status: 502 });
  }
}
