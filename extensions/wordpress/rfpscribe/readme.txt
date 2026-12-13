=== RFPScribe Opportunities ===
Contributors: crimsonbench
Tags: govcon, sam.gov, rfp, government contracts, opportunities
Requires at least: 6.0
Tested up to: 6.7
Stable tag: 1.0.0
License: UNLICENSED

Embed a live SAM.gov opportunity feed from RFPScribe on any WordPress site.

== Description ==

RFPScribe Opportunities adds a `[rfpscribe_opportunities]` shortcode that pulls
live federal opportunities through the keyed RFPScribe API and renders them as a
list. Filter by keyword and NAICS.

Example: `[rfpscribe_opportunities q="cloud" naics="541512" limit="10"]`

== Installation ==

1. Copy the `rfpscribe` folder into `wp-content/plugins/`.
2. Activate **RFPScribe Opportunities** in Plugins.
3. Go to Settings → RFPScribe and paste your API key (create one at
   https://www.rfpscribe.com/account).
4. Add the shortcode to any post or page.

== Notes ==

RFPScribe is an independent service, not affiliated with or endorsed by SAM.gov
or any government agency. The opportunity feed is informational.
