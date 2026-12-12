import { NextResponse, type NextRequest } from "next/server";
import { getAuthedUserId, isAuthConfigured } from "@/lib/auth";
import { recordConsent } from "@/lib/consent";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** Record a versioned, timestamped consent row for the signed-in user (§3.6). */
export async function POST(req: NextRequest) {
  if (!isAuthConfigured()) {
    return NextResponse.json({ error: "auth_unconfigured" }, { status: 503 });
  }
  const userId = await getAuthedUserId();
  if (!userId) {
    return NextResponse.json({ error: "unauthenticated" }, { status: 401 });
  }
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || undefined;
  const userAgent = req.headers.get("user-agent") || undefined;
  try {
    const rec = await recordConsent({ userId, ip, userAgent });
    return NextResponse.json({ ok: true, version: rec.version, persisted: rec.persisted });
  } catch {
    return NextResponse.json({ error: "record_failed" }, { status: 500 });
  }
}
