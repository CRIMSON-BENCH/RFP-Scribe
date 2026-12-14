/**
 * Free-companion gating for the Capacitor mobile shells.
 *
 * The native wrappers (see capacitor.config.json) append a distinct marker to
 * the WebView User-Agent:
 *   - iOS     → "RFPScribeiOS"     — free companion (Apple App Store Guideline
 *               3.1.1): all pricing / purchase / checkout / token-buy UI is
 *               hidden and the checkout API refuses the request. Users buy on
 *               the web; the app only consumes the tokens they already own.
 *   - Android → "RFPScribeAndroid" — full in-app commerce, unchanged.
 * Normal web traffic carries neither marker and is unaffected.
 *
 * These are pure string checks (no next/headers import) so the module is safe
 * in server components, route handlers, and the client alike.
 */
export const IOS_COMPANION_UA = "RFPScribeiOS";
export const ANDROID_COMPANION_UA = "RFPScribeAndroid";

/** True when the User-Agent belongs to the iOS free-companion shell. */
export function isIOSCompanionUA(userAgent: string | null | undefined): boolean {
  return typeof userAgent === "string" && userAgent.includes(IOS_COMPANION_UA);
}

/** True when the User-Agent belongs to the Android shell (full commerce). */
export function isAndroidCompanionUA(userAgent: string | null | undefined): boolean {
  return typeof userAgent === "string" && userAgent.includes(ANDROID_COMPANION_UA);
}
