# RFPScribe push notifications + deep links — native setup

Columns 2 + 3 wire the shared `@crimson-bench/core/mobile-ui` (polish) and
`/mobile-push` (push + deep links) kits into the RFPScribe shell. The web/TS side
is in this repo (`MobileShell`, `PushBridge`, `src/lib/push-routes.ts`, the
`next.config.ts` AASA header, and the `capacitor.config.json` plugin settings). The
native capabilities below are set in the **generated** `ios/` / `android/` projects
(git-ignored — see `mobile/ios/README.md`), on the build machine.

## iOS capabilities (Xcode → Signing & Capabilities, App target)
- **Push Notifications** (adds `aps-environment`).
- **Background Modes → Remote notifications**.
- **Associated Domains**: `applinks:rfpscribe.com` and `applinks:www.rfpscribe.com`.

Foreground banner + splash hand-off are already in `capacitor.config.json`
(`plugins.PushNotifications.presentationOptions` and
`plugins.SplashScreen.launchAutoHide = false`).

## Apple App Site Association (Universal Links)
Tracked at `public/.well-known/apple-app-site-association`; `next.config.ts` serves
it as `application/json` (Apple requires that content-type, no redirect). It must
resolve at **both** associated domains:
`https://rfpscribe.com/.well-known/apple-app-site-association` and
`https://www.rfpscribe.com/.well-known/apple-app-site-association`.

```json
{ "applinks": { "apps": [], "details": [ { "appID": "JU96628V6R.com.rfpscribe.app", "paths": ["*"] } ] } }
```

`appID` = `<AppleTeamID>.<bundleId>` = `JU96628V6R.com.rfpscribe.app`.

## Android (generated android/ project)
- Add `android/app/google-services.json` (FCM) + the Google-services Gradle plugin
  (standard `@capacitor/push-notifications` steps).
- Add an https App-Links intent-filter for `rfpscribe.com` / `www.rfpscribe.com` to
  `MainActivity` in `AndroidManifest.xml`, and host `/.well-known/assetlinks.json`
  (SHA-256 of the release signing cert — generated at signing time).

## Notification payload → route (server send path)
Set the notification `data` so taps route correctly (`src/lib/push-routes.ts` →
`resolveRfpRoute`):
- `type`: `receipt|purchase|credit|topup` → `/dashboard`;
  `deadline|due|reminder|rfp|opportunity` → `/pipeline`; `reengagement|home` → `/`.
- or an explicit `route`/`path`/`url` (e.g. a specific opportunity), which always wins.

Device tokens POST to the shared wallet `POST /api/push/register` (the mother's
server piece), authed with the Clerk user JWT — no service token ships in the app.
