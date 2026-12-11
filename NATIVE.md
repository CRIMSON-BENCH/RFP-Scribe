# RFPScribe — native targets (Capacitor iOS/Android + Tauri desktop)

Mobile + desktop ship as thin shells over the production web app (the canonical
pattern 3DBuildBot uses). Build locally with the right toolchain; **do not submit
to the stores** — assets and accounts are the owner's to finalize.

## Mobile (Capacitor → iOS + Android)

Config: `capacitor.config.json` (appId `com.crimsonbench.rfpscribe`, loads
`https://www.rfpscribe.com`).

```bash
npm install                       # needs GITHUB_TOKEN(read:packages) for @crimson-bench/core
npx cap add ios
npx cap add android
npx cap sync
npx cap open ios                  # build/run in Xcode  (needs macOS + Xcode)
npx cap open android              # build/run in Android Studio
```

The generated `ios/` and `android/` projects are created by `cap add` (not checked
in here). Point them at the production URL for a hosted shell, or set
`server.url` to a staging URL while testing.

## Desktop (Tauri v2 → .dmg / .exe / .deb / AppImage)

Config: `src-tauri/` (`tauri.conf.json`, `Cargo.toml`, `src/main.rs`). Loads the
production site as `frontendDist`.

```bash
# needs the Rust toolchain (rustup) + platform build deps
npm run dev                       # for devUrl, optional
npx tauri build                   # produces installers under src-tauri/target/release/bundle
```

## Store assets

See `store-assets/LISTING.md` for App Store / Play Store / desktop listing copy
and the icon/screenshot checklist. Final icon + screenshot binaries need the
owner's brand kit. **Prepare the listings; do not submit.**
