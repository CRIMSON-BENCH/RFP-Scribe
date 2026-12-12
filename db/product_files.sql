-- RFPScribe product_files — Vercel Blob path registry for the 260,970 catalog ZIPs.
-- Read by the app in lib/blob.ts::resolveProductFile(sku) and filled by the files
-- phase of scripts/catalog-upload.mjs. Lives in RFPScribe's dedicated Neon Postgres
-- (DATABASE_URL); downloads go only through /api/download, which checks sign-in
-- (and, for paid assets, a Stripe entitlement) then mints a short-lived signed URL.

CREATE TABLE IF NOT EXISTS public.product_files (
  sku_id         TEXT PRIMARY KEY,
  domain         TEXT NOT NULL,
  family         TEXT NOT NULL,
  blob_url       TEXT NOT NULL,
  blob_path      TEXT NOT NULL,
  size_bytes     BIGINT NOT NULL DEFAULT 0,
  content_type   TEXT NOT NULL DEFAULT 'application/zip',
  uploaded_at    TIMESTAMPTZ NOT NULL DEFAULT now(),
  download_count BIGINT NOT NULL DEFAULT 0
);

CREATE INDEX IF NOT EXISTS idx_product_files_domain ON public.product_files (domain);
CREATE INDEX IF NOT EXISTS idx_product_files_domain_family ON public.product_files (domain, family);

-- All access goes through the Next.js API (never a direct public read). The app
-- and loader connect as the Neon owner role, which bypasses RLS; enabling it just
-- makes a stray non-owner/anon connection read nothing.
ALTER TABLE public.product_files ENABLE ROW LEVEL SECURITY;
