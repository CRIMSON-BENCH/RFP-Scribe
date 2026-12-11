/**
 * Bearer-key auth for the public API + MCP server (BUILD-SPEC §3.9). A request
 * carries `Authorization: Bearer rfp_sk_…`; we resolve it to the owning Clerk
 * user so AI calls meter against that user's wallet, exactly like the app.
 */
import { verifyApiKey } from "./apikeys";

export async function apiUserId(req: Request): Promise<string | null> {
  const h = req.headers.get("authorization") || "";
  const m = h.match(/^Bearer\s+(.+)$/i);
  if (!m) return null;
  const rec = await verifyApiKey(m[1].trim());
  return rec?.userId ?? null;
}
