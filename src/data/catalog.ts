/**
 * Catalog product families (BUILD-SPEC §6.4). The full set is 260,970 ZIPs
 * already built on disk (V1 204K + V2 56K), pending the Vercel Blob upload — do
 * NOT rebuild them. These family pages are the §3.7 landing/browse layer; each
 * paid item downloads via a short-lived signed Blob URL after a Stripe
 * entitlement check (§3.5). The {appId}_{family}_{slug} Stripe scheme (§3.4) ties
 * each item to its product.
 */
export interface CatalogFamily {
  slug: string;
  code: string;
  name: string;
  category: string;
  count: number;
  blurb: string;
  whoFor: string;
  sections: { heading: string; content: string; items?: string[] }[];
  outcomes: string[];
  sample: string;
  faqs: { question: string; answer: string }[];
}

export const CATALOG_TOTAL = 260_970;

export const catalogFamilies: CatalogFamily[] = [
  {
    slug: "federal-proposals",
    code: "A",
    name: "Federal Proposal Templates",
    category: "Proposals",
    count: 117_600,
    blurb:
      "Agency- and NAICS-specific proposal templates across 28 agencies, 120 NAICS codes, 7 contract types, and 5 complexity tiers.",
    whoFor: "Small and mid-size businesses responding to federal solicitations",
    sections: [
      {
        heading: "What's inside",
        content:
          "Each template is built for a specific agency, NAICS code, and contract type, with the volume structure that agency expects and placeholders mapped to the typical Section L/M layout.",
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
          "28 agencies (DoD, HHS, DHS, DoE, NSF and more) × 120 NAICS codes × 7 contract types × 5 complexity tiers, so you start from the template closest to your exact pursuit instead of a generic shell.",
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
      { question: "Do they guarantee an award?", answer: "No. Templates are a starting structure; award decisions rest solely with the agency. RFPScribe guarantees no outcome." },
      { question: "How do I pick the right one?", answer: "Filter by agency, NAICS, and contract type; or let the AI drafter generate from your solicitation directly." },
    ],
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
    faqs: [
      { question: "What makes past performance score?", answer: "Relevance to this scope, not size. Pick the closest matches and connect each explicitly." },
    ],
  },
  {
    slug: "sbir-sttr",
    code: "D",
    name: "SBIR / STTR Templates",
    category: "Grants",
    count: 7_000,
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
    faqs: [{ question: "Which agencies?", answer: "NIH, NSF, DoD, DARPA and other SBIR/STTR participants, with agency-specific review-criteria cues." }],
  },
  {
    slug: "grant-templates",
    code: "E",
    name: "Grant Proposal Templates",
    category: "Grants",
    count: 7_000,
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
    faqs: [{ question: "Grants.gov ready?", answer: "Yes — structures map to common Grants.gov program rubrics; always confirm against the specific NOFO." }],
  },
  {
    slug: "contract-vehicles",
    code: "G",
    name: "Contract Vehicle Kits",
    category: "Capture",
    count: 8_250,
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
    faqs: [{ question: "Which vehicles?", answer: "Major GWACs/BPAs/IDIQs including GSA MAS, CIO-SP, SEWP, and OASIS-style vehicles." }],
  },
  {
    slug: "compliance-deep-dives",
    code: "H",
    name: "Compliance Deep-Dives",
    category: "Compliance",
    count: 3_000,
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
    faqs: [{ question: "Is this legal advice?", answer: "No. These are educational explainers. Consult the official FAR/DFARS and qualified counsel before relying on them." }],
  },
  {
    slug: "proposal-packs",
    code: "I",
    name: "Winning Proposal Packs",
    category: "Capture",
    count: 3_000,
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
    faqs: [{ question: "Are these industry-specific?", answer: "The frameworks are universal; tailor the proof points to your pursuit and agency." }],
  },
];

export function getAllCatalogSlugs(): string[] {
  return catalogFamilies.map((f) => f.slug);
}

export function getCatalogFamily(slug: string): CatalogFamily | undefined {
  return catalogFamilies.find((f) => f.slug === slug);
}
