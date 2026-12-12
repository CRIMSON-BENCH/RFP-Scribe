# RFPScribe — distribution surfaces (§6.4)

RFPScribe is usable well beyond its own site. All four surfaces share one auth model (an RFPScribe API key, `Authorization: Bearer <key>`, created at `/developers`) and one house rule: AI is metered against the key owner's token wallet; out of tokens returns a deterministic preview, never a silent charge.

## 1. Public REST API — live
- `POST /api/v1/tools/{tool}` — run any of the 11 capture tools (win-probability, compliance-matrix, compliance-audit, draft, win-loss, teaming, red-team, opportunities, funder-match, past-performance, post-mortem).
- `GET /api/v1/opportunities?q=&naics=` — SAM.gov + Grants.gov search with win-probability scores.
- Spec: [`/openapi.json`](./public/openapi.json).

## 2. MCP server — live
- Endpoint: `POST /api/mcp` (JSON-RPC: `tools/list`, `tools/call`). Every studio tool is exposed automatically from the registry. Add it in any MCP client with the Bearer key.

## 3. Plugin manifest — live
- [`/.well-known/ai-plugin.json`](./public/.well-known/ai-plugin.json) points at the OpenAPI spec with bearer auth, so RFPScribe can be added as a connector/plugin in clients that consume the manifest.

## 4. Chrome extension (SAM.gov) — scaffold
- [`integrations/chrome-sam-gov/`](./integrations/chrome-sam-gov/): MV3 extension that adds "Analyze in RFPScribe" to SAM.gov opportunity pages, scraping the notice and opening the win-probability studio prefilled (via the studio's deep-link prefill). Load unpacked today; package for the Web Store at launch.

## 5. WordPress plugin — scaffold
- [`integrations/wordpress/rfpscribe/`](./integrations/wordpress/rfpscribe/): `[rfpscribe_cta]` and `[rfpscribe_radar]` shortcodes. Drop into `wp-content/plugins/` and activate.

## Deep links
Studio tools prefill from query params matching field names, e.g.
`/studio/win-probability?opportunity=…&naics=541512&agency=Department%20of%20Defense`.
This powers the Chrome extension and shareable links.
