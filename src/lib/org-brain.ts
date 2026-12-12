/**
 * Org Brain — the reusable content library every drafting tool pulls from:
 * capability statements, past performance, win themes, and reusable answers.
 * This is the compounding moat Grantable/Loopio/Responsive are built on; here
 * it's per-user, stored in the app's own rfp.org_brain table (auto-provisioned
 * by db.ensureSchema), and injected into the draft/past-performance prompts so
 * the AI reuses the org's OWN words instead of inventing them.
 *
 * Fail-soft: with no DATABASE_URL every call no-ops (empty list / empty
 * context) so the app still builds and renders.
 */
import { randomUUID } from "node:crypto";
import { query, isDbConfigured } from "./db";

export type OrgBrainKind = "capability" | "past-performance" | "win-theme" | "answer";

export const ORG_BRAIN_KINDS: OrgBrainKind[] = [
  "capability",
  "past-performance",
  "win-theme",
  "answer",
];

export const KIND_LABEL: Record<OrgBrainKind, string> = {
  capability: "Capability statement",
  "past-performance": "Past performance",
  "win-theme": "Win theme",
  answer: "Reusable answer",
};

export interface OrgBrainEntry {
  id: string;
  kind: OrgBrainKind;
  title: string;
  content: string;
  tags: string[];
  updatedAt: string;
}

function isKind(x: string): x is OrgBrainKind {
  return (ORG_BRAIN_KINDS as string[]).includes(x);
}

interface Row {
  id: string;
  kind: string;
  title: string;
  content: string;
  tags: string[] | null;
  updated_at: string | Date;
}

function toEntry(r: Row): OrgBrainEntry {
  return {
    id: r.id,
    kind: isKind(r.kind) ? r.kind : "answer",
    title: r.title,
    content: r.content,
    tags: Array.isArray(r.tags) ? r.tags : [],
    updatedAt: typeof r.updated_at === "string" ? r.updated_at : new Date(r.updated_at).toISOString(),
  };
}

/** All of a user's entries, newest first. Empty when the DB isn't configured. */
export async function listEntries(userId: string): Promise<OrgBrainEntry[]> {
  if (!isDbConfigured()) return [];
  try {
    const { rows } = await query<Row>(
      `SELECT id, kind, title, content, tags, updated_at
         FROM rfp.org_brain
        WHERE user_id = $1
        ORDER BY updated_at DESC
        LIMIT 500`,
      [userId],
    );
    return rows.map(toEntry);
  } catch {
    return [];
  }
}

export interface NewEntry {
  kind: string;
  title: string;
  content: string;
  tags?: string[];
}

/** Insert an entry. Throws if the DB isn't configured or input is invalid. */
export async function saveEntry(userId: string, input: NewEntry): Promise<OrgBrainEntry> {
  if (!isDbConfigured()) {
    throw new Error("Org Brain storage isn't provisioned yet — set DATABASE_URL in the RFPScribe Vercel env.");
  }
  const kind: OrgBrainKind = isKind(input.kind) ? input.kind : "answer";
  const title = (input.title ?? "").trim();
  const content = (input.content ?? "").trim();
  if (!title || !content) throw new Error("Title and content are required.");
  const tags = (input.tags ?? []).map((t) => t.trim()).filter(Boolean).slice(0, 12);
  const id = randomUUID();
  const { rows } = await query<Row>(
    `INSERT INTO rfp.org_brain (id, app_id, user_id, kind, title, content, tags)
     VALUES ($1, 'rfp', $2, $3, $4, $5, $6)
     RETURNING id, kind, title, content, tags, updated_at`,
    [id, userId, kind, title.slice(0, 200), content.slice(0, 8000), tags],
  );
  return toEntry(rows[0]);
}

/** Delete one of the user's entries. Returns true when a row was removed. */
export async function deleteEntry(userId: string, id: string): Promise<boolean> {
  if (!isDbConfigured()) return false;
  try {
    const { rowCount } = await query(
      `DELETE FROM rfp.org_brain WHERE user_id = $1 AND id = $2`,
      [userId, id],
    );
    return (rowCount ?? 0) > 0;
  } catch {
    return false;
  }
}

function score(entry: OrgBrainEntry, terms: string[]): number {
  if (!terms.length) return 0;
  const hay = `${entry.title} ${entry.content} ${entry.tags.join(" ")}`.toLowerCase();
  let s = 0;
  for (const t of terms) if (t.length > 2 && hay.includes(t)) s += 1;
  return s;
}

/** The most relevant entries for a free-text query (keyword overlap rank). */
export async function searchEntries(
  userId: string,
  q: string,
  limit = 5,
): Promise<OrgBrainEntry[]> {
  const all = await listEntries(userId);
  if (!all.length) return [];
  const terms = Array.from(new Set(q.toLowerCase().split(/[^a-z0-9]+/).filter((w) => w.length > 2)));
  if (!terms.length) return all.slice(0, limit);
  return all
    .map((e) => ({ e, s: score(e, terms) }))
    .filter((x) => x.s > 0)
    .sort((a, b) => b.s - a.s)
    .slice(0, limit)
    .map((x) => x.e);
}

/**
 * A markdown block of the user's most relevant library entries, for injection
 * into a drafting prompt. Empty string when there's nothing relevant (so the
 * prompt stays clean). Never throws.
 */
export async function orgBrainContext(userId: string, q: string, limit = 5): Promise<string> {
  try {
    const hits = await searchEntries(userId, q, limit);
    if (!hits.length) return "";
    return hits
      .map((e) => `- [${KIND_LABEL[e.kind]}] ${e.title}: ${e.content.slice(0, 600)}`)
      .join("\n");
  } catch {
    return "";
  }
}
