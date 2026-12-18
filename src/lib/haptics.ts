/**
 * Zero-dependency tap feedback for the native (Capacitor) shell and modern
 * mobile browsers. Uses the Web Vibration API, which the WKWebView/Android
 * WebView expose; it's a no-op everywhere it isn't supported and respects
 * prefers-reduced-motion. (cb-core has no mobile-ui module yet — when it ships,
 * this can delegate to its haptics.)
 */
type Pattern = "tap" | "success" | "warn";

const PATTERNS: Record<Pattern, number | number[]> = {
  tap: 8,
  success: [8, 40, 8],
  warn: [16, 60, 16],
};

export function tapFeedback(pattern: Pattern = "tap"): void {
  if (typeof window === "undefined" || typeof navigator === "undefined") return;
  try {
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    const nav = navigator as Navigator & { vibrate?: (p: number | number[]) => boolean };
    if (typeof nav.vibrate !== "function") return;
    nav.vibrate(PATTERNS[pattern]);
  } catch {
    /* vibration blocked (e.g. no user gesture) — ignore */
  }
}
