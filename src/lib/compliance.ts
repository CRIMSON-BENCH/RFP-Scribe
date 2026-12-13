/**
 * Living compliance-matrix engine (deterministic, no AI, no network).
 *
 * Beyond the competition: GovDash/GovWin generate a matrix once, then it drifts
 * when the solicitation amends. This engine assigns every requirement a STABLE
 * id (hash of its normalized text) so it is traceable across versions, tags it
 * to its solicitation section (L / M / C-SOW/PWS), and DIFFS a base solicitation
 * against an amendment — showing exactly which obligations were added, dropped,
 * or changed. The free preview runs this deterministically; the metered AI pass
 * then verifies mapping, surfaces gaps, and explains each amendment's impact on
 * the outline and assignments.
 */

export type ReqType = "Shall" | "Must" | "Should" | "Will";

export type SectionTag =
  | "L — Instructions"
  | "M — Evaluation"
  | "C — Requirements (SOW/PWS)"
  | "Unspecified";

export interface Requirement {
  id: string; // stable across versions: R-<hash of normalized text>
  text: string;
  type: ReqType;
  section: SectionTag;
}

export interface MatrixDiff {
  added: Requirement[];
  removed: Requirement[];
  retained: number;
  baseCount: number;
  amendedCount: number;
}

const OBLIGATION = /\b(shall|must|will|should|is required to|are required to|required to)\b/i;

/** FNV-1a 32-bit → 6-char base36. Deterministic, dependency-free, stable. */
function stableId(normalized: string): string {
  let h = 0x811c9dc5;
  for (let i = 0; i < normalized.length; i++) {
    h ^= normalized.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return "R-" + (h >>> 0).toString(36).padStart(6, "0").slice(0, 6);
}

function normalize(text: string): string {
  return text.toLowerCase().replace(/[^a-z0-9 ]+/g, " ").replace(/\s+/g, " ").trim();
}

function reqType(s: string): ReqType {
  if (/\bshall\b/i.test(s)) return "Shall";
  if (/\bmust\b|\bis required to\b|\bare required to\b|\brequired to\b/i.test(s)) return "Must";
  if (/\bshould\b/i.test(s)) return "Should";
  return "Will";
}

/** Classify the solicitation section a header line introduces. */
function sectionOf(line: string): SectionTag | null {
  const l = line.trim();
  if (l.length > 90) return null; // headers are short
  if (/^(section\s+)?l\b|instructions to offerors|proposal preparation|\bsection l\b/i.test(l))
    return "L — Instructions";
  if (/^(section\s+)?m\b|evaluation factors|basis for award|\bsection m\b/i.test(l))
    return "M — Evaluation";
  if (
    /^(section\s+)?c\b|statement of work|performance work statement|\bsow\b|\bpws\b|\bspecifications?\b|scope of work/i.test(
      l,
    )
  )
    return "C — Requirements (SOW/PWS)";
  return null;
}

function splitSentences(text: string): string[] {
  return text
    .replace(/\r/g, "")
    .split(/(?<=[.;:])\s+|\n+/)
    .map((s) => s.replace(/\s+/g, " ").trim())
    .filter(Boolean);
}

/**
 * Extract traceable requirements from solicitation text, section-tagged.
 * Walks line by line so each obligation inherits the section it sits under.
 */
export function extractRequirements(text: string): Requirement[] {
  const lines = text.replace(/\r/g, "").split(/\n/);
  let current: SectionTag = "Unspecified";
  const out: Requirement[] = [];
  const seen = new Set<string>();

  for (const line of lines) {
    const tag = sectionOf(line);
    if (tag) {
      current = tag;
      continue;
    }
    for (const sentence of splitSentences(line)) {
      if (!OBLIGATION.test(sentence)) continue;
      const norm = normalize(sentence);
      if (norm.length < 12) continue;
      const id = stableId(norm);
      if (seen.has(id)) continue;
      seen.add(id);
      out.push({
        id,
        text: sentence.length > 240 ? sentence.slice(0, 237) + "…" : sentence,
        type: reqType(sentence),
        section: current,
      });
    }
  }
  return out;
}

/** Diff a base requirement set against an amended one, by stable id. */
export function diffMatrices(base: Requirement[], amended: Requirement[]): MatrixDiff {
  const baseIds = new Set(base.map((r) => r.id));
  const amendedIds = new Set(amended.map((r) => r.id));
  const added = amended.filter((r) => !baseIds.has(r.id));
  const removed = base.filter((r) => !amendedIds.has(r.id));
  const retained = base.length - removed.length;
  return {
    added,
    removed,
    retained,
    baseCount: base.length,
    amendedCount: amended.length,
  };
}

function esc(s: string): string {
  return s.replace(/\|/g, "\\|");
}

/** Deterministic compliance matrix (free preview). */
export function matrixMarkdown(reqs: Requirement[]): string {
  if (!reqs.length) {
    return "No obligation sentences (shall / must / should / will) were detected. Paste Section L & M or the SOW/PWS, then run the AI pass to map each requirement to a section, verify coverage, and surface gaps.";
  }
  const rows = reqs
    .slice(0, 80)
    .map(
      (r, i) =>
        `| ${i + 1} | ${r.id} | ${esc(r.text)} | ${r.type} | ${r.section} | — run AI to verify — |`,
    )
    .join("\n");
  const bySection = reqs.reduce<Record<string, number>>((a, r) => {
    a[r.section] = (a[r.section] ?? 0) + 1;
    return a;
  }, {});
  const counts = Object.entries(bySection)
    .map(([s, n]) => `${s}: ${n}`)
    .join(" · ");
  return `## Compliance matrix — free preview (${reqs.length} requirements, traceable IDs)

${counts}

| # | ID | Requirement | Type | Section | Addressed? |
| --- | --- | --- | --- | --- | --- |
${rows}

_Each requirement has a stable ID so it stays traceable across amendments. Run the AI pass to verify the section mapping, confirm coverage, and surface gaps. Paste an amended solicitation to see exactly what changed._`;
}

/** Deterministic amendment diff (free preview). */
export function diffMarkdown(diff: MatrixDiff): string {
  const fmt = (r: Requirement) => `| ${r.id} | ${esc(r.text)} | ${r.type} | ${r.section} |`;
  const added = diff.added.length
    ? `**Added (${diff.added.length}) — new obligations the amendment introduces:**\n\n| ID | Requirement | Type | Section |\n| --- | --- | --- | --- |\n${diff.added.map(fmt).join("\n")}`
    : "**Added:** none.";
  const removed = diff.removed.length
    ? `**Removed (${diff.removed.length}) — obligations the amendment dropped:**\n\n| ID | Requirement | Type | Section |\n| --- | --- | --- | --- |\n${diff.removed.map(fmt).join("\n")}`
    : "**Removed:** none.";
  return `## Amendment diff — what changed

Base: ${diff.baseCount} requirements → Amended: ${diff.amendedCount}. **${diff.retained} retained, ${diff.added.length} added, ${diff.removed.length} removed.**

${added}

${removed}

_Changes are matched by stable requirement ID, so a reworded requirement shows as one removed + one added. Run the AI pass to explain each change's impact on your outline, assignments, and existing draft._`;
}

/** Compact, AI-ready digest of a requirement set for the metered prompt. */
export function requirementsDigest(reqs: Requirement[], limit = 60): string {
  return reqs
    .slice(0, limit)
    .map((r) => `${r.id} [${r.section}] (${r.type}) ${r.text}`)
    .join("\n");
}
