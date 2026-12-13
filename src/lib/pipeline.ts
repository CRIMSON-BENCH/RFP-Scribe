/**
 * Pursuit pipeline + deadline tracker (parity with Instrumentl/GovDash, which
 * RFPScribe lacked). Per-user board of opportunities moving through capture
 * stages, with values and due dates. Stored in the app's own rfp.pipeline
 * table (auto-provisioned by db.ensureSchema); fail-soft with no DB.
 */
import { randomUUID } from "node:crypto";
import { query, isDbConfigured } from "./db";

export type Stage =
  | "identify"
  | "qualify"
  | "capture"
  | "proposal"
  | "submitted"
  | "won"
  | "lost";

export const STAGES: Stage[] = [
  "identify",
  "qualify",
  "capture",
  "proposal",
  "submitted",
  "won",
  "lost",
];

export const STAGE_LABEL: Record<Stage, string> = {
  identify: "Identify",
  qualify: "Qualify",
  capture: "Capture",
  proposal: "Proposal",
  submitted: "Submitted",
  won: "Won",
  lost: "Lost",
};

export interface Pursuit {
  id: string;
  title: string;
  agency: string | null;
  stage: Stage;
  valueCents: number | null;
  dueDate: string | null;
  sourceUrl: string | null;
  notes: string | null;
  updatedAt: string;
}

function isStage(x: string): x is Stage {
  return (STAGES as string[]).includes(x);
}

interface Row {
  id: string;
  title: string;
  agency: string | null;
  stage: string;
  value_cents: string | number | null;
  due_date: string | Date | null;
  source_url: string | null;
  notes: string | null;
  updated_at: string | Date;
}

function toPursuit(r: Row): Pursuit {
  return {
    id: r.id,
    title: r.title,
    agency: r.agency,
    stage: isStage(r.stage) ? r.stage : "identify",
    valueCents: r.value_cents == null ? null : Number(r.value_cents),
    dueDate: r.due_date == null ? null : typeof r.due_date === "string" ? r.due_date.slice(0, 10) : r.due_date.toISOString().slice(0, 10),
    sourceUrl: r.source_url,
    notes: r.notes,
    updatedAt: typeof r.updated_at === "string" ? r.updated_at : new Date(r.updated_at).toISOString(),
  };
}

export async function listPipeline(userId: string): Promise<Pursuit[]> {
  if (!isDbConfigured()) return [];
  try {
    const { rows } = await query<Row>(
      `SELECT id, title, agency, stage, value_cents, due_date, source_url, notes, updated_at
         FROM rfp.pipeline WHERE user_id = $1
        ORDER BY due_date NULLS LAST, updated_at DESC LIMIT 500`,
      [userId],
    );
    return rows.map(toPursuit);
  } catch {
    return [];
  }
}

export interface NewPursuit {
  title: string;
  agency?: string;
  stage?: string;
  valueCents?: number | null;
  dueDate?: string | null;
  sourceUrl?: string | null;
  notes?: string | null;
}

export async function addPursuit(userId: string, input: NewPursuit): Promise<Pursuit> {
  if (!isDbConfigured()) throw new Error("Pipeline storage isn't provisioned yet — set DATABASE_URL.");
  const title = (input.title ?? "").trim();
  if (!title) throw new Error("A title is required.");
  const stage: Stage = input.stage && isStage(input.stage) ? input.stage : "identify";
  const { rows } = await query<Row>(
    `INSERT INTO rfp.pipeline (id, app_id, user_id, title, agency, stage, value_cents, due_date, source_url, notes)
     VALUES ($1, 'rfp', $2, $3, $4, $5, $6, $7, $8, $9)
     RETURNING id, title, agency, stage, value_cents, due_date, source_url, notes, updated_at`,
    [
      randomUUID(),
      userId,
      title.slice(0, 240),
      input.agency?.trim() || null,
      stage,
      input.valueCents ?? null,
      input.dueDate || null,
      input.sourceUrl?.trim() || null,
      input.notes?.trim() || null,
    ],
  );
  return toPursuit(rows[0]);
}

export async function updatePursuit(
  userId: string,
  id: string,
  patch: Partial<NewPursuit>,
): Promise<boolean> {
  if (!isDbConfigured()) return false;
  const sets: string[] = [];
  const vals: unknown[] = [];
  let i = 1;
  const add = (col: string, val: unknown) => {
    sets.push(`${col} = $${i++}`);
    vals.push(val);
  };
  if (patch.title !== undefined) add("title", patch.title.trim().slice(0, 240));
  if (patch.agency !== undefined) add("agency", patch.agency?.trim() || null);
  if (patch.stage !== undefined && isStage(patch.stage)) add("stage", patch.stage);
  if (patch.valueCents !== undefined) add("value_cents", patch.valueCents);
  if (patch.dueDate !== undefined) add("due_date", patch.dueDate || null);
  if (patch.sourceUrl !== undefined) add("source_url", patch.sourceUrl?.trim() || null);
  if (patch.notes !== undefined) add("notes", patch.notes?.trim() || null);
  if (!sets.length) return false;
  sets.push(`updated_at = now()`);
  vals.push(userId, id);
  try {
    const { rowCount } = await query(
      `UPDATE rfp.pipeline SET ${sets.join(", ")} WHERE user_id = $${i++} AND id = $${i}`,
      vals,
    );
    return (rowCount ?? 0) > 0;
  } catch {
    return false;
  }
}

export async function deletePursuit(userId: string, id: string): Promise<boolean> {
  if (!isDbConfigured()) return false;
  try {
    const { rowCount } = await query(`DELETE FROM rfp.pipeline WHERE user_id = $1 AND id = $2`, [userId, id]);
    return (rowCount ?? 0) > 0;
  } catch {
    return false;
  }
}
