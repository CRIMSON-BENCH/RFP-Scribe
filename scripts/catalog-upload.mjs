#!/usr/bin/env node
/**
 * RFPScribe catalog loader — activates the 260,970-template catalog.
 *
 * Two independent phases, driven by the V1 + V2 inventory CSVs:
 *   metadata → upsert public.catalog_items   (powers the §3.7 /catalog pages)
 *   files    → upload each {sku}.zip to Vercel Blob (private) + upsert
 *              public.product_files           (powers gated /api/download)
 *
 * This is a LAUNCH tool, run once by the owner with production credentials —
 * it is NOT part of the Next build and nothing here runs at build time. The
 * app's resolver (lib/catalog.ts) + signed download (lib/blob.ts) already read
 * these two tables; this script is what fills them.
 *
 * The RFPScribe ZIPs are a FLAT directory of {sku_id}.zip (not the
 * domain/family tree the PolySim uploader expects), so RFPScribe needs its own
 * loader — this one. Idempotent: product_files/catalog_items upserts merge on
 * the primary key, and --resume skips ZIPs already recorded in the progress log,
 * so a run can be stopped and restarted safely.
 *
 * Env (set in the shell / Vercel env — never commit):
 *   DATABASE_URL           RFPScribe's dedicated Neon Postgres (both phases)
 *   BLOB_READ_WRITE_TOKEN  RFPScribe's OWN writable Vercel Blob token (files phase)
 *
 * Usage:
 *   node scripts/catalog-upload.mjs --inventory <csv> [--zips <dir>] [options]
 *
 *   # Metadata only (no Blob/creds needed beyond DATABASE_URL) — makes the pages real:
 *   node scripts/catalog-upload.mjs --mode metadata \
 *     --inventory ../catalog/rfpscribe-v2-inventory.csv
 *
 *   # Files: upload ZIPs + record blob paths — makes downloads real:
 *   node scripts/catalog-upload.mjs --mode files \
 *     --inventory ../catalog/rfpscribe-v2-inventory.csv \
 *     --zips ../catalog/rfpscribe-v2-zips --resume
 *
 * Options: --mode metadata|files|all (default all) · --domain rfp ·
 *   --concurrency 50 · --batch 500 · --resume · --dry-run · --limit N ·
 *   --progress <file>
 */
import fs from "node:fs";
import path from "node:path";
import readline from "node:readline";
import { put } from "@vercel/blob";
import pg from "pg";
const { Pool } = pg;

// ── args ────────────────────────────────────────────────────────────────────
function parseArgs(argv) {
  const a = {
    mode: "all",
    domain: "rfp",
    concurrency: 50,
    batch: 500,
    resume: false,
    dryRun: false,
    limit: 0,
    inventory: "",
    zips: "",
    progress: "",
  };
  for (let i = 2; i < argv.length; i++) {
    const k = argv[i];
    const v = () => argv[++i];
    if (k === "--mode") a.mode = v();
    else if (k === "--domain") a.domain = v();
    else if (k === "--concurrency") a.concurrency = Number(v());
    else if (k === "--batch") a.batch = Number(v());
    else if (k === "--resume") a.resume = true;
    else if (k === "--dry-run") a.dryRun = true;
    else if (k === "--limit") a.limit = Number(v());
    else if (k === "--inventory") a.inventory = v();
    else if (k === "--zips") a.zips = v();
    else if (k === "--progress") a.progress = v();
    else if (k === "--help" || k === "-h") a.help = true;
  }
  return a;
}

// ── a streaming RFC-4180 CSV parser (handles quoted commas, quotes, newlines) ─
async function* csvRecords(file) {
  const stream = fs.createReadStream(file, { encoding: "utf8", highWaterMark: 1 << 20 });
  let field = "";
  let row = [];
  let inQuotes = false;
  let prevCR = false;
  for await (const chunk of stream) {
    for (let i = 0; i < chunk.length; i++) {
      const c = chunk[i];
      if (inQuotes) {
        if (c === '"') {
          if (chunk[i + 1] === '"') { field += '"'; i++; }
          else inQuotes = false;
        } else field += c;
        continue;
      }
      if (c === '"') { inQuotes = true; }
      else if (c === ",") { row.push(field); field = ""; }
      else if (c === "\n") {
        if (prevCR) { /* CRLF already handled */ }
        row.push(field); field = "";
        yield row; row = [];
      } else if (c === "\r") { /* defer: look for \n */ prevCR = true; continue; }
      else field += c;
      prevCR = c === "\r";
    }
  }
  if (field.length || row.length) { row.push(field); yield row; }
}

