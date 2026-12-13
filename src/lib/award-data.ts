/**
 * Public award-data grounding for the flagship win-probability + price-to-win
 * engine. This is the differentiator: no competitor grounds a win score in real
 * award history. We query USASpending.gov's public API (FPDS contracts +
 * assistance/grants) — NO API KEY required — pull the comparable awards for an
 * opportunity's NAICS/agency/keywords, and build a cited market context: the
 * real award-size distribution, how many players won, who they were, and how
 * recent. The score and the price-to-win band then cite those real awards.
 *
 * Fail-soft by design: a timeout, a rate-limit, or an empty result never throws
 * — the engine falls back to the signal-only model with an honest "no
 * comparables found" note. Only opportunity attributes (NAICS, agency,
 * keywords) are ever sent; never any user or org identity.
 *
 * SAM.gov active-opportunity matching (live open solicitations) needs
 * SAM_GOV_API_KEY and is owner-gated — see getSamOpportunities().
 */
import type { PricePosition, Ptw } from "./winprob";

const USASPENDING_ENDPOINT =
  "https://api.usaspending.gov/api/v2/search/spending_by_award/";

/** Contracts (procurement) vs assistance (grants/cooperative agreements). */
export type AwardKind = "contract" | "assistance" | "mixed";

export interface ComparableAward {
  id: string;
  recipient: string;
  agency: string;
  amountCents: number;
  /** ISO date string of the award start/action date, when known. */
  date: string | null;
  kind: "contract" | "assistance";
}

export interface AmountBand {
  minCents: number;
  p25Cents: number;
  medianCents: number;
  p75Cents: number;
  maxCents: number;
}

export interface MarketContext {
  kind: AwardKind;
  naics?: string;
  agency?: string;
  keywords: string[];
  /** Total comparable awards analyzed. */
  count: number;
  /** Distinct winning recipients — a defensible competition-density proxy. */
  distinctRecipients: number;
  amounts: AmountBand;
  topRecipients: { name: string; awards: number; totalCents: number }[];
  /** Representative awards spanning the distribution, cited in the output. */
  comparables: ComparableAward[];
  /** Latest award year seen in the sample. */
  latestYear: number | null;
  windowYears: number;
  source: string;
}

export interface MarketQuery {
  naics?: string;
  agency?: string;
  keywords?: string[];
  kind?: AwardKind;
  /** Look-back window; defaults to 5 years. */
  windowYears?: number;
  /** Max awards to pull per award family; defaults to 25. */
  limit?: number;
}

const CONTRACT_TYPE_CODES = ["A", "B", "C", "D"];
const ASSISTANCE_TYPE_CODES = ["02", "03", "04", "05"];
const FETCH_TIMEOUT_MS = 6000;

function cents(dollars: unknown): number {
  const n = typeof dollars === "number" ? dollars : parseFloat(String(dollars ?? ""));
  return Number.isFinite(n) && n > 0 ? Math.round(n * 100) : 0;
}

function pick<T>(sorted: T[], q: number): T {
  if (sorted.length === 0) return sorted[0];
  const i = Math.min(sorted.length - 1, Math.max(0, Math.round((sorted.length - 1) * q)));
  return sorted[i];
}

/** A 6-digit NAICS anywhere in free text (e.g. "NAICS 541512" or "541330"). */
export function extractNaics(text: string): string | undefined {
  const m = text.match(/\b(\d{6})\b/);
  return m ? m[1] : undefined;
}

const AGENCY_HINTS: Record<string, string> = {
  "department of defense": "Department of Defense",
  defense: "Department of Defense",
  dod: "Department of Defense",
  army: "Department of the Army",
  navy: "Department of the Navy",
  "air force": "Department of the Air Force",
  "health and human services": "Department of Health and Human Services",
  hhs: "Department of Health and Human Services",
  nih: "Department of Health and Human Services",
  hrsa: "Department of Health and Human Services",
  "homeland security": "Department of Homeland Security",
  dhs: "Department of Homeland Security",
  "general services": "General Services Administration",
  gsa: "General Services Administration",
  "veterans affairs": "Department of Veterans Affairs",
  "va ": "Department of Veterans Affairs",
  energy: "Department of Energy",
  doe: "Department of Energy",
  education: "Department of Education",
  agriculture: "Department of Agriculture",
  usda: "Department of Agriculture",
  nasa: "National Aeronautics and Space Administration",
  "national science": "National Science Foundation",
  nsf: "National Science Foundation",
};

/** Best-effort toptier agency name from free text; undefined when unclear. */
export function extractAgency(text: string): string | undefined {
  const t = ` ${text.toLowerCase()} `;
  for (const [hint, name] of Object.entries(AGENCY_HINTS)) {
    if (t.includes(hint)) return name;
  }
  return undefined;
}

