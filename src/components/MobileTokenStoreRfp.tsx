"use client";

import { useAuth } from "@clerk/nextjs";
import { MobileTokenStore } from "@crimson-bench/core/mobile-iap";
import type { ReactNode } from "react";

/**
 * RFPScribe's in-app (Capacitor iOS) token & subscription store.
 *
 * Under the iOS shell this renders real StoreKit 2 buy buttons that credit the
 * shared token wallet (same ledger as Stripe) through
 * `@crimson-bench/core/mobile-iap` → POST /api/iap/apple/credit. Off iOS (web +
 * Android) — and on iOS when the native bridge is unavailable — it renders
 * `fallback`. Here the fallback is the existing web/companion notice, which the
 * free-companion CSS (globals.css) hides on web/Android (the full Stripe pricing
 * grid shows instead, unchanged) and shows on iOS only when IAP isn't available.
 *
 * Needs the native `CbStoreKit` plugin in the iOS project (see mobile/ios/) and the
 * matching App Store Connect products:
 *   com.rfpscribe.app.tokens.{small,medium,large}
 *   com.rfpscribe.app.sub.{starter,pro,team,agency,match-starter,match-pro}
 *
 * See side-session-notes iap-mobile-client-handover.md for the full contract.
 */
export function MobileTokenStoreRfp({
  fallback = null,
  className,
}: {
  fallback?: ReactNode;
  className?: string;
}) {
  const { getToken } = useAuth();
  return (
    <MobileTokenStore
      appId="rfp"
      getToken={getToken}
      fallback={fallback}
      onCredited={() => location.reload()}
      className={className}
    />
  );
}
