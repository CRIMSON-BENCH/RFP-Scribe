import { deepLinkToPath } from "@crimson-bench/core";

/**
 * RFPScribe notification payload → in-app route (passed to PushRegistrar/usePush
 * as `resolveRoute`). The shared convention sends purchase/receipt to `/wallet`,
 * but RFPScribe has no /wallet — the token balance lives on /dashboard — and it
 * adds RFP deadline reminders, so we override the convention here.
 *
 * Priority:
 *  1. An explicit server-set deep link (route/path/deeplink/link/url) always wins —
 *     e.g. a reminder for a specific opportunity carries its own path.
 *  2. By notification `type`:
 *       receipt | purchase | credit | topup           → /dashboard (token balance)
 *       deadline | due | reminder | rfp | opportunity  → /pipeline (deadline tracker)
 *       reengagement | home                            → /
 *  3. No match → null (open the app normally).
 *
 * The server's send path sets these fields in the notification `data` (see
 * mobile/PUSH-DEEPLINKS.md).
 */
export function resolveRfpRoute(data: Record<string, unknown>): string | null {
  const explicit = data.route ?? data.path ?? data.deeplink ?? data.link ?? data.url;
  if (typeof explicit === "string" && explicit.length > 0) return deepLinkToPath(explicit);

  const type = String(data.type ?? "").toLowerCase();
  if (["receipt", "purchase", "credit", "topup"].includes(type)) return "/dashboard";
  if (["deadline", "due", "reminder", "rfp", "opportunity"].includes(type)) return "/pipeline";
  if (["reengagement", "home"].includes(type)) return "/";
  return null;
}
