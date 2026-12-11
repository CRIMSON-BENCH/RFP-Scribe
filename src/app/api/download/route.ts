import { NextResponse, type NextRequest } from "next/server";
import { requireUser, isAuthConfigured } from "@/lib/auth";
import { issueGatedDownload } from "@/lib/blob";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Gated paid-asset download (BUILD-SPEC §3.5, guardrail #4). Never serves a paid
 * asset to an anonymous user: requires sign-in, checks the Stripe entitlement,
 * logs a download-audit row, and returns a short-lived signed Blob URL.
 */
export async function POST(req: NextRequest) {
  if (!isAuthConfigured()) {
    return NextResponse.json({ error: "auth_unconfigured" }, { status: 503 });
  }
  let userId: string;
  try {
    userId = await requireUser();
  } catch {
    return NextResponse.json({ error: "unauthenticated" }, { status: 401 });
  }

  const { productId, pathname } = (await req.json().catch(() => ({}))) as {
    productId?: string;
    pathname?: string;
  };
  if (!productId || !pathname) {
    return NextResponse.json({ error: "missing_params" }, { status: 400 });
  }

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  try {
    const dl = await issueGatedDownload({ userId, productId, pathname, ip });
    if (!dl) {
      return NextResponse.json({ error: "not_entitled" }, { status: 403 });
    }
    return NextResponse.json({ url: dl.downloadUrl, size: dl.size });
  } catch (e) {
    return NextResponse.json(
      { error: "download_unavailable", message: (e as Error).message },
      { status: 503 },
    );
  }
}