// ── Postgres bulk upsert (Neon; merge on PK via ON CONFLICT) ──────────────────
const CATALOG_COLS = [
  "app_id", "sku_id", "product_name", "family", "subfamily",
  "agency_code", "agency_name", "naics_code", "naics_name",
  "proposal_type", "proposal_type_name", "complexity_tier", "complexity_name",
  "price_usd", "seo_slug", "seo_title", "seo_description", "keywords",
  "page_count_min", "page_count_max", "section_count", "certification",
  "state_code", "sbir_phase", "grant_program", "revenue_hooks",
  "zip_filename", "zip_size_kb",
];
const FILE_COLS = ["sku_id", "domain", "family", "blob_url", "blob_path", "size_bytes", "content_type"];
const JSONB_COLS = new Set(["revenue_hooks"]);

/** Dedupe a batch by its conflict key (last write wins) so a single ON CONFLICT
 *  statement never tries to affect the same row twice. */
function dedupe(rows, keyCols) {
  const m = new Map();
  for (const r of rows) m.set(keyCols.map((k) => r[k]).join("\u0000"), r);
  return [...m.values()];
}

/** One parameterized multi-row INSERT … ON CONFLICT DO UPDATE. Column counts
 *  stay well under Postgres' 65,535-param cap at the default --batch 500
 *  (catalog_items: 28×500 = 14,000). */
async function pgUpsert(pool, table, columns, conflictCols, rows) {
  if (!rows.length) return;
  const clean = dedupe(rows, conflictCols);
  const params = [];
  const tuples = [];
  let i = 1;
  for (const r of clean) {
    const ph = [];
    for (const c of columns) {
      if (JSONB_COLS.has(c)) { params.push(JSON.stringify(r[c] ?? [])); ph.push(`$${i++}::jsonb`); }
      else { params.push(r[c] ?? null); ph.push(`$${i++}`); }
    }
    tuples.push(`(${ph.join(",")})`);
  }
  const setClause = columns
    .filter((c) => !conflictCols.includes(c))
    .map((c) => `${c} = EXCLUDED.${c}`)
    .join(", ");
  const sql =
    `INSERT INTO ${table} (${columns.join(", ")}) VALUES ${tuples.join(", ")} ` +
    `ON CONFLICT (${conflictCols.join(", ")}) DO UPDATE SET ${setClause}`;
  await pool.query(sql, params);
}

// ── progress log (sku set) for --resume on the files phase ────────────────────
function loadProgress(file) {
  const done = new Set();
  if (file && fs.existsSync(file)) {
    for (const line of fs.readFileSync(file, "utf8").split("\n")) {
      const sku = line.split(",")[0].trim();
      if (sku && sku !== "sku_id") done.add(sku);
    }
  }
  return done;
}

