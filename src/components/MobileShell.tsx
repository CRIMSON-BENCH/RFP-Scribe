"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  MobileErrorBoundary,
  OfflineGuard,
  MobileSplashGate,
  setupMobileChrome,
} from "@crimson-bench/core/mobile-ui";
import { useDeepLinks } from "@crimson-bench/core/mobile-push";

/**
 * Shared native-polish + deep-link shell (Column 2 + the deep-link half of
 * Column 3), from @crimson-bench/core/mobile-ui + /mobile-push. Everything here is
 * INERT ON WEB — off a Capacitor native shell the hooks/components no-op.
 *
 * - MobileErrorBoundary: catches render errors, shows a native error screen.
 * - OfflineGuard (nativeOnly): on native shows an offline screen + auto-recovers;
 *   on web it never guards (the browser owns offline), so web is unchanged.
 * - MobileSplashGate: holds the native splash until first paint (no white flash);
 *   capacitor.config sets SplashScreen.launchAutoHide=false for the hand-off.
 * - setupMobileChrome({ style: "dark" }): light status-bar icons for the dark
 *   header + the shared --sat/--sab/--sal/--sar safe-area vars (same names as the
 *   existing shell CSS, so no double-padding).
 * - useDeepLinks(router): routes Universal Links (applinks:rfpscribe.com /
 *   www.rfpscribe.com) + cold-start URLs into the Next.js router. Auth-independent,
 *   so it lives here (always on), not in the Clerk-gated PushBridge.
 */
function RfpSplash() {
  return (
    <div className="flex h-full w-full flex-1 items-center justify-center bg-navy-dark">
      <span className="font-display text-3xl font-bold text-white">
        RFP<span className="text-slate-light">Scribe</span>
      </span>
    </div>
  );
}

export default function MobileShell({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  useEffect(() => {
    void setupMobileChrome({ style: "dark" });
  }, []);
  useDeepLinks(router);
  return (
    <MobileErrorBoundary>
      <OfflineGuard nativeOnly>
        <MobileSplashGate splash={<RfpSplash />}>{children}</MobileSplashGate>
      </OfflineGuard>
    </MobileErrorBoundary>
  );
}
