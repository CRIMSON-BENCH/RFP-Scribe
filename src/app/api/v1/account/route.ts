import { NextResponse, type NextRequest } from "next/server";
import { apiAuth, rateLimit, rateLimitHeaders } from "@/lib/api-auth";
import { getBalance } from "@/lib/wallet";
import { getActivePlan } from "@/lib/entitlements";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** Public REST: GET /api/v1/account — whoami, plan, token balance (keyed, rate-limited). */
export async function GET(req: NextRequest) {
  const auth = await apiAuth(req);
  if (!auth) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }
  const rl = await rateLimit(auth.keyPrefix);
  const headers = rateLimitHeaders(rl);
  if (!rl.ok) {
    return NextResponse.json(
      { error: "rate_limited", message: `Rate limit ${rl.limit}/min exceeded. Retry in ${rl.retryAfter}s.` },
      { status: 429, headers: { ...headers, "Retry-After": String(rl.retryAfter) } },
    );
  }
  const [plan, tokens] = await Promise.all([
    getActivePlan(auth.userId).catch(() => "free"),
    getBalance(auth.userId),
  ]);
  return NextResponse.json({ userId: auth.userId, plan, tokens }, { headers });
}
