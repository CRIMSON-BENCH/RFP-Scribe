import type { ReactNode } from "react";
import { ClerkProvider } from "@clerk/nextjs";

/**
 * Wraps the app in Clerk ONLY when keys are present, so the public SEO site
 * still builds and serves before Clerk is configured (BUILD-SPEC §3.2).
 */
export default function Providers({ children }: { children: ReactNode }) {
  if (process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY) {
    return <ClerkProvider>{children}</ClerkProvider>;
  }
  return <>{children}</>;
}
