/**
 * Server-side prompt + deterministic-preview handlers for each studio tool.
 * The dispatch route feeds buildPrompt → the metered Claude pass, and buildPreview
 * → the free, no-AI fallback (BUILD-SPEC §3.3, guardrail #3). buildPreview must
 * never call AI: it is pure string work over the user's own input.
 */
import {
  scoreWinProbability,
  estimatePriceToWin,
  winMarkdown,
  type WinSignals,
  type Incumbency,
  type PricePosition,
  type Capacity,
} from "./winprob";
import {
  getMarketContext,
  marketContextMarkdown,
  priceToWinFromMarket,
  extractNaics,
  extractAgency,
  inferKind,
  type MarketContext,
  type MarketQuery,
} from "./award-data";
import {
  extractRequirements,
  diffMatrices,
  matrixMarkdown,
  diffMarkdown,
  requirementsDigest,
} from "./compliance";
import { orgBrainContext } from "./org-brain";

type Input = Record<string, string>;

export interface EnrichCtx {
  userId: string | null;
}

export interface ToolHandler {
  maxTokens: number;
  estTokens: number;
  system: string;
  /**
   * Optional async enrichment run before buildPrompt/buildPreview on every
   * path (free preview included). Fetches external grounding (real award
   * comparables) or the signed-in user's Org Brain and stashes it in the
   * input. Must never throw.
   */
  enrich?: (input: Input, ctx: EnrichCtx) => Promise<Input>;
  buildPrompt: (input: Input) => string;
  buildPreview: (input: Input) => string;
}

const v = (input: Input, k: string) => (input[k] ?? "").toString().trim();

function sentences(text: string): string[] {
  return text
    .replace(/\s+/g, " ")
    .split(/(?<=[.;:])\s+|\n+/)
    .map((s) => s.trim())
    .filter(Boolean);
}

function bullets(text: string, max = 8): string[] {
  return text
    .split(/[\n;•]+/)
    .map((s) => s.replace(/^[-*\d.\s]+/, "").trim())
    .filter(Boolean)
    .slice(0, max);
}

function winSignals(input: Input): {
  signals: WinSignals;
  targetCents: number | null;
  pos: PricePosition;
} {
  const posRaw = v(input, "pricePosition").toLowerCase();
  const pos: PricePosition = posRaw.includes("below")
    ? "below"
    : posRaw.includes("above")
      ? "above"
      : posRaw.includes("at")
        ? "at"
        : "unknown";
  const incRaw = v(input, "incumbency").toLowerCase();
  const incumbency: Incumbency = incRaw.includes("prime") ? "prime" : incRaw.includes("sub") ? "sub" : "none";
  const capRaw = v(input, "capacity").toLowerCase();
  const capacity: Capacity = capRaw.includes("high") ? "high" : capRaw.includes("low") ? "low" : "med";
  const num = parseFloat(v(input, "targetPrice").replace(/[^0-9.]/g, ""));
  const targetCents = Number.isNaN(num) || num <= 0 ? null : Math.round(num * 100);
  const signals: WinSignals = {
    setAsideMatch: v(input, "setAsideMatch") === "Yes",
    domainMatch: v(input, "domainMatch") === "Yes",
    pastPerfCount: Math.min(5, parseInt(v(input, "pastPerfCount") || "0", 10) || 0),
    incumbency,
    pricePosition: pos,
    capacity,
  };
  return { signals, targetCents, pos };
}

const MARKET_KEY = "__market";

function parseMarket(input: Input): MarketContext | null {
  const raw = input[MARKET_KEY];
  if (!raw) return null;
  try {
    return JSON.parse(raw) as MarketContext;
  } catch {
    return null;
  }
}

const STOP = new Set(
  "the a an and or for of to in on with from your our this that services service support system program grant contract federal agency".split(
    /\s+/,
  ),
);

function keywordsFrom(text: string, max = 2): string[] {
  const seen = new Set<string>();
  const out: string[] = [];
  for (const w of text.toLowerCase().split(/[^a-z0-9]+/)) {
    if (w.length >= 5 && !STOP.has(w) && !seen.has(w)) {
      seen.add(w);
      out.push(w);
      if (out.length >= max) break;
    }
  }
  return out;
}

/** Resolve the USASpending query from the win-probability inputs (explicit
 *  NAICS/agency fields first, else parsed from the opportunity blurb). */
