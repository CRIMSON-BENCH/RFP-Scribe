/**
 * Postgres access (server-only). Holds the auditable records the DoD requires:
 * consent records (BUILD-SPEC §3.6), Stripe entitlements (§3.5 gating), API keys
 * (§3.9), token-grant log, and the paid-download audit (§3.5).
 *
 * Env-guarded: with no DATABASE_URL the app still builds and every public SEO page
 * renders — only the authed/paid paths require the DB, and they fail with a clear
 * message instead of crashing the build.
 */
import { Pool, type QueryResult, type QueryResultRow } from "pg";

let _pool: Pool | null = null;
let _schemaReady: Promise<void> | null = null;

export function isDbConfigured(): boolean {
  return Boolean(process.env.DATABASE_URL);
}

function pool(): Pool {
  if (!isDbConfigured()) {
    throw new Error(
      "DATABASE_URL is not set — database features are unavailable. Add it in the RFPScribe Vercel env.",
    );
  }
  if (!_pool) {
    _pool = new Pool({
      connectionString: process.env.DATABASE_URL,
      max: 5,
      idleTimeoutMillis: 30_000,
      // Managed Postgres (Supabase/Neon/Vercel) terminates TLS at the pooler.
      ssl: process.env.DATABASE_URL?.includes("localhost")
        ? undefined
        : { rejectUnauthorized: false },
    });
  }
  return _pool;
}

const SCHEMA = `
CREATE TABLE IF NOT EXISTS consent_records (
  id           BIGSERIAL PRIMARY KEY,
  user_id      TEXT NOT NULL,
  version      TEXT NOT NULL,
  app_id       TEXT NOT NULL,
  ip           TEXT,
  user_agent   TEXT,
  accepted_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS consent_user_idx ON consent_records (user_id);

CREATE TABLE IF NOT EXISTS entitlements (
  id           BIGSERIAL PRIMARY KEY,
  user_id      TEXT NOT NULL,
  product_id   TEXT NOT NULL,
  kind         TEXT NOT NULL DEFAULT 'one_time',  -- one_time | subscription
  plan         TEXT,                               -- free|starter|pro|team|agency|enterprise
  status       TEXT NOT NULL DEFAULT 'active',     -- active | canceled | past_due
  stripe_ref   TEXT,
  granted_at   TIMESTAMPTZ NOT NULL DEFAULT now(),
  expires_at   TIMESTAMPTZ,
  UNIQUE (user_id, product_id)
);
CREATE INDEX IF NOT EXISTS entitlement_user_idx ON entitlements (user_id);

CREATE TABLE IF NOT EXISTS token_grants (
  id           BIGSERIAL PRIMARY KEY,
  user_id      TEXT NOT NULL,
  tokens       BIGINT NOT NULL,
  stripe_ref   TEXT,
  reason       TEXT,
  created_at   TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS api_keys (
  id           BIGSERIAL PRIMARY KEY,
  user_id      TEXT NOT NULL,
  name         TEXT,
  key_hash     TEXT NOT NULL UNIQUE,
  prefix       TEXT NOT NULL,
  scopes       TEXT NOT NULL DEFAULT 'read',
  revoked      BOOLEAN NOT NULL DEFAULT false,
  created_at   TIMESTAMPTZ NOT NULL DEFAULT now(),
  last_used_at TIMESTAMPTZ
);
CREATE INDEX IF NOT EXISTS api_keys_user_idx ON api_keys (user_id);

CREATE TABLE IF NOT EXISTS download_audit (
  id           BIGSERIAL PRIMARY KEY,
  user_id      TEXT NOT NULL,
  product_id   TEXT NOT NULL,
  pathname     TEXT NOT NULL,
  ip           TEXT,
  created_at   TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS download_audit_user_idx ON download_audit (user_id);
`;

/** Create tables on first use (idempotent). */
export async function ensureSchema(): Promise<void> {
  if (!_schemaReady) {
    _schemaReady = pool()
      .query(SCHEMA)
      .then(() => undefined)
      .catch((err) => {
        _schemaReady = null;
        throw err;
      });
  }
  return _schemaReady;
}

export async function query<T extends QueryResultRow = QueryResultRow>(
  text: string,
  params: unknown[] = [],
): Promise<QueryResult<T>> {
  await ensureSchema();
  return pool().query<T>(text, params);
}
