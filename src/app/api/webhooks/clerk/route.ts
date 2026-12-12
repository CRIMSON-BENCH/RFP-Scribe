import { NextResponse, type NextRequest } from "next/server";
import { verifyWebhook } from "@clerk/nextjs/webhooks";
import { track } from "@vercel/analytics/server";
import { sendTransactional, emailUrl } from "@/lib/email";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Clerk webhook (BUILD-SPEC §3.2). The one event we act on is `user.created` —
 * the account-welcome email (§1.3), the highest-open email a user ever gets.
 * The Svix signature is verified with CLERK_WEBHOOK_SIGNING_SECRET; the welcome
 * is keyed on the Clerk user id so a replayed delivery never double-sends, and
 * is simulated until RESEND_API_KEY is set. Add this endpoint as a Clerk webhook
 * (events: user.created) pointing at /api/webhooks/clerk.
 */
type ClerkEmailAddress = { id: string; email_address: string };
type ClerkUserCreated = {
  id?: string;
  first_name?: string | null;
  primary_email_address_id?: string | null;
  email_addresses?: ClerkEmailAddress[];
};

export async function POST(req: NextRequest) {
  let evt: Awaited<ReturnType<typeof verifyWebhook>>;
  try {
    evt = await verifyWebhook(req);
  } catch (e) {
    return NextResponse.json(
      { error: "invalid_signature", message: (e as Error).message },
      { status: 400 },
    );
  }

  try {
    if (evt.type === "user.created") {
      // Conversion funnel (step 1 of signup → checkout → paid). Best-effort.
      try {
        await track("signup", { source: "clerk" });
      } catch {
        /* analytics is best-effort */
      }
      const data = evt.data as unknown as ClerkUserCreated;
      const emails = data.email_addresses ?? [];
      const primary =
        emails.find((e) => e.id === data.primary_email_address_id) ?? emails[0];
      const to = primary?.email_address;
      if (to) {
        await sendTransactional({
          to,
          template: "welcome",
          idempotencyKey: `clerk_user_created_${data.id ?? to}`,
          data: {
            name: data.first_name ?? undefined,
            firstActionLabel: "Run your first compliance check",
            firstActionUrl: emailUrl("/studio/compliance-matrix"),
            dashboardUrl: emailUrl("/dashboard"),
          },
        }).catch((e) =>
          console.error("[clerk webhook] welcome send failed:", (e as Error).message),
        );
      }
    }
    return NextResponse.json({ received: true });
  } catch (e) {
    return NextResponse.json(
      { error: "handler_failed", message: (e as Error).message },
      { status: 500 },
    );
  }
}
