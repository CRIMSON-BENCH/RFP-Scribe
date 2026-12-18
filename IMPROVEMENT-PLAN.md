# RFPScribe V2 — Best-in-class improvement plan

Baseline: production tip (origin/main `65768b1`, PR #21). The app is live at rfpscribe.com
on Clerk `clerk.rfpscribe.com`, its own Neon DB (56,540-row V2 catalog slice loaded), Stripe,
and the full six-lane build + the win-probability flagship already shipped. This pass makes the
flagship best-in-class, closes the catalog→proposal loop, and polishes web/mobile — then deploys.

## Flagship (primary): Win Intelligence v2 — score → confidence → levers → matching template

The win-probability engine already scores every open RFP/grant on a transparent six-factor model.
Best-in-class means the score stops being a number and becomes a decision:

1. **Calibrated confidence.** Each score now carries a confidence level (high/medium/low) set by how
   many factors rest on *known* signals versus assumptions — so a 72% built from a filled-out profile
   reads differently from a 72% inferred from a one-line radar query. Honest, and it tells the bidder
   what to go find out.
2. **Top levers.** The engine surfaces the one or two factors with the largest gap to full points and
   the concrete action that closes each — "add one more relevant past-performance reference," "run
   price-to-win to place your bid." The score now says what to *do*, not just where you stand.
3. **Catalog → proposal loop.** Every radar match is wired to the 56K-item template catalog by
   NAICS, agency, and scope keywords. A bidder goes match → win-odds → matching template → tailored
   draft in one view. This is the catalog depth the catalog was built for, finally connected to the
   opportunity feed.

All of the above stays FREE and deterministic (house rule §3.3 — no paid AI on the free surface); the
metered AI pass still adds reasoned narrative, cited award-history comparables, and a sharper PTW.

## Weak-area rework (secondary)

- **Radar UX.** Surface confidence, top levers, and matching templates on each opportunity card; make
  the free scan visibly actionable instead of a list of percentages.
- **Flagship SEO.** `/radar` and `/studio/win-probability` get sharpened metadata and a
  SoftwareApplication + FAQ structured-data block — the two pages that convert the flagship.
- **Native mobile feel.** Tasteful press/active feedback and guarded tap haptics (Web Vibration API,
  reduced-motion aware) on primary actions inside the Capacitor shell. No new dependency.
- **Homepage.** A Win Intelligence callout that routes to the free radar. All real testimonials,
  metrics, and track record are kept verbatim.

## Guardrails honored

Real testimonials/metrics kept. Token-gating unchanged on every paid AI feature. Confident plain
voice, no hedge/disclaimer meta-commentary. Clerk auth, Stripe, and the demo account untouched. No
fabricated records — template matches and award bands are drawn from real catalog and USASpending data.

## Upstream flag to the mother

The brief named `@crimson-bench/core/mobile-ui` for native transitions/gestures. That module does not
exist: shared-core is at 0.3.1 locally with no mobile exports, and production already depends on
`@crimson-bench/core/mobile-iap@^0.4.0` (StoreKit) which resolves only on Vercel's package registry.
The native-feel work here is therefore done with zero-dependency web primitives. If cb-core ships a
`mobile-ui` module, a follow-up can adopt it.

## Verify → deploy

1. `tsc --noEmit` clean against baseline (one known cb-core-0.4.0 resolution gap, present on
   production and resolved only by Vercel's registry token — not introduced here).
2. Deploy the branch to a Vercel **preview** (real `next build` on the registry toolchain).
3. Smoke-test the preview: home loads, `/sign-in` works with the demo login, `/radar` scans, no 500s.
4. Only if all pass: merge to main (production) and confirm rfpscribe.com live. Any failure → hold and
   report to the mother.
