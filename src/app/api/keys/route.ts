import { NextResponse, type NextRequest } from "next/server";
import { requireUser, isAuthConfigured } from "@/lib/auth";
import { createApiKey, listApiKeys, revokeApiKey } from "@/lib/apikeys";
import { isDbConfigured } from "@/lib/db";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

async function user(): Promise<string | null> {
  if (!isAuthConfigured()) return null;
  try {
    return await requireUser();
  } catch {
    return null;
  }
}

function guard() {
  if (!isAuthConfigured())
    return NextResponse.json({ error: "auth_unconfigured" }, { status: 503 });
  if (!isDbConfigured())
    return NextResponse.json({ error: "db_unconfigured" }, { status: 503 });
  return null;
}

export async function GET() {
  const g = guard();
  if (g) return g;
  const uid = await user();
  if (!uid) return NextResponse.json({ error: "unauthenticated" }, { status: 401 });
  return NextResponse.json({ keys: await listApiKeys(uid) });
}

export async function POST(req: NextRequest) {
  const g = guard();
  if (g) return g;
  const uid = await user();
  if (!uid) return NextResponse.json({ error: "unauthenticated" }, { status: 401 });
  const body = (await req.json().catch(() => ({}))) as { name?: string };
  const created = await createApiKey(uid, body.name || "default");
  return NextResponse.json(created); // { key, prefix } — key shown once
}

export async function DELETE(req: NextRequest) {
  const g = guard();
  if (g) return g;
  const uid = await user();
  if (!uid) return NextResponse.json({ error: "unauthenticated" }, { status: 401 });
  const body = (await req.json().catch(() => ({}))) as { prefix?: string };
  if (!body.prefix) return NextResponse.json({ error: "missing_prefix" }, { status: 400 });
  await revokeApiKey(uid, body.prefix);
  return NextResponse.json({ ok: true });
}
