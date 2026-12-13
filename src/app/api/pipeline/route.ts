import { NextResponse, type NextRequest } from "next/server";
import { requireUser, isAuthConfigured } from "@/lib/auth";
import { isDbConfigured } from "@/lib/db";
import { listPipeline, addPursuit, updatePursuit, deletePursuit } from "@/lib/pipeline";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** Pursuit pipeline CRUD — always requires sign-in (a user's pipeline is private). */
async function user(): Promise<string | null> {
  if (!isAuthConfigured()) return null;
  try {
    return await requireUser();
  } catch {
    return null;
  }
}

export async function GET() {
  if (!isAuthConfigured()) return NextResponse.json({ error: "auth_unconfigured" }, { status: 503 });
  const userId = await user();
  if (!userId) return NextResponse.json({ error: "unauthenticated" }, { status: 401 });
  if (!isDbConfigured()) return NextResponse.json({ error: "storage_unprovisioned", pursuits: [] }, { status: 200 });
  return NextResponse.json({ pursuits: await listPipeline(userId) });
}

export async function POST(req: NextRequest) {
  if (!isAuthConfigured()) return NextResponse.json({ error: "auth_unconfigured" }, { status: 503 });
  const userId = await user();
  if (!userId) return NextResponse.json({ error: "unauthenticated" }, { status: 401 });
  const body = (await req.json().catch(() => ({}))) as Record<string, unknown>;
  try {
    const pursuit = await addPursuit(userId, {
      title: String(body.title ?? ""),
      agency: body.agency ? String(body.agency) : undefined,
      stage: body.stage ? String(body.stage) : undefined,
      valueCents: typeof body.valueCents === "number" ? body.valueCents : null,
      dueDate: body.dueDate ? String(body.dueDate) : null,
      sourceUrl: body.sourceUrl ? String(body.sourceUrl) : null,
      notes: body.notes ? String(body.notes) : null,
    });
    return NextResponse.json({ pursuit });
  } catch (e) {
    return NextResponse.json({ error: "save_failed", message: (e as Error).message }, { status: 400 });
  }
}

export async function PATCH(req: NextRequest) {
  if (!isAuthConfigured()) return NextResponse.json({ error: "auth_unconfigured" }, { status: 503 });
  const userId = await user();
  if (!userId) return NextResponse.json({ error: "unauthenticated" }, { status: 401 });
  const body = (await req.json().catch(() => ({}))) as { id?: string } & Record<string, unknown>;
  if (!body.id) return NextResponse.json({ error: "missing_id" }, { status: 400 });
  const patch: Record<string, unknown> = {};
  for (const k of ["title", "agency", "stage", "dueDate", "sourceUrl", "notes"]) {
    if (body[k] !== undefined) patch[k] = body[k] == null ? null : String(body[k]);
  }
  if (body.valueCents !== undefined) patch.valueCents = typeof body.valueCents === "number" ? body.valueCents : null;
  const ok = await updatePursuit(userId, body.id, patch);
  return NextResponse.json({ ok });
}

export async function DELETE(req: NextRequest) {
  if (!isAuthConfigured()) return NextResponse.json({ error: "auth_unconfigured" }, { status: 503 });
  const userId = await user();
  if (!userId) return NextResponse.json({ error: "unauthenticated" }, { status: 401 });
  const id = req.nextUrl.searchParams.get("id");
  if (!id) return NextResponse.json({ error: "missing_id" }, { status: 400 });
  return NextResponse.json({ ok: await deletePursuit(userId, id) });
}
