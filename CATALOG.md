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

## Full activation (run at launch, with real credentials)

The build system and ready-made scripts live **outside this repo**, in
`../catalog/` (portfolio root). None of this runs from the app build; it needs
production credentials that live only in the RFPScribe Vercel env.

1. **Load item metadata** into `public.catalog_items`
   (schema: [`db/catalog_items.sql`](db/catalog_items.sql)) from the two
   inventory CSVs. Requires `DATABASE_URL` (shared Supabase project
   `cgdzcmehbqlngrqcorxg`).
2. **Upload the ZIPs** to Vercel Blob and record paths in
   `public.product_files` (schema: `../catalog/product_files_schema.sql`) via
   `../catalog/upload_to_blob.py`. Requires `BLOB_READ_WRITE_TOKEN`.
3. (Optional) **Stripe products** for bundles / DFY / Funder Match via
   `../catalog/import_to_stripe.py`. Requires `STRIPE_SECRET_KEY`.

Once (1) and (2) have run, every one of the 260,970 items resolves and
downloads; until then the committed slice serves and non-slice items 404
cleanly. The app never blocks on missing credentials — it degrades honestly.

## Required Vercel env (RFPScribe project)

| Var | Purpose |
| --- | --- |
| `NEXT_PUBLIC_APP_ID` | `rfp` |
| `DATABASE_URL` | shared Supabase Postgres (catalog_items, product_files, audit) |
| `BLOB_READ_WRITE_TOKEN` | private Blob store for the ZIPs |
| `STRIPE_SECRET_KEY` / `STRIPE_WEBHOOK_SECRET` | bundles, DFY, Funder Match, packs |
| `ANTHROPIC_API_KEY` | metered AI tools |
| `CLERK_SECRET_KEY` / `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` | auth (download gating) |

Secrets go in the Vercel env only — never in chat or committed files.
