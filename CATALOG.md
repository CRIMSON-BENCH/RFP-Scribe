# Catalog activation (260,970 templates)

The RFPScribe catalog is **260,970 templates** — V1 (204,430) + V2 (56,540) —
already built on disk as ZIPs with rich per-item metadata. This app serves them
through the §3.7 product-page template at `/catalog/[family]/[item]`.

## What ships in the app

- **Family registry** — `src/data/catalog.ts`: all 26 families with EXACT
  per-family counts (sum = 260,970). The curated hubs are indexed; the rest are
  `noindex,follow`.
- **Committed slice** — `src/data/catalog-items.json`: ~1,460 agency-varied
  items parsed from the inventories, so real §3.7 item pages render and
  prerender **now**, with no database.
- **Serving layer** — `src/lib/catalog.ts`: slice first, then the full catalog
  from `public.catalog_items` once loaded.
- **Free download** — individual templates are free lead magnets (sign-in
  gated, never anonymous); `/api/download` resolves the Blob path from
  `public.product_files` and returns a short-lived signed URL.
- **Monetization** — each item's 8 revenue hooks route to AI tools, bundles,
  DFY, and the API; bundles / DFY / Funder Match live on `/pricing`.

## SEO anti-thin gate (SEO-CONTENT-PLAYBOOK §5)

Individual item pages are near-duplicate at 260K scale, so they are
`noindex,follow` and stay out of the sitemap. Only the curated family hubs
(`INDEXED_FAMILY_SLUGS`) are indexed. This keeps the indexable set strong.

## On-disk source (confirmed 2026-12-12)

The ZIPs are built and sitting on disk at the portfolio root (outside this repo):

| Set | Path | ZIPs | Size |
| --- | --- | ---: | ---: |
| V1 | `../catalog/rfpscribe-zips/` | 204,430 | 6.7 GB |
| V2 | `../catalog/rfpscribe-v2-zips/` | 56,540 | 1.6 GB |
| **Total** | | **260,970** | **~8.3 GB** |

Both are a **flat** directory of `{sku_id}.zip`. Metadata for every item is in
the matching inventories: `../catalog/rfpscribe-full-inventory.csv` (V1) and
`../catalog/rfpscribe-v2-inventory.csv` (V2) — one row per SKU, columns map 1:1
to `public.catalog_items`, plus `zip_filename` / `zip_size_kb`.

> The `../catalog/*.py` upload/load scripts (`upload_to_blob.py`,
> `load_supabase.py`) are **PolySim's** — they walk a `deliverables/{domain}/
> {family}/` tree and hardcode a `polysim/` blob prefix, so they do **not** fit
> RFPScribe's flat layout. RFPScribe uses its own loader (below).

## Full activation (run at launch, with real credentials)

Run the repo loader — [`scripts/catalog-upload.mjs`](scripts/catalog-upload.mjs).
It streams an inventory CSV and does two independent phases. Nothing here runs
from the app build; it needs production credentials set in the shell / Vercel env.

1. **Metadata** → `public.catalog_items` (schema:
   [`db/catalog_items.sql`](db/catalog_items.sql)), so every one of the 260,970
   §3.7 pages resolves. Needs `SUPABASE_URL` + `SUPABASE_SERVICE_KEY` only:
   ```
   node scripts/catalog-upload.mjs --mode metadata --inventory ../catalog/rfpscribe-v2-inventory.csv
   node scripts/catalog-upload.mjs --mode metadata --inventory ../catalog/rfpscribe-full-inventory.csv
   ```
2. **Files** → upload each `{sku}.zip` to a **private** Vercel Blob at
   `rfp/catalog/{family}/{sku}.zip`, then upsert `public.product_files`
   (schema: `../catalog/product_files_schema.sql`) so `/api/download` can mint
   signed URLs. Adds `BLOB_READ_WRITE_TOKEN` + `--zips`; `--resume` is restartable:
   ```
   node scripts/catalog-upload.mjs --mode files --inventory ../catalog/rfpscribe-v2-inventory.csv --zips ../catalog/rfpscribe-v2-zips --resume
   node scripts/catalog-upload.mjs --mode files --inventory ../catalog/rfpscribe-full-inventory.csv --zips ../catalog/rfpscribe-zips --resume
   ```
   Preview the plan without touching anything: add `--dry-run` (counts files +
   bytes), or `--limit 50` for a small live smoke test first.
3. (Optional) **Stripe products** for bundles / DFY / Funder Match via
   `../catalog/import_to_stripe.py`. Requires `STRIPE_SECRET_KEY`.

Once (1) and (2) have run, every one of the 260,970 items resolves and
downloads; until then the committed slice serves and non-slice items 404
cleanly. The app never blocks on missing credentials — it degrades honestly.

## Env

The app **reads** the catalog at runtime over `DATABASE_URL` (pg, shared
Supabase `public` schema). The loader **writes** it over the Supabase REST API
with the service-role key — both point at the same project.

| Var | Used by | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_APP_ID` | app | `rfp` |
| `DATABASE_URL` | app (read) | shared Supabase Postgres — `catalog_items`, `product_files`, audit |
| `BLOB_READ_WRITE_TOKEN` | app + loader | RFPScribe's OWN private Blob store (signed downloads; loader upload) |
| `SUPABASE_URL` | loader (write) | catalog Supabase project URL |
| `SUPABASE_SERVICE_KEY` | loader (write) | service-role key — bypasses RLS for the bulk upsert |
| `STRIPE_SECRET_KEY` / `STRIPE_WEBHOOK_SECRET` | app | bundles, DFY, Funder Match, packs |
| `ANTHROPIC_API_KEY` | app | metered AI tools |
| `CLERK_SECRET_KEY` / `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` | app | auth (download gating) |

Secrets go in the Vercel env only — never in chat or committed files.
