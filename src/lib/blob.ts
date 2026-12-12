/**
 * Vercel Blob — gated asset delivery (BUILD-SPEC §3.5, guardrail #4).
 * A PAID download is NEVER served to an anonymous user: we check the Stripe
 * entitlement, write a download-audit row, then hand back a short-lived signed
 * URL. Individual catalog templates are FREE lead magnets (owner intake): they
 * still require sign-in and still log an audit row — never anonymous — but no
 * entitlement. The 260,970-ZIP catalog is uploaded to Blob separately (via the
 * catalog/upload_to_blob.py script); its paths live in public.product_files.
 */
import { head, issueSignedToken, presignUrl } from "@vercel/blob";
import { hasEntitlement } from "./entitlements";
import { query, queryRaw, isDbConfigured } from "./db";

export function isBlobConfigured(): boolean {
  return Boolean(process.env.BLOB_READ_WRITE_TOKEN);
}

export interface GatedDownload {
  url: string;
  pathname: string;
  downloadUrl: string;
  size: number;
}

export interface ProductFile {
  blobPath: string;
  blobUrl: string;
  sizeBytes: number;
}

/** Look up a catalog item's Blob path from public.product_files (by sku). */
export async function resolveProductFile(sku: string): Promise<ProductFile | null> {
  if (!isDbConfigured()) return null;
  try {
    const { rows } = await queryRaw(
      `SELECT blob_path, blob_url, size_bytes
         FROM public.product_files
        WHERE sku_id = $1
        LIMIT 1`,
      [sku],
    );
    const r = rows[0] as { blob_path?: string; blob_url?: string; size_bytes?: number } | undefined;
    if (!r?.blob_path) return null;
    return { blobPath: r.blob_path, blobUrl: r.blob_url ?? "", sizeBytes: Number(r.size_bytes ?? 0) };
  } catch {
    return null;
  }
}

async function auditDownload(userId: string, productId: string, pathname: string, ip?: string) {
  if (!isDbConfigured()) return;
  try {
    await query(
      `INSERT INTO rfp.download_audit (user_id, product_id, pathname, ip)
       VALUES ($1, $2, $3, $4)`,
      [userId, productId, pathname, ip ?? null],
    );
  } catch {
    /* audit is best-effort; never block a legitimate download on a log write */
  }
}

/** Short lifetime for a download link — long enough to start the transfer,
 *  short enough that a leaked URL is useless minutes later. */
const DOWNLOAD_TTL_MS = 5 * 60_000;

/**
 * Mint a short-lived SIGNED download URL for a PRIVATE blob. The store is
 * private (catalog/upload_to_blob.py uploads with x-vercel-blob-access:
 * private), so a blob's own URL is never publicly reachable; the only way to
 * read it is a signed URL we issue here, scoped to this one pathname, GET only,
 * and valid for DOWNLOAD_TTL_MS. The client fetches the bytes straight from
 * Blob storage with that URL — we never return a permanent or public link, and
 * there is no public-link fallback. clientSigningToken is
 * HMAC-SHA256(store secret, delegationToken); the CDN re-derives and verifies
 * it, so the URL carries its own authorization and expires on its own.
 */
async function signed(pathname: string): Promise<GatedDownload> {
  const token = process.env.BLOB_READ_WRITE_TOKEN;
  const meta = await head(pathname, { token });
  const validUntil = Date.now() + DOWNLOAD_TTL_MS;
  const delegated = await issueSignedToken({
    token,
    pathname,
    operations: ["get"],
    validUntil,
  });
  const { presignedUrl } = await presignUrl(delegated, {
    operation: "get",
    pathname,
    validUntil,
    access: "private",
  });
  return {
    url: presignedUrl,
    pathname: meta.pathname,
    downloadUrl: presignedUrl,
    size: meta.size,
  };
}

const NOT_ACTIVATED =
  "This download isn't live yet. The catalog ZIPs upload to Vercel Blob (catalog/upload_to_blob.py → public.product_files) at launch; set BLOB_READ_WRITE_TOKEN + DATABASE_URL in the RFPScribe Vercel env.";

/**
 * FREE catalog template download. Requires sign-in (never anonymous) and logs
 * an audit row, but no payment/entitlement — the individual template is the
 * lead magnet. Resolves the Blob path from public.product_files by sku.
 */
export async function issueTemplateDownload(args: {
  userId: string;
  sku: string;
  ip?: string;
}): Promise<GatedDownload | null> {
  const file = await resolveProductFile(args.sku);
  if (!file) {
    if (!isBlobConfigured() || !isDbConfigured()) throw new Error(NOT_ACTIVATED);
    return null; // configured but this sku isn't loaded
  }
  if (!isBlobConfigured()) throw new Error(NOT_ACTIVATED);
  const dl = await signed(file.blobPath);
  await auditDownload(args.userId, args.sku, file.blobPath, args.ip);
  return dl;
}

/**
 * Issue a download for a PAID asset (bundle, DFY deliverable, intelligence
 * pack) after an entitlement check. Returns null when the user doesn't own it.
 * pathname may be given directly, or resolved from public.product_files by sku.
 */
export async function issueGatedDownload(args: {
  userId: string;
  productId: string;
  pathname?: string;
  sku?: string;
  ip?: string;
}): Promise<GatedDownload | null> {
  const entitled = await hasEntitlement(args.userId, args.productId);
  if (!entitled) return null;

  let pathname = args.pathname;
  if (!pathname && args.sku) {
    const file = await resolveProductFile(args.sku);
    pathname = file?.blobPath;
  }
  if (!pathname) throw new Error(NOT_ACTIVATED);

  if (!isBlobConfigured()) throw new Error(NOT_ACTIVATED);

  const dl = await signed(pathname);
  await auditDownload(args.userId, args.productId, pathname, args.ip);
  return dl;
}