/** Infer contracts vs grants from an opportunity blurb. */
export function inferKind(text: string): AwardKind {
  const t = text.toLowerCase();
  const grant = /\bgrant|aln\b|cfda|assistance|cooperative agreement|foa|nofo|funding opportunity/.test(t);
  const contract = /\brfp\b|\brfq\b|sources sought|solicitation|naics|set-aside|idiq|gwac|task order/.test(t);
  if (grant && !contract) return "assistance";
  if (contract && !grant) return "contract";
  return "mixed";
}

async function postAwards(
  typeCodes: string[],
  q: MarketQuery,
): Promise<ComparableAward[]> {
  const windowYears = q.windowYears ?? 5;
  const end = new Date();
  const start = new Date(end.getFullYear() - windowYears, end.getMonth(), end.getDate());
  const iso = (d: Date) => d.toISOString().slice(0, 10);

  const filters: Record<string, unknown> = {
    award_type_codes: typeCodes,
    time_period: [{ start_date: iso(start), end_date: iso(end) }],
  };
  if (q.naics) filters.naics_codes = [q.naics];
  if (q.agency) filters.agencies = [{ type: "awarding", tier: "toptier", name: q.agency }];
  if (q.keywords && q.keywords.length) filters.keywords = q.keywords.slice(0, 5);

  const body = {
    filters,
    fields: ["Award ID", "Recipient Name", "Awarding Agency", "Award Amount", "Start Date"],
    page: 1,
    limit: q.limit ?? 25,
    sort: "Award Amount",
    order: "desc",
  };

  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), FETCH_TIMEOUT_MS);
  try {
    const res = await fetch(USASPENDING_ENDPOINT, {
      method: "POST",
      headers: { "content-type": "application/json", accept: "application/json" },
      body: JSON.stringify(body),
      signal: ctrl.signal,
      cache: "no-store",
    });
    if (!res.ok) return [];
    const json = (await res.json()) as { results?: Record<string, unknown>[] };
    const rows = Array.isArray(json.results) ? json.results : [];
    const isAssistance = typeCodes === ASSISTANCE_TYPE_CODES;
    return rows
      .map((r): ComparableAward => ({
        id: String(r["Award ID"] ?? r["generated_internal_id"] ?? "—"),
        recipient: String(r["Recipient Name"] ?? "Undisclosed recipient"),
        agency: String(r["Awarding Agency"] ?? q.agency ?? "—"),
        amountCents: cents(r["Award Amount"]),
        date: r["Start Date"] ? String(r["Start Date"]) : null,
        kind: isAssistance ? "assistance" : "contract",
      }))
      .filter((a) => a.amountCents > 0);
  } catch {
    return [];
  } finally {
    clearTimeout(timer);
  }
}

/** Pull comparable awards from USASpending for the query. Never throws. */
export async function fetchComparableAwards(q: MarketQuery): Promise<ComparableAward[]> {
  const kind = q.kind ?? "mixed";
  const jobs: Promise<ComparableAward[]>[] = [];
  if (kind === "contract" || kind === "mixed") jobs.push(postAwards(CONTRACT_TYPE_CODES, q));
  if (kind === "assistance" || kind === "mixed") jobs.push(postAwards(ASSISTANCE_TYPE_CODES, q));
  const batches = await Promise.all(jobs);
  return batches.flat();
}

/** Turn a set of comparable awards into a cited market context. */
export function buildMarketContext(
  awards: ComparableAward[],
  q: MarketQuery,
): MarketContext | null {
  if (!awards.length) return null;
  const sorted = [...awards].sort((a, b) => a.amountCents - b.amountCents);
  const amounts: AmountBand = {
    minCents: sorted[0].amountCents,
    p25Cents: pick(sorted, 0.25).amountCents,
    medianCents: pick(sorted, 0.5).amountCents,
    p75Cents: pick(sorted, 0.75).amountCents,
    maxCents: sorted[sorted.length - 1].amountCents,
  };

  const byRecipient = new Map<string, { awards: number; totalCents: number }>();
  for (const a of awards) {
    const cur = byRecipient.get(a.recipient) ?? { awards: 0, totalCents: 0 };
    cur.awards += 1;
    cur.totalCents += a.amountCents;
    byRecipient.set(a.recipient, cur);
  }
  const topRecipients = [...byRecipient.entries()]
    .map(([name, v]) => ({ name, ...v }))
    .sort((a, b) => b.totalCents - a.totalCents)
    .slice(0, 3);

  // Representative comparables spanning the distribution (min→max).
  const idx = [0, 0.25, 0.5, 0.75, 1];
  const seen = new Set<string>();
  const comparables: ComparableAward[] = [];
  for (const q2 of idx) {
    const a = pick(sorted, q2);
    const key = `${a.id}:${a.amountCents}`;
    if (!seen.has(key)) {
      seen.add(key);
      comparables.push(a);
    }
  }

  const years = awards
    .map((a) => (a.date ? Number(a.date.slice(0, 4)) : NaN))
    .filter((y) => Number.isFinite(y));
  const latestYear = years.length ? Math.max(...years) : null;

  const kinds = new Set(awards.map((a) => a.kind));
  const kind: AwardKind = kinds.size > 1 ? "mixed" : [...kinds][0];

  return {
    kind,
    naics: q.naics,
    agency: q.agency,
    keywords: q.keywords ?? [],
    count: awards.length,
    distinctRecipients: byRecipient.size,
    amounts,
    topRecipients,
    comparables,
    latestYear,
    windowYears: q.windowYears ?? 5,
    source: "USASpending.gov",
  };
}

