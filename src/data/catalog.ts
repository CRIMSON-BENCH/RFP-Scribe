/**
 * Catalog product families (BUILD-SPEC §6.4). The full set is 260,970 ZIPs
 * already built on disk (V1 204,430 + V2 56,540), pending the Vercel Blob
 * upload — do NOT rebuild them. Counts below are the EXACT per-family totals
 * from the V1+V2 inventories. These family pages are the §3.7 landing/browse
 * layer; each item has its own §3.7 page under /catalog/[family]/[item].
 *
 * Monetization (owner intake 2026-12-11): the individual template is a FREE
 * lead magnet (sign-in gated, not payment); the paid surface is the 8 revenue
 * hooks per item (AI review, agency bundle, premium compliance matrix,
 * intelligence pack, DFY writing, white-label, API, course), plus bundles,
 * metered AI reports, DFY packages, and the funder-match subscription.
 */
export interface CatalogFamily {
  slug: string;
  code: string;
  name: string;
  category: string;
  count: number;
  blurb: string;
  whoFor: string;
  sections?: { heading: string; content: string; items?: string[] }[];
  outcomes?: string[];
  sample?: string;
  faqs?: { question: string; answer: string }[];
}

export const CATALOG_TOTAL = 260_970;

/** The no-award-guarantee FAQ every family carries. */
const NO_GUARANTEE = {
  question: "Do these guarantee an award?",
  answer:
    "No. Templates and tools are a starting structure and research aid; award decisions rest solely with the agency or funder. RFPScribe guarantees no outcome.",
};

