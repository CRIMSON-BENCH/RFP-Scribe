/**
 * Legal consent records (BUILD-SPEC §3.6, guardrail #5) → shared
 * public.legal_consents (app_id='rfp'). Two clickwrap contexts: 'signup' and
 * per-purchase 'purchase'. Versioned (CLICKWRAP_VERSION) + timestamped so
 * acceptance of a specific terms version is auditable. Content/version from
 * @crimson-bench/core/legal.
 */
import {
  buildConsentRecord,
  acknowledgementText,
  LEGAL_VERSION,
  CLICKWRAP_VERSION,
  type ConsentContext,
} from "@crimson-bench/core/legal";
import { queryRaw, isDbConfigured } from "./db";
import { APP_ID, APP_NAME } from "./app";

export { LEGAL_VERSION, CLICKWRAP_VERSION, acknowledgementText };

/** The per-purchase clickwrap copy a buyer accepts at checkout. */
export function purchaseAcknowledgement(): string {
  return acknowledgementText({ appName: APP_NAME, context: "purchase" });
}

export interface RecordConsentInput {
  userId: string;
  version?: string;
  ip?: string;
  userAgent?: string;
  /** "signup" (default) or "purchase". */
  kind?: ConsentContext;
  /** For purchase consent: the order / payment reference the click was tied to. */
  ref?: string;
}

export async function recordConsent(input: RecordConsentInput) {
  const context: ConsentContext = input.kind === "purchase" ? "purchase" : "signup";
  const rec = buildConsentRecord({
    userId: input.userId,
    ip: input.ip,
    userAgent: input.userAgent,
    appId: APP_ID,
    context,
    ref: input.ref,
  });
  const version = input.version || rec.version;

  if (!isDbConfigured()) {
    return { ...rec, version, persisted: false as const };
  }

  await queryRaw(
    `INSERT INTO public.legal_consents (user_id, app_id, version, kind, ip, user_agent)
     VALUES ($1, $2, $3, $4, $5, $6)`,
    [rec.userId, APP_ID, version, context, rec.ip ?? null, rec.userAgent ?? null],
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
