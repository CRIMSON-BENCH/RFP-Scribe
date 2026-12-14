# RFPScribe mobile shells (Capacitor)

Thin native wrappers around the live RFPScribe web app. The shells do **not**
bundle the site — the WebView loads production directly, so shipping web changes
ships the app. This mirrors the PolySim OS pattern used across the portfolio.

- **appId:** `com.crimsonbench.rfpscribe`
- **Loads:** `https://www.rfpscribe.com` (the app's canonical host; the brand
  domain `rfpscribe.com` redirects there). Config: `capacitor.config.json`.
- **iOS User-Agent marker:** `RFPScribeiOS` (`ios.appendUserAgent`)
- **Android User-Agent marker:** `RFPScribeAndroid` (`android.appendUserAgent`)

## Free-companion rule (iOS only)

Apple App Store Guideline **3.1.1** forbids pointing users to purchase
mechanisms other than In-App Purchase. RFPScribe's iOS build is a **free
companion**: users buy plans and token packs on the web, and the app only lets
them *consume* the tokens they already own.

The gate keys off the iOS UA marker and is enforced in two places:

1. **UI (hidden):** `src/app/layout.tsx` runs a pre-paint inline script that adds
   `.ios-companion` to `<html>` when `navigator.userAgent` contains
   `RFPScribeiOS`. `src/app/globals.css` then hides every element tagged
   `data-commerce` (pricing nav links, the `/pricing` grids, token-buy and
   upgrade buttons, the `ServiceUpsell` cards) and reveals the web-only notice
   tagged `data-companion-only`. No flash, and static generation is preserved —
   nothing reads the request UA on the server render path.
2. **Checkout (refused):** `src/app/api/checkout/route.ts` returns `403
   not_available_in_app` when the request UA is the iOS shell, so a purchase
   cannot start even if a button is reached.

**Android** carries `RFPScribeAndroid` instead of `RFPScribeiOS`, matches neither
rule, and keeps full in-app commerce. **Normal web** has no marker and is
unchanged. The single source of truth for the marker strings is
`src/lib/companion.ts`.

Because the shells load the live site, the free-companion behavior only appears
in the iOS app once this web change is deployed to production.

## Generate the native projects

The Capacitor dependencies are declared in `package.json`; the generated `ios/`
and `android/` projects are created locally (build artifacts under them are
git-ignored):

```bash
npm install
npm run mobile:add     # cap add ios && cap add android
npm run cap:sync       # copy web assets + config into the native projects
```

iOS generation needs Xcode + CocoaPods; Android needs the Android SDK.

## Run in the iOS Simulator

```bash
npx cap run ios
```

To exercise the free-companion UI against a local build before production has the
change, temporarily point `server.url` in `capacitor.config.json` at your dev
server (`http://localhost:3000`, and set `server.cleartext: true` for plain
HTTP), run `npm run dev`, then `npx cap run ios`. The injected `RFPScribeiOS`
marker will hide all pricing/purchase UI. Revert `server.url` before committing.
