/**
 * App flags from the shared public.app_flags (BUILD-SPEC §3.3 economics guardrail).
 * ai_paused is the Command Center's one-click kill-switch to pause paid AI per
 * app. When paused, the metered gate returns a free preview instead of spending.
 */
import { queryRaw, isDbConfigured } from "./db";
import { APP_ID } from "./app";

export async function isAiPaused(): Promise<boolean> {
  if (!isDbConfigured()) return false;
  try {
    const r = await queryRaw<{ ai_paused: boolean }>(
      `SELECT ai_paused FROM public.app_flags WHERE app_id = $1 LIMIT 1`,
      [APP_ID],
    );
    return r.rows[0]?.ai_paused === true;
  } catch {
    return false;
  }
}
