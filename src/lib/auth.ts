/**
 * Auth = Clerk, consumed through @crimson-bench/core/auth. RFPScribe builds no
 * second auth system (BUILD-SPEC §3.2, guardrail #1/#2). One shared Clerk org
 * gives SSO across all 7 apps.
 */
export {
  getAuthedUserId,
  requireUser,
  getCurrentUser,
  NotAuthenticatedError,
} from "@crimson-bench/core/auth";

/** True when Clerk keys are present — public SEO pages render without them. */
export function isAuthConfigured(): boolean {
  return Boolean(
    process.env.CLERK_SECRET_KEY &&
      process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY,
  );
}
