# RFPScribe iOS in-app purchases — `CbStoreKit` native plugin

RFPScribe's web app is a free companion on iOS today (App Store Guideline 3.1.1). This
lane turns on **real in-app purchases** for the shared token wallet (same ledger as
Stripe) via `@crimson-bench/core/mobile-iap` + a thin StoreKit 2 bridge.

> **Why this lives here and not in `ios/`:** the Capacitor native projects (`/ios`,
> `/android`) are **git-ignored** in this repo — they're generated with `npx cap add ios`
> on the build machine. So the plugin **source** is tracked here; it must be **copied into
> the generated project** by whoever builds the iOS shell.

## Install (in the generated iOS project)

1. Copy both files into the Capacitor app target:
   ```sh
   cp mobile/ios/CbStoreKitPlugin.swift mobile/ios/CbStoreKitPlugin.m ios/App/App/
   ```
2. In Xcode, make both files members of the **App** target (the Swift plugin + the
   Objective-C `CAP_PLUGIN` registration macro), then `npx cap sync ios` and rebuild.
3. Add the **In-App Purchase** capability to the App target. StoreKit 2 needs iOS 15+.

The TS client (`@crimson-bench/core/mobile-iap`) auto-discovers the plugin by the registered
name **`CbStoreKit`** — no extra JS wiring. It renders real buy buttons only under the
Capacitor iOS shell; web + Android are unchanged (they keep the Stripe web flow).

## App Store Connect products (create with these exact ids)

Product-id convention (shared across all 7 apps): `com.rfpscribe.app.tokens.{small,medium,large}`
(consumables) and `com.rfpscribe.app.sub.{tier}` (auto-renewing subs). Store prices are set in
ASC (store-localized); the **token grant per product** is set in the shared wallet config
(`cb-wallet`), mirroring RFPScribe's current Stripe pricing:

| Product id | Type | Mirrors (Stripe) | Web price | Apple tier | Wallet grant |
|---|---|---|---|---|---|
| `com.rfpscribe.app.tokens.small` | consumable | Starter pack | $9 | $9.99 | 50,000 tokens |
| `com.rfpscribe.app.tokens.medium` | consumable | Pro pack | $39 | $39.99 | 250,000 tokens |
| `com.rfpscribe.app.tokens.large` | consumable | Capture pack | $129 | $129.99 | 1,000,000 tokens |
| `com.rfpscribe.app.sub.starter` | auto-renew | Starter | $29/mo | $29.99/mo | Starter entitlement + monthly allotment (grant TBD) |
| `com.rfpscribe.app.sub.pro` | auto-renew | Pro | $79/mo | $79.99/mo | Pro entitlement — unlimited drafting/compliance |
| `com.rfpscribe.app.sub.team` | auto-renew | Team | $199/mo | $199.99/mo | Team entitlement (5 seats) |
| `com.rfpscribe.app.sub.agency` | auto-renew | Agency | $399/mo | $399.99/mo | Agency entitlement (multi-client) |
| `com.rfpscribe.app.sub.match-starter` | auto-renew | Funder Match | $19/mo | $19.99/mo | Funder Match entitlement |
| `com.rfpscribe.app.sub.match-pro` | auto-renew | Funder Match Pro | $49/mo | $49.99/mo | Funder Match Pro entitlement |

Enterprise is custom / contact-sales (not an IAP product); Free is not a purchase. Funder Match
($19 / $49 mo) is sold in-app too (owner-confirmed) as `com.rfpscribe.app.sub.match-{starter,pro}`.
Apple price points are the nearest `.99` tier to the web price; yearly sub products are skipped for
now (monthly first). The owner reviews/tweaks the final amounts in App Store Connect before launch,
and the per-sub monthly token grants are set in the shared wallet config.

## Server notifications

Point **App Store Server Notifications V2** (ASC → this app) at the wallet:
`https://cb-wallet-crimson-bench1.vercel.app/api/iap/apple/notifications`
(renewals, refunds, revokes reconcile the wallet balance; see the wallet hand-over).

## Flow (StoreKit 2 → shared wallet)

1. `getProducts({ productIds })` → store-localized prices.
2. `purchase({ productId })` → native sheet → `{ status, productId, jws, transactionId }`
   where `jws = VerificationResult.jwsRepresentation` (the signed representation).
3. Client POSTs `{ appId:"rfp", productId, signedTransactionInfo: jws }` with the Clerk user
   JWT to `/api/iap/apple/credit`.
4. `finish({ transactionId })` **only after HTTP 200** — otherwise StoreKit re-delivers.
5. `Transaction.updates` + `currentEntitlements` drain to the same endpoint (dedup by Apple
   `transactionId`). The wallet service token never ships in the binary.
