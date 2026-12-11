/**
 * Public-API keys (BUILD-SPEC §3.9). Keys are shown once, stored only as a
 * SHA-256 hash, tied to a Clerk user, and metered like the app. Used by the
 * REST API + MCP server in the distribution lane.
 */
import crypto from "node:crypto";
import { query, isDbConfigured } from "./db";

export interface ApiKeyRecord {
  userId: string;
  name: string | null;
  scopes: string;
}

const PREFIX = "rfp_sk_";

function hashKey(key: string): string {
  return crypto.createHash("sha256").update(key).digest("hex");
}

/** Create a new key. The raw value is returned ONCE and never stored. */
export async function createApiKey(
  userId: string,
  name = "default",
  scopes = "read",
): Promise<{ key: string; prefix: string }> {
  const raw = PREFIX + crypto.randomBytes(24).toString("base64url");
  const prefix = raw.slice(0, 14);
  await query(
    `INSERT INTO api_keys (user_id, name, key_hash, prefix, scopes)
     VALUES ($1, $2, $3, $4, $5)`,
    [userId, name, hashKey(raw), prefix, scopes],
  );
  return { key: raw, prefix };
}

/** Resolve a bearer key to its owner, or null. Updates last-used. */
export async function verifyApiKey(
  key: string | null | undefined,
): Promise<ApiKeyRecord | null> {
  if (!isDbConfigured() || !key || !key.startsWith(PREFIX)) return null;
  const hash = hashKey(key);
  const r = await query<{ user_id: string; name: string | null; scopes: string }>(
    `SELECT user_id, name, scopes FROM api_keys
     WHERE key_hash = $1 AND revoked = false LIMIT 1`,
    [hash],
  );
  if (!r.rowCount) return null;
  await query(`UPDATE api_keys SET last_used_at = now() WHERE key_hash = $1`, [hash]);
  return { userId: r.rows[0].user_id, name: r.rows[0].name, scopes: r.rows[0].scopes };
}

export async function listApiKeys(userId: string) {
  if (!isDbConfigured()) return [];
  const r = await query<{
    prefix: string;
    name: string | null;
    scopes: string;
    created_at: string;
    last_used_at: string | null;
    revoked: boolean;
  }>(
    `SELECT prefix, name, scopes, created_at, last_used_at, revoked
     FROM api_keys WHERE user_id = $1 ORDER BY created_at DESC`,
    [userId],
  );
  return r.rows;
}

export async function revokeApiKey(userId: string, prefix: string): Promise<void> {
  await query(
    `UPDATE api_keys SET revoked = true WHERE user_id = $1 AND prefix = $2`,
    [userId, prefix],
  );
}
