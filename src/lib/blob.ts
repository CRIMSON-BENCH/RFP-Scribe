/**
 * Vercel Blob — gated paid-asset delivery (BUILD-SPEC §3.5, guardrail #4).
 * A paid download is NEVER served to an anonymous user: we check the Stripe
 * entitlement, write a download-audit row, then hand back a download URL. The
 * 260,970-ZIP catalog is uploaded to Blob separately (do not rebuild it).
 */
import { head, getDownloadUrl } from "@vercel/blob";
import { hasEntitlement } from "./entitlements";
import { query, isDbConfigured } from "./db";

export function isBlobConfigured(): boolean {
  return Boolean(process.env.BLOB_READ_WRITE_TOKEN);
}

export interface GatedDownload {
  url: string;
  pathname: string;
  downloadUrl: string;
  size: number;
}

/**
 * Issue a download for a paid asset after an entitlement check. Returns null
 * when the user doesn't own the product. The store should be a PRIVATE Blob
 * store so the URL is meaningless without this check having passed.
 */
export async function issueGatedDownload(args: {
  userId: string;
  productId: string;
  pathname: string;
  ip?: string;
}): Promise<GatedDownload | null> {
  const entitled = await hasEntitlement(args.userId, args.productId);
  if (!entitled) return null;

  if (!isBlobConfigured()) {
    throw new Error(
      "BLOB_READ_WRITE_TOKEN is not set — downloads are unavailable. Add it in the RFPScribe Vercel env.",
    );
  }

  const meta = await head(args.pathname, {
    token: process.env.BLOB_READ_WRITE_TOKEN,
  });

  if (isDbConfigured()) {
    await query(
      `INSERT INTO rfp.download_audit (user_id, product_id, pathname, ip)
       VALUES ($1, $2, $3, $4)`,
      [args.userId, args.productId, args.pathname, args.ip ?? null],
    );
  }

  return {
    url: meta.url,
    pathname: meta.pathname,
    downloadUrl: getDownloadUrl(meta.url),
    size: meta.size,
  };
}
