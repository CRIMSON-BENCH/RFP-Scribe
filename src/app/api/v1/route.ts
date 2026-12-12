import { NextResponse } from "next/server";
import { STUDIO_TOOLS } from "@/lib/tools";
import { getToolFields } from "@/lib/tool-forms";
import { SITE_URL } from "@/lib/app";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Public REST discovery: GET /api/v1 (BUILD-SPEC §3.9). Unauthenticated — the
 * machine-readable index of the keyed API: the tool registry (same source as
 * the studio + MCP server), auth + metering + rate-limit rules, and links to
 * the OpenAPI doc and the AI-plugin manifest. Lets an agent find everything
 * from one URL.
 */
export function GET() {
  const limit = Number(process.env.API_RATE_LIMIT_PER_MIN ?? 120);
  const tools = STUDIO_TOOLS.map((t) => ({
    slug: t.slug,
    name: t.name,
    description: t.blurb,
    price: t.price,
    tier: t.tier,
    endpoint: `/api/v1/tools/${t.slug}`,
    fields: getToolFields(t.slug).map((f) => ({
      name: f.name,
      label: f.label,
      required: Boolean(f.required),
    })),
  }));

  return NextResponse.json({
    name: "RFPScribe API",
    version: "1.0.0",
    auth: "Authorization: Bearer <api key> — create one at /developers",
    metering:
      "AI tools are metered against the key owner's token wallet. The API is metered-only: an unfunded call returns 402 Payment Required (no free preview over the API). Free endpoints (opportunities search, account) do not spend tokens.",
    rateLimit: {
      scope: "per API key",
      limit,
      window: "60s",
      status: 429,
      headers: ["X-RateLimit-Limit", "X-RateLimit-Remaining", "X-RateLimit-Reset", "Retry-After"],
    },
    endpoints: {
      discovery: "GET /api/v1",
      runTool: "POST /api/v1/tools/{tool}",
      opportunities: "GET /api/v1/opportunities?q=&naics=&profile=",
      account: "GET /api/v1/account",
      mcp: "POST /api/mcp (JSON-RPC: initialize, tools/list, tools/call)",
    },
    openapi: `${SITE_URL}/openapi.json`,
    aiPlugin: `${SITE_URL}/.well-known/ai-plugin.json`,
    tools,
  });
}
