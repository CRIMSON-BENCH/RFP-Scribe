export interface Service {
  slug: string;
  name: string;
  category: string;
  title: string;
  metaDescription: string;
  description: string;
  price: string;
  priceType: "one-time" | "subscription" | "per-use" | "commission";
  howItWorks: string[];
  benefits: string[];
  includedIn: string[];
  cta: string;
  ctaHref: string;
}

export const services: Service[] = [
  // ═══════════════════════════════════════════════════════════════════════════
  // AI-POWERED DOCUMENTS
  // ═══════════════════════════════════════════════════════════════════════════
  {
    slug: "past-performance-writer",
    name: "Past Performance Narrative Writer",
    category: "ai-documents",
    title: "AI Past Performance Writer — CPARS-Ready Narratives | RFP Scribe",
    metaDescription: "Generate CPARS-ready past performance narratives from bullet points. AI writes compliant past performance sections that match evaluation criteria in minutes.",
    description: "Turn rough bullet points and contract details into polished, CPARS-ready past performance narratives that evaluators actually want to read. AI maps your experience to the RFP's evaluation criteria and writes narratives that demonstrate relevance, not just recite history.",
    price: "$5 each",
    priceType: "per-use",
    howItWorks: [
      "Enter your contract details: agency, contract number, value, period of performance, and scope of work.",
      "Add bullet points describing your key accomplishments, metrics, and outcomes.",
      "Select the evaluation criteria from the target RFP so the narrative emphasizes the most relevant experience.",
      "AI generates a polished narrative with quantified results, structured to match standard past performance volume formats."
    ],
    benefits: [
      "Save 2-3 hours per narrative compared to writing from scratch or adapting old proposals.",
      "Get narratives structured to match LPTA and best-value evaluation criteria automatically.",
      "Include quantified metrics and outcomes that evaluators use to differentiate between competitors.",
      "Maintain consistent formatting across all past performance entries in your proposal."
    ],
    includedIn: ["agency"],
    cta: "Generate a narrative — $5",
    ctaHref: "/signup",
  },
  {
    slug: "capability-statement-generator",
    name: "Capability Statement Generator",
    category: "ai-documents",
    title: "AI Capability Statement Generator — Professional PDF | RFP Scribe",
    metaDescription: "Create a professional one-page capability statement for government contracting. AI generates formatted PDFs with your CAGE, UEI, NAICS codes, and past performance.",
    description: "Generate a professional, one-page capability statement that meets federal agency expectations. AI formats your company details, core competencies, certifications, and past performance into a polished PDF ready for industry days, agency meetings, and sub-teaming introductions.",
    price: "$10 each",
    priceType: "per-use",
    howItWorks: [
      "Enter your company basics: name, CAGE code, UEI, DUNS, NAICS codes, and socioeconomic certifications.",
      "Add core competencies, differentiators, and up to five past performance highlights with metrics.",
      "Choose a professional template designed for the federal audience — clean, data-dense, and scannable.",
      "Download your finished capability statement as a high-resolution PDF or share via a branded link."
    ],
    benefits: [
      "Get agency-standard formatting without hiring a graphic designer or wrestling with layout software.",
      "Include all required data points that Contracting Officers and Small Business Specialists expect.",
      "Update and customize per agency or opportunity in minutes instead of hours.",
      "Present a polished, professional image that signals you are a serious, organized contractor."
    ],
    includedIn: ["agency"],
    cta: "Generate a cap statement — $10",
    ctaHref: "/signup",
  },
  {
    slug: "rfp-plain-english-summary",
    name: "RFP Plain-English Summary",
    category: "ai-documents",
    title: "RFP Plain-English Summary — Translate Dense RFPs | RFP Scribe",
    metaDescription: "Upload a 200-page RFP and get a 2-page plain-English summary with requirements, deadlines, evaluation criteria, and red flags.",
    description: "Upload any federal RFP — 50 pages or 500 — and get a concise, plain-English summary that tells your team exactly what the government wants, when they want it, and how they will score it. Stop spending days decoding solicitation language.",
    price: "$3 per RFP",
    priceType: "per-use",
    howItWorks: [
      "Upload the full RFP document in PDF or Word format, or paste the solicitation number to pull from SAM.gov.",
      "AI reads the entire document and identifies requirements, evaluation criteria, submission instructions, and deadlines.",
      "Receive a structured 2-page summary with sections for scope, requirements checklist, evaluation factors, and red flags.",
      "Share the summary with your capture team so everyone starts from the same understanding of what is being asked."
    ],
    benefits: [
      "Compress days of RFP analysis into minutes so your team can start writing immediately.",
      "Catch hidden requirements, unusual evaluation criteria, and potential disqualification traps early.",
      "Give every team member a shared understanding of the opportunity without forcing them to read hundreds of pages.",
      "Make faster, more accurate bid/no-bid decisions by seeing the full picture before committing resources."
    ],
    includedIn: ["pro", "agency"],
    cta: "Summarize an RFP — $3",
    ctaHref: "/signup",
  },
  {
    slug: "pricing-volume-builder",
    name: "Pricing Volume Builder",
    category: "ai-documents",
    title: "Pricing Volume Builder — B-1/B-2 Tables & Labor Rates | RFP Scribe",
    metaDescription: "Generate compliant pricing volumes with B-1/B-2 tables, labor categories, and basis of estimate. AI builds price proposals that pass DCAA scrutiny.",
    description: "Generate compliant pricing volumes with properly formatted B-1 and B-2 tables, labor categories, loaded rates, and basis of estimate narratives. AI structures your price proposal to match the solicitation's pricing instructions and withstand audit scrutiny.",
    price: "$10 per volume",
    priceType: "per-use",
    howItWorks: [
      "Input labor categories, base rates, fringe, overhead, G&A, and fee percentages from your rate structure.",
      "Select the contract type (FFP, T&M, Cost-Plus) and the pricing template format specified in the RFP.",
      "AI generates formatted B-1 summary and B-2 detail tables with all required columns and calculations.",
      "Export as Excel or PDF with a basis of estimate narrative explaining your pricing methodology."
    ],
    benefits: [
      "Eliminate spreadsheet formatting errors that cause price proposals to be rejected as non-compliant.",
      "Automatically apply indirect rate calculations across all labor categories and periods of performance.",
      "Generate basis of estimate narratives that explain your pricing rationale to evaluators.",
      "Produce pricing volumes structured to pass DCAA adequacy reviews on first submission."
    ],
    includedIn: [],
    cta: "Build a pricing volume — $10",
    ctaHref: "/signup",
  },
  {
    slug: "oral-presentation-script",
    name: "Oral Presentation Script",
    category: "ai-documents",
    title: "Oral Presentation Script — From Proposal to Podium | RFP Scribe",
    metaDescription: "Convert your written proposal into a timed oral presentation with speaker notes, slide outlines, and Q&A prep.",
    description: "Convert your written proposal into a timed oral presentation with speaker notes, slide outlines, and anticipated Q&A. More agencies are using orals as a discriminator — AI structures your pitch to hit every evaluation factor within the time limit.",
    price: "$25 each",
    priceType: "per-use",
    howItWorks: [
      "Upload your completed proposal or paste the key sections you will present orally.",
      "Set the time limit and number of presenters as specified in the RFP oral presentation instructions.",
      "AI generates speaker scripts with timing marks, slide outlines with key data points, and transition cues.",
      "Get a Q&A prep sheet with the 20 most likely evaluator questions and recommended response frameworks."
    ],
    benefits: [
      "Ensure your oral presentation covers every evaluation factor within the government's time limit.",
      "Give presenters structured talking points instead of asking them to improvise from a written proposal.",
      "Prepare for evaluator questions with data-backed response frameworks drawn from your proposal.",
      "Coordinate multiple presenters with clear handoff points and timing cues to avoid running over."
    ],
    includedIn: [],
    cta: "Generate a script — $25",
    ctaHref: "/signup",
  },
  {
    slug: "qa-response-generator",
    name: "Q&A Response Generator",
    category: "ai-documents",
    title: "RFP Q&A Response Generator — Draft Amendment Answers | RFP Scribe",
    metaDescription: "Draft professional responses to RFP amendment questions and clarification requests. AI generates compliant answers that protect your competitive position.",
    description: "Draft professional responses to RFP amendment questions, clarification requests, and Exchanges with Industry. AI generates answers that are informative enough to satisfy the requirement while protecting your competitive strategy and proprietary approaches.",
    price: "$2 per response",
    priceType: "per-use",
    howItWorks: [
      "Paste the government's question or clarification request from the amendment or pre-solicitation notice.",
      "Provide context about your proposed approach and any constraints on what you can disclose publicly.",
      "AI drafts a response that addresses the question directly while protecting proprietary information.",
      "Review and submit — responses are formatted to match standard government Q&A submission requirements."
    ],
    benefits: [
      "Respond to amendment questions quickly without pulling senior staff away from proposal writing.",
      "Craft answers that are helpful without revealing competitive advantages to other bidders.",
      "Maintain consistent messaging across all Q&A responses throughout the solicitation process.",
      "Avoid common pitfalls like over-disclosing approach details or submitting non-responsive answers."
    ],
    includedIn: ["pro", "agency"],
    cta: "Draft a response — $2",
    ctaHref: "/signup",
  },
  {
    slug: "contract-modification-writer",
    name: "Contract Modification Writer",
    category: "ai-documents",
    title: "Contract Modification Writer — Mod Requests & REAs | RFP Scribe",
    metaDescription: "Generate contract modification requests, REAs, and change order justifications that follow FAR requirements.",
    description: "Generate contract modification requests, Requests for Equitable Adjustment (REAs), and change order justifications that follow FAR/DFARS requirements. Stop losing money on scope changes because your mod request was poorly documented or untimely.",
    price: "$10 each",
    priceType: "per-use",
    howItWorks: [
      "Select the modification type: bilateral mod, unilateral mod, REA, or change order request.",
      "Describe the scope change, cost impact, and schedule impact with supporting details.",
      "AI generates a compliant modification package with proper FAR citations, cost justification, and narrative.",
      "Export as a formatted document ready for submission to the Contracting Officer."
    ],
    benefits: [
      "Submit mod requests that follow the correct FAR procedures so they are processed instead of rejected.",
      "Document cost and schedule impacts with the level of detail COs need to approve modifications.",
      "Protect your profit margin by submitting timely, well-documented REAs for out-of-scope work.",
      "Maintain a professional paper trail that supports your position in any future disputes or claims."
    ],
    includedIn: [],
    cta: "Generate a mod request — $10",
    ctaHref: "/signup",
  },
  {
    slug: "resume-formatter",
    name: "Key Personnel Resume Formatter",
    category: "ai-documents",
    title: "Key Personnel Resume Formatter — Agency-Spec Resumes | RFP Scribe",
    metaDescription: "Reformat key personnel resumes to match agency-specific requirements including SF-330, Section H, and custom RFP formats.",
    description: "Reformat key personnel resumes to match the exact format specified in the RFP. Whether the solicitation requires SF-330 format, a custom Section H template, or specific page limits, AI restructures resumes to highlight relevant qualifications for this contract.",
    price: "$3 per resume",
    priceType: "per-use",
    howItWorks: [
      "Upload the candidate's existing resume in any format — PDF, Word, or plain text.",
      "Select the target format: SF-330 (A&E), standard government resume, or paste custom instructions from the RFP.",
      "AI restructures the resume to emphasize experience relevant to the solicitation's requirements and evaluation criteria.",
      "Download the formatted resume ready to insert directly into your proposal volume."
    ],
    benefits: [
      "Stop spending hours manually reformatting resumes for every proposal — AI handles the layout in minutes.",
      "Ensure every key personnel resume highlights experience that maps to the RFP's evaluation criteria.",
      "Meet page limits and formatting requirements that cause non-compliance rejections when violated.",
      "Maintain consistent formatting across all resumes in your proposal for a professional presentation."
    ],
    includedIn: ["agency"],
    cta: "Format a resume — $3",
    ctaHref: "/signup",
  },
  {
    slug: "cost-volume-calculator",
    name: "Cost Volume Calculator",
    category: "ai-documents",
    title: "Cost Volume Calculator — Wrap Rates & Indirect Costs | RFP Scribe",
    metaDescription: "Calculate wrap rates, indirect rates, and fully-loaded labor costs for government proposals. Generate DCAA-compliant cost volumes.",
    description: "Calculate wrap rates, indirect rates, and fully-loaded labor costs for government contract proposals. Input your direct rates and indirect cost pools, and get a complete cost build-up that follows DCAA-compliant methodologies.",
    price: "$15 per volume",
    priceType: "per-use",
    howItWorks: [
      "Enter your direct labor rates by category, fringe benefit rate, overhead pool, G&A rate, and fee percentage.",
      "Specify the contract type and period of performance including option years and escalation factors.",
      "AI calculates fully-loaded rates, total estimated cost, and generates supporting rate calculation worksheets.",
      "Export a complete cost volume with rate tables, supporting schedules, and basis of estimate documentation."
    ],
    benefits: [
      "Eliminate calculation errors in indirect rate application that lead to underpriced or overpriced bids.",
      "Generate cost volumes that match your forward pricing rate agreement and withstand DCAA adequacy reviews.",
      "Model different pricing scenarios quickly to find the competitive sweet spot for each opportunity.",
      "Produce professional cost documentation that gives evaluators confidence in your pricing methodology."
    ],
    includedIn: [],
    cta: "Calculate costs — $15",
    ctaHref: "/signup",
  },
  {
    slug: "technical-volume-outline",
    name: "Technical Volume Outline Generator",
    category: "ai-documents",
    title: "Technical Volume Outline Generator — RFP-Mapped Outlines | RFP Scribe",
    metaDescription: "AI reads your RFP and generates a section-by-section technical volume outline with page allocations, compliance mapping, and writer assignments.",
    description: "Upload an RFP and get a detailed technical volume outline mapped to every evaluation factor, with recommended page allocations, section themes, and compliance cross-references. Give your writers a clear roadmap before they type a single word.",
    price: "$5 each",
    priceType: "per-use",
    howItWorks: [
      "Upload the RFP or paste the Statement of Work and Section M evaluation criteria.",
      "AI identifies every evaluation factor, subfactor, and stated requirement that must be addressed.",
      "Receive a structured outline with section headings, page allocations based on factor weights, and key themes.",
      "Each section includes compliance mapping showing exactly which RFP requirements it addresses."
    ],
    benefits: [
      "Start every proposal with a clear, RFP-mapped outline instead of a blank page.",
      "Allocate pages proportionally to evaluation factor weights so you invest effort where it scores highest.",
      "Ensure 100% compliance coverage by mapping every requirement to a specific section before writing begins.",
      "Accelerate proposal kickoff by giving writers detailed section assignments with clear expectations."
    ],
    includedIn: ["pro", "agency"],
    cta: "Generate an outline — $5",
    ctaHref: "/signup",
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // INTELLIGENCE & ANALYTICS
  // ═══════════════════════════════════════════════════════════════════════════
  {
    slug: "incumbent-tracker",
    name: "Incumbent Tracker",
    category: "intelligence",
    title: "Incumbent Tracker — Monitor Contract Holders & Recompetes | RFP Scribe",
    metaDescription: "Track current contract holders and recompete dates using FPDS data. Know who you are displacing and when contracts are up for rebid.",
    description: "Track who holds the contracts you want and exactly when they recompete. AI monitors FPDS data to alert you when incumbents' contracts are approaching end dates, giving you months of lead time to position before the solicitation drops.",
    price: "$29/mo",
    priceType: "subscription",
    howItWorks: [
      "Search by agency, NAICS code, or keyword to find active contracts in your target market.",
      "Add contracts to your watch list with the incumbent name, contract value, and period of performance.",
      "AI monitors FPDS for contract modifications, extensions, and approaching end dates.",
      "Receive alerts 12, 6, and 3 months before recompete dates so you can start capture activities early."
    ],
    benefits: [
      "Stop being surprised by recompetes — know exactly when target contracts will be rebid.",
      "Research incumbents before the solicitation drops so you can differentiate your approach.",
      "Time your capture activities to coincide with the government's acquisition planning cycle.",
      "Build a pipeline of upcoming opportunities based on real contract expiration data, not guesses."
    ],
    includedIn: ["agency"],
    cta: "Start tracking — $29/mo",
    ctaHref: "/signup",
  },
  {
    slug: "solicitation-monitor",
    name: "Solicitation Monitor",
    category: "intelligence",
    title: "Solicitation Monitor — Track Amendments & Q&A | RFP Scribe",
    metaDescription: "Monitor active solicitations for amendments, Q&A postings, due date changes, and cancellations. Never miss a critical update on an RFP you are bidding.",
    description: "Monitor every active solicitation you are bidding on for amendments, Q&A postings, due date extensions, and cancellations. AI watches SAM.gov so your team never misses a critical update that could change your proposal strategy or deadline.",
    price: "$12/mo",
    priceType: "subscription",
    howItWorks: [
      "Add solicitation numbers for the RFPs you are actively pursuing or watching.",
      "AI monitors SAM.gov for any changes: amendments, Q&A postings, due date shifts, and cancellations.",
      "Receive instant alerts when changes are detected, with a summary of what changed and what it means.",
      "View a timeline of all changes for each solicitation so you can see the full history of modifications."
    ],
    benefits: [
      "Never miss an amendment that changes requirements, evaluation criteria, or submission deadlines.",
      "React quickly to Q&A postings that may reveal the government's priorities or correct misunderstandings.",
      "Avoid submitting proposals based on outdated solicitation versions that lead to automatic rejection.",
      "Save hours of manually checking SAM.gov for updates across multiple active bids."
    ],
    includedIn: ["pro", "agency"],
    cta: "Start monitoring — $12/mo",
    ctaHref: "/signup",
  },
  {
    slug: "competitive-intelligence",
    name: "Competitive Intelligence Reports",
    category: "intelligence",
    title: "Competitive Intelligence Reports — Know Your Competition | RFP Scribe",
    metaDescription: "See who bids on contracts like yours, their win rates, and pricing patterns. AI analyzes FPDS award data to map your competitive landscape.",
    description: "See who else is bidding on contracts in your space, what they win, and how they price. AI analyzes FPDS award data, USASpending records, and SAM.gov registrations to give you a clear picture of your competitive landscape.",
    price: "$20 per report",
    priceType: "per-use",
    howItWorks: [
      "Specify your target market by NAICS code, agency, contract size range, and geographic area.",
      "AI analyzes FPDS award data to identify companies that consistently win in your space.",
      "Receive a report showing competitor names, contract values, win frequency, and common teaming arrangements.",
      "See pricing benchmarks based on historical awards to inform your price-to-win strategy."
    ],
    benefits: [
      "Know exactly who you are competing against before you decide to bid.",
      "Identify potential teaming partners based on complementary past performance and capabilities.",
      "Understand pricing norms in your market so you can bid competitively without leaving money on the table.",
      "Make data-driven bid/no-bid decisions based on the actual competitive landscape, not assumptions."
    ],
    includedIn: [],
    cta: "Get a report — $20",
    ctaHref: "/signup",
  },
  {
    slug: "procurement-calendar",
    name: "Annual Procurement Calendar",
    category: "intelligence",
    title: "Agency Procurement Calendar — Forecast When RFPs Drop | RFP Scribe",
    metaDescription: "See forecasted procurement timelines by agency. Know when solicitations will drop based on historical patterns and agency forecast data.",
    description: "See when agencies plan to release solicitations based on their published forecasts and historical procurement patterns. Stop reacting to RFPs and start positioning months in advance.",
    price: "$29/year",
    priceType: "subscription",
    howItWorks: [
      "Select the agencies and NAICS codes you want to track for upcoming procurements.",
      "AI aggregates data from agency forecast pages, SAM.gov pre-solicitation notices, and historical patterns.",
      "View a calendar showing expected solicitation dates, estimated values, and contract types by agency.",
      "Receive quarterly updates as agencies publish new forecasts and modify their acquisition plans."
    ],
    benefits: [
      "Plan your capture calendar around real agency timelines instead of reacting when RFPs appear.",
      "Allocate proposal resources in advance by seeing when multiple opportunities will hit simultaneously.",
      "Start relationship-building and market research months before the solicitation is released.",
      "Identify patterns in agency buying cycles that help you predict when future opportunities will drop."
    ],
    includedIn: ["agency"],
    cta: "Get the calendar — $29/year",
    ctaHref: "/signup",
  },
  {
    slug: "win-loss-analysis",
    name: "Win/Loss Analysis Report",
    category: "intelligence",
    title: "Win/Loss Analysis — Understand Why You Won or Lost | RFP Scribe",
    metaDescription: "AI analyzes your debrief notes and proposal to explain why you won or lost a federal contract. Get actionable insights to improve your next bid.",
    description: "Upload your debrief notes and the proposal you submitted, and AI identifies exactly what worked and what did not. Get specific, actionable insights you can apply to your next bid to systematically improve your win rate.",
    price: "$15 per report",
    priceType: "per-use",
    howItWorks: [
      "Upload your debrief letter or notes from the Contracting Officer's feedback.",
      "Upload or paste the proposal you submitted so AI can cross-reference feedback against your actual content.",
      "AI analyzes the gap between what evaluators said and what your proposal delivered, section by section.",
      "Receive a report with specific strengths to repeat, weaknesses to fix, and patterns across your bid history."
    ],
    benefits: [
      "Turn every loss into a learning opportunity with structured, actionable feedback analysis.",
      "Identify recurring weaknesses across proposals that are systematically lowering your scores.",
      "Understand what evaluators actually valued so you can emphasize those elements in future proposals.",
      "Build institutional knowledge of lessons learned that makes every proposal better than the last."
    ],
    includedIn: [],
    cta: "Analyze a bid — $15",
    ctaHref: "/signup",
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // EVALUATION & SCORING
  // ═══════════════════════════════════════════════════════════════════════════
  {
    slug: "source-selection-simulator",
    name: "Source Selection Simulator",
    category: "evaluation",
    title: "Source Selection Simulator — Test Your Proposal Score | RFP Scribe",
    metaDescription: "Simulate how federal evaluators would score your proposal against stated evaluation criteria. Get red/yellow/green ratings by section before you submit.",
    description: "Simulate how federal evaluators would score your proposal before you submit it. AI applies the RFP's stated evaluation criteria to your draft and rates each section — the same methodology Source Selection Evaluation Boards use.",
    price: "$8 per simulation",
    priceType: "per-use",
    howItWorks: [
      "Upload your draft proposal and the RFP's Section M evaluation criteria and factor weights.",
      "AI evaluates each section against the stated criteria using the government's adjectival rating methodology.",
      "Receive section-by-section ratings (Outstanding/Good/Acceptable/Marginal/Unacceptable) with justifications.",
      "Get targeted recommendations showing exactly what to strengthen to move each section up one rating level."
    ],
    benefits: [
      "Catch weak sections before evaluators do — fix issues during your review cycle, not after award.",
      "Prioritize revision effort on sections with the highest evaluation weight and lowest current score.",
      "Give your review team a structured framework for providing feedback instead of subjective opinions.",
      "Increase your confidence in the final submission by knowing where you stand against the stated criteria."
    ],
    includedIn: [],
    cta: "Simulate a score — $8",
    ctaHref: "/signup",
  },
  {
    slug: "compliance-readability-scan",
    name: "Compliance & Readability Scan",
    category: "evaluation",
    title: "Compliance & Readability Scan — Check Before You Submit | RFP Scribe",
    metaDescription: "Scan your proposal for compliance gaps, readability issues, and common disqualification triggers before submission.",
    description: "Scan your proposal for compliance gaps, readability problems, and common disqualification triggers in one pass. AI checks every requirement against your content and flags sections that are missing, weak, or hard to read.",
    price: "$2 per scan",
    priceType: "per-use",
    howItWorks: [
      "Upload your draft proposal and the RFP requirements or compliance matrix.",
      "AI cross-references every stated requirement against your proposal content to verify coverage.",
      "Receive readability scores by section: Flesch-Kincaid grade level, passive voice percentage, and sentence complexity.",
      "Get a prioritized fix list showing compliance gaps, readability issues, and unsupported claims."
    ],
    benefits: [
      "Catch missing requirements before submission — the number one cause of proposals scoring Unacceptable.",
      "Improve evaluator comprehension by reducing reading grade level and eliminating jargon-heavy passages.",
      "Identify unsupported claims and superlatives that weaken your credibility with experienced evaluators.",
      "Run a final pre-submission check that takes 2 minutes instead of a full manual compliance review."
    ],
    includedIn: ["pro", "agency"],
    cta: "Scan your proposal — $2",
    ctaHref: "/signup",
  },
  {
    slug: "price-to-win-estimator",
    name: "Price-to-Win Estimator",
    category: "evaluation",
    title: "Price-to-Win Estimator — Competitive Price Analysis | RFP Scribe",
    metaDescription: "Estimate the competitive price range for federal contracts using historical FPDS award data. Price your bid to win.",
    description: "Estimate the competitive price range for any federal contract using historical FPDS award data. AI analyzes what the government has paid for similar work so you can price to win without leaving money on the table.",
    price: "$12 per estimate",
    priceType: "per-use",
    howItWorks: [
      "Enter the contract details: NAICS code, agency, scope of work description, and estimated value.",
      "AI searches FPDS for similar awards by NAICS, agency, contract type, and dollar range over the past 5 years.",
      "Receive a price range analysis showing the 25th, 50th, and 75th percentile of historical award values.",
      "Get a recommended price target with supporting rationale based on your competitive position."
    ],
    benefits: [
      "Stop guessing at competitive pricing — base your bid on actual award data for similar contracts.",
      "Avoid leaving money on the table by understanding the range the government has historically paid.",
      "Justify your pricing strategy to leadership with data-backed analysis, not gut feelings.",
      "Adjust your approach for LPTA vs. best-value evaluations based on historical pricing patterns."
    ],
    includedIn: [],
    cta: "Get an estimate — $12",
    ctaHref: "/signup",
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // TEAM & COLLABORATION
  // ═══════════════════════════════════════════════════════════════════════════
  {
    slug: "team-seats",
    name: "Additional Team Seats",
    category: "team",
    title: "Team Seats — Add Writers, Reviewers & BD Staff | RFP Scribe",
    metaDescription: "Add BD managers, proposal writers, and reviewers to your RFP Scribe account with role-based permissions and shared Company Brains.",
    description: "Add BD managers, proposal writers, subject-matter experts, and reviewers to your account. Each team member gets their own login with role-based permissions, access to shared Company Brains, and real-time collaboration.",
    price: "$15/seat/mo",
    priceType: "subscription",
    howItWorks: [
      "Invite team members by email — they get their own login and can start working immediately.",
      "Assign roles: Admin (full access), Writer (create and edit proposals), or Reviewer (comment and score only).",
      "Share Company Brains across the team so everyone writes from the same corporate narrative.",
      "Track who is working on which proposals with activity logs and assignment dashboards."
    ],
    benefits: [
      "Stop sharing a single login — give every team member their own credentials with appropriate permissions.",
      "Ensure consistent proposals by letting every writer access the same Company Brain and boilerplate.",
      "Track contributions and workload across your proposal team with built-in activity reporting.",
      "Scale your proposal operation without the overhead of managing a separate collaboration tool."
    ],
    includedIn: [],
    cta: "Add a seat — $15/mo",
    ctaHref: "/signup",
  },
  {
    slug: "priority-processing",
    name: "Priority Processing",
    category: "team",
    title: "Priority Processing — Skip the Queue | RFP Scribe",
    metaDescription: "Skip the AI generation queue and get proposals and documents in under 2 minutes. Available per-use or as an unlimited monthly subscription.",
    description: "Skip the standard AI queue and get any document generated in under 2 minutes. When a deadline is approaching and every minute counts, priority processing ensures you are never waiting.",
    price: "$5 per use or $29/mo",
    priceType: "per-use",
    howItWorks: [
      "Toggle priority processing on for any AI generation — proposals, narratives, summaries, or any document type.",
      "Your request jumps to the front of the processing queue with dedicated compute resources.",
      "Receive your completed document in under 2 minutes regardless of current platform demand.",
      "Choose per-use ($5 each) for occasional urgency or unlimited ($29/mo) for regular tight deadlines."
    ],
    benefits: [
      "Meet tight proposal deadlines without waiting for standard queue processing times.",
      "Get faster iteration cycles when revising sections and needing AI regeneration quickly.",
      "Avoid the stress of watching a progress bar when a submission deadline is hours away.",
      "Guarantee fast turnaround during peak periods when many users are generating simultaneously."
    ],
    includedIn: ["agency"],
    cta: "Go priority — $5/use",
    ctaHref: "/signup",
  },
  {
    slug: "proposal-review-marketplace",
    name: "Proposal Review Marketplace",
    category: "team",
    title: "Proposal Review Marketplace — Expert Reviewers On Demand | RFP Scribe",
    metaDescription: "Connect with vetted proposal reviewers: former Contracting Officers, APMP-certified professionals, and subject-matter experts.",
    description: "Connect with vetted proposal reviewers — former Contracting Officers, APMP-certified professionals, and subject-matter experts. Submit your draft, get matched with a reviewer, and receive detailed feedback on compliance, persuasiveness, and win probability.",
    price: "20% commission",
    priceType: "commission",
    howItWorks: [
      "Submit your draft proposal with the RFP and any specific areas you want the reviewer to focus on.",
      "Browse available reviewers filtered by expertise, agency experience, NAICS codes, and past ratings.",
      "Select a reviewer and agree on scope — reviewers set their own rates based on proposal size and turnaround.",
      "Receive detailed, section-by-section feedback with specific recommendations for improvement."
    ],
    benefits: [
      "Get expert feedback from people who have been on the other side of the evaluation table.",
      "Access specialist reviewers for niche procurements where your team lacks subject-matter expertise.",
      "Improve proposal quality without the overhead of hiring full-time proposal managers or consultants.",
      "Choose from multiple reviewers based on their track record, availability, and rates."
    ],
    includedIn: [],
    cta: "Find a reviewer",
    ctaHref: "/signup",
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // KNOWLEDGE & TRAINING
  // ═══════════════════════════════════════════════════════════════════════════
  {
    slug: "govcon-masterclass",
    name: "GovCon Masterclass Library",
    category: "training",
    title: "GovCon Masterclass — Video Courses for Government Contractors | RFP Scribe",
    metaDescription: "Video courses on winning government contracts. From first-time bidders to agency-level pipeline management. Capture, proposal writing, pricing, and compliance.",
    description: "Video courses designed specifically for government contractors — from winning your first contract to managing an agency-level bid pipeline. Learn capture management, proposal writing, pricing strategy, and compliance from practitioners who have won billions in federal awards.",
    price: "$99–$299 per course",
    priceType: "one-time",
    howItWorks: [
      "Browse courses by skill level: Basics ($99), Advanced ($199), or Expert ($299).",
      "Each course includes video lessons, downloadable templates, exercises, and a final assessment.",
      "Complete courses at your own pace with lifetime access to all materials and future updates.",
      "Earn completion certificates to showcase on LinkedIn and in your capability statements."
    ],
    benefits: [
      "Learn from practitioners who have managed capture pipelines worth billions in federal awards.",
      "Get immediately actionable templates and frameworks you can use on your next bid.",
      "Train your entire BD team on the same methodology for consistent proposal quality.",
      "Access up-to-date content that reflects current FAR requirements and market trends."
    ],
    includedIn: [],
    cta: "Browse courses",
    ctaHref: "/signup",
  },
  {
    slug: "live-webinars",
    name: "Live Webinar Series",
    category: "training",
    title: "Live GovCon Webinars — Monthly Expert Sessions | RFP Scribe",
    metaDescription: "Monthly live webinars with GovCon experts. Q&A sessions on capture management, proposal writing, compliance, and winning strategies.",
    description: "Monthly live webinar sessions with government contracting experts covering capture management, proposal strategy, compliance updates, and winning techniques. Ask questions, get real-time feedback, and learn from the GovCon community.",
    price: "$19/mo",
    priceType: "subscription",
    howItWorks: [
      "Subscribe for $19/mo and get access to all live sessions plus the full archive of past webinars.",
      "Each month features a different topic with a practitioner who has deep expertise in that area.",
      "Attend live for interactive Q&A, or watch the recording on your schedule within 24 hours.",
      "Submit questions in advance so the presenter can address your specific challenges during the session."
    ],
    benefits: [
      "Stay current on FAR/DFARS changes, agency trends, and evolving best practices.",
      "Get specific answers to your questions from experts who have sat on both sides of the evaluation table.",
      "Learn from the challenges and successes of other contractors in the live Q&A discussion.",
      "Build your professional network within the GovCon community through monthly engagement."
    ],
    includedIn: ["agency"],
    cta: "Join webinars — $19/mo",
    ctaHref: "/signup",
  },
  {
    slug: "proposal-writing-certification",
    name: "Proposal Writing Certification",
    category: "training",
    title: "Proposal Writing Certification — Earn Your GovCon Badge | RFP Scribe",
    metaDescription: "Complete the RFP Scribe proposal writing certification and earn a badge for LinkedIn and capability statements.",
    description: "Complete a structured learning track covering proposal strategy, compliance, pricing, and volume development, then pass the final assessment to earn your RFP Scribe Certified Proposal Writer badge for LinkedIn and capability statements.",
    price: "$199",
    priceType: "one-time",
    howItWorks: [
      "Enroll in the certification track which includes all Basics and Advanced course materials.",
      "Complete the structured curriculum covering compliance, technical writing, pricing, and review processes.",
      "Pass the final assessment with scenario-based questions drawn from real government solicitations.",
      "Receive your digital badge and certificate to display on LinkedIn, your resume, and marketing materials."
    ],
    benefits: [
      "Demonstrate verified proposal writing expertise to clients, employers, and teaming partners.",
      "Stand out in a crowded market of BD consultants and proposal writers with a recognized credential.",
      "Deepen your skills with a structured curriculum that covers the full proposal lifecycle.",
      "Add a credibility signal to your capability statements that differentiates your team."
    ],
    includedIn: [],
    cta: "Get certified — $199",
    ctaHref: "/signup",
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // PREMIUM DATA & CONTENT
  // ═══════════════════════════════════════════════════════════════════════════
  {
    slug: "boilerplate-library",
    name: "Proposal Boilerplate Library",
    category: "premium-data",
    title: "Proposal Boilerplate Library — 500+ Reusable Sections | RFP Scribe",
    metaDescription: "Access 500+ curated, reusable proposal sections organized by NAICS code. Management approaches, quality control plans, transition plans, and more.",
    description: "Access 500+ curated, reusable proposal sections organized by NAICS code and section type. Management approaches, quality control plans, transition plans, and more — professionally written boilerplate you customize for each bid.",
    price: "$9/mo",
    priceType: "subscription",
    howItWorks: [
      "Subscribe and browse the library by NAICS code, section type, or keyword search.",
      "Preview any section and see metadata including word count, reading level, and applicable agencies.",
      "Copy sections directly into your proposal workspace and customize them for your specific opportunity.",
      "New boilerplate is added monthly based on trending solicitation types and user requests."
    ],
    benefits: [
      "Stop writing management approaches and quality plans from scratch for every proposal.",
      "Start with professionally written content that you customize instead of staring at a blank page.",
      "Maintain a higher baseline quality across all proposals by building on proven language.",
      "Save days of writing time per proposal by assembling from curated sections."
    ],
    includedIn: ["pro", "agency"],
    cta: "Access the library — $9/mo",
    ctaHref: "/signup",
  },
  {
    slug: "evaluation-criteria-database",
    name: "Evaluation Criteria Database",
    category: "premium-data",
    title: "Evaluation Criteria Database — How Agencies Actually Score | RFP Scribe",
    metaDescription: "See how each federal agency weights evaluation criteria based on historical debrief data. Know what evaluators prioritize before you write.",
    description: "See how each federal agency actually weights evaluation factors based on patterns from historical solicitations and debrief data. Know whether an agency values past performance over technical approach before you allocate your writing resources.",
    price: "$19/mo",
    priceType: "subscription",
    howItWorks: [
      "Search by agency, NAICS code, or contract type to find relevant evaluation patterns.",
      "See aggregated data on how agencies weight technical, management, past performance, and price factors.",
      "Review common evaluation language patterns, discriminators, and what agencies consider strengths vs. weaknesses.",
      "Get alerts when new data is available for agencies and NAICS codes in your target market."
    ],
    benefits: [
      "Allocate proposal pages and writing effort to match how the agency actually weights each factor.",
      "Understand what language and evidence types agencies consider to be strengths.",
      "Stop guessing whether past performance or technical approach matters more for a given agency.",
      "Make smarter proposal strategy decisions based on data from hundreds of historical evaluations."
    ],
    includedIn: ["agency"],
    cta: "Access the database — $19/mo",
    ctaHref: "/signup",
  },
  {
    slug: "wage-determination-lookup",
    name: "Wage Determination Auto-Lookup",
    category: "premium-data",
    title: "Wage Determination Lookup — SCA & Davis-Bacon Rates | RFP Scribe",
    metaDescription: "Auto-pull Service Contract Act and Davis-Bacon wage determinations by location and labor category for your cost proposals.",
    description: "Auto-pull current Service Contract Act (SCA) and Davis-Bacon wage determinations by location and labor category. Get the current determination for your contract location in seconds and import directly into your cost volume.",
    price: "$7/mo",
    priceType: "subscription",
    howItWorks: [
      "Enter the contract location (state, county, or MSA) and the labor categories required by the solicitation.",
      "AI pulls the current wage determination from the DOL database including base rate, H&W, and vacation/holiday.",
      "See the applicable SCA or Davis-Bacon rates organized by labor category with the wage determination number.",
      "Export rates directly into your cost volume spreadsheet or pricing volume builder."
    ],
    benefits: [
      "Stop manually searching sam.gov and the DOL website for the correct wage determination.",
      "Ensure you are using the most current rates — outdated determinations can result in non-compliance.",
      "Import rates directly into your pricing tools to eliminate manual entry errors.",
      "Quickly compare rates across different performance locations when pricing multi-site contracts."
    ],
    includedIn: ["agency"],
    cta: "Look up rates — $7/mo",
    ctaHref: "/signup",
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // ENTERPRISE & B2B
  // ═══════════════════════════════════════════════════════════════════════════
  {
    slug: "white-label-platform",
    name: "White-Label Platform",
    category: "enterprise",
    title: "White-Label RFP Platform — Rebrand RFP Scribe | RFP Scribe",
    metaDescription: "Rebrand RFP Scribe as your own proposal tool. For PTACs, consultancies, and BD firms. Your logo, your domain, full AI capabilities included.",
    description: "Rebrand RFP Scribe as your own proposal writing platform with your logo, domain, and client management dashboard. Built for PTACs, GovCon consultancies, and BD firms who want to offer AI-powered proposal tools under their own brand.",
    price: "$499/mo",
    priceType: "subscription",
    howItWorks: [
      "Set up your branded instance with your logo, colors, domain, and welcome messaging.",
      "Create client accounts and manage them from your admin dashboard with usage tracking per client.",
      "All AI services are included — your clients get the full proposal generation and scoring platform.",
      "Get a dedicated account manager and quarterly business reviews to optimize your offering."
    ],
    benefits: [
      "Offer cutting-edge AI proposal tools to your clients without building the technology yourself.",
      "Generate recurring revenue by reselling the platform at your own price point.",
      "Differentiate your consultancy from competitors who still rely on manual proposal processes.",
      "Scale your practice without hiring proportionally — AI handles the heavy writing."
    ],
    includedIn: [],
    cta: "Launch your platform — $499/mo",
    ctaHref: "/signup",
  },
  {
    slug: "bulk-credit-packs",
    name: "Bulk Credit Packs",
    category: "enterprise",
    title: "Bulk Credit Packs — Volume Discounts on Drafts | RFP Scribe",
    metaDescription: "Buy proposal draft credits in bulk and save up to 50%. 50 drafts for $75, 100 for $125, 250 for $250. Credits never expire.",
    description: "Buy proposal draft credits in bulk and save up to 50% off the per-draft price. Credits never expire and can be shared across your entire team. For organizations that generate many proposals and want predictable, discounted pricing.",
    price: "From $75 for 50 drafts",
    priceType: "one-time",
    howItWorks: [
      "Choose your pack: 50 drafts ($75, 25% off), 100 drafts ($125, 37% off), or 250 drafts ($250, 50% off).",
      "Credits are added to your account immediately and shared across all team members.",
      "Use credits for any AI generation: full proposals, narratives, capability statements, or any document type.",
      "Track remaining credits in your dashboard — credits never expire and additional packs stack."
    ],
    benefits: [
      "Lock in per-draft savings of 25-50% compared to pay-as-you-go pricing.",
      "Simplify budgeting with a predictable, prepaid approach instead of variable monthly charges.",
      "Share credits across your entire team so everyone can generate without individual payment friction.",
      "Credits never expire, so there is no pressure to use them within a specific billing period."
    ],
    includedIn: [],
    cta: "Buy credits",
    ctaHref: "/signup",
  },
  {
    slug: "ptac-partnership",
    name: "PTAC/SBDC Partnership Program",
    category: "enterprise",
    title: "PTAC/SBDC Partnership — Institutional Licenses | RFP Scribe",
    metaDescription: "Institutional AI proposal licenses for PTACs and SBDCs. Unlimited drafts for your clients at $99/mo per center.",
    description: "Institutional licenses designed for Procurement Technical Assistance Centers and Small Business Development Centers. Give your counselors and clients access to AI-powered proposal tools at an institutional rate with a co-branded experience.",
    price: "$99/mo per center",
    priceType: "subscription",
    howItWorks: [
      "Sign up your center and configure the co-branded portal with your PTAC/SBDC logo and contact information.",
      "Create counselor accounts that can manage and assist multiple client businesses.",
      "Clients access the platform through your center's portal and get unlimited proposal drafts included.",
      "Counselors see a dashboard showing client activity, proposal status, and engagement metrics."
    ],
    benefits: [
      "Offer your clients the same AI proposal tools that large contractors use, at no cost to them.",
      "Track client engagement and proposal activity for your center's performance reporting.",
      "Differentiate your PTAC/SBDC from others by providing cutting-edge technology.",
      "Scale your impact beyond one-on-one sessions — clients can generate proposals on their own with AI."
    ],
    includedIn: [],
    cta: "Partner with us — $99/mo",
    ctaHref: "/signup",
  },
];

// ─── HELPERS ───────────────────────────────────────────────────────────────

export function getService(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}

export function getAllServiceSlugs(): string[] {
  return services.map((s) => s.slug);
}

export function getServicesByCategory(category: string): Service[] {
  return services.filter((s) => s.category === category);
}