async function main() {
  const a = parseArgs(process.argv);
  if (a.help || !a.inventory) {
    console.log("Usage: node scripts/catalog-upload.mjs --inventory <csv> [--zips <dir>] [--mode metadata|files|all] [--resume] [--dry-run] [--limit N]");
    process.exit(a.help ? 0 : 1);
  }
  const doMeta = a.mode === "all" || a.mode === "metadata";
  const doFiles = a.mode === "all" || a.mode === "files";

  const databaseUrl = process.env.DATABASE_URL || "";
  const blobToken = process.env.BLOB_READ_WRITE_TOKEN || "";

  if (!a.dryRun && !databaseUrl) throw new Error("Set DATABASE_URL (RFPScribe's dedicated Neon Postgres).");
  if (!a.dryRun && doFiles && !blobToken) throw new Error("Set BLOB_READ_WRITE_TOKEN (RFPScribe's own writable Blob store).");
  if (doFiles && !a.zips) throw new Error("--zips <dir> is required for the files phase.");

  const db = a.dryRun
    ? null
    : new Pool({
        connectionString: databaseUrl,
        ssl: databaseUrl.includes("localhost") ? undefined : { rejectUnauthorized: false },
        max: 4,
      });

  const progressFile = a.progress || (a.zips ? path.join(a.zips, ".upload-progress.csv") : "");
  const alreadyDone = a.resume ? loadProgress(progressFile) : new Set();

  // header → index map
  let cols = null;
  const idx = (name) => cols.indexOf(name);

  let seen = 0, metaCount = 0, filesOk = 0, filesFail = 0, filesSkip = 0, bytes = 0;
  const metaBuf = [];
  const fileBuf = [];
  const pending = new Set(); // in-flight upload promises
  const progressOut = progressFile && !a.dryRun ? fs.createWriteStream(progressFile, { flags: a.resume ? "a" : "w" }) : null;
  if (progressOut && !a.resume) progressOut.write("sku_id,blob_path,size_bytes\n");

  const flushMeta = async () => {
    if (!doMeta || a.dryRun || !metaBuf.length) { metaBuf.length = 0; return; }
    const rows = metaBuf.splice(0, metaBuf.length);
    await pgUpsert(db, "public.catalog_items", CATALOG_COLS, ["app_id", "sku_id"], rows);
  };
  const flushFiles = async () => {
    if (!doFiles || a.dryRun || !fileBuf.length) { fileBuf.length = 0; return; }
    const rows = fileBuf.splice(0, fileBuf.length);
    await pgUpsert(db, "public.product_files", FILE_COLS, ["sku_id"], rows);
  };

  // Vercel Blob throttles bursts with a 429 ("Too many requests"); transient
  // network errors also happen over a 56k-object run. Retry with exponential
  // backoff so a run self-heals to zero failures instead of cascading.
  const putWithRetry = async (blobPath, data, opts, tries = 7) => {
    let delay = 2000;
    for (let attempt = 1; ; attempt++) {
      try {
        return await put(blobPath, data, opts);
      } catch (e) {
        const msg = String((e && e.message) || e);
        const transient = /too many requests|rate.?limit|\b429\b|ETIMEDOUT|ECONNRESET|EAI_AGAIN|socket hang up|fetch failed|network/i.test(msg);
        if (!transient || attempt >= tries) throw e;
        await new Promise((r) => setTimeout(r, delay));
        delay = Math.min(delay * 2, 60000);
      }
    }
  };

  const uploadOne = async (sku, family, zipName) => {
    const zipPath = path.join(a.zips, zipName);
    if (!fs.existsSync(zipPath)) { filesFail++; console.error(`  MISSING ZIP: ${zipName}`); return; }
    const blobPath = `${a.domain}/catalog/${family}/${sku}.zip`;
    const data = fs.readFileSync(zipPath);
    const size = data.length;
    const { url, pathname } = await putWithRetry(blobPath, data, {
      access: "private",
      addRandomSuffix: false,
      allowOverwrite: true, // re-running the same SKU overwrites rather than erroring → true idempotency
      contentType: "application/zip",
      token: blobToken,
    });
    filesOk++; bytes += size;
    fileBuf.push({
      sku_id: sku, domain: a.domain, family,
      blob_url: url, blob_path: pathname, size_bytes: size, content_type: "application/zip",
    });
    if (progressOut) progressOut.write(`${sku},${pathname},${size}\n`);
    if (fileBuf.length >= a.batch) await flushFiles();
  };

  const started = Date.now();
  for await (const rec of csvRecords(a.inventory)) {
    if (!cols) { cols = rec.map((c) => c.trim()); continue; } // header
    if (!rec.length || !rec[idx("sku_id")]) continue;
    seen++;
    if (a.limit && seen > a.limit) { seen--; break; }

    const sku = rec[idx("sku_id")];
    const family = rec[idx("family")] || "misc";
    const zipName = rec[idx("zip_filename")] || `${sku}.zip`;

    // metadata row
    if (doMeta && !a.dryRun) {
      const hooks = [];
      for (let h = 1; h <= 8; h++) { const v = rec[idx(`revenue_hook_${h}`)]; if (v) hooks.push(v); }
      metaBuf.push({
        app_id: a.domain, sku_id: sku, product_name: rec[idx("product_name")] || sku,
        family, subfamily: rec[idx("subfamily")] || null,
        agency_code: rec[idx("agency_code")] || null, agency_name: rec[idx("agency_name")] || null,
        naics_code: rec[idx("naics_code")] || null, naics_name: rec[idx("naics_name")] || null,
        proposal_type: rec[idx("proposal_type")] || null, proposal_type_name: rec[idx("proposal_type_name")] || null,
        complexity_tier: rec[idx("complexity_tier")] || null, complexity_name: rec[idx("complexity_name")] || null,
        price_usd: Number(rec[idx("price_usd")] || 0),
        seo_slug: rec[idx("seo_slug")] || sku.toLowerCase(),
        seo_title: rec[idx("seo_title")] || null, seo_description: rec[idx("seo_description")] || null,
        keywords: rec[idx("keywords")] || null,
        page_count_min: Number(rec[idx("page_count_min")] || 0), page_count_max: Number(rec[idx("page_count_max")] || 0),
        section_count: Number(rec[idx("section_count")] || 0),
        certification: rec[idx("certification")] || null, state_code: rec[idx("state_code")] || null,
        sbir_phase: rec[idx("sbir_phase")] || null, grant_program: rec[idx("grant_program")] || null,
        revenue_hooks: hooks, zip_filename: zipName, zip_size_kb: Number(rec[idx("zip_size_kb")] || 0),
      });
      metaCount++;
      if (metaBuf.length >= a.batch) await flushMeta();
    }

    // file upload
    if (doFiles) {
      if (a.resume && alreadyDone.has(sku)) { filesSkip++; continue; }
      if (a.dryRun) {
        const zp = path.join(a.zips, zipName);
        if (fs.existsSync(zp)) { filesOk++; bytes += fs.statSync(zp).size; } else filesFail++;
        continue;
      }
      const p = uploadOne(sku, family, zipName).catch((e) => { filesFail++; console.error(`  FAIL ${sku}: ${e.message}`); });
      pending.add(p); p.finally(() => pending.delete(p));
      if (pending.size >= a.concurrency) await Promise.race(pending);
    }

    if (seen % 5000 === 0) {
      const el = (Date.now() - started) / 1000;
      console.log(`  [${seen.toLocaleString()}] meta ${metaCount.toLocaleString()} · files ok ${filesOk.toLocaleString()} skip ${filesSkip.toLocaleString()} fail ${filesFail} · ${(el).toFixed(0)}s`);
    }
  }

  await Promise.allSettled(pending);
  await flushMeta();
  await flushFiles();
  if (progressOut) progressOut.end();
  if (db) await db.end();

  const el = (Date.now() - started) / 1000;
  console.log("\n" + "=".repeat(60));
  console.log(`Rows seen:        ${seen.toLocaleString()}`);
  if (doMeta) console.log(`catalog_items:    ${metaCount.toLocaleString()} upserted${a.dryRun ? " (dry-run: skipped)" : ""}`);
  if (doFiles) {
    console.log(`ZIPs uploaded:    ${filesOk.toLocaleString()} (${(bytes / 1e9).toFixed(2)} GB)${a.dryRun ? " (dry-run: counted)" : ""}`);
    console.log(`  skipped:        ${filesSkip.toLocaleString()} (already in progress log)`);
    console.log(`  failed/missing: ${filesFail.toLocaleString()}`);
  }
  console.log(`Time:             ${(el / 60).toFixed(1)} min`);
  if (progressFile && !a.dryRun) console.log(`Progress log:     ${progressFile}`);
  console.log("Done. ✓");
}

main().catch((e) => { console.error(e); process.exit(1); });