/** Fetch + build in one call. Never throws; returns null when no data. */
export async function getMarketContext(q: MarketQuery): Promise<MarketContext | null> {
  try {
    const awards = await fetchComparableAwards(q);
    return buildMarketContext(awards, q);
  } catch {
    return null;
  }
}

function usd(c: number): string {
  return `$${Math.round(c / 100).toLocaleString("en-US")}`;
}

/**
 * Price-to-win band from the REAL comparable distribution (p25–median–p75),
 * positioned against the bidder's target. This is the cited, defensible PTW the
 * flagship promises — not a ±% guess off the bidder's own number.
 */
export function priceToWinFromMarket(
  targetCents: number | null,
  pos: PricePosition,
  ctx: MarketContext,
): Ptw {
  const { p25Cents, medianCents, p75Cents } = ctx.amounts;
  let note = `Competitive band (p25–p75) from ${ctx.count} comparable ${ctx.kind === "assistance" ? "awards" : "contracts"} on ${ctx.source}${ctx.naics ? `, NAICS ${ctx.naics}` : ""}${ctx.agency ? `, ${ctx.agency}` : ""}. Median ${usd(medianCents)}.`;
  if (targetCents && targetCents > 0) {
    if (targetCents < p25Cents) {
      note += ` Your target ${usd(targetCents)} is below the 25th percentile — aggressive; confirm cost realism so it isn't scored unrealistic.`;
    } else if (targetCents > p75Cents) {
      note += ` Your target ${usd(targetCents)} is above the 75th percentile — you need a clear technical premium to justify it on best-value.`;
    } else {
      note += ` Your target ${usd(targetCents)} sits inside the competitive band — well placed.`;
    }
  } else {
    note += ` Price at or just below the median to be defensible on best-value; lower for LPTA.`;
  }
  return { low: p25Cents, mid: medianCents, high: p75Cents, note };
}

/** Markdown block citing the real comparable awards behind the score. */
export function marketContextMarkdown(ctx: MarketContext): string {
  const rows = ctx.comparables
    .map((c) => {
      const yr = c.date ? c.date.slice(0, 4) : "—";
      return `| ${c.recipient.replace(/\|/g, "\\|")} | ${usd(c.amountCents)} | ${yr} | ${c.id.replace(/\|/g, "\\|")} |`;
    })
    .join("\n");
  const top = ctx.topRecipients
    .map((r) => `${r.name} (${r.awards}× · ${usd(r.totalCents)})`)
    .join(", ");
  const scope = [
    ctx.naics ? `NAICS ${ctx.naics}` : null,
    ctx.agency ?? null,
    ctx.keywords.length ? `“${ctx.keywords.slice(0, 3).join(", ")}”` : null,
  ]
    .filter(Boolean)
    .join(" · ");

  return `### Market context — real award history (${ctx.source})

Grounded in **${ctx.count} comparable ${ctx.kind === "assistance" ? "awards" : "contracts"}**${scope ? ` (${scope})` : ""} over the last ${ctx.windowYears} years${ctx.latestYear ? `, most recent ${ctx.latestYear}` : ""}.

- **Award size:** ${usd(ctx.amounts.minCents)} (low) · **${usd(ctx.amounts.p25Cents)}–${usd(ctx.amounts.p75Cents)}** (competitive band) · median **${usd(ctx.amounts.medianCents)}** · ${usd(ctx.amounts.maxCents)} (high)
- **Competition:** ${ctx.distinctRecipients} distinct winner${ctx.distinctRecipients === 1 ? "" : "s"} across ${ctx.count} awards${ctx.distinctRecipients <= 3 ? " — concentrated; likely an incumbent advantage" : ctx.distinctRecipients >= 12 ? " — fragmented; open field" : ""}.
- **Top recipients:** ${top || "—"}

| Comparable award | Amount | Year | Award ID |
| --- | --- | --- | --- |
${rows}

_Figures are historical public award data, not a prediction. They show the real competitive range for pricing and positioning._`;
}

/**
 * Live SAM.gov open-opportunity matching is owner-gated: it needs SAM_GOV_API_KEY
 * in the RFPScribe Vercel env. Until that's set, the engine grounds on
 * USASpending award history (key-less) and flags live matching as unavailable.
 */
export function isSamConfigured(): boolean {
  return Boolean(process.env.SAM_GOV_API_KEY);
}
