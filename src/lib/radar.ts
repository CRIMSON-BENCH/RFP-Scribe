/**
 * Opportunity radar — merges SAM.gov (contracts) + Grants.gov (grants) and
 * scores each match with the transparent win-probability model (BUILD-SPEC §6.4
 * flagship). All FREE and deterministic; the per-match auto-draft is the metered
 * step. The grants-first merge is the first-to-market wedge.
 */
import { searchOpportunities, type Opportunity } from "./samgov";
import { searchGrants } from "./grantsgov";
import { autoSignals, scoreWinProbability, type WinResult } from "./winprob";

export type Source = "sam" | "grants";

export interface RadarItem extends Opportunity {
  source: Source;
  win: WinResult;
}

export interface RadarResult {
  items: RadarItem[];
  sam: { sample: boolean };
  grants: { sample: boolean };
  total: number;
}

const empty = { opportunities: [] as Opportunity[], sample: false, total: 0 };

export async function searchRadar(params: {
  q?: string;
  naics?: string;
  profile?: string;
  sources?: Source[];
  limit?: number;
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
    win: scoreWinProbability(autoSignals(o, profile)),
  });

  const items = [
    ...sam.opportunities.map((o) => tag(o, "sam")),
    ...grants.opportunities.map((o) => tag(o, "grants")),
  ].sort((a, b) => b.win.score - a.win.score);

  return {
    items,
    sam: { sample: sam.sample },
    grants: { sample: grants.sample },
    total: sam.total + grants.total,
  };
}
