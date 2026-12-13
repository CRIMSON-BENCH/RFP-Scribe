# RFPScribe for SAM.gov (Chrome extension)

Adds an **Analyze in RFPScribe** button to SAM.gov opportunity pages. It scrapes the notice title, NAICS, and agency, then opens RFPScribe's win-probability studio prefilled — so you go from a solicitation to a grounded win score, price-to-win, and first draft in one click.

## Load it (unpacked, for now)
1. Add an `icon.png` (128×128) to this folder.
2. Chrome → `chrome://extensions` → enable **Developer mode** → **Load unpacked** → select this folder.
3. Open any opportunity on `https://sam.gov` and click **Analyze in RFPScribe** (bottom-right).

## How it works
`content.js` runs only on `https://sam.gov/*`, reads public page content, and opens
`https://rfpscribe.com/studio/win-probability?opportunity=…&naics=…&agency=…`.
No API key and no data collection — you run the tool in your own signed-in RFPScribe session.

## Publish
Package and submit to the Chrome Web Store once branding/screenshots are finalized. Store assets live in the main app's store-assets.
