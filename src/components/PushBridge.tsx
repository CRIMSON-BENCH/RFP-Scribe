"use client";

import { useAuth } from "@clerk/nextjs";
import { useRouter } from "next/navigation";
import { PushRegistrar } from "@crimson-bench/core/mobile-push";
import { resolveRfpRoute } from "@/lib/push-routes";

/**
 * Column 3 (push half): headless push registration + notification-tap routing.
 * Mounts inside ClerkProvider (needs the Clerk session JWT — the only credential
 * shipped in the app). PushRegistrar runs usePush internally: on a native shell it
 * requests permission, registers with APNs/FCM, POSTs the device token to the
 * shared wallet, and routes taps via `router` + RFPScribe's `resolveRoute`.
 *
 * Deep links are handled in MobileShell (useDeepLinks), so the `deepLinks` flag is
 * omitted here — otherwise both would register the appUrlOpen listener. Inert on web.
 */
export default function PushBridge() {
  const { getToken } = useAuth();
  const router = useRouter();
  return (
    <PushRegistrar
      appId="rfp"
      getToken={getToken}
      router={router}
      resolveRoute={resolveRfpRoute}
    />
  );
}
