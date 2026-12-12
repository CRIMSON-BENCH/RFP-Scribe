/**
 * Legal consent records (BUILD-SPEC §3.6, guardrail #5) → shared
 * public.legal_consents (app_id='rfp', kind='signup'). Versioned + timestamped
 * so acceptance is auditable. Version/content from @crimson-bench/core/legal.
 */
import { buildConsentRecord, LEGAL_VERSION } from "@crimson-bench/core/legal";
import { queryRaw, isDbConfigured } from "./db";
import { APP_ID } from "./app";

export { LEGAL_VERSION };

export interface RecordConsentInput {
  userId: string;
  version?: string;
  ip?: string;
  userAgent?: string;
  kind?: string;
}

export async function recordConsent(input: RecordConsentInput) {
  const rec = buildConsentRecord({
    userId: input.userId,
    ip: input.ip,
    userAgent: input.userAgent,
    appId: APP_ID,
  });
  const version = input.version || rec.version;

  if (!isDbConfigured()) {
    return { ...rec, version, persisted: false as const };
  }

  await queryRaw(
    `INSERT INTO public.legal_consents (user_id, app_id, version, kind, ip, user_agent)
     VALUES ($1, $2, $3, $4, $5, $6)`,
    [rec.userId, APP_ID, version, input.kind ?? "signup", rec.ip ?? null, rec.userAgent ?? null],
  );
  return { ...rec, version, persisted: true as const };
}

export async function hasConsented(userId: string): Promise<boolean> {
  if (!isDbConfigured()) return false;
  const r = await queryRaw(
    `SELECT 1 FROM public.legal_consents WHERE user_id = $1 AND app_id = $2 AND version = $3 LIMIT 1`,
    [userId, APP_ID, LEGAL_VERSION],
  );
  return (r.rowCount ?? 0) > 0;
}
