-- RFPScribe catalog item metadata (BUILD-SPEC §6.4, Products lane).
-- Loaded from the V1+V2 inventories (catalog/rfpscribe-full-inventory.csv +
-- catalog/rfpscribe-v2-inventory.csv) so the app serves §3.7 pages for all
-- 260,970 items. The app reads this table in lib/catalog.ts::getItemFromDb()
-- for any item not in the committed slice (src/data/catalog-items.json).
--
-- Shared Supabase project (public schema), keyed by app_id = 'rfp'. Blob paths
-- for the downloadable ZIPs live in public.product_files (see catalog/
-- product_files_schema.sql); downloads go through /api/download only.

CREATE TABLE IF NOT EXISTS public.catalog_items (
  app_id             TEXT NOT NULL DEFAULT 'rfp',
  sku_id             TEXT NOT NULL,
  product_name       TEXT NOT NULL,
  family             TEXT NOT NULL,
  subfamily          TEXT,
  agency_code        TEXT,
  agency_name        TEXT,
  naics_code         TEXT,
  naics_name         TEXT,
  proposal_type      TEXT,
  proposal_type_name TEXT,
  complexity_tier    TEXT,
  complexity_name    TEXT,
  price_usd          NUMERIC(10,2) NOT NULL DEFAULT 0,
  seo_slug           TEXT NOT NULL,
  seo_title          TEXT,
  seo_description    TEXT,
  keywords           TEXT,
  page_count_min     INT NOT NULL DEFAULT 0,
  page_count_max     INT NOT NULL DEFAULT 0,
  section_count      INT NOT NULL DEFAULT 0,
  certification      TEXT,
  state_code         TEXT,
  sbir_phase         TEXT,
  grant_program      TEXT,
  revenue_hooks      JSONB NOT NULL DEFAULT '[]'::jsonb,
  zip_filename       TEXT,
  zip_size_kb        INT NOT NULL DEFAULT 0,
  created_at         TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY (app_id, sku_id)
);

-- The app looks items up by (app_id, family, seo_slug).
CREATE UNIQUE INDEX IF NOT EXISTS idx_catalog_items_slug
  ON public.catalog_items (app_id, family, seo_slug);
CREATE INDEX IF NOT EXISTS idx_catalog_items_family
  ON public.catalog_items (app_id, family);
CREATE INDEX IF NOT EXISTS idx_catalog_items_agency
  ON public.catalog_items (app_id, agency_code);

-- Full-text search over name + agency + naics + keywords (for the full-catalog
-- search path once the slice is superseded).
CREATE INDEX IF NOT EXISTS idx_catalog_items_fts
  ON public.catalog_items
  USING gin (to_tsvector('english',
    coalesce(product_name,'') || ' ' || coalesce(agency_name,'') || ' ' ||
    coalesce(naics_name,'') || ' ' || coalesce(keywords,'')));

-- All access goes through the Next.js API; no public RLS policies.
ALTER TABLE public.catalog_items ENABLE ROW LEVEL SECURITY;
