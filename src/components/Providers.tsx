import type { ReactNode } from "react";
import { ClerkProvider } from "@clerk/nextjs";
import MobileShell from "./MobileShell";
import PushBridge from "./PushBridge";

/**
 * Wraps the app in Clerk ONLY when keys are present, so the public SEO site still
 * builds and serves before Clerk is configured (BUILD-SPEC §3.2).
 *
 * MobileShell adds the shared native-polish layer (error boundary, offline guard,
 * splash gate, status-bar/safe-area chrome, deep links) around the whole app — all
 * inert on web. PushBridge registers for push + routes notification taps; it needs
 * the Clerk session, so it mounts only inside ClerkProvider.
 */
export default function Providers({ children }: { children: ReactNode }) {
  if (process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY) {
    return (
      <ClerkProvider>
        <MobileShell>
          <PushBridge />
          {children}
        </MobileShell>
      </ClerkProvider>
    );
  }
  return <MobileShell>{children}</MobileShell>;
}