function marketQueryFrom(input: Input): MarketQuery | null {
  const opp = v(input, "opportunity");
  const naics = v(input, "naics") || extractNaics(opp) || undefined;
  const agency = v(input, "agency") || extractAgency(opp) || undefined;
  const kind = inferKind(opp);
  const keywords = naics ? [] : keywordsFrom(opp);
  if (!naics && !agency && keywords.length === 0) return null;
  return { naics, agency, kind, keywords, windowYears: 5, limit: 25 };
}

export const TOOL_HANDLERS: Record<string, ToolHandler> = {
  "win-probability": {
    maxTokens: 2500,
    estTokens: 5000,
    system:
      "You are a transparent capture strategist for small businesses and nonprofits. You explain your win-probability reasoning in plain language, state assumptions, cite the real comparable awards you are given by name/amount/year, and never present a probability or price as a guarantee.",
    enrich: async (input) => {
      const q = marketQueryFrom(input);
      if (!q) return input;
      const ctx = await getMarketContext(q);
      return ctx ? { ...input, [MARKET_KEY]: JSON.stringify(ctx) } : input;
    },
    buildPrompt: (input) => {
      const { signals, targetCents, pos } = winSignals(input);
      const model = scoreWinProbability(signals);
      const market = parseMarket(input);
      const ptw = market
        ? priceToWinFromMarket(targetCents, pos, market)
        : estimatePriceToWin(targetCents, pos);
      const marketBlock = market
        ? `\n\nREAL AWARD HISTORY (${market.source}, ${market.count} comparable ${market.kind === "assistance" ? "awards" : "contracts"}${market.naics ? `, NAICS ${market.naics}` : ""}${market.agency ? `, ${market.agency}` : ""}):\n- Competitive band (p25–p75): $${Math.round(market.amounts.p25Cents / 100)}–$${Math.round(market.amounts.p75Cents / 100)}, median $${Math.round(market.amounts.medianCents / 100)}\n- ${market.distinctRecipients} distinct winners across ${market.count} awards\n- Comparable awards you MUST cite by recipient and amount:\n${market.comparables
            .map(
              (c) =>
                `  • ${c.recipient} — $${Math.round(c.amountCents / 100)} (${c.date ? c.date.slice(0, 4) : "year n/a"}, ${c.id})`,
            )
            .join("\n")}`
        : `\n\nNo comparable awards were retrievable for this NAICS/agency — reason from the factors and say plainly that no award-history comparables were found.`;
      return `A transparent model scored this pursuit at ${model.score}% (${model.band}) from these factors:\n${model.factors
        .map((f) => `- ${f.name}: ${f.points}/${f.weight} — ${f.note}`)
        .join("\n")}\nPrice-to-win band: ${ptw ? `$${Math.round(ptw.low / 100)}–$${Math.round(ptw.high / 100)} (median $${Math.round(ptw.mid / 100)})` : "n/a"}${marketBlock}\n\nOPPORTUNITY:\n${v(input, "opportunity")}\n\nOUR ORGANIZATION:\n${v(input, "profile")}\n\nWrite a reasoned assessment that (1) states the win probability with your reasoning, (2) gives a refined price-to-win that CITES the specific comparable awards above (recipient, amount, year) and states its assumptions, (3) gives a clear go/no-go, and (4) lists the top 3 actions that would most raise the probability. Never present the probability or price as a guarantee. Markdown.`;
    },
    buildPreview: (input) => {
      const { signals, targetCents, pos } = winSignals(input);
      const market = parseMarket(input);
      const ptw = market
        ? priceToWinFromMarket(targetCents, pos, market)
        : estimatePriceToWin(targetCents, pos);
      const base = winMarkdown(scoreWinProbability(signals), ptw);
      return market
        ? `${base}\n\n${marketContextMarkdown(market)}`
        : `${base}\n\n_Add a 6-digit NAICS and the awarding agency to ground this score in real USASpending.gov award history — median award size, competition density, and cited comparable awards._`;
    },
  },

  "compliance-matrix": {
    maxTokens: 4000,
    estTokens: 6000,
    system:
      "You are a federal proposal compliance analyst. You build precise, auditable, section-mapped compliance matrices from solicitation text, keep each requirement traceable by its given ID, and explain amendment changes. You never invent requirements.",
    buildPrompt: (input) => {
      const base = extractRequirements(v(input, "rfpText"));
      const amendText = v(input, "amendment");
      if (amendText) {
        const diff = diffMatrices(base, extractRequirements(amendText));
        return `A deterministic parser matched the base solicitation against its amendment by stable requirement ID.\n\nADDED (${diff.added.length}):\n${requirementsDigest(diff.added)}\n\nREMOVED (${diff.removed.length}):\n${requirementsDigest(diff.removed)}\n\nFULL AMENDED REQUIREMENT SET:\n${requirementsDigest(extractRequirements(amendText))}\n\nProduce: (1) the updated compliance matrix (columns: ID, Requirement, Type, Section, How to Address) keeping each given ID; (2) an "Amendment impact" section explaining, for each added/removed requirement, what must change in the outline, section assignments, and any existing draft; (3) "Gaps & clarifications" for anything ambiguous. Markdown.`;
      }
      return `A deterministic parser extracted these section-tagged requirements (keep each given ID for traceability):\n\n${requirementsDigest(base)}\n\nBuild a compliance matrix as a GitHub-flavored markdown table with columns: ID, Requirement (verbatim or tightly paraphrased), Type (Shall/Must/Should/Will), Section (L/M/C), How to Address (one concrete sentence). Verify each requirement's section mapping and correct any the parser mis-tagged. Then list ambiguous or missing items under a "Gaps & clarifications" heading.\n\nSOLICITATION:\n"""\n${v(input, "rfpText")}\n"""`;
    },
    buildPreview: (input) => {
      const base = extractRequirements(v(input, "rfpText"));
      const matrix = matrixMarkdown(base);
      const amendText = v(input, "amendment");
      if (amendText) {
        return `${matrix}\n\n${diffMarkdown(diffMatrices(base, extractRequirements(amendText)))}`;
      }
      return matrix;
    },
  },

  draft: {
    maxTokens: 4000,
    estTokens: 7000,
    system:
      "You are an expert government proposal and grant writer. You write compliant, evaluator-focused prose that ties every claim to a benefit and an evaluation factor. You do not fabricate past performance or certifications.",
    enrich: async (input, ctx) => {
      if (!ctx.userId) return input;
      const lib = await orgBrainContext(
        ctx.userId,
        `${v(input, "sectionType")} ${v(input, "solicitation")} ${v(input, "capabilities")}`,
      );
      return lib ? { ...input, __library: lib } : input;
    },
    buildPrompt: (input) => {
      const lib = v(input, "__library");
      const libBlock = lib
        ? `\n\nREUSABLE LIBRARY (your Org Brain — draw from this in your own voice; do not fabricate beyond it or the capabilities):\n${lib}`
        : "";
      return `Draft the "${v(input, "sectionType")}" section of a proposal/grant response.\n\nSOLICITATION / REQUIREMENTS:\n${v(input, "solicitation")}\n\nOUR CAPABILITIES & DIFFERENTIATORS:\n${v(input, "capabilities")}${libBlock}\n\nWrite polished, submission-ready markdown with clear headings. Use the capabilities and library content provided; mark anything that needs a real metric or reference as [INSERT …].`;
    },
    buildPreview: (input) => {
      const section = v(input, "sectionType") || "Section";
      const caps = bullets(v(input, "capabilities"));
      const capList = caps.length
        ? caps.map((c) => `- ${c}`).join("\n")
        : "- [INSERT your relevant capability]";
      return `## ${section} — free outline preview\n\n**1. Understanding of the requirement**\n- [Restate the agency's core objective in one sentence]\n\n**2. Our approach**\n- [Approach step 1]\n- [Approach step 2]\n\n**3. Why us (from your inputs)**\n${capList}\n\n**4. Risk & mitigation**\n- [Top risk] → [mitigation]\n\n**5. Outcomes**\n- [Measurable result the evaluator cares about]\n\n_This is a deterministic outline from your inputs. Run the AI pass to turn it into submission-ready, evaluator-focused prose._`;
    },
  },

  "win-loss": {
    maxTokens: 2500,
    estTokens: 5000,
    system:
      "You are a capture strategist. You estimate price-to-win and win themes from market signals and the bidder's inputs, stating assumptions and confidence. You never present an estimate as a guarantee.",
    buildPrompt: (input) =>
      `Analyze this pursuit and produce: (1) a price-to-win range with stated assumptions and confidence, (2) the 3–5 win themes most likely to separate the winner, (3) the biggest risks to winning. Markdown.\n\nOPPORTUNITY: ${v(input, "opportunity")}\nLIKELY COMPETITORS: ${v(input, "competitors") || "unknown"}\nOUR TARGET PRICE/RATE: ${v(input, "yourPrice") || "not provided"}\nCONTEXT: ${v(input, "context")}`,
    buildPreview: (input) => {
      const priceRaw = v(input, "yourPrice");
      const num = parseFloat(priceRaw.replace(/[^0-9.]/g, ""));
      let band = "";
      if (!Number.isNaN(num) && num > 0) {
        const lo = Math.round(num * 0.85);
        const hi = Math.round(num * 1.05);
        band = `\n\n**Indicative price-to-win band** (deterministic ±, from your target of ${priceRaw}): **${lo.toLocaleString()} – ${hi.toLocaleString()}**. Winning bids usually sit at or below your target.`;
      }
      return `## Win/Loss — free preview\n\n**Opportunity:** ${v(input, "opportunity") || "—"}\n**Competitors:** ${v(input, "competitors") || "unknown"}${band}\n\n**Starter win themes to validate:**\n- Lowest realistic risk to the agency's mission\n- Demonstrated, relevant past performance\n- Key personnel who have done this exact work\n- A price the evaluators can defend\n\n_Run the AI pass for a reasoned price-to-win with assumptions, tailored win themes, and the risks specific to this pursuit._`;
    },
  },

  teaming: {
    maxTokens: 2500,
    estTokens: 4500,
    system:
      "You are a teaming and capture advisor for government contractors. You design prime/sub structures and ideal-partner profiles that satisfy set-aside and capability requirements.",
    buildPrompt: (input) =>
      `Recommend a teaming strategy. Produce: (1) the ideal partner profile(s) that fill the stated gaps, (2) a recommended prime/sub structure for the set-aside, (3) where to find candidates (SBA DSBS, SAM, GSA eLibrary, agency small-business offices), (4) the teaming-agreement points to lock down. Markdown.\n\nNAICS: ${v(input, "naics")}\nSET-ASIDE: ${v(input, "setAside") || "none"}\nGAPS TO FILL: ${v(input, "gaps")}\nPLACE OF PERFORMANCE: ${v(input, "location") || "n/a"}`,
    buildPreview: (input) => {
      const gaps = bullets(v(input, "gaps"));
      const gapList = gaps.length ? gaps.map((g) => `- A partner strong in: ${g}`).join("\n") : "- [Describe the capability gap]";
      return `## Teaming — free preview\n\n**NAICS:** ${v(input, "naics") || "—"} · **Set-aside:** ${v(input, "setAside") || "none"}\n\n**Ideal partner profile (mirror of your gaps):**\n${gapList}\n\n**Where to look:**\n- SBA Dynamic Small Business Search (DSBS)\n- SAM.gov entity search by NAICS + set-aside\n- GSA eLibrary schedule holders\n- The agency's Office of Small Business Programs\n\n_Run the AI pass for named partner profiles, a prime/sub structure for your set-aside, and the teaming-agreement terms to secure._`;
    },
  },

  "red-team": {
    maxTokens: 3000,
    estTokens: 7000,
    system:
      "You are a ruthless Pink/Red-team proposal reviewer. You score a draft against the evaluation criteria exactly as a government source-selection board would, and you surface every weakness, unsupported claim, and compliance miss.",
    buildPrompt: (input) =>
      `Perform a Pink/Red-team review of the draft against the evaluation criteria. For each factor: a score (Outstanding/Good/Acceptable/Marginal/Unacceptable), the specific strengths, and every weakness or deficiency with a concrete fix. End with the top 5 must-fix items in priority order. Markdown.\n\nEVALUATION CRITERIA:\n${v(input, "evalCriteria")}\n\nDRAFT:\n"""\n${v(input, "draft")}\n"""`,
    buildPreview: (input) => {
      const factors = v(input, "evalCriteria")
        .split(/\n+/)
        .map((s) => s.replace(/^[-*\d.\s]+/, "").trim())
        .filter(Boolean)
        .slice(0, 10);
      const draft = v(input, "draft").toLowerCase();
      const rows = factors.map((f) => {
        const key = f.toLowerCase().split(/[^a-z0-9]+/).filter((w) => w.length > 4)[0] ?? "";
        const signal = key && draft.includes(key) ? "✓ mentioned" : "⚠ not clearly addressed";
        return `| ${f.replace(/\|/g, "\\|")} | ${signal} |`;
      });
      const table = rows.length
        ? `| Evaluation factor | Signal in draft |\n| --- | --- |\n${rows.join("\n")}`
        : "_Add the Section M factors (one per line) to see a coverage check._";
      return `## Pink/Red-team — free preview\n\n${table}\n\n_This deterministic check only looks for keyword coverage. Run the AI pass for a scored, evaluator-grade review with specific weaknesses and prioritized fixes._`;
    },
  },

  opportunities: {
    maxTokens: 1500,
    estTokens: 3500,
    system:
      "You are a capture analyst. You judge how well a specific federal opportunity fits a company's profile and give a go/no-go recommendation with reasons.",
    buildPrompt: (input) =>
      `Score how well this opportunity fits the company and give a go/no-go with reasons, a fit score 0–100, the strongest qualification, and the biggest gap. Markdown, concise.\n\nOPPORTUNITY:\n${v(input, "opportunity")}\n\nCOMPANY PROFILE:\n${v(input, "profile")}`,
    buildPreview: (input) =>
      `## Fit analysis — free preview\n\nAdd tokens to run the AI fit score and go/no-go for this opportunity against your profile. The free opportunity search and the deterministic keyword-match score above are always free.`,
  },

  "compliance-audit": {
    maxTokens: 4000,
    estTokens: 8000,
    system:
      "You are a federal proposal compliance auditor. You compare a draft against a solicitation's requirements, score coverage requirement-by-requirement, and flag every unaddressed Shall/Must with a concrete fix. You never invent requirements or claim coverage that isn't in the draft.",
    buildPrompt: (input) =>
      `Audit the DRAFT against the SOLICITATION. Output: (1) a coverage table with columns #, Requirement (verbatim/paraphrased), Type (Shall/Must/Should/Will), Addressed? (Yes/Partial/No), Where (section in the draft or "—"), Fix (one concrete sentence if not fully addressed); (2) a coverage score (addressed ÷ total Shall/Must) with the count; (3) the top must-fix gaps in priority order. Markdown.\n\nSOLICITATION:\n"""\n${v(input, "rfpText")}\n"""\n\nDRAFT:\n"""\n${v(input, "draft")}\n"""`,
    buildPreview: (input) => {
      const reqs = sentences(v(input, "rfpText")).filter((s) =>
        /\b(shall|must|will|should|is required to|are required to|required)\b/i.test(s),
      );
      if (!reqs.length) {
        return "No obligation sentences (shall/must/should/will) were detected in the solicitation you pasted. Paste Section L & M or the SOW/PWS plus your draft, then run the AI audit for a scored, requirement-by-requirement coverage report.";
      }
      const draft = v(input, "draft").toLowerCase();
      let hit = 0;
      const rows = reqs.slice(0, 40).map((s, i) => {
        const key = s.toLowerCase().split(/[^a-z0-9]+/).filter((w) => w.length > 5)[0] ?? "";
        const covered = key && draft.includes(key);
        if (covered) hit++;
        const req = s.length > 140 ? s.slice(0, 137) + "…" : s;
        return `| ${i + 1} | ${req.replace(/\|/g, "\\|")} | ${covered ? "✓ keyword found" : "⚠ not found"} |`;
      });
      const pct = reqs.length ? Math.round((hit / Math.min(reqs.length, 40)) * 100) : 0;
      return `## Compliance auto-audit — free preview\n\n**Deterministic keyword coverage: ~${pct}%** (${hit}/${Math.min(reqs.length, 40)} requirements had a keyword match in your draft)\n\n| # | Requirement | Keyword in draft? |\n| --- | --- | --- |\n${rows.join("\n")}\n\n_This free preview only checks keyword presence. Run the AI audit for a true Yes/Partial/No coverage call per requirement, the section each maps to, and a prioritized fix list._`;
    },
  },

  "funder-match": {
    maxTokens: 2500,
    estTokens: 5000,
    system:
      "You are a funding-match strategist for small businesses and nonprofits. From an organization's profile you identify the grant programs and contract opportunities that fit best, explain the fit, and flag eligibility. You never promise funding.",
    buildPrompt: (input) =>
      `From this organization's profile, produce a ranked shortlist of the grant programs and federal/state opportunities that fit best. For each: the program/opportunity, why it fits (mission, NAICS, eligibility), the fit score 0–100, the eligibility check, and the first action. Then name the single best next pursuit. Markdown.\n\nORGANIZATION PROFILE:\n${v(input, "profile")}\n\nFOCUS / KEYWORDS:\n${v(input, "focus") || "(none given — infer from the profile)"}\n\nFUNDING TYPE PREFERENCE: ${v(input, "fundingType") || "any"}`,
    buildPreview: (input) => {
      const terms = bullets(v(input, "focus") || v(input, "profile"), 6);
      const list = terms.length ? terms.map((t) => `- ${t}`).join("\n") : "- [Add your mission, NAICS, and eligibility]";
      return `## Funder Match — free preview\n\n**Your match signals:**\n${list}\n\n**Where Funder Match looks (live):**\n- SAM.gov active opportunities (federal contracts)\n- Grants.gov open funding (federal grants)\n- Your NAICS, set-aside, and keyword fit, scored\n\nThe free [Radar](/radar) already searches SAM.gov + Grants.gov. Subscribe to Funder Match to get a ranked, profile-scored shortlist with eligibility checks and an auto-drafted first response — refreshed on a schedule.`;
    },
  },

  "past-performance": {
    maxTokens: 3500,
    estTokens: 6000,
    system:
      "You are a past-performance specialist. You turn a contractor's prior work into relevance-matched, CPARS-style write-ups that connect each effort to a current requirement by scope, size, and complexity. You never fabricate contracts, values, or references.",
    enrich: async (input, ctx) => {
      if (!ctx.userId) return input;
      const lib = await orgBrainContext(ctx.userId, v(input, "target"));
      return lib ? { ...input, __library: lib } : input;
    },
    buildPrompt: (input) => {
      const lib = v(input, "__library");
      const libBlock = lib
        ? `\n\nYOUR SAVED LIBRARY (reuse relevant past performance already on file; don't duplicate):\n${lib}`
        : "";
      return `Build a past-performance library from the prior efforts below, each as a reusable write-up: Customer/Agency, Contract value & period, Scope summary, and a Relevance paragraph tying it to the TARGET requirement by scope/size/complexity. Mark any missing data as [INSERT …]. Then rank the efforts by relevance to the target. Markdown.\n\nTARGET REQUIREMENT:\n${v(input, "target")}\n\nPRIOR EFFORTS:\n${v(input, "contracts")}${libBlock}`;
    },
    buildPreview: (input) => {
      const efforts = bullets(v(input, "contracts"), 6);
      const list = efforts.length
        ? efforts.map((e, i) => `**${i + 1}. ${e}**\n- Customer/Agency: [INSERT]\n- Value & PoP: [INSERT]\n- Relevance to target: [run AI to connect scope/size/complexity]`).join("\n\n")
        : "- [List your prior contracts, one per line]";
      return `## Past-Performance Library — free preview\n\n**Target requirement:** ${v(input, "target") || "—"}\n\n${list}\n\n_This free preview structures your efforts. Run the AI pass for relevance paragraphs tied to the target requirement and a relevance ranking you can reuse across bids._`;
    },
  },

  "post-mortem": {
    maxTokens: 3000,
    estTokens: 6000,
    system:
      "You are a capture coach who runs honest, specific loss reviews. From a losing proposal and the debrief you identify why the bid lost, which evaluation factors cost the award, and exactly what to change next time. You are candid but constructive, and you never blame the evaluators without evidence in the debrief.",
    buildPrompt: (input) =>
      `Run a rejection post-mortem. Output: (1) the most likely reasons this bid lost, each tied to evidence in the draft or debrief; (2) a factor-by-factor read of where it fell short; (3) the 5 highest-leverage fixes for the next pursuit, in priority order; (4) what to reuse because it was strong. Markdown.\n\nPROPOSAL (excerpt or full):\n"""\n${v(input, "proposal")}\n"""\n\nDEBRIEF / FEEDBACK:\n"""\n${v(input, "debrief")}\n"""`,
    buildPreview: (input) => {
      const hasDebrief = v(input, "debrief").length > 0;
      return `## Rejection Post-Mortem — free preview\n\n**What the AI pass will tell you:**\n- The most likely reasons you lost, tied to the draft and debrief\n- A factor-by-factor read of where the proposal fell short\n- The 5 highest-leverage fixes for the next bid\n- What was strong enough to reuse\n\n${hasDebrief ? "Your debrief is attached — " : "Add the agency debrief for a sharper read, then "}run the AI pass for a candid, evidence-based loss review. Losing is data; this turns it into your next win.`;
    },
  },
};

export function getToolHandler(slug: string): ToolHandler | undefined {
  return TOOL_HANDLERS[slug];
}
