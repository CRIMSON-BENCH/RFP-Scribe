import { NextResponse, type NextRequest } from "next/server";
import { requireUser, isAuthConfigured } from "@/lib/auth";
import { issueGatedDownload, issueTemplateDownload } from "@/lib/blob";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Gated asset download (BUILD-SPEC §3.5, guardrail #4). Never serves to an
 * anonymous user: always requires sign-in. Free catalog templates (kind:
 * "template" + sku) download after sign-in only; paid assets (bundles, DFY,
 * packs) require a Stripe entitlement. Both log a download-audit row.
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

  const body = (await req.json().catch(() => ({}))) as {
    kind?: string;
    sku?: string;
    productId?: string;
    pathname?: string;
  };
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim();

  try {
    if (body.kind === "template") {
      if (!body.sku) {
        return NextResponse.json({ error: "missing_params" }, { status: 400 });
      }
      const dl = await issueTemplateDownload({ userId, sku: body.sku, ip });
      if (!dl) {
        return NextResponse.json({ error: "not_available" }, { status: 404 });
      }
      return NextResponse.json({ url: dl.downloadUrl, size: dl.size });
    }

    // Paid asset path.
    if (!body.productId || (!body.pathname && !body.sku)) {
      return NextResponse.json({ error: "missing_params" }, { status: 400 });
    }
    const dl = await issueGatedDownload({
      userId,
      productId: body.productId,
      pathname: body.pathname,
      sku: body.sku,
      ip,
    });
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