export const catalogFamilies: CatalogFamily[] = [
  {
    slug: "federal-proposals",
    code: "A",
    name: "Federal Proposal Templates",
    category: "Proposals",
    count: 117_600,
    blurb:
      "Agency- and NAICS-specific proposal templates across 28 agencies, 120 NAICS codes, 7 proposal types, and 5 complexity tiers.",
    whoFor: "Small and mid-size businesses responding to federal solicitations",
    sections: [
      {
        heading: "What's inside",
        content:
          "Each template is built for a specific agency, NAICS code, and proposal type, with the volume structure that agency expects and placeholders mapped to the typical Section L/M layout.",
        items: [
          "Technical, management, and past-performance volumes",
          "Section L/M-aligned outline and compliance matrix starter",
          "Agency-specific evaluation-factor cues",
          "Editable Word + PDF",
        ],
      },
      {
        heading: "How it's organized",
        content:
          "28 agencies (DoD, HHS, DHS, DoE, NSF and more) × 120 NAICS codes × 7 proposal types × 5 complexity tiers, so you start from the template closest to your exact pursuit instead of a generic shell.",
      },
    ],
    outcomes: [
      "A compliant first draft in minutes, not days",
      "Structure matched to the agency's evaluation",
      "Fewer compliance misses at submission",
      "A head start your AI drafts build on",
    ],
    sample:
      "Volume I — Technical Approach\n1. Understanding of Requirement\n2. Technical Solution\n3. Management & Staffing\n4. Risk & Mitigation\n[mapped to Section M factors]",
    faqs: [
      { question: "Can I edit these?", answer: "Yes — every template is editable Word and PDF, yours to customize per bid." },
      NO_GUARANTEE,
      { question: "How do I pick the right one?", answer: "Filter by agency, NAICS, and proposal type; or let the AI drafter generate from your solicitation directly." },
    ],
  },
  {
    slug: "grant-templates",
    code: "E",
    name: "Grant Proposal Templates",
    category: "Grants",
    count: 1_875,
    blurb: "Federal and foundation grant narratives: needs statement, approach, outcomes, budget narrative, evaluation.",
    whoFor: "Nonprofits, researchers, and public agencies seeking grant funding",
    sections: [
      {
        heading: "What's inside",
        content:
          "Narrative structures aligned to common federal and foundation review rubrics, with budget-narrative and logic-model starters.",
        items: ["Needs statement & significance", "Approach & work plan", "Budget narrative", "Evaluation plan"],
      },
    ],
    outcomes: ["A fundable narrative", "A defensible budget story", "Reviewer-aligned structure"],
    sample: "1. Statement of Need\n2. Project Design & Approach\n3. Outcomes & Evaluation\n4. Budget Narrative",
    faqs: [{ question: "Grants.gov ready?", answer: "Yes — structures map to common Grants.gov program rubrics; always confirm against the specific NOFO." }, NO_GUARANTEE],
  },
  {
    slug: "sbir-sttr",
    code: "D",
    name: "SBIR / STTR Templates",
    category: "Grants",
    count: 4_125,
    blurb: "Phase I/II/III proposal templates for NIH, NSF, DoD, DARPA and more.",
    whoFor: "Innovators pursuing federal R&D funding",
    sections: [
      {
        heading: "What's inside",
        content:
          "Feasibility-focused Phase I structures and prototype-focused Phase II structures with the technical-objectives, work-plan, and commercialization sections each agency weights.",
        items: ["Phase I feasibility outline", "Phase II work plan", "Commercialization narrative"],
      },
    ],
    outcomes: ["Testable technical objectives", "A real commercialization story", "Agency-matched structure"],
    sample: "Phase I\n1. Significance of the Problem\n2. Technical Objectives\n3. Work Plan\n4. Commercialization",
    faqs: [{ question: "Which agencies?", answer: "NIH, NSF, DoD, DARPA and other SBIR/STTR participants, with agency-specific review-criteria cues." }, NO_GUARANTEE],
  },
  {
    slug: "capability-statements",
    code: "B",
    name: "Capability Statement Templates",
    category: "Capture",
    count: 28_000,
    blurb:
      "One-page capability statements by agency, NAICS, set-aside, and contract vehicle — formatted to get you the meeting.",
    whoFor: "Contractors introducing themselves to agency buyers and primes",
    sections: [
      {
        heading: "What's inside",
        content:
          "A clean, one-page layout with the five blocks buyers scan for: core competencies, differentiators, past performance, company data (UEI/CAGE/NAICS/certs), and contact.",
        items: ["One-page PDF + editable source", "Set-aside badges", "Agency-tailored keyword cues"],
      },
    ],
    outcomes: ["A buyer-ready one-pager", "Keywords matched to your target codes", "A consistent, professional first impression"],
    sample: "[Company]  |  UEI ·  CAGE ·  NAICS 541512\nCore Competencies  ·  Differentiators  ·  Past Performance  ·  Contact",
    faqs: [
      { question: "Why one page?", answer: "Contracting officers skim. One page, scannable, with your codes and contact above the fold wins the follow-up." },
      { question: "Can I tailor per agency?", answer: "Yes — swap keywords and past performance to match each agency's mission." },
    ],
  },
  {
    slug: "past-performance",
    code: "C",
    name: "Past Performance Write-ups",
    category: "Proposals",
    count: 28_000,
    blurb:
      "Relevance-matched past-performance narratives and CPARS-style summaries by agency, NAICS, and contract vehicle.",
    whoFor: "Teams assembling past-performance volumes",
    sections: [
      {
        heading: "What's inside",
        content:
          "Narrative templates that connect a prior effort to the current requirement — scope, size, complexity — plus the reference data block evaluators expect.",
        items: ["Relevance narrative structure", "Reference data block", "Outcome/metric prompts"],
      },
    ],
    outcomes: ["References that score on relevance", "A reusable library across bids", "Faster volume assembly"],
    sample: "Contract: [#]  ·  Agency: [ ]  ·  Value: [$]  ·  PoP: [ ]\nRelevance: Like this requirement, that effort…",
    faqs: [{ question: "What makes past performance score?", answer: "Relevance to this scope, not size. Pick the closest matches and connect each explicitly." }, NO_GUARANTEE],
  },
  {
    slug: "contract-vehicles",
    code: "G",
    name: "Contract Vehicle Kits",
    category: "Capture",
    count: 1_500,
    blurb: "GWAC, BPA, and IDIQ response kits — GSA Schedule, CIO-SP, SEWP, OASIS and more.",
    whoFor: "Contractors pursuing or on-ramping to a vehicle",
    sections: [
      {
        heading: "What's inside",
        content:
          "Vehicle-specific response structures, pricing-template starters, and the compliance checkpoints each vehicle's solicitation imposes.",
        items: ["Vehicle response outline", "Pricing template starter", "Compliance checklist"],
      },
    ],
    outcomes: ["A vehicle-ready response", "Fewer eligibility misses", "A reusable pricing structure"],
    sample: "GSA MAS — Offer Structure\nTechnical Proposal · Pricing (SIN-level) · Corporate Experience",
    faqs: [{ question: "Which vehicles?", answer: "Major GWACs/BPAs/IDIQs including GSA MAS, CIO-SP, SEWP, and OASIS-style vehicles." }, NO_GUARANTEE],
  },
  {
    slug: "gsa-schedule",
    code: "J",
    name: "GSA Schedule (MAS) Templates",
    category: "Capture",
    count: 3_000,
    blurb: "GSA Multiple Award Schedule offer templates by SIN and category — technical, pricing, and corporate experience.",
    whoFor: "Businesses getting on, or modifying, a GSA Schedule",
    sections: [
      {
        heading: "What's inside",
        content:
          "MAS offer structures aligned to the current Schedule solicitation: the technical proposal, the commercial pricelist and CSP-1 logic, and the corporate-experience narrative, by SIN and large category.",
        items: ["Technical proposal outline", "Pricing / CSP starter", "Corporate experience narrative", "SIN-mapped structure"],
      },
    ],
    outcomes: ["A clean MAS offer package", "Fewer clarification rounds", "A defensible commercial pricelist"],
    sample: "GSA MAS Offer\n1. Administrative / Representations\n2. Technical Proposal (by SIN)\n3. Pricing Proposal (CSP-1)\n4. Corporate Experience",
    faqs: [{ question: "Does this get me on Schedule?", answer: "It gives you the structure the MAS solicitation expects. You still complete and submit through eOffer." }, NO_GUARANTEE],
  },
  {
    slug: "idiq-task-orders",
    code: "K",
    name: "IDIQ Task-Order Responses",
    category: "Capture",
    count: 1_500,
    blurb: "Fast-turn task-order response templates for IDIQ, GWAC, and BPA holders.",
    whoFor: "Vehicle holders responding to task orders on short fuses",
    sections: [
      {
        heading: "What's inside",
        content:
          "Lean, fair-opportunity task-order structures that reuse your master-contract approach and focus the evaluators on the order-specific scope, staffing, and price.",
        items: ["Fair-opportunity response outline", "Staffing & key-personnel matrix", "Order-level pricing starter"],
      },
    ],
    outcomes: ["A same-day task-order response", "A reusable order template", "Price and staffing the CO can score fast"],
    sample: "Task Order Response\n1. Understanding & Approach\n2. Staffing (key personnel matrix)\n3. Price\n4. Compliance to the TOR",
    faqs: [{ question: "How is this different from a full proposal?", answer: "Task orders are shorter and reuse your master-contract terms; these templates strip to what the order's fair-opportunity notice asks." }, NO_GUARANTEE],
  },
  {
    slug: "cost-price-volume",
    code: "L",
    name: "Cost & Price Volume Templates",
    category: "Pricing",
    count: 14_000,
    blurb: "Price-volume workbooks and basis-of-estimate narratives by contract type — FFP, T&M, cost-reimbursement, IDIQ.",
    whoFor: "Pricing, contracts, and finance leads building the cost volume",
    sections: [
      {
        heading: "What's inside",
        content:
          "Price-volume structures and basis-of-estimate (BOE) narratives matched to the contract type, with the build-up, assumptions, and supporting-rationale blocks evaluators and DCAA expect.",
        items: ["Price build-up structure", "Basis-of-estimate narrative", "Assumptions & ground rules", "Contract-type-specific logic"],
      },
    ],
    outcomes: ["A traceable, auditable price", "A defensible basis of estimate", "Fewer cost-realism questions"],
    sample: "Cost Volume\n1. Summary Price\n2. Build-up by CLIN / Labor Category\n3. Basis of Estimate\n4. Assumptions & Ground Rules",
    faqs: [{ question: "Which contract types?", answer: "FFP, T&M/Labor-Hour, cost-reimbursement, and IDIQ ceiling pricing, each with its own build-up logic." }, NO_GUARANTEE],
  },
  {
    slug: "compliance-deep-dives",
    code: "H",
    name: "Compliance Deep-Dives",
    category: "Compliance",
    count: 980,
    blurb: "FAR/DFARS clause explainers, DCAA-readiness checklists, and compliance matrices.",
    whoFor: "Capture and contracts teams managing compliance risk",
    sections: [
      {
        heading: "What's inside",
        content:
          "Plain-English explainers of high-frequency FAR/DFARS clauses, plus ready checklists for DCAA accounting readiness and proposal compliance.",
        items: ["FAR/DFARS clause explainers", "DCAA readiness checklist", "Compliance-matrix templates"],
      },
    ],
    outcomes: ["Clear clause obligations", "Audit-ready posture", "A faster compliance review"],
    sample: "FAR 52.204-21 — Basic Safeguarding\nObligation · Applies when · Evidence to maintain",
    faqs: [{ question: "Is this legal advice?", answer: "No. These are educational explainers. Consult the official FAR/DFARS and qualified counsel before relying on them." }, NO_GUARANTEE],
  },
  {
    slug: "cmmc-cybersecurity",
    code: "M",
    name: "CMMC & Cybersecurity Packages",
    category: "Compliance",
    count: 8_400,
    blurb: "CMMC Level 1/2/3 readiness kits, SSP and POA&M templates, and NIST 800-171 control write-ups.",
    whoFor: "Defense contractors preparing for CMMC assessment",
    sections: [
      {
        heading: "What's inside",
        content:
          "System Security Plan (SSP) and POA&M structures, control-by-control implementation write-ups for NIST SP 800-171, and the evidence index a C3PAO assessor looks for, by CMMC level.",
        items: ["SSP template", "POA&M tracker", "800-171 control write-ups", "Assessment evidence index"],
      },
    ],
    outcomes: ["An assessment-ready SSP", "A tracked remediation plan", "Control evidence organized for the C3PAO"],
    sample: "SSP\n1. System Boundary & CUI Flow\n2. Control Implementation (110 controls)\n3. POA&M\n4. Evidence Index",
    faqs: [{ question: "Does this certify me?", answer: "No — only a C3PAO (or self-assessment where allowed) does. These organize the SSP, POA&M, and evidence an assessment requires." }, NO_GUARANTEE],
  },
  {
    slug: "fedramp",
    code: "N",
    name: "FedRAMP Documentation Kits",
    category: "Compliance",
    count: 225,
    blurb: "FedRAMP SSP, SAP/SAR, and POA&M document shells by impact level (Li-SaaS, Low, Moderate, High).",
    whoFor: "Cloud service providers pursuing a FedRAMP authorization",
    sections: [
      {
        heading: "What's inside",
        content:
          "FedRAMP-aligned System Security Plan shells, assessment-plan/report skeletons, and POA&M structures mapped to NIST 800-53 baselines by impact level.",
        items: ["SSP shell (800-53 baseline)", "SAP / SAR skeleton", "POA&M structure", "Control-implementation summary"],
      },
    ],
    outcomes: ["A baseline-mapped SSP shell", "A document set your 3PAO expects", "Tracked control gaps"],
    sample: "FedRAMP SSP (Moderate)\n1. System Description & Boundary\n2. 800-53 Control Implementation\n3. POA&M\n4. Attachments",
    faqs: [{ question: "Is this an authorization?", answer: "No. Authorization comes from an agency or the FedRAMP PMO after a 3PAO assessment. These are the documentation shells that process requires." }, NO_GUARANTEE],
  },
  {
    slug: "teaming-agreements",
    code: "O",
    name: "Teaming & Subcontract Agreements",
    category: "Capture",
    count: 6_000,
    blurb: "Teaming agreements, subcontract templates, NDAs, and workshare matrices for prime/sub pursuits.",
    whoFor: "Primes and subs locking down a teaming structure",
    sections: [
      {
        heading: "What's inside",
        content:
          "Teaming-agreement structures, subcontract frameworks, mutual NDAs, and workshare/exclusivity matrices that set scope, pricing, and protections before the bid.",
        items: ["Teaming agreement", "Subcontract framework", "Mutual NDA", "Workshare matrix"],
      },
    ],
    outcomes: ["Scope and workshare locked before bid", "Protected proprietary data", "A clean prime/sub structure"],
    sample: "Teaming Agreement\n1. Scope / Workshare\n2. Exclusivity\n3. Proprietary Information\n4. Post-Award Subcontract Terms",
    faqs: [{ question: "Are these legally binding as-is?", answer: "They are editable business templates, not executed contracts or legal advice. Have counsel review before signing." }, NO_GUARANTEE],
  },
  {
    slug: "sources-sought",
    code: "P",
    name: "Sources Sought & RFI Responses",
    category: "Capture",
    count: 2_800,
    blurb: "Sources-sought and Request-for-Information response templates that shape the requirement in your favor.",
    whoFor: "Business developers in the pre-solicitation phase",
    sections: [
      {
        heading: "What's inside",
        content:
          "Concise capability responses that answer the market-research questions, assert your set-aside eligibility, and plant the discriminators that can shape the eventual solicitation.",
        items: ["Capability summary", "Set-aside eligibility statement", "Requirement-shaping suggestions"],
      },
    ],
    outcomes: ["A response that influences the RFP", "Documented set-aside interest", "Early relationship with the buyer"],
    sample: "Sources Sought Response\n1. Firm Profile & Socioeconomic Status\n2. Relevant Experience\n3. Capability to Meet the Requirement\n4. Recommendations",
    faqs: [{ question: "Why respond if there's no award?", answer: "Sources-sought shapes the acquisition strategy and set-aside decision. A strong response can tilt the requirement toward your strengths." }, NO_GUARANTEE],
  },
  {
    slug: "oral-presentations",
    code: "Q",
    name: "Oral Presentation Kits",
    category: "Proposals",
    count: 2_800,
    blurb: "Oral-presentation slide frameworks and speaker notes for down-select and demonstration evaluations.",
    whoFor: "Teams invited to orals or technical demonstrations",
    sections: [
      {
        heading: "What's inside",
        content:
          "Slide frameworks mapped to the evaluation factors, speaker-note structures, and Q&A-prep matrices for oral presentations and live demonstrations.",
        items: ["Factor-mapped slide outline", "Speaker notes framework", "Q&A prep matrix"],
      },
    ],
    outcomes: ["A presentation scored on the factors", "A prepared, consistent team", "Confident Q&A handling"],
    sample: "Orals Deck\n1. Understanding (1 slide)\n2. Approach (factor-mapped)\n3. Key Personnel\n4. Q&A Prep Appendix",
    faqs: [{ question: "Can I edit the slides?", answer: "Yes — the framework and speaker notes are editable to your solution and the agency's factors." }, NO_GUARANTEE],
  },
  {
    slug: "proposal-packs",
    code: "I",
    name: "Winning Proposal Packs",
    category: "Capture",
    count: 2_800,
    blurb: "Win-theme bundles, graphics callout kits, and executive-summary frameworks drawn from winning patterns.",
    whoFor: "Proposal managers building a repeatable win process",
    sections: [
      {
        heading: "What's inside",
        content:
          "Reusable win-theme libraries, action-caption and graphics-callout kits, and executive-summary frameworks that evaluators reward.",
        items: ["Win-theme library", "Graphics/action-caption kit", "Executive-summary framework"],
      },
    ],
    outcomes: ["Consistent win themes", "Evaluator-friendly graphics", "A repeatable proposal process"],
    sample: "Win Theme = Discriminator + Feature + Benefit + Proof\n→ 'Only team with X, so you get Y, proven by Z.'",
    faqs: [{ question: "Are these industry-specific?", answer: "The frameworks are universal; tailor the proof points to your pursuit and agency." }, NO_GUARANTEE],
  },
  {
    slug: "post-award-management",
    code: "R",
    name: "Post-Award Management Templates",
    category: "Post-award",
    count: 10_000,
    blurb: "Kickoff decks, status reports, CDRL deliverable shells, and modification request templates for contract execution.",
    whoFor: "Program and contract managers executing an award",
    sections: [
      {
        heading: "What's inside",
        content:
          "The documents a program lives on after award: kickoff and IBR decks, monthly status and QASP-aligned reports, CDRL deliverable shells, and contract-modification request structures.",
        items: ["Kickoff / IBR deck", "Monthly status report", "CDRL deliverable shells", "Mod / ECP request"],
      },
    ],
    outcomes: ["A clean start-of-performance", "On-time, consistent reporting", "A faster, better-documented mod"],
    sample: "Monthly Status Report\n1. Accomplishments\n2. Schedule & EVM\n3. Risks & Issues\n4. Next-Period Plan",
    faqs: [{ question: "Do these map to a QASP?", answer: "The status and deliverable shells align to common QASP metrics; map them to your contract's specific surveillance plan." }, NO_GUARANTEE],
  },
  {
    slug: "bid-protests",
    code: "S",
    name: "Bid Protest & Debrief Templates",
    category: "Protests",
    count: 560,
    blurb: "Debrief-question sets, GAO protest outlines, and agency-level protest letter structures.",
    whoFor: "Contractors evaluating a protest after a loss",
    sections: [
      {
        heading: "What's inside",
        content:
          "The structured debrief questions that preserve your rights, GAO and agency-level protest outlines with the grounds and timeliness framework, and the record a protest decision turns on.",
        items: ["Enhanced debrief question set", "GAO protest outline", "Agency-level protest letter", "Timeliness & standing checklist"],
      },
    ],
    outcomes: ["A debrief that preserves your options", "A well-framed protest ground", "A clear read on timeliness and standing"],
    sample: "Protest Outline\n1. Standing & Timeliness\n2. Grounds (e.g., unreasonable evaluation)\n3. Prejudice\n4. Requested Relief",
    faqs: [{ question: "Is this legal advice?", answer: "No. Protests are legal proceedings with strict deadlines. These organize your thinking; consult qualified counsel before filing." }, NO_GUARANTEE],
  },
  {
    slug: "sb-certifications",
    code: "T",
    name: "Small-Business Certification Kits",
    category: "Certifications",
    count: 2_000,
    blurb: "8(a), WOSB/EDWOSB, HUBZone, SDVOSB/VOSB, and VetCert application preparation kits.",
    whoFor: "Small businesses pursuing a socioeconomic certification",
    sections: [
      {
        heading: "What's inside",
        content:
          "Application-preparation kits that organize the eligibility narrative, ownership/control evidence, and document checklist each certification program requires.",
        items: ["Eligibility narrative structure", "Ownership & control evidence list", "Document checklist", "Program-specific tips"],
      },
    ],
    outcomes: ["An organized application package", "Eligibility evidence in one place", "Fewer back-and-forth rounds with the program"],
    sample: "WOSB Application Prep\n1. Ownership (51%+) Evidence\n2. Control Evidence\n3. Eligibility Narrative\n4. Document Checklist",
    faqs: [{ question: "Does this certify me?", answer: "No — SBA (or an approved third party) certifies. These kits prepare the narrative and evidence the application requires." }, NO_GUARANTEE],
  },
  {
    slug: "sf-forms",
    code: "U",
    name: "Standard Form (SF) Packages",
    category: "Forms",
    count: 1_680,
    blurb: "Prefilled-guidance packages for common Standard Forms — SF-33, SF-1449, SF-18, SF-294/SF-1413 and more.",
    whoFor: "Contracts administrators completing solicitation forms",
    sections: [
      {
        heading: "What's inside",
        content:
          "Block-by-block completion guidance and example entries for the Standard Forms that accompany federal solicitations and awards, so each field is filled correctly the first time.",
        items: ["Block-by-block guidance", "Example entries", "Common-error notes"],
      },
    ],
    outcomes: ["Forms completed right the first time", "Fewer rejected submissions", "A reusable reference for the next bid"],
    sample: "SF-1449 Guidance\nBlock 17: Offeror / point of contact\nBlock 23: Unit price\nBlock 30: Offeror signature",
    faqs: [{ question: "Are these the official forms?", answer: "They are completion-guidance packages. Always submit on the current official GSA/agency form." }, NO_GUARANTEE],
  },
  {
    slug: "defense-forms",
    code: "V",
    name: "Defense Form & DD Packages",
    category: "Forms",
    count: 3_000,
    blurb: "DD-form guidance packages — DD254 (security), DD1423 (CDRL), DD1155 and other defense-specific forms.",
    whoFor: "Defense contractors handling DD-form requirements",
    sections: [
      {
        heading: "What's inside",
        content:
          "Completion guidance for defense-specific forms, with the security-classification, CDRL, and ordering logic each requires and the common mistakes that trigger rejection.",
        items: ["DD254 security guidance", "DD1423 CDRL guidance", "Ordering / delivery form guidance"],
      },
    ],
    outcomes: ["Correct defense-form completion", "Security and CDRL blocks right", "Fewer contracting-officer kickbacks"],
    sample: "DD254 Guidance\nBlock 10: Classification level\nBlock 11: Performance requirements\nBlock 13: Security guidance",
    faqs: [{ question: "Do these cover classified work?", answer: "They explain how the forms capture security requirements; classified handling still follows your FSO and the NISPOM." }, NO_GUARANTEE],
  },
  {
    slug: "state-local",
    code: "W",
    name: "State & Local RFP Templates",
    category: "State & Local",
    count: 14_750,
    blurb: "State and municipal RFP response templates across 50 states — procurement, grants, and cooperative purchasing.",
    whoFor: "Businesses selling to state, county, and city governments",
    sections: [
      {
        heading: "What's inside",
        content:
          "Response structures tuned to state and local procurement rules — the technical and cost formats, required certifications, and cooperative-purchasing references each jurisdiction expects.",
        items: ["State/local response outline", "Required certifications list", "Cost-proposal format", "Cooperative-purchasing references"],
      },
    ],
    outcomes: ["A jurisdiction-matched response", "The right certifications attached", "A reusable template across a state"],
    sample: "State RFP Response\n1. Transmittal & Required Forms\n2. Technical / Scope Response\n3. Cost Proposal\n4. References & Certifications",
    faqs: [{ question: "Which states?", answer: "All 50 states plus common municipal formats; confirm against the specific jurisdiction's current procurement rules." }, NO_GUARANTEE],
  },
  {
    slug: "commercial-rfp",
    code: "X",
    name: "Commercial RFP Templates",
    category: "Commercial",
    count: 1_250,
    blurb: "Commercial (non-government) RFP, RFQ, and proposal response templates for B2B pursuits.",
    whoFor: "Businesses responding to private-sector RFPs",
    sections: [
      {
        heading: "What's inside",
        content:
          "Lean, benefit-led response structures for commercial buyers — executive summary, solution, pricing, and proof — without the federal compliance overhead.",
        items: ["Executive summary framework", "Solution & approach", "Commercial pricing", "Case-study / proof block"],
      },
    ],
    outcomes: ["A buyer-focused commercial proposal", "A clear value story", "A reusable B2B template"],
    sample: "Commercial Proposal\n1. Executive Summary\n2. Understanding & Solution\n3. Pricing & Terms\n4. Proof (case studies)",
    faqs: [{ question: "How is this different from a federal template?", answer: "No Section L/M or FAR structure — it leads with value and proof the way commercial buyers evaluate." }, NO_GUARANTEE],
  },
  {
    slug: "commercial-enterprise-v2",
    code: "Y",
    name: "Enterprise & Vendor-Portal Templates",
    category: "Commercial",
    count: 1_875,
    blurb: "Enterprise procurement and vendor-portal response templates — RFPs, security questionnaires, and vendor onboarding.",
    whoFor: "Vendors selling into large enterprise procurement",
    sections: [
      {
        heading: "What's inside",
        content:
          "Templates for the enterprise buying motion: structured RFP responses, security and vendor-risk questionnaire answers, and the onboarding/MSA artifacts enterprise procurement portals request.",
        items: ["Enterprise RFP response", "Security questionnaire answers", "Vendor onboarding / MSA starter"],
      },
    ],
    outcomes: ["A portal-ready enterprise response", "Faster security review", "Smoother vendor onboarding"],
    sample: "Enterprise RFP\n1. Company & Security Posture\n2. Solution Fit\n3. Pricing & Commercials\n4. Risk & Compliance Answers",
    faqs: [{ question: "Do these answer security questionnaires?", answer: "They give structured, editable answers to common SIG/CAIQ-style questions; tailor to your actual controls." }, NO_GUARANTEE],
  },
  {
    slug: "international",
    code: "Z",
    name: "International Tender Templates",
    category: "International",
    count: 750,
    blurb: "International development and multilateral tender response templates — World Bank, UN, and donor-funded procurement.",
    whoFor: "Firms bidding on donor-funded and multilateral tenders",
    sections: [
      {
        heading: "What's inside",
        content:
          "Response structures for multilateral and donor-funded procurement — the technical and financial proposal formats, eligibility and integrity declarations, and methodology sections these tenders require.",
        items: ["Technical proposal format", "Financial proposal format", "Eligibility & integrity declarations", "Methodology section"],
      },
    ],
    outcomes: ["A donor-compliant tender response", "Correct technical/financial split", "Eligibility documented"],
    sample: "Multilateral Tender\n1. Technical Proposal (methodology)\n2. Key Experts & CVs\n3. Financial Proposal\n4. Eligibility Declarations",
    faqs: [{ question: "Which donors?", answer: "World Bank, UN agencies, and common bilateral-donor formats; always confirm against the specific tender dossier." }, NO_GUARANTEE],
  },
  {
    slug: "international-v2",
    code: "AA",
    name: "Global Procurement & Localization Kits",
    category: "International",
    count: 1_500,
    blurb: "Cross-border procurement response and localization templates for EU, UK, Canada, and Australia public tenders.",
    whoFor: "Firms expanding into allied-nation public procurement",
    sections: [
      {
        heading: "What's inside",
        content:
          "Response structures and localization guidance for allied-nation public procurement — EU/UK/Canada/Australia tender formats, the selection-and-award criteria they use, and the localization each system expects.",
        items: ["Tender response outline (by system)", "Selection/award criteria map", "Localization guidance"],
      },
    ],
    outcomes: ["A system-matched tender response", "Criteria-aligned structure", "Localization handled up front"],
    sample: "EU Tender Response\n1. Selection Criteria (ESPD)\n2. Technical / Quality Response\n3. Price\n4. Award-Criteria Crosswalk",
    faqs: [{ question: "Which systems?", answer: "EU (TED/ESPD), UK, Canada, and Australia public-procurement formats; confirm against the specific contract notice." }, NO_GUARANTEE],
  },
];

export function getAllCatalogSlugs(): string[] {
  return catalogFamilies.map((f) => f.slug);
}

export function getCatalogFamily(slug: string): CatalogFamily | undefined {
  return catalogFamilies.find((f) => f.slug === slug);
}

/** Families whose pages are strong enough to index (the curated originals). */
export const INDEXED_FAMILY_SLUGS: string[] = [
  "federal-proposals", "grant-templates", "sbir-sttr", "capability-statements",
  "past-performance", "contract-vehicles", "gsa-schedule", "cost-price-volume",
  "compliance-deep-dives", "cmmc-cybersecurity", "teaming-agreements",
  "sources-sought", "oral-presentations", "proposal-packs", "post-award-management",
  "sb-certifications", "state-local", "commercial-rfp",
];
