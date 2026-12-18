/**
 * Opportunity radar — merges SAM.gov (contracts) + Grants.gov (grants) and
 * scores each match with the transparent win-probability model (BUILD-SPEC §6.4
 * flagship). All FREE and deterministic; the per-match auto-draft is the metered
 * step. The grants-first merge is the first-to-market wedge.
 *
 * Lane 4 adds the combo nobody else has on a LIVE opportunity feed: each top
 * contract match is annotated with the REAL award-history price band for its
 * NAICS (USASpending.gov, key-less), so a bidder sees fit AND the competitive
 * dollar range in one view. Bounded (≤4 NAICS lookups per scan) and fail-soft.
 */
import { searchOpportunities, type Opportunity } from "./samgov";
import { searchGrants } from "./grantsgov";
import { autoSignals, scoreWinProbability, type WinResult } from "./winprob";
import { getMarketContext } from "./award-data";
import { matchTemplatesForOpportunity, type TemplateMatch } from "./catalog";

export type Source = "sam" | "grants";

export interface PriceBand {
  lowCents: number;
  medianCents: number;
  highCents: number;
  count: number;
  source: string;
}

export interface RadarItem extends Opportunity {
  source: Source;
  win: WinResult;
  band?: PriceBand;
  templates?: TemplateMatch[];
}

export interface RadarResult {
  items: RadarItem[];
  sam: { sample: boolean };
  grants: { sample: boolean };
  total: number;
}

const empty = { opportunities: [] as Opportunity[], sample: false, total: 0 };

const MAX_BAND_LOOKUPS = 4;

/** Attach the real award-history price band (by NAICS) to the top matches. */
async function annotateBands(items: RadarItem[]): Promise<void> {
  const naicsList = Array.from(
    new Set(items.map((i) => (i.naics || "").replace(/[^0-9]/g, "")).filter((n) => n.length === 6)),
  ).slice(0, MAX_BAND_LOOKUPS);
  if (!naicsList.length) return;

  const pairs = await Promise.all(
    naicsList.map((naics) =>
      getMarketContext({ naics, kind: "contract", windowYears: 5, limit: 25 })
        .then((ctx) => [naics, ctx] as const)
        .catch(() => [naics, null] as const),
    ),
  );
  const byNaics = new Map<string, PriceBand>();
  for (const [naics, ctx] of pairs) {
    if (ctx) {
      byNaics.set(naics, {
        lowCents: ctx.amounts.p25Cents,
        medianCents: ctx.amounts.medianCents,
        highCents: ctx.amounts.p75Cents,
        count: ctx.count,
        source: ctx.source,
      });
    }
  }
  for (const it of items) {
    const band = byNaics.get((it.naics || "").replace(/[^0-9]/g, ""));
    if (band) it.band = band;
  }
}

export async function searchRadar(params: {
  q?: string;
  naics?: string;
  profile?: string;
  sources?: Source[];
  limit?: number;
  withBands?: boolean;
}): Promise<RadarResult> {
  const profile = params.profile ?? "";
  const want = params.sources?.length ? params.sources : (["sam", "grants"] as Source[]);
  const limit = params.limit ?? 12;

  const [sam, grants] = await Promise.all([
    want.includes("sam")
      ? searchOpportunities({ q: params.q, naics: params.naics, limit }).catch(() => empty)
      : Promise.resolve(empty),
    want.includes("grants")
      ? searchGrants({ q: params.q, rows: limit }).catch(() => empty)
      : Promise.resolve(empty),
  ]);

  const tag = (o: Opportunity, source: Source): RadarItem => ({
    ...o,
    source,
    win: scoreWinProbability(autoSignals(o, profile), { inferred: true }),
    templates: matchTemplatesForOpportunity(
      { title: o.title, agency: o.agency, naics: o.naics, description: o.description, source },
      3,
    ),
  });

  const items = [
    ...sam.opportunities.map((o) => tag(o, "sam")),
    ...grants.opportunities.map((o) => tag(o, "grants")),
  ].sort((a, b) => b.win.score - a.win.score);

  if (params.withBands !== false) {
    await annotateBands(items);
  }

  return {
    items,
    sam: { sample: sam.sample },
    grants: { sample: grants.sample },
    total: sam.total + grants.total,
  };
}
