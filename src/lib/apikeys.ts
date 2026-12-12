/**
 * Public-API keys (BUILD-SPEC §3.9) → shared public.api_keys (app_id='rfp').
 * Keys are shown once, stored only as a SHA-256 hash, tied to a Clerk user, and
 * deactivatable. Used by the REST API + MCP server.
 */
import crypto from "node:crypto";
import { queryRaw, isDbConfigured } from "./db";
import { APP_ID } from "./app";

export interface ApiKeyRecord {
  userId: string;
  name: string | null;
  /** Stable, non-secret key identifier (first 14 chars) — used for rate-limiting. */
  keyPrefix: string;
}

const PREFIX = "rfp_sk_";

function hashKey(key: string): string {
  return crypto.createHash("sha256").update(key).digest("hex");
}

/** Create a new key. The raw value is returned ONCE and never stored. */
export async function createApiKey(
  userId: string,
  name = "default",
): Promise<{ key: string; prefix: string }> {
  const raw = PREFIX + crypto.randomBytes(24).toString("base64url");
  const prefix = raw.slice(0, 14);
  await queryRaw(
    `INSERT INTO public.api_keys (key_hash, key_prefix, name, user_id, app_id, active)
     VALUES ($1, $2, $3, $4, $5, true)`,
    [hashKey(raw), prefix, name, userId, APP_ID],
  );
  return { key: raw, prefix };
}

/** Resolve a bearer key to its owner, or null. Updates last-used. */
export async function verifyApiKey(
  key: string | null | undefined,
): Promise<ApiKeyRecord | null> {
  if (!isDbConfigured() || !key || !key.startsWith(PREFIX)) return null;
  const hash = hashKey(key);
  const r = await queryRaw<{ user_id: string; name: string | null; key_prefix: string | null }>(
    `SELECT user_id, name, key_prefix FROM public.api_keys
     WHERE key_hash = $1 AND active = true AND app_id = $2 LIMIT 1`,
    [hash, APP_ID],
  );
  if (!r.rowCount) return null;
  await queryRaw(`UPDATE public.api_keys SET last_used_at = now() WHERE key_hash = $1`, [hash]);
  return {
    userId: r.rows[0].user_id,
    name: r.rows[0].name,
    keyPrefix: r.rows[0].key_prefix ?? key.slice(0, 14),
  };
}

export async function listApiKeys(userId: string) {
  if (!isDbConfigured()) return [];
  const r = await queryRaw<{
    key_prefix: string | null;
    name: string | null;
    active: boolean;
    created_at: string;
    last_used_at: string | null;
  }>(
    `SELECT key_prefix, name, active, created_at, last_used_at
     FROM public.api_keys WHERE user_id = $1 AND app_id = $2 ORDER BY created_at DESC`,
    [userId, APP_ID],
  );
  return r.rows;
}

export async function revokeApiKey(userId: string, prefix: string): Promise<void> {
  await queryRaw(
    `UPDATE public.api_keys SET active = false WHERE user_id = $1 AND key_prefix = $2 AND app_id = $3`,
    [userId, prefix, APP_ID],
  );
}
