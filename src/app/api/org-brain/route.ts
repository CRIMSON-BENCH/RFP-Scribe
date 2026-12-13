import { NextResponse, type NextRequest } from "next/server";
import { requireUser, isAuthConfigured } from "@/lib/auth";
import { isDbConfigured } from "@/lib/db";
import { listEntries, saveEntry, deleteEntry, searchEntries } from "@/lib/org-brain";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Org Brain CRUD. Always requires sign-in (a user's library is private);
 * storage is the app's rfp.org_brain table. GET lists (or ?q= searches),
 * POST saves an entry, DELETE?id= removes one.
 */
async function user(): Promise<string | null> {
  if (!isAuthConfigured()) return null;
  try {
    return await requireUser();
  } catch {
    return null;
  }
}

export async function GET(req: NextRequest) {
  if (!isAuthConfigured()) return NextResponse.json({ error: "auth_unconfigured" }, { status: 503 });
  const userId = await user();
  if (!userId) return NextResponse.json({ error: "unauthenticated" }, { status: 401 });
  if (!isDbConfigured()) return NextResponse.json({ error: "storage_unprovisioned", entries: [] }, { status: 200 });
  const q = req.nextUrl.searchParams.get("q")?.trim();
  const entries = q ? await searchEntries(userId, q, 20) : await listEntries(userId);
  return NextResponse.json({ entries });
}

export async function POST(req: NextRequest) {
  if (!isAuthConfigured()) return NextResponse.json({ error: "auth_unconfigured" }, { status: 503 });
  const userId = await user();
  if (!userId) return NextResponse.json({ error: "unauthenticated" }, { status: 401 });
  const body = (await req.json().catch(() => ({}))) as {
    kind?: string;
    title?: string;
    content?: string;
    tags?: string[];
  };
  try {
    const entry = await saveEntry(userId, {
      kind: body.kind ?? "answer",
      title: body.title ?? "",
      content: body.content ?? "",
      tags: Array.isArray(body.tags) ? body.tags : [],
    });
    return NextResponse.json({ entry });
  } catch (e) {
    return NextResponse.json({ error: "save_failed", message: (e as Error).message }, { status: 400 });
  }
}

export async function DELETE(req: NextRequest) {
  if (!isAuthConfigured()) return NextResponse.json({ error: "auth_unconfigured" }, { status: 503 });
  const userId = await user();
  if (!userId) return NextResponse.json({ error: "unauthenticated" }, { status: 401 });
  const id = req.nextUrl.searchParams.get("id");
  if (!id) return NextResponse.json({ error: "missing_id" }, { status: 400 });
  const ok = await deleteEntry(userId, id);
  return NextResponse.json({ ok });
}
