/**
 * Transparent win-probability + price-to-win model (flagship wedge). The score
 * is a shown-your-work weighted model — not a black box — so it runs FREE and
 * deterministic (no paid AI). The metered AI pass adds narrative reasoning and a
 * refined price-to-win. Rivals are enterprise, hidden-pricing, and skip grants;
 * this is transparent, cheap, and grants-first.
 */
export type Incumbency = "none" | "sub" | "prime";
export type PricePosition = "below" | "at" | "above" | "unknown";
export type Capacity = "low" | "med" | "high";

export interface WinSignals {
  setAsideMatch: boolean;
  domainMatch: boolean;
  pastPerfCount: number; // relevant references, 0..5
  incumbency: Incumbency;
  pricePosition: PricePosition;
  capacity: Capacity;
}

export interface WinFactor {
  name: string;
  weight: number;
  points: number; // 0..weight
  note: string;
}

export type ConfidenceLevel = "high" | "medium" | "low";

export interface Confidence {
  level: ConfidenceLevel;
  pct: number; // 0..100 — how grounded the score is in confirmed signals
  note: string;
}

export interface WinLever {
  name: string; // the factor to improve
  gap: number; // points left on the table (weight - points)
  action: string; // the concrete move that closes it
}

export interface WinResult {
  score: number; // 0..100
  band: string;
  factors: WinFactor[];
  confidence: Confidence;
  topLevers: WinLever[];
}

export function band(score: number): string {
  if (score >= 70) return "Strong — pursue";
  if (score >= 50) return "Competitive — pursue with a plan";
  if (score >= 30) return "Long-shot — bid only with a discriminator";
  return "Unlikely — consider teaming or no-bid";
}

/** The single highest-leverage action for each factor that's short of full points. */
const LEVER_ACTIONS: Record<string, string> = {
  "Set-aside / eligibility fit":
    "Confirm your set-aside/eligibility registration (SAM, SBA certification) — or team with an eligible prime to compete in the right pool.",
  "Domain / NAICS / program fit":
    "Lead with the two projects closest to this exact scope and name the matching NAICS/program up front.",
  "Relevant past performance":
    "Add one more directly-relevant reference — evaluators score relevance, not contract size.",
  "Incumbency / relationship":
    "Request a capability briefing or a prior-award debrief with the program office before the deadline.",
  "Price position":
    "Run price-to-win against real award history to place your bid inside the competitive band.",
  "Capacity to deliver":
    "Name key personnel and a staffing/transition plan that shows day-one performance.",
};

function confidenceFrom(s: WinSignals, inferred: boolean): Confidence {
  let pct = 50;
  if (s.pricePosition !== "unknown") pct += 25;
  if (s.pastPerfCount >= 1) pct += 15;
  if (s.incumbency !== "none") pct += 10;
  pct = Math.min(100, pct);

  if (inferred) {
    // Radar scores are read off a free-text profile, not a confirmed intake.
    pct = Math.min(45, Math.round(pct * 0.6));
    return {
      level: "low",
      pct,
      note: "Inferred from your free-text profile. Open the Win-Probability studio and confirm set-aside, past performance, price position, and capacity for a calibrated score.",
    };
  }

  const gaps: string[] = [];
  if (s.pricePosition === "unknown") gaps.push("your price position");
  if (s.pastPerfCount < 1) gaps.push("relevant past performance");
  const level: ConfidenceLevel = pct >= 75 ? "high" : pct >= 50 ? "medium" : "low";
  const note = gaps.length
    ? `Grounded on what you provided — add ${gaps.join(" and ")} to raise confidence.`
    : "Grounded on a complete profile — set-aside, domain, past performance, incumbency, price, and capacity all provided.";
  return { level, pct, note };
}

function topLeversFrom(factors: WinFactor[]): WinLever[] {
  return factors
    .map((f) => ({ name: f.name, gap: f.weight - f.points, action: LEVER_ACTIONS[f.name] ?? "" }))
    .filter((l) => l.gap >= 3 && l.action)
    .sort((a, b) => b.gap - a.gap)
    .slice(0, 2);
}

