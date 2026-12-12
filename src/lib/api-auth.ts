/**
 * Bearer-key auth, per-key rate-limiting, and metered-only gating for the
 * public REST API + MCP server (BUILD-SPEC §3.9). A request carries
 * `Authorization: Bearer rfp_sk_…`; we resolve it to the owning Clerk user so AI
 * calls meter against that user's wallet. Unlike the in-app studio, the public
 * API is METERED-ONLY: an unfunded call returns 402, never the free preview.
 */
import { verifyApiKey } from "./apikeys";
import { query, isDbConfigured } from "./db";
import type { GateReason } from "./ai";

export interface ApiIdentity {
  userId: string;
  keyPrefix: string;
}

/** Resolve a bearer key to its owner + key id, or null. */
export async function apiAuth(req: Request): Promise<ApiIdentity | null> {
  const h = req.headers.get("authorization") || "";
  const m = h.match(/^Bearer\s+(.+)$/i);
  if (!m) return null;
  const rec = await verifyApiKey(m[1].trim());
  if (!rec) return null;
  return { userId: rec.userId, keyPrefix: rec.keyPrefix };
}

/** Back-compat: just the owning user id. */
export async function apiUserId(req: Request): Promise<string | null> {
  return (await apiAuth(req))?.userId ?? null;
}

export interface RateResult {
  ok: boolean;
  limit: number;
  remaining: number;
  /** Unix seconds when the current window resets. */
  reset: number;
  /** Seconds until reset — the Retry-After value. */
  retryAfter: number;
}

const DEFAULT_LIMIT = Number(process.env.API_RATE_LIMIT_PER_MIN ?? 120);
const WINDOW_MS = 60_000;

/**
 * Per-key fixed-window rate limit (DB-backed so it holds across serverless
 * instances). Fails OPEN if the DB is unconfigured or the counter errors — a
 * limiter must never take the API down. Call once per keyed request.
 */
export async function rateLimit(keyPrefix: string, limit = DEFAULT_LIMIT): Promise<RateResult> {
  const now = Date.now();
  const windowStart = Math.floor(now / WINDOW_MS) * WINDOW_MS;
  const reset = Math.floor((windowStart + WINDOW_MS) / 1000);
  const retryAfter = Math.max(1, Math.ceil((windowStart + WINDOW_MS - now) / 1000));
  if (!isDbConfigured()) return { ok: true, limit, remaining: limit, reset, retryAfter };
  try {
    const r = await query<{ count: number }>(
      `INSERT INTO rfp.api_rate (key_prefix, window_start, count)
       VALUES ($1, $2, 1)
       ON CONFLICT (key_prefix, window_start)
       DO UPDATE SET count = rfp.api_rate.count + 1
       RETURNING count`,
      [keyPrefix, windowStart],
    );
    const count = Number(r.rows[0]?.count ?? 1);
    return { ok: count <= limit, limit, remaining: Math.max(0, limit - count), reset, retryAfter };
  } catch {
    return { ok: true, limit, remaining: limit, reset, retryAfter };
  }
}

/** Standard rate-limit response headers. */
export function rateLimitHeaders(rl: RateResult): Record<string, string> {
  return {
    "X-RateLimit-Limit": String(rl.limit),
    "X-RateLimit-Remaining": String(rl.remaining),
    "X-RateLimit-Reset": String(rl.reset),
  };
}

/**
 * Map a metered-preview gate reason to the HTTP status the metered-only API
 * returns (the preview body itself is never sent over the API):
 *   out of tokens / not funded → 402 Payment Required
 *   engine unconfigured / paused → 503 Service Unavailable
 */
export function meteredHttpStatus(reason: GateReason): number {
  return reason === "insufficient_tokens" || reason === "unauthenticated" ? 402 : 503;
}
