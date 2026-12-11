/**
 * Legal consent records (BUILD-SPEC §3.6, guardrail #5). Every signup posts the
 * <LegalConsent/> checkbox; we persist a versioned, timestamped row so acceptance
 * is auditable. Consent content/version comes from @crimson-bench/core/legal.
 */
import { buildConsentRecord, LEGAL_VERSION } from "@crimson-bench/core/legal";
import { query, isDbConfigured } from "./db";
import { APP_ID } from "./app";

export { LEGAL_VERSION };

export interface RecordConsentInput {
  userId: string;
  version?: string;
  ip?: string;
  userAgent?: string;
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

  await query(
    `INSERT INTO consent_records (user_id, version, app_id, ip, user_agent)
     VALUES ($1, $2, $3, $4, $5)`,
    [rec.userId, version, rec.appId ?? APP_ID, rec.ip ?? null, rec.userAgent ?? null],
  );
  return { ...rec, version, persisted: true as const };
}

export async function hasConsented(userId: string): Promise<boolean> {
  if (!isDbConfigured()) return false;
  const r = await query(
    `SELECT 1 FROM consent_records WHERE user_id = $1 AND version = $2 LIMIT 1`,
    [userId, LEGAL_VERSION],
  );
  return (r.rowCount ?? 0) > 0;
}