export function scoreWinProbability(s: WinSignals, opts?: { inferred?: boolean }): WinResult {
  const factors: WinFactor[] = [];

  factors.push({
    name: "Set-aside / eligibility fit",
    weight: 20,
    points: s.setAsideMatch ? 20 : 4,
    note: s.setAsideMatch
      ? "You match the set-aside / eligibility — full competitive standing."
      : "No set-aside match — you may be ineligible or facing a tougher pool.",
  });

  factors.push({
    name: "Domain / NAICS / program fit",
    weight: 20,
    points: s.domainMatch ? 18 : 6,
    note: s.domainMatch
      ? "Your core work matches the scope."
      : "Scope is adjacent to your core — expect a credibility gap.",
  });

  const ppPoints = Math.min(20, s.pastPerfCount * 4);
  factors.push({
    name: "Relevant past performance",
    weight: 20,
    points: ppPoints,
    note: `${s.pastPerfCount} relevant reference(s). Evaluators score relevance, not size.`,
  });

  const incPoints = s.incumbency === "prime" ? 15 : s.incumbency === "sub" ? 9 : 4;
  factors.push({
    name: "Incumbency / relationship",
    weight: 15,
    points: incPoints,
    note:
      s.incumbency === "prime"
        ? "You're the incumbent prime — real advantage, don't get complacent."
        : s.incumbency === "sub"
          ? "You've supported this work as a sub — partial advantage."
          : "No prior relationship — win on substance and price.",
  });

  const pricePoints =
    s.pricePosition === "below" ? 15 : s.pricePosition === "at" ? 11 : s.pricePosition === "above" ? 5 : 8;
  factors.push({
    name: "Price position",
    weight: 15,
    points: pricePoints,
    note:
      s.pricePosition === "below"
        ? "Priced below the likely band — strong on LPTA, watch cost realism."
        : s.pricePosition === "at"
          ? "At the likely band — competitive on best-value."
          : s.pricePosition === "above"
            ? "Above the band — you need a clear technical premium to justify it."
            : "Price position unknown — run price-to-win to place your bid.",
  });

  const capPoints = s.capacity === "high" ? 10 : s.capacity === "med" ? 6 : 3;
  factors.push({
    name: "Capacity to deliver",
    weight: 10,
    points: capPoints,
    note: `${s.capacity} capacity — evaluators reward a team that can clearly perform on day one.`,
  });

  const score = Math.round(factors.reduce((a, f) => a + f.points, 0));
  return {
    score,
    band: band(score),
    factors,
    confidence: confidenceFrom(s, Boolean(opts?.inferred)),
    topLevers: topLeversFrom(factors),
  };
}

export interface Ptw {
  low: number;
  mid: number;
  high: number;
  note: string;
}

export function estimatePriceToWin(targetCents: number | null, pos: PricePosition): Ptw | null {
  if (!targetCents || targetCents <= 0) return null;
  // Winners usually sit at or below the bidder's first-instinct target.
  const base = pos === "above" ? targetCents * 0.9 : pos === "below" ? targetCents : targetCents * 0.95;
  return {
    low: Math.round(base * 0.85),
    mid: Math.round(base),
    high: Math.round(base * 1.05),
    note: "Deterministic band from your target and price position. Run the AI pass for a reasoned PTW using award history.",
  };
}

/** Derive rough signals from an opportunity + a free-text profile (for the radar). */
export function autoSignals(
  opp: { title: string; setAside: string; naics: string; description?: string },
  profile: string,
): WinSignals {
  const p = profile.toLowerCase();
  const text = `${opp.title} ${opp.description ?? ""}`.toLowerCase();
  const setAsideMatch =
    /small business|8\(a\)|wosb|sdvosb|hubzone|nonprofit|grant/i.test(opp.setAside) &&
    (p.includes("small business") || p.includes("8(a)") || p.includes("wosb") || p.includes("sdvosb") || p.includes("hubzone") || p.includes("nonprofit"));
  const naicsHit = opp.naics && opp.naics !== "—" && p.includes(opp.naics.replace(/[^0-9]/g, "").slice(0, 6));
  const words = text.split(/[^a-z0-9]+/).filter((w) => w.length > 4);
  const domainHit = words.some((w) => p.includes(w));
  const ppMatches = (p.match(/contract|award|project|grant|performance/g) ?? []).length;
  return {
    setAsideMatch,
    domainMatch: Boolean(naicsHit || domainHit),
    pastPerfCount: Math.min(5, ppMatches),
    incumbency: "none",
    pricePosition: "unknown",
    capacity: p.length > 240 ? "high" : p.length > 80 ? "med" : "low",
  };
}

function dollars(cents: number): string {
  return `$${Math.round(cents / 100).toLocaleString("en-US")}`;
}

/** Transparent markdown: the score, the band, and the factor-by-factor breakdown. */
export function winMarkdown(result: WinResult, ptw: Ptw | null): string {
  const rows = result.factors
    .map((f) => `| ${f.name} | ${f.points}/${f.weight} | ${f.note} |`)
    .join("\n");
  const ptwBlock = ptw
    ? `\n\n**Price-to-win band:** ${dollars(ptw.low)} – ${dollars(ptw.high)} (midpoint ${dollars(ptw.mid)}).\n${ptw.note}`
    : "";
  const confBlock = `\n\n**Confidence: ${result.confidence.level} (${result.confidence.pct}%).** ${result.confidence.note}`;
  const leverBlock = result.topLevers.length
    ? `\n\n**What moves the needle most:**\n${result.topLevers
        .map((l) => `- **${l.name}** (+${l.gap} available) — ${l.action}`)
        .join("\n")}`
    : "";
  return `## Win probability: ${result.score}% — ${result.band}

How we got there — every factor, shown:

| Factor | Score | Why |
| --- | --- | --- |
${rows}${confBlock}${leverBlock}${ptwBlock}

_This transparent model is free. The AI pass adds reasoned narrative, award-history context, and a sharper price-to-win._`;
}
