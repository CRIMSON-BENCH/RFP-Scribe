/**
 * Transactional email = @crimson-bench/core/email (the shared portfolio email
 * engine: one Resend key, seven brands). The engine resolves RFPScribe's
 * From-name, reply-to, and — crucially — stamps RFPScribe's operative legal
 * footer on every send, all keyed off NEXT_PUBLIC_APP_ID ("rfp"). We never fork
 * the templates and never hold our own key.
 *
 * Email is sent only from server code (webhooks, route handlers) — never the
 * client. Every send is simulated (logged, not delivered) until RESEND_API_KEY
 * is set in the RFPScribe Vercel env, so the app builds and runs without it.
 */
import { getCurrentUser } from "./auth";
import { SITE_URL } from "./app";

export {
  sendTransactional,
  isEmailConfigured,
  type EmailSendResult,
} from "@crimson-bench/core/email";

/** The full Clerk user record type, borrowed from the auth helper's return. */
type ClerkUser = NonNullable<Awaited<ReturnType<typeof getCurrentUser>>>;

/**
 * Absolute URL for links placed inside an email (action/result/receipt). Email
 * clients need a fully-qualified URL; app code mostly deals in paths.
 */
export function emailUrl(path: string): string {
  if (/^https?:\/\//i.test(path)) return path;
  return `${SITE_URL}${path.startsWith("/") ? "" : "/"}${path}`;
}

/** The primary email address on a Clerk user record, or null. */
export function primaryEmail(user: ClerkUser | null | undefined): string | null {
  if (!user) return null;
  const primary = user.emailAddresses.find(
    (e) => e.id === user.primaryEmailAddressId,
  );
  return primary?.emailAddress ?? user.emailAddresses[0]?.emailAddress ?? null;
}
