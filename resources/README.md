# RFPScribe app icon + splash (Capacitor native assets)

> ⚠️ **Placeholder / TODO — no raster brand assets in the repo yet.** The shell
> builds without them (Capacitor ships defaults), but real art is needed before
> store submission. Flagged for the owner to supply.

Drop these two source files here, then generate all platform sizes:

- `resources/icon.png` — 1024×1024, opaque, square (Apple adds the rounded corners).
- `resources/splash.png` — 2732×2732, logo centered on the `#0F1829` app background
  (keep content within the center ~1200×1200 safe zone; edges crop per device).

```sh
npm i -D @capacitor/assets
npx @capacitor/assets generate --iconBackgroundColor '#0F1829' --splashBackgroundColor '#0F1829'
npx cap sync
```

Until the art lands: the in-app splash overlay (`MobileShell` → `MobileSplashGate`)
shows the RFPScribe wordmark on `#0F1829`, and `capacitor.config.json` sets the
native splash background to match — so there's no white flash — but the home-screen
icon is the Capacitor default.
