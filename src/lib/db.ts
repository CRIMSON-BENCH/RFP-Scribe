/**
 * Postgres access (server-only) against the SHARED Crimson Bench Supabase project
 * (BUILD-SPEC §3; mother-session shared infra). Operational tables live in the
 * central `public` schema keyed by app_id='rfp' (legal_consents, entitlements,
 * purchases, api_keys, app_flags, leads — provisioned centrally, v2 live). This
 * app only creates its own domain tables in the `rfp` schema.
 *
 * Env-guarded: with no DATABASE_URL the app still builds and every public SEO
 * page renders — only authed/paid paths need the DB, and they degrade cleanly.
 */
import { Pool, type QueryResult, type QueryResultRow } from "pg";
import { APP_ID } from "./app";

export { APP_ID };

let _pool: Pool | null = null;
let _schemaReady: Promise<void> | null = null;

export function isDbConfigured(): boolean {
  return Boolean(process.env.DATABASE_URL);
}

function pool(): Pool {
  if (!isDbConfigured()) {
    throw new Error(
      "DATABASE_URL is not set — database features are unavailable. Point it at the shared Supabase project.",
    );
  }
  if (!_pool) {
    _pool = new Pool({
      connectionString: process.env.DATABASE_URL,
      max: 5,
      idleTimeoutMillis: 30_000,
      ssl: process.env.DATABASE_URL?.includes("localhost")
        ? undefined
        : { rejectUnauthorized: false },
    });
  }
  return _pool;
}

// Only this app's OWN domain tables, in the `rfp` schema. The operational
// public.* tables are owned + migrated centrally — never created here.
const RFP_SCHEMA = `
CREATE SCHEMA IF NOT EXISTS rfp;
CREATE TABLE IF NOT EXISTS rfp.download_audit (
  id         BIGSERIAL PRIMARY KEY,
  user_id    TEXT NOT NULL,
  product_id TEXT NOT NULL,
  pathname   TEXT NOT NULL,
  ip         TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS rfp_download_audit_user_idx ON rfp.download_audit (user_id);
CREATE TABLE IF NOT EXISTS rfp.org_brain (
  id         TEXT PRIMARY KEY,
  app_id     TEXT NOT NULL DEFAULT 'rfp',
  user_id    TEXT NOT NULL,
  kind       TEXT NOT NULL,
  title      TEXT NOT NULL,
  content    TEXT NOT NULL,
  tags       TEXT[] NOT NULL DEFAULT '{}',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS rfp_org_brain_user_idx ON rfp.org_brain (user_id);
CREATE TABLE IF NOT EXISTS rfp.token_grants (
  id                TEXT PRIMARY KEY,
  user_id           TEXT NOT NULL,
  pack_id           TEXT NOT NULL,
  tokens            INTEGER NOT NULL,
  stripe_session_id TEXT UNIQUE,
  status            TEXT NOT NULL DEFAULT 'pending',
  created_at        TIMESTAMPTZ NOT NULL DEFAULT now(),
  credited_at       TIMESTAMPTZ
);
CREATE INDEX IF NOT EXISTS rfp_token_grants_user_idx ON rfp.token_grants (user_id, status);
CREATE TABLE IF NOT EXISTS rfp.pipeline (
  id          TEXT PRIMARY KEY,
  app_id      TEXT NOT NULL DEFAULT 'rfp',
  user_id     TEXT NOT NULL,
  title       TEXT NOT NULL,
  agency      TEXT,
  stage       TEXT NOT NULL DEFAULT 'identify',
  value_cents BIGINT,
  due_date    DATE,
  source_url  TEXT,
  notes       TEXT,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS rfp_pipeline_user_idx ON rfp.pipeline (user_id, stage);
CREATE TABLE IF NOT EXISTS rfp.api_rate (
  key_prefix   TEXT NOT NULL,
  window_start BIGINT NOT NULL,
  count        INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (key_prefix, window_start)
);
`;

export async function ensureSchema(): Promise<void> {
  if (!_schemaReady) {
    _schemaReady = pool()
      .query(RFP_SCHEMA)
      .then(() => undefined)
      .catch((err) => {
        _schemaReady = null;
        throw err;
      });
  }
  return _schemaReady;
}

/** Query without the rfp-schema bootstrap (for the central public.* tables). */
export async function queryRaw<T extends QueryResultRow = QueryResultRow>(
  text: string,
  params: unknown[] = [],
): Promise<QueryResult<T>> {
  return pool().query<T>(text, params);
}

/** Query, ensuring this app's rfp schema exists first (for rfp.* tables). */
export async function query<T extends QueryResultRow = QueryResultRow>(
  text: string,
  params: unknown[] = [],
): Promise<QueryResult<T>> {
  await ensureSchema();
  return pool().query<T>(text, params);
}
