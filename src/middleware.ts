import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { createProtectedMiddleware } from "@crimson-bench/core/auth";

/**
 * Clerk-only auth (BUILD-SPEC §3.2). Protect the signed-in areas; public SEO
 * pages pass straight through. When Clerk keys are absent (no env yet) the
 * middleware is a no-op so the whole public site still builds and serves.
 *
 * Note: Next 16 renames this convention to `proxy`; middleware.ts still works
 * (deprecation warning only). The matcher is inlined as a static literal
 * because Turbopack cannot follow an imported config object.
 */
const protectedRoutes = ["/dashboard(.*)", "/account(.*)"];

const handler = process.env.CLERK_SECRET_KEY
  ? createProtectedMiddleware(protectedRoutes)
  : function middleware(_req: NextRequest) {
      return NextResponse.next();
    };

export default handler;

export const config = {
  matcher: [
    "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
    "/(api|trpc)(.*)",
  ],
};
