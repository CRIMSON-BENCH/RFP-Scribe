/**
 * Form field schemas for the studio tools (client-safe — no server imports).
 * The generic StudioRunner renders these; the server handlers in
 * tool-handlers.ts read the same field names.
 */
export interface ToolField {
  name: string;
  label: string;
  type: "text" | "textarea" | "select";
  placeholder?: string;
  options?: string[];
  required?: boolean;
}

export const TOOL_FIELDS: Record<string, ToolField[]> = {
  "win-probability": [
    {
      name: "opportunity",
      label: "Opportunity (title, agency, program/NAICS, type)",
      type: "textarea",
      placeholder: "e.g. HRSA Community Health Innovation Grant, ALN 93.224 — or a SAM.gov RFP with its NAICS and set-aside.",
      required: true,
    },
    {
      name: "profile",
      label: "Your organization (capabilities, certifications, past performance)",
      type: "textarea",
      placeholder: "What you do, your set-aside/eligibility, relevant past awards or projects.",
      required: true,
    },
    { name: "setAsideMatch", label: "Do you match the set-aside / eligibility?", type: "select", options: ["Yes", "No"], required: true },
    { name: "domainMatch", label: "Does your core work match the scope?", type: "select", options: ["Yes", "No"], required: true },
    { name: "pastPerfCount", label: "Relevant past-performance references", type: "select", options: ["0", "1", "2", "3", "4", "5"], required: true },
    { name: "incumbency", label: "Your relationship to this work", type: "select", options: ["None", "Supported as a sub", "Incumbent prime"], required: true },
    { name: "pricePosition", label: "Where will you price?", type: "select", options: ["Below the likely band", "At the likely band", "Above the likely band", "Unknown"], required: true },
    { name: "capacity", label: "Capacity to deliver now", type: "select", options: ["High", "Medium", "Low"] },
    { name: "targetPrice", label: "Target price (optional, for the PTW band)", type: "text", placeholder: "e.g. $450,000 or $185/hr" },
    { name: "naics", label: "NAICS code (optional — grounds the score in real award history)", type: "text", placeholder: "e.g. 541512" },
    { name: "agency", label: "Awarding agency (optional — grounds comparables)", type: "text", placeholder: "e.g. Department of Defense" },
  ],
  "compliance-matrix": [
    {
      name: "rfpText",
      label: "RFP / solicitation text",
      type: "textarea",
      placeholder:
        "Paste Section L & M, the SOW/PWS, or the requirement list. The free preview extracts every Shall/Must/Should sentence, tags its section, and gives each a stable traceable ID.",
      required: true,
    },
    {
      name: "amendment",
      label: "Amended solicitation (optional — paste to diff against the base)",
      type: "textarea",
      placeholder:
        "Paste the amended/revised solicitation to see exactly which requirements were added, dropped, or changed — each tracked by its stable ID.",
    },
  ],
  draft: [
    {
      name: "sectionType",
      label: "Section to draft",
      type: "select",
      options: [
        "Executive Summary",
        "Technical Approach",
        "Management Approach",
        "Past Performance",
        "Staffing Plan",
        "Grant Narrative",
        "Cover Letter",
      ],
      required: true,
    },
    {
      name: "solicitation",
      label: "Solicitation summary / requirements",
      type: "textarea",
      placeholder: "What the agency or sponsor is asking for — scope, objectives, evaluation focus.",
      required: true,
    },
    {
      name: "capabilities",
      label: "Your capabilities & differentiators",
      type: "textarea",
      placeholder: "Your past performance, certifications, staff, tools, and what sets you apart.",
      required: true,
    },
  ],
  "win-loss": [
    { name: "opportunity", label: "Opportunity & agency", type: "text", placeholder: "e.g. DHS cloud migration IDIQ", required: true },
    { name: "competitors", label: "Likely competitors", type: "text", placeholder: "Incumbent + known bidders" },
    { name: "yourPrice", label: "Your target price / labor rate", type: "text", placeholder: "e.g. $185/hr blended, or $4.2M TCV" },
    { name: "context", label: "History & context", type: "textarea", placeholder: "Prior awards, incumbency, agency budget signals, your win/loss history on similar bids." },
  ],
  teaming: [
    { name: "naics", label: "NAICS code(s)", type: "text", placeholder: "e.g. 541512", required: true },
    { name: "setAside", label: "Set-aside", type: "text", placeholder: "e.g. 8(a), WOSB, SDVOSB, Total Small Business" },
    { name: "gaps", label: "Capability gaps to fill", type: "textarea", placeholder: "What a teaming partner must bring — clearances, past performance, geographic coverage, a certification you lack.", required: true },
    { name: "location", label: "Place of performance", type: "text", placeholder: "e.g. National Capital Region" },
  ],
  "red-team": [
    { name: "evalCriteria", label: "Evaluation criteria (Section M)", type: "textarea", placeholder: "The factors and subfactors the evaluators will score against.", required: true },
    { name: "draft", label: "Your proposal draft", type: "textarea", placeholder: "Paste the section(s) to tear apart. The review scores it against the criteria and flags every weakness.", required: true },
  ],
  "compliance-audit": [
    { name: "rfpText", label: "RFP / solicitation text", type: "textarea", placeholder: "Paste Section L & M, the SOW/PWS, or the requirement list.", required: true },
    { name: "draft", label: "Your proposal draft", type: "textarea", placeholder: "Paste your draft. The audit scores how well it covers every Shall/Must and flags the gaps.", required: true },
  ],
  "funder-match": [
    { name: "profile", label: "Your organization", type: "textarea", placeholder: "Mission, what you do, NAICS code(s), set-aside/eligibility, size, geography, and relevant past work.", required: true },
    { name: "focus", label: "Focus / keywords (optional)", type: "textarea", placeholder: "Sectors, program areas, or keywords to prioritize — e.g. 'rural health, telehealth, HRSA'." },
    { name: "fundingType", label: "Funding type preference", type: "select", options: ["Any", "Federal grants", "Federal contracts", "State / local", "Foundation grants"] },
  ],
  "past-performance": [
    { name: "target", label: "Target requirement", type: "textarea", placeholder: "The current pursuit — scope, agency, size, complexity — so each effort can be matched to it.", required: true },
    { name: "contracts", label: "Your prior efforts", type: "textarea", placeholder: "List your prior contracts/projects, one per line — customer, scope, value, period if you have it.", required: true },
  ],
  "post-mortem": [
    { name: "proposal", label: "The losing proposal", type: "textarea", placeholder: "Paste the proposal (or the key sections) that lost.", required: true },
    { name: "debrief", label: "Agency debrief / feedback", type: "textarea", placeholder: "Paste the debrief, evaluation feedback, or scores if you have them — the sharper the input, the sharper the review." },
  ],
};

export function getToolFields(slug: string): ToolField[] {
  return TOOL_FIELDS[slug] ?? [];
}
