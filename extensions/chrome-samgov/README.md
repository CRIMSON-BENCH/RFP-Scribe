# RFPScribe — SAM.gov Chrome extension

Adds a **Score with RFPScribe** button to SAM.gov pages. It reads the opportunity
text and calls the keyed, metered RFPScribe API (`/api/v1/tools/opportunities`),
so scoring spends your token balance just like the app (free deterministic
preview if you have no tokens).

## Install (unpacked, for now)

1. Create an API key at https://www.rfpscribe.com/account
2. `chrome://extensions` → enable **Developer mode** → **Load unpacked** → select this folder.
3. Click the RFPScribe icon, paste your key and company profile, **Save**.
4. Open any SAM.gov opportunity and click **Score with RFPScribe**.

Add an `icon128.png` before submitting to the Chrome Web Store.
