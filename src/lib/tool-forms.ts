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
  "compliance-matrix": [
    {
      name: "rfpText",
      label: "RFP / solicitation text",
      type: "textarea",
      placeholder:
        "Paste Section L & M, the SOW/PWS, or the requirement list. The free preview extracts every Shall/Must/Should sentence; the AI pass maps and verifies each one.",
      required: true,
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
};

export function getToolFields(slug: string): ToolField[] {
  return TOOL_FIELDS[slug] ?? [];
}
