import { NextResponse, type NextRequest } from "next/server";
import { apiUserId } from "@/lib/api-auth";
import { getBalance } from "@/lib/wallet";
import { getActivePlan } from "@/lib/entitlements";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** Public REST: GET /api/v1/account — whoami, plan, token balance (keyed). */
export async function GET(req: NextRequest) {
  const userId = await apiUserId(req);
  if (!userId) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }
  const [plan, tokens] = await Promise.all([
    getActivePlan(userId).catch(() => "free"),
    getBalance(userId),
  ]);
  return NextResponse.json({ userId, plan, tokens });
}
