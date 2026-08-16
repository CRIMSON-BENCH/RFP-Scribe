export interface ToolPage {
  slug: string;
  name: string;
  title: string;
  metaDescription: string;
  description: string;
  howItWorks: string[];
  benefits: string[];
  cta: string;
  ctaHref: string;
  relatedGuides: string[];
}

export const toolPages: ToolPage[] = [
  // ─── SAM.GOV SEARCH ────────────────────────────────────────────────────
  {
    slug: "sam-gov-search",
    name: "SAM.gov Opportunity Search",
    title: "Free SAM.gov Search Tool | Find Government Contracts | RFP Scribe",
    metaDescription:
      "Search and filter active SAM.gov contract opportunities by keyword, NAICS code, set-aside type, agency, and location. Updated daily. No account required to browse.",
    description:
      "Search and filter active SAM.gov opportunities by keyword, NAICS code, set-aside type, agency, and location. Updated daily so you never miss a solicitation that matches your capabilities.",
    howItWorks: [
      "Enter keywords or NAICS codes that describe the work you perform.",
      "Apply filters for agency, set-aside type, place of performance, and response deadline.",
      "Review matching opportunities with key details including contract value, due date, and point of contact.",
      "Save searches and set up email alerts so new opportunities come to you automatically.",
    ],
    benefits: [
      "No SAM.gov account needed to browse and filter active opportunities.",
      "Filter by set-aside eligibility to see only contracts you can compete for.",
      "See match scores that indicate how well each opportunity aligns with your company profile.",
      "Save and track interesting opportunities in one dashboard instead of juggling browser tabs.",
    ],
    cta: "Start Searching Opportunities",
    ctaHref: "/tools/sam-gov-search",
    relatedGuides: [
      "how-to-win-your-first-government-contract",
      "understanding-sam-gov-complete-guide",
      "small-business-set-aside-programs-explained",
    ],
  },

  // ─── NAICS CODE FINDER ─────────────────────────────────────────────────
  {
    slug: "naics-code-finder",
    name: "NAICS Code Finder",
    title:
      "NAICS Code Lookup Tool | Find Your Industry Code | RFP Scribe",
    metaDescription:
      "Find the right NAICS codes for your business. Search by keyword or browse by category to identify codes that match your products and services, with size standards included.",
    description:
      "Find the right NAICS codes for your business. Search by keyword or browse by category to identify which codes match your products and services, and see the SBA size standard for each one.",
    howItWorks: [
      "Describe your business activities or the services you provide in plain language.",
      "Get ranked NAICS code suggestions sorted by relevance to your description.",
      "See the SBA size standard for each code so you know whether you qualify as a small business.",
      "Learn which federal agencies use each code most frequently to target your marketing efforts.",
    ],
    benefits: [
      "Ensure your SAM.gov registration lists the correct NAICS codes for maximum opportunity visibility.",
      "Discover adjacent NAICS codes you may qualify for that you had not previously considered.",
      "Understand small business size standards by revenue or employee count for each code.",
      "Improve your opportunity matching by aligning your profile with the codes agencies actually use.",
    ],
    cta: "Find Your NAICS Codes",
    ctaHref: "/tools/naics-code-finder",
    relatedGuides: [
      "how-to-calculate-your-naics-code",
      "understanding-sam-gov-complete-guide",
      "how-to-register-in-sam-gov",
    ],
  },

  // ─── MATCH SCORE CALCULATOR ─────────────────────────────────────────────
  {
    slug: "match-score-calculator",
    name: "RFP Match Score Calculator",
    title:
      "RFP Match Score Calculator | Evaluate Your Fit | RFP Scribe",
    metaDescription:
      "Paste an RFP or enter key requirements and get an instant score showing how well your company matches. Identify gaps before you invest time writing a proposal.",
    description:
      "Paste an RFP or enter key requirements and get an instant score showing how well your company matches. Identify capability gaps and strengths before you invest time and money writing a full proposal.",
    howItWorks: [
      "Paste the RFP text or manually enter the key requirements, certifications, and experience the solicitation demands.",
      "Input your company capabilities, certifications, past performance areas, and team qualifications.",
      "Get a match score from 0 to 100 that reflects how closely your profile fits the opportunity.",
      "See a detailed breakdown of specific gaps to address and strengths to emphasize in your proposal.",
    ],
    benefits: [
      "Stop wasting time and budget on proposals for opportunities where you have a low probability of winning.",
      "Identify capability gaps early enough to address them through teaming, hiring, or training.",
      "Prioritize your bid pipeline by comparing match scores across multiple opportunities.",
      "Make data-driven bid/no-bid decisions instead of relying on gut feelings or executive enthusiasm.",
    ],
    cta: "Calculate Your Match Score",
    ctaHref: "/tools/match-score-calculator",
    relatedGuides: [
      "the-bid-no-bid-decision-framework",
      "how-to-read-and-analyze-an-rfp",
      "how-to-win-your-first-government-contract",
    ],
  },

  // ─── COMPLIANCE MATRIX GENERATOR ────────────────────────────────────────
  {
    slug: "compliance-matrix-generator",
    name: "Compliance Matrix Generator",
    title:
      "Free Compliance Matrix Generator | RFP Compliance Tool | RFP Scribe",
    metaDescription:
      "Upload or paste an RFP and automatically extract every requirement into a structured compliance matrix. Ensure 100% compliance coverage and never miss a requirement.",
    description:
      "Upload or paste an RFP and automatically extract every stated requirement into a structured compliance matrix. Never miss a requirement again, and give your proposal team a clear roadmap from day one.",
    howItWorks: [
      "Paste the full RFP text or upload the solicitation document in PDF or Word format.",
      "AI analyzes the document and extracts all stated requirements, evaluation criteria, and submission instructions.",
      "Requirements are organized by section with original reference numbers, priority levels, and compliance status columns.",
      "Export the completed matrix as an Excel spreadsheet or Word document to share with your proposal team.",
    ],
    benefits: [
      "Save hours of manual requirement extraction that would otherwise delay your proposal kickoff.",
      "Ensure 100 percent compliance coverage so no requirement slips through the cracks during writing.",
      "Organize requirements by section, priority, and type so writers know exactly what to address.",
      "Share a single source of truth with your entire proposal team to keep everyone aligned.",
    ],
    cta: "Generate Your Compliance Matrix",
    ctaHref: "/tools/compliance-matrix-generator",
    relatedGuides: [
      "proposal-compliance-matrix-explained",
      "how-to-read-and-analyze-an-rfp",
      "how-to-write-a-technical-approach-section",
    ],
  },

  // ─── CAPABILITY STATEMENT BUILDER ───────────────────────────────────────
  {
    slug: "capability-statement-generator",
    name: "Capability Statement Builder",
    title:
      "Free Capability Statement Generator | Gov Con Tool | RFP Scribe",
    metaDescription:
      "Create a professional one-page capability statement for government contracting. Fill in your details and download a formatted PDF ready for agency meetings and industry days.",
    description:
      "Create a professional, one-page capability statement for government contracting. Fill in your company details, core competencies, and past performance, then download a formatted PDF that is ready for agency meetings and industry days.",
    howItWorks: [
      "Enter your company information, core competencies, and key differentiators using the guided form.",
      "Add past performance highlights, certifications, socioeconomic designations, and contract vehicle information.",
      "Choose from professional templates designed to meet the formatting expectations of federal agencies.",
      "Download your finished capability statement as a PDF or generate a shareable link for digital distribution.",
    ],
    benefits: [
      "Get professional formatting without hiring a graphic designer or struggling with page layout software.",
      "Use a government-standard layout that contracting officers and small business specialists expect to see.",
      "Update and customize your statement per agency or opportunity in minutes instead of hours.",
      "Include all required elements such as UEI, CAGE code, NAICS codes, and socioeconomic certifications.",
    ],
    cta: "Build Your Capability Statement",
    ctaHref: "/tools/capability-statement-generator",
    relatedGuides: [
      "building-a-capability-statement",
      "how-to-win-your-first-government-contract",
      "how-to-register-in-sam-gov",
    ],
  },

  // ─── PAST PERFORMANCE TRACKER ───────────────────────────────────────────
  {
    slug: "past-performance-tracker",
    name: "Past Performance Tracker",
    title:
      "Past Performance Tracker | Organize Contract History | RFP Scribe",
    metaDescription:
      "Organize your past performance records so they are ready when you need them for proposals. Track contracts, outcomes, references, and CPARS ratings in one place.",
    description:
      "Organize your past performance records so they are ready when you need them for proposals. Track contracts, outcomes, metrics, and references in one place so you never scramble to assemble past performance narratives at proposal time.",
    howItWorks: [
      "Add past and current contracts with key details including agency, contract number, value, and period of performance.",
      "Record performance outcomes, quantifiable metrics, and any CPARS ratings you have received.",
      "Tag each contract by NAICS code, service area, and agency so you can quickly filter by relevance.",
      "When a new RFP drops, search and filter your records to find the most relevant past performance examples.",
    ],
    benefits: [
      "Never scramble for past performance references when a proposal deadline is approaching.",
      "Match relevant experience to new RFPs automatically based on NAICS codes and service areas.",
      "Keep CPARS ratings, reference contact information, and contract details organized and up to date.",
      "Strengthen your proposals by quickly identifying the best past performance examples for each opportunity.",
    ],
    cta: "Start Tracking Past Performance",
    ctaHref: "/tools/past-performance-tracker",
    relatedGuides: [
      "how-to-use-past-performance-when-you-have-none",
      "key-personnel-resumes-that-win",
      "how-to-write-an-executive-summary-that-scores-high",
    ],
  },

  // ─── BID/NO-BID CALCULATOR ──────────────────────────────────────────────
  {
    slug: "bid-no-bid-calculator",
    name: "Bid/No-Bid Calculator",
    title:
      "Bid/No-Bid Decision Tool | Should You Bid? | RFP Scribe",
    metaDescription:
      "Make smarter bid decisions with a structured evaluation framework. Score opportunities across weighted criteria to focus your proposal resources on winnable contracts.",
    description:
      "Make smarter bid decisions with a structured evaluation framework. Score each opportunity across weighted criteria including competition, customer relationship, capability fit, pricing, and strategic value to focus your limited resources on contracts you can actually win.",
    howItWorks: [
      "Rate the opportunity across weighted criteria such as competitive landscape, customer relationship, technical capability, price competitiveness, and strategic value.",
      "Get a recommendation score with a clear rationale explaining why the opportunity is or is not worth pursuing.",
      "Compare multiple opportunities side by side to prioritize your bid pipeline when resources are limited.",
      "Document each bid/no-bid decision with supporting data for team alignment and future reference.",
    ],
    benefits: [
      "Reduce time and money spent developing proposals for low-probability opportunities.",
      "Align your capture team and leadership on bid decisions using objective criteria instead of opinions.",
      "Build a data-driven bid pipeline that improves your resource allocation over time.",
      "Improve your overall win rate by being selective about which opportunities you pursue.",
    ],
    cta: "Evaluate an Opportunity",
    ctaHref: "/tools/bid-no-bid-calculator",
    relatedGuides: [
      "the-bid-no-bid-decision-framework",
      "how-to-win-your-first-government-contract",
      "how-to-read-and-analyze-an-rfp",
    ],
  },

  // ─── PROPOSAL READABILITY SCORER ────────────────────────────────────────
  {
    slug: "proposal-readability-scorer",
    name: "Proposal Readability Scorer",
    title:
      "Proposal Readability Checker | Score Your Writing | RFP Scribe",
    metaDescription:
      "Paste your proposal text and get instant feedback on readability, clarity, and government writing best practices. Catch issues before you submit to evaluators.",
    description:
      "Paste your proposal text and get instant feedback on readability, clarity, and adherence to government writing best practices. Catch jargon overuse, passive voice, and overly complex sentences before evaluators see them.",
    howItWorks: [
      "Paste your full proposal text or an individual section such as the executive summary or technical approach.",
      "Get readability scores including Flesch-Kincaid grade level, average sentence length, and passive voice percentage.",
      "Receive specific, actionable suggestions for improving clarity, reducing jargon, and tightening your prose.",
      "Check for common government proposal writing issues like unsupported superlatives and vague claims.",
    ],
    benefits: [
      "Ensure evaluators can easily understand your proposal without re-reading dense or convoluted passages.",
      "Catch jargon overuse and excessive passive voice that weaken your writing's persuasiveness.",
      "Improve your scores with actionable, sentence-level suggestions you can implement immediately.",
      "Benchmark your writing quality against standards derived from winning federal proposals.",
    ],
    cta: "Score Your Proposal",
    ctaHref: "/tools/proposal-readability-scorer",
    relatedGuides: [
      "how-to-write-an-executive-summary-that-scores-high",
      "how-to-write-a-technical-approach-section",
      "writing-for-lpta-vs-best-value-evaluations",
    ],
  },

  // ─── RFP DEADLINE TRACKER ──────────────────────────────────────────────
  {
    slug: "rfp-deadline-tracker",
    name: "RFP Deadline Tracker",
    title:
      "RFP Deadline Tracker | Never Miss a Submission | RFP Scribe",
    metaDescription:
      "Track all your active RFP deadlines in one dashboard. Get reminders, manage your proposal calendar, and never miss a submission deadline again.",
    description:
      "Track all your active RFP deadlines in one dashboard. Set custom reminders, manage your proposal calendar, and coordinate your team so you never miss a submission deadline or scramble at the last minute.",
    howItWorks: [
      "Add each RFP you are pursuing with its response deadline, Q&A cutoff date, and any interim milestone dates.",
      "Set custom reminder schedules at intervals you choose, such as 14-day, 7-day, 3-day, and 24-hour alerts.",
      "View all deadlines in a calendar or sorted list view to visualize your upcoming proposal workload.",
      "Track submission status and team assignments so everyone knows who owns what and when it is due.",
    ],
    benefits: [
      "Never miss a submission deadline, which in federal contracting means automatic disqualification.",
      "Plan your proposal workload visually so you can see conflicts and resource crunches before they hit.",
      "Coordinate team efforts across multiple simultaneous bids without relying on spreadsheets or memory.",
      "Reduce last-minute scrambles by setting early reminders that keep your proposal on schedule.",
    ],
    cta: "Start Tracking Deadlines",
    ctaHref: "/tools/rfp-deadline-tracker",
    relatedGuides: [
      "how-to-read-and-analyze-an-rfp",
      "the-bid-no-bid-decision-framework",
      "how-to-win-your-first-government-contract",
    ],
  },

  // ─── WIN RATE CALCULATOR ────────────────────────────────────────────────
  {
    slug: "win-rate-calculator",
    name: "Win Rate Calculator",
    title:
      "Proposal Win Rate Calculator | Track Your Success | RFP Scribe",
    metaDescription:
      "Track your proposal submissions and wins to calculate your win rate. Benchmark against industry averages and identify patterns in your wins and losses.",
    description:
      "Track your proposal submissions and outcomes to calculate your win rate over any time period. Benchmark against government contracting industry averages and identify which contract types, agencies, and service areas produce your highest win rates.",
    howItWorks: [
      "Enter your proposal submissions with key details including agency, contract type, value, NAICS code, and outcome.",
      "Calculate your overall win rate and segment it by agency, contract size, service area, and time period.",
      "Compare your performance against industry benchmarks, where the government contracting average is approximately 30 percent.",
      "Identify patterns in your wins and losses to understand which market segments give you the strongest competitive position.",
    ],
    benefits: [
      "Understand your true competitive position with hard data instead of anecdotal impressions.",
      "Identify your strongest market segments so you can double down on areas where you win most often.",
      "Set realistic revenue forecasts based on your actual win rate and pipeline value.",
      "Track improvement over time to measure whether changes to your proposal process are producing results.",
    ],
    cta: "Calculate Your Win Rate",
    ctaHref: "/tools/win-rate-calculator",
    relatedGuides: [
      "the-bid-no-bid-decision-framework",
      "how-to-write-an-executive-summary-that-scores-high",
      "how-to-win-your-first-government-contract",
    ],
  },
];

// ─── HELPERS ───────────────────────────────────────────────────────────────

export function getToolPage(slug: string): ToolPage | undefined {
  return toolPages.find((t) => t.slug === slug);
}

export function getAllToolPageSlugs(): string[] {
  return toolPages.map((t) => t.slug);
}
