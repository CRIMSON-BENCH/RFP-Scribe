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

type Input = Record<string, string>;

export interface ToolHandler {
  maxTokens: number;
  estTokens: number;
  system: string;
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

export const TOOL_HANDLERS: Record<string, ToolHandler> = {
  "win-probability": {
    maxTokens: 2500,
    estTokens: 5000,
    system:
      "You are a transparent capture strategist for small businesses and nonprofits. You explain your win-probability reasoning in plain language, state assumptions, and never present a probability or price as a guarantee.",
    buildPrompt: (input) => {
      const { signals, targetCents, pos } = winSignals(input);
      const model = scoreWinProbability(signals);
      const ptw = estimatePriceToWin(targetCents, pos);
      return `A transparent model scored this pursuit at ${model.score}% (${model.band}) from these factors:\n${model.factors
        .map((f) => `- ${f.name}: ${f.points}/${f.weight} — ${f.note}`)
        .join("\n")}\nPrice-to-win band: ${ptw ? `$${Math.round(ptw.low / 100)}–$${Math.round(ptw.high / 100)}` : "n/a"}\n\nOPPORTUNITY:\n${v(input, "opportunity")}\n\nOUR ORGANIZATION:\n${v(input, "profile")}\n\nWrite a reasoned assessment that (1) states the win probability with your reasoning, (2) gives a refined price-to-win with assumptions and award-history context, (3) gives a clear go/no-go, and (4) lists the top 3 actions that would most raise the probability. Markdown.`;
    },
    buildPreview: (input) => {
      const { signals, targetCents, pos } = winSignals(input);
      return winMarkdown(scoreWinProbability(signals), estimatePriceToWin(targetCents, pos));
    },
  },

  "compliance-matrix": {
    maxTokens: 4000,
    estTokens: 6000,
    system:
      "You are a federal proposal compliance analyst. You build precise, auditable compliance matrices from solicitation text. You never invent requirements.",
    buildPrompt: (input) =>
      `Build a compliance matrix from the following solicitation text. Output a GitHub-flavored markdown table with columns: #, Requirement (verbatim or tightly paraphrased), Type (Shall/Must/Should/Will), Source (section if identifiable), How to Address (one concrete sentence). Then list any ambiguous or missing items under a "Gaps & clarifications" heading.\n\nSOLICITATION:\n"""\n${v(input, "rfpText")}\n"""`,
    buildPreview: (input) => {
      const reqs = sentences(v(input, "rfpText")).filter((s) =>
        /\b(shall|must|will|should|is required to|are required to|required)\b/i.test(s),
      );
      if (!reqs.length) {
        return "No obligation sentences (shall/must/should/will) were detected in the text you pasted. Paste Section L & M or the SOW/PWS, then run the AI pass to build a full, mapped compliance matrix.";
      }
      const rows = reqs.slice(0, 40).map((s, i) => {
        const type = /\bshall|must\b/i.test(s)
          ? "Shall/Must"
          : /\bshould\b/i.test(s)
            ? "Should"
            : "Will";
        const req = s.length > 160 ? s.slice(0, 157) + "…" : s;
        return `| ${i + 1} | ${req.replace(/\|/g, "\\|")} | ${type} | — run AI to verify — |`;
      });
      return `## Compliance matrix — free preview (${reqs.length} requirements detected)\n\n| # | Requirement | Type | Addressed? |\n| --- | --- | --- | --- |\n${rows.join("\n")}\n\n_This deterministic preview extracts obligation sentences only. Run the AI pass to map each to a section, verify coverage, and surface gaps._`;
    },
  },

  draft: {
    maxTokens: 4000,
    estTokens: 7000,
    system:
      "You are an expert government proposal and grant writer. You write compliant, evaluator-focused prose that ties every claim to a benefit and an evaluation factor. You do not fabricate past performance or certifications.",
    buildPrompt: (input) =>
      `Draft the "${v(input, "sectionType")}" section of a proposal/grant response.\n\nSOLICITATION / REQUIREMENTS:\n${v(input, "solicitation")}\n\nOUR CAPABILITIES & DIFFERENTIATORS:\n${v(input, "capabilities")}\n\nWrite polished, submission-ready markdown with clear headings. Use only the capabilities provided; mark anything that needs a real metric or reference as [INSERT …].`,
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
};

export function getToolHandler(slug: string): ToolHandler | undefined {
  return TOOL_HANDLERS[slug];
}
