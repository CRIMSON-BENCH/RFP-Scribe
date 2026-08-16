export interface FarClause {
  slug: string;
  number: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  category: string;
  summary: string;
  whenItApplies: string;
  keyRequirements: string[];
  proposalImpact: string;
  commonMistakes: string[];
  relatedClauses: string[]; // slugs
}

export const farClauses: FarClause[] = [
  // --- Competition ---
  {
    slug: "52-215-1",
    number: "52.215-1",
    title: "Instructions to Offerors — Competitive Acquisition",
    metaTitle: "FAR 52.215-1 Instructions to Offerors — RFP Scribe",
    metaDescription:
      "Plain-English guide to FAR 52.215-1 Instructions to Offerors: what it requires, how it affects your proposal, and common compliance mistakes.",
    category: "Competition",
    summary:
      "Sets the ground rules for how offerors must prepare and submit proposals in competitive negotiated procurements.",
    whenItApplies:
      "Included in virtually every competitive solicitation issued under FAR Part 15. If the RFP uses negotiated procedures, expect this clause.",
    keyRequirements: [
      "Submit proposals in the format, number of copies, and medium specified in the solicitation.",
      "Include all information required by Section L and any other solicitation instructions.",
      "Acknowledge all amendments to the solicitation before the closing date.",
      "Proposals must be received by the exact date and time stated in the solicitation.",
      "Late proposals are generally not considered unless specific exceptions apply.",
    ],
    proposalImpact:
      "This clause is the procedural backbone of your submission. Missing a format requirement, failing to acknowledge an amendment, or submitting late can disqualify your proposal before evaluators read a single word of your technical approach.",
    commonMistakes: [
      "Failing to acknowledge all solicitation amendments, which can make your proposal non-responsive.",
      "Submitting in the wrong format (e.g., sending hard copies when electronic submission is required).",
      "Missing the exact submission deadline, even by minutes.",
      "Ignoring page-limit or font-size instructions specified in the solicitation.",
    ],
    relatedClauses: ["52-215-2", "52-212-1", "52-204-7"],
  },
  {
    slug: "52-215-2",
    number: "52.215-2",
    title: "Audit and Records — Negotiation",
    metaTitle: "FAR 52.215-2 Audit and Records — RFP Scribe",
    metaDescription:
      "Understand FAR 52.215-2 Audit and Records: government audit rights, record retention, and what contractors must maintain for negotiated contracts.",
    category: "Competition",
    summary:
      "Gives the government the right to audit contractor records related to contract cost or pricing data.",
    whenItApplies:
      "Included in negotiated contracts when cost or pricing data is required, typically for contracts over the simplified acquisition threshold using cost-reimbursement or incentive-type arrangements.",
    keyRequirements: [
      "Maintain records that support costs incurred and billed under the contract.",
      "Make records available for government audit for three years after final payment.",
      "Provide access to contractor facilities and records for authorized government auditors.",
      "Flow down the clause to subcontracts when cost or pricing data is required.",
    ],
    proposalImpact:
      "Your cost proposal must be supported by verifiable records. Evaluators know this clause gives the government audit rights, so unrealistic or unsupported pricing raises immediate red flags during cost realism analysis.",
    commonMistakes: [
      "Not maintaining adequate documentation to support proposed rates and costs.",
      "Failing to flow down the clause to subcontractors.",
      "Destroying records before the three-year retention period expires.",
      "Proposing costs that cannot withstand DCAA audit scrutiny.",
    ],
    relatedClauses: ["52-215-1", "52-216-7", "52-215-10"],
  },

  // --- Pricing ---
  {
    slug: "52-215-10",
    number: "52.215-10",
    title: "Price Reduction for Defective Certified Cost or Pricing Data",
    metaTitle: "FAR 52.215-10 Price Reduction for Defective Data — RFP Scribe",
    metaDescription:
      "Learn about FAR 52.215-10: price reduction remedies when contractors submit defective cost or pricing data in government proposals.",
    category: "Pricing",
    summary:
      "Allows the government to reduce the contract price if the contractor submitted inaccurate, incomplete, or non-current cost or pricing data.",
    whenItApplies:
      "Included in contracts where certified cost or pricing data was required under the Truth in Negotiations Act (TINA), typically for sole-source contracts or modifications over the TINA threshold.",
    keyRequirements: [
      "All cost or pricing data submitted must be accurate, complete, and current as of the date of agreement on price.",
      "The government may reduce the contract price by the amount of any price increase caused by defective data.",
      "Interest accrues on overpayments from the date of overpayment.",
      "The clause applies to both prime contractor and subcontractor data.",
    ],
    proposalImpact:
      "Your pricing team must ensure every data point in the cost proposal is verifiable and current. Defective data findings lead to contract price reductions, interest charges, and potential False Claims Act liability.",
    commonMistakes: [
      "Using outdated vendor quotes that do not reflect current market prices.",
      "Failing to disclose known cost reductions or more favorable pricing available at the time of negotiation.",
      "Not updating cost or pricing data through the date of price agreement.",
      "Overlooking subcontractor data that is also subject to the clause.",
    ],
    relatedClauses: ["52-215-2", "52-215-12", "52-215-1"],
  },
  {
    slug: "52-215-12",
    number: "52.215-12",
    title: "Subcontractor Certified Cost or Pricing Data",
    metaTitle: "FAR 52.215-12 Subcontractor Cost or Pricing Data — RFP Scribe",
    metaDescription:
      "Understand FAR 52.215-12: when subcontractors must submit certified cost or pricing data and prime contractor flow-down obligations.",
    category: "Pricing",
    summary:
      "Requires the prime contractor to obtain certified cost or pricing data from subcontractors when their subcontracts exceed the TINA threshold.",
    whenItApplies:
      "Applies whenever the prime contract includes FAR 52.215-10 and subcontract values exceed the certified cost or pricing data threshold (currently $2M).",
    keyRequirements: [
      "Obtain certified cost or pricing data from subcontractors before awarding subcontracts above the threshold.",
      "Ensure subcontractor data is accurate, complete, and current.",
      "Insert this clause in applicable subcontracts.",
      "Subcontractor defective data exposes the prime to the same price-reduction remedies.",
    ],
    proposalImpact:
      "Your subcontracting plan and cost proposal must account for the time and effort required to collect certified data from subs. Evaluators check that your teaming strategy accounts for this compliance burden.",
    commonMistakes: [
      "Forgetting to include the flow-down clause in subcontracts.",
      "Not verifying that subcontractor cost data is current as of the negotiation date.",
      "Assuming commercial-item exceptions apply without proper justification.",
      "Underestimating the administrative effort required to manage subcontractor certifications.",
    ],
    relatedClauses: ["52-215-10", "52-215-2", "52-244-2"],
  },

  // --- Socioeconomic ---
  {
    slug: "52-219-6",
    number: "52.219-6",
    title: "Notice of Total Small Business Set-Aside",
    metaTitle: "FAR 52.219-6 Total Small Business Set-Aside — RFP Scribe",
    metaDescription:
      "Guide to FAR 52.219-6: what a total small business set-aside means for your proposal, eligibility requirements, and size standard compliance.",
    category: "Socioeconomic",
    summary:
      "Restricts competition to small businesses only and requires offerors to certify their small business status.",
    whenItApplies:
      "Included when the contracting officer determines that the acquisition should be set aside entirely for small business competition under the Rule of Two.",
    keyRequirements: [
      "Offeror must be a small business under the applicable NAICS code size standard at the time of proposal submission.",
      "Certify small business status in SAM.gov.",
      "Perform at least 50% of the work with own employees (for services) or supply the end product of a small business manufacturer (for supplies).",
      "Joint ventures must comply with SBA's joint venture size rules.",
    ],
    proposalImpact:
      "If you see this clause, only small businesses may bid. Your proposal must include a clear certification of your small business status and demonstrate compliance with the limitations on subcontracting.",
    commonMistakes: [
      "Bidding when your company exceeds the applicable NAICS code size standard.",
      "Failing to update SAM.gov representations and certifications before submission.",
      "Not addressing the limitations on subcontracting in the management approach.",
      "Ignoring affiliation rules that could aggregate your revenue with related entities.",
    ],
    relatedClauses: ["52-219-14", "52-219-28", "52-219-3"],
  },
  {
    slug: "52-219-14",
    number: "52.219-14",
    title: "Limitations on Subcontracting",
    metaTitle: "FAR 52.219-14 Limitations on Subcontracting — RFP Scribe",
    metaDescription:
      "Understand FAR 52.219-14: subcontracting limits for set-aside contracts, percentage requirements, and compliance strategies for small businesses.",
    category: "Socioeconomic",
    summary:
      "Requires that small business set-aside awardees perform a minimum percentage of the contract work themselves rather than subcontracting it out.",
    whenItApplies:
      "Included in all small business set-aside contracts (total and partial) including 8(a), HUBZone, SDVOSB, and WOSB set-asides.",
    keyRequirements: [
      "For services: the small business must perform at least 50% of the cost of contract performance with its own employees.",
      "For supplies: the small business must perform at least 50% of the cost of manufacturing (excluding materials).",
      "For general construction: at least 15% of the cost with own employees.",
      "For specialty construction: at least 25% of the cost with own employees.",
    ],
    proposalImpact:
      "Your staffing plan and work breakdown structure must clearly demonstrate that your company will perform the required percentage of work. Evaluators and SBA reviewers specifically check for compliance.",
    commonMistakes: [
      "Planning to subcontract more than the allowed percentage without realizing the limitation.",
      "Failing to address how you will track and report subcontracting percentages during performance.",
      "Confusing revenue percentages with cost percentages — the rule is based on cost of performance.",
      "Not accounting for this requirement when structuring teaming arrangements.",
    ],
    relatedClauses: ["52-219-6", "52-219-28", "52-219-3"],
  },
  {
    slug: "52-219-28",
    number: "52.219-28",
    title: "Post-Award Small Business Program Rerepresentation",
    metaTitle: "FAR 52.219-28 Small Business Rerepresentation — RFP Scribe",
    metaDescription:
      "Learn about FAR 52.219-28: when and how contractors must rerepresent their small business size status during contract performance.",
    category: "Socioeconomic",
    summary:
      "Requires contractors to rerepresent their small business size status when certain events occur during contract performance.",
    whenItApplies:
      "Included in all contracts where the contractor represented itself as a small business at the time of award.",
    keyRequirements: [
      "Rerepresent size status within 30 days after a merger, acquisition, or novation agreement.",
      "Rerepresent size status within 120 days of the end of the fifth year of a contract, and every five years thereafter.",
      "Update representations in SAM.gov.",
      "If no longer small, the contract continues but the agency cannot count it toward small business goals.",
    ],
    proposalImpact:
      "Growth planning affects your small business strategy. If you anticipate exceeding size standards during the contract, address this transparently in your management approach.",
    commonMistakes: [
      "Forgetting to rerepresent after a corporate merger or acquisition.",
      "Missing the five-year rerepresentation deadline.",
      "Not updating SAM.gov to reflect changed size status.",
      "Assuming size status is locked in at award and never needs updating.",
    ],
    relatedClauses: ["52-219-6", "52-219-14", "52-219-3"],
  },
  {
    slug: "52-219-3",
    number: "52.219-3",
    title: "Notice of HUBZone Set-Aside or Sole-Source Award",
    metaTitle: "FAR 52.219-3 HUBZone Set-Aside — RFP Scribe",
    metaDescription:
      "Guide to FAR 52.219-3: HUBZone set-aside requirements, eligibility, employee residence rules, and maintaining certification for proposals.",
    category: "Socioeconomic",
    summary:
      "Restricts competition to certified HUBZone small businesses and establishes eligibility requirements for HUBZone awards.",
    whenItApplies:
      "Included when the contracting officer sets aside an acquisition for HUBZone small business concerns or awards on a sole-source basis to a HUBZone firm.",
    keyRequirements: [
      "Offeror must be a certified HUBZone small business at the time of proposal submission.",
      "Must attempt to maintain at least 35% of employees residing in a HUBZone during performance.",
      "Principal office must be located in a HUBZone.",
      "Must meet the applicable NAICS code size standard.",
    ],
    proposalImpact:
      "Your proposal must demonstrate current HUBZone certification and explain your plan for maintaining the 35% employee residence requirement throughout the contract period.",
    commonMistakes: [
      "Letting HUBZone certification lapse before proposal submission.",
      "Dropping below the 35% employee residence threshold after award.",
      "Not having a plan to maintain HUBZone eligibility if the area is redesignated.",
      "Failing to verify that your principal office is still in a qualified HUBZone.",
    ],
    relatedClauses: ["52-219-6", "52-219-14", "52-219-28"],
  },

  // --- Representations ---
  {
    slug: "52-204-7",
    number: "52.204-7",
    title: "System for Award Management",
    metaTitle: "FAR 52.204-7 SAM Registration — RFP Scribe",
    metaDescription:
      "Understand FAR 52.204-7: SAM.gov registration requirements for government contractors and how it affects proposal eligibility.",
    category: "Representations",
    summary:
      "Requires offerors to register in the System for Award Management (SAM.gov) and keep their registration current.",
    whenItApplies:
      "Included in virtually all federal solicitations. SAM registration is a prerequisite for receiving a government contract award.",
    keyRequirements: [
      "Register in SAM.gov before submitting a proposal.",
      "Keep registration current (renew annually).",
      "Include your unique entity identifier (UEI) in the proposal.",
      "Ensure all representations and certifications in SAM.gov are accurate and up to date.",
    ],
    proposalImpact:
      "No SAM registration means no contract award. Verify your registration is active and accurate well before the proposal deadline — last-minute registration issues have cost firms contract awards.",
    commonMistakes: [
      "Letting SAM registration expire before or during proposal evaluation.",
      "Having inconsistent information between SAM.gov and the proposal.",
      "Not completing all required representations and certifications in SAM.gov.",
      "Waiting until the last minute to register, which can take weeks for new registrations.",
    ],
    relatedClauses: ["52-215-1", "52-212-1", "52-219-6"],
  },
  {
    slug: "52-212-1",
    number: "52.212-1",
    title: "Instructions to Offerors — Commercial Products and Services",
    metaTitle: "FAR 52.212-1 Commercial Instructions to Offerors — RFP Scribe",
    metaDescription:
      "Guide to FAR 52.212-1: simplified proposal instructions for commercial product and service acquisitions under FAR Part 12.",
    category: "Representations",
    summary:
      "Provides simplified proposal instructions for acquisitions of commercial products and commercial services under FAR Part 12.",
    whenItApplies:
      "Included in solicitations for commercial products and commercial services. If the solicitation uses FAR Part 12 procedures, this clause replaces FAR 52.215-1.",
    keyRequirements: [
      "Submit a technical description of the commercial item sufficient to evaluate compliance.",
      "Provide pricing information in the format specified.",
      "Include completed representations and certifications.",
      "Acknowledge solicitation amendments.",
    ],
    proposalImpact:
      "Commercial acquisitions have streamlined requirements, but do not mistake simplicity for low effort. Your proposal must still demonstrate that your commercial offering meets every stated requirement.",
    commonMistakes: [
      "Treating a commercial acquisition as a formality and submitting a bare-bones response.",
      "Not providing sufficient technical detail to demonstrate compliance.",
      "Failing to include required representations and certifications.",
      "Assuming commercial item procedures exempt you from quality or delivery standards.",
    ],
    relatedClauses: ["52-212-3", "52-212-4", "52-204-7"],
  },
  {
    slug: "52-212-3",
    number: "52.212-3",
    title: "Offeror Representations and Certifications — Commercial",
    metaTitle: "FAR 52.212-3 Commercial Reps and Certs — RFP Scribe",
    metaDescription:
      "Understand FAR 52.212-3: required representations and certifications for commercial acquisitions, SAM.gov completion, and compliance tips.",
    category: "Representations",
    summary:
      "Contains the representations and certifications that commercial-item offerors must complete, either in SAM.gov or with their proposal.",
    whenItApplies:
      "Included in all commercial item solicitations under FAR Part 12. Offerors may complete these online in SAM.gov rather than submitting them with each proposal.",
    keyRequirements: [
      "Complete all applicable representations and certifications.",
      "Certify small business size status, if applicable.",
      "Represent tax compliance and delinquent federal debt status.",
      "Disclose any unpaid federal tax liability or felony convictions.",
    ],
    proposalImpact:
      "Incomplete or inaccurate representations can delay award or disqualify your proposal. Complete these in SAM.gov once and keep them current rather than manually completing them for every proposal.",
    commonMistakes: [
      "Leaving SAM.gov representations incomplete or outdated.",
      "Making false certifications about size status or tax compliance.",
      "Not updating reps and certs after a change in business structure.",
      "Forgetting to check the 'completed in SAM' box when submitting the proposal.",
    ],
    relatedClauses: ["52-212-1", "52-204-7", "52-212-4"],
  },
  {
    slug: "52-212-4",
    number: "52.212-4",
    title: "Contract Terms and Conditions — Commercial Products and Services",
    metaTitle: "FAR 52.212-4 Commercial Contract Terms — RFP Scribe",
    metaDescription:
      "Guide to FAR 52.212-4: standard contract terms for commercial acquisitions including payment, disputes, and termination provisions.",
    category: "Representations",
    summary:
      "Establishes the standard contract terms and conditions for commercial product and service acquisitions, covering payment, inspection, disputes, and termination.",
    whenItApplies:
      "Included in all contracts for commercial products and commercial services under FAR Part 12. It is the commercial equivalent of the full FAR clauses used in non-commercial contracts.",
    keyRequirements: [
      "Government inspection and acceptance at destination unless otherwise specified.",
      "Payment within 30 days of a proper invoice.",
      "Disputes resolved under the Contract Disputes Act.",
      "Government may terminate for convenience or cause.",
    ],
    proposalImpact:
      "Understand these terms before you price your proposal. The payment terms, inspection rights, and termination provisions directly affect your cash flow projections and risk calculations.",
    commonMistakes: [
      "Not reading the clause addenda that agencies often attach with additional terms.",
      "Failing to account for inspection-at-destination costs in pricing.",
      "Not understanding the difference between termination for convenience and termination for cause.",
      "Ignoring the dispute resolution process when issues arise during performance.",
    ],
    relatedClauses: ["52-212-1", "52-212-3", "52-212-5"],
  },

  // --- Labor ---
  {
    slug: "52-222-41",
    number: "52.222-41",
    title: "Service Contract Labor Standards",
    metaTitle: "FAR 52.222-41 Service Contract Labor Standards — RFP Scribe",
    metaDescription:
      "Understand FAR 52.222-41: Service Contract Act wage requirements, prevailing wages, fringe benefits, and pricing impact for service proposals.",
    category: "Labor",
    summary:
      "Implements the Service Contract Act, requiring contractors to pay service employees prevailing wages and fringe benefits as determined by the Department of Labor.",
    whenItApplies:
      "Included in service contracts exceeding $2,500 that are subject to the Service Contract Act, covering most non-professional service workers on federal contracts.",
    keyRequirements: [
      "Pay service employees no less than the prevailing wage rates in the applicable Wage Determination.",
      "Provide fringe benefits (health, vacation, holidays) as specified in the Wage Determination.",
      "Post the Wage Determination in a prominent place at the worksite.",
      "Maintain payroll records and make them available for Department of Labor review.",
    ],
    proposalImpact:
      "SCA wage rates set a floor for your labor pricing. Your cost proposal must incorporate the applicable Wage Determination rates, and underbidding these mandatory minimums will make your pricing unrealistic.",
    commonMistakes: [
      "Using the wrong Wage Determination for the contract location.",
      "Not including fringe benefit costs in the price proposal.",
      "Failing to account for SCA wage escalation in option-year pricing.",
      "Misclassifying employees to avoid prevailing wage requirements.",
    ],
    relatedClauses: ["52-222-42", "52-222-43", "52-222-26"],
  },
  {
    slug: "52-222-42",
    number: "52.222-42",
    title: "Statement of Equivalent Rates for Federal Hires",
    metaTitle: "FAR 52.222-42 Equivalent Rates for Federal Hires — RFP Scribe",
    metaDescription:
      "Learn about FAR 52.222-42: equivalent federal pay rates for service contract workers and how they affect your proposal pricing strategy.",
    category: "Labor",
    summary:
      "Informs prospective contractors of the federal employee pay rates for positions similar to those covered by the Service Contract Act.",
    whenItApplies:
      "Included in service contracts subject to the SCA to provide transparency about what the government pays its own employees for comparable work.",
    keyRequirements: [
      "The clause lists General Schedule (GS) grade and step equivalents for each SCA labor category.",
      "Contractors must pay at least the SCA Wage Determination rate, not the federal equivalent.",
      "The information is provided for transparency, not as a ceiling on contractor wages.",
    ],
    proposalImpact:
      "Use these federal equivalent rates as a benchmark when building your pricing. Rates significantly above or below the federal equivalents will draw scrutiny during cost realism evaluation.",
    commonMistakes: [
      "Treating the federal equivalent rate as the required wage rate instead of the SCA Wage Determination.",
      "Not comparing proposed rates against federal equivalents for reasonableness.",
      "Ignoring the clause and proposing rates disconnected from market reality.",
    ],
    relatedClauses: ["52-222-41", "52-222-43", "52-222-46"],
  },
  {
    slug: "52-222-43",
    number: "52.222-43",
    title: "Fair Labor Standards Act and Service Contract Labor Standards — Price Adjustment",
    metaTitle: "FAR 52.222-43 SCA Price Adjustment — RFP Scribe",
    metaDescription:
      "Guide to FAR 52.222-43: how SCA wage determination changes trigger contract price adjustments and what contractors must do to request increases.",
    category: "Labor",
    summary:
      "Provides for contract price adjustments when the Department of Labor issues new or revised Wage Determinations that increase the contractor's minimum labor costs.",
    whenItApplies:
      "Included in multi-year service contracts subject to the SCA where Wage Determinations may be updated during option-year exercises.",
    keyRequirements: [
      "Contract price is adjusted to reflect increases in SCA-covered wages and fringe benefits from updated Wage Determinations.",
      "Contractor must request the adjustment and provide supporting documentation.",
      "Adjustments are limited to the increased labor costs, not profit markup on the increase.",
      "The clause does not cover increases in non-SCA labor costs.",
    ],
    proposalImpact:
      "This clause protects you from absorbing SCA wage increases in option years. Factor this mechanism into your pricing strategy, but remember that only SCA-mandated increases are covered — not general wage growth.",
    commonMistakes: [
      "Failing to request a price adjustment when a new Wage Determination increases minimum wages.",
      "Expecting the adjustment to cover non-SCA employees or profit margin increases.",
      "Not submitting adjustment requests within the required timeframe.",
      "Proposing artificially low option-year prices assuming all wage growth will be covered by adjustments.",
    ],
    relatedClauses: ["52-222-41", "52-222-42", "52-222-46"],
  },
  {
    slug: "52-222-26",
    number: "52.222-26",
    title: "Equal Opportunity",
    metaTitle: "FAR 52.222-26 Equal Opportunity — RFP Scribe",
    metaDescription:
      "Understand FAR 52.222-26 Equal Opportunity: nondiscrimination requirements, affirmative action obligations, and contractor compliance for federal contracts.",
    category: "Labor",
    summary:
      "Prohibits employment discrimination and requires affirmative action to ensure equal employment opportunity for all contractor employees.",
    whenItApplies:
      "Included in all government contracts and subcontracts exceeding $10,000, with additional affirmative action requirements for contracts over $50,000.",
    keyRequirements: [
      "Do not discriminate against employees or applicants based on race, color, religion, sex, sexual orientation, gender identity, or national origin.",
      "Take affirmative action to ensure equal opportunity in hiring, promotion, and compensation.",
      "Post required nondiscrimination notices in the workplace.",
      "Include the clause in every subcontract.",
    ],
    proposalImpact:
      "While rarely a scored evaluation factor, compliance with equal opportunity requirements is a responsibility determination matter. Non-compliance can result in debarment and loss of contracting eligibility.",
    commonMistakes: [
      "Not posting required EEO notices at worksites.",
      "Failing to flow down the clause to subcontractors.",
      "Not having a written affirmative action plan when required.",
      "Ignoring OFCCP compliance review requests.",
    ],
    relatedClauses: ["52-222-41", "52-222-35", "52-222-36"],
  },

  // --- Cybersecurity ---
  {
    slug: "52-204-21",
    number: "52.204-21",
    title: "Basic Safeguarding of Covered Contractor Information Systems",
    metaTitle: "FAR 52.204-21 Basic Safeguarding — RFP Scribe",
    metaDescription:
      "Guide to FAR 52.204-21: basic cybersecurity requirements for federal contractors, 15 security controls, and compliance strategies.",
    category: "Cybersecurity",
    summary:
      "Establishes 15 basic cybersecurity controls that contractors must implement to protect federal contract information on their systems.",
    whenItApplies:
      "Included in contracts where contractor information systems process, store, or transmit federal contract information (FCI). This is the baseline cybersecurity clause for non-DoD contracts.",
    keyRequirements: [
      "Limit system access to authorized users and transactions.",
      "Verify and control connections to external systems.",
      "Monitor, control, and protect communications at system boundaries.",
      "Identify, report, and correct information system flaws in a timely manner.",
      "Provide protection from malicious code and update mechanisms.",
      "Perform periodic scans and real-time scanning of files from external sources.",
    ],
    proposalImpact:
      "Your technical approach must confirm that your IT systems meet these 15 basic controls. For civilian agency contracts, this is often the minimum cybersecurity standard referenced in the solicitation.",
    commonMistakes: [
      "Assuming this clause only applies to IT companies — it applies to any contractor with FCI on their systems.",
      "Not documenting which of the 15 controls are implemented and how.",
      "Confusing this baseline clause with the more rigorous NIST 800-171 requirements for CUI.",
      "Failing to apply the controls to employee-owned devices that access federal contract information.",
    ],
    relatedClauses: ["52-204-7", "52-204-23", "52-204-25"],
  },
  {
    slug: "52-204-23",
    number: "52.204-23",
    title: "Prohibition on Contracting for Hardware, Software, and Services Developed by Kaspersky Lab",
    metaTitle: "FAR 52.204-23 Kaspersky Lab Prohibition — RFP Scribe",
    metaDescription:
      "Understand FAR 52.204-23: the prohibition on Kaspersky Lab products in government contracts and how to ensure supply chain compliance.",
    category: "Cybersecurity",
    summary:
      "Prohibits contractors from providing or using any hardware, software, or services developed by Kaspersky Lab or its related entities in connection with government contracts.",
    whenItApplies:
      "Included in all contracts issued after July 2018. The prohibition is absolute with no waiver process.",
    keyRequirements: [
      "Do not provide any Kaspersky Lab products or services under the contract.",
      "Do not use Kaspersky Lab products on any information system that processes government data.",
      "Report any discovery of Kaspersky products in your supply chain.",
      "Flow down the prohibition to all subcontractors and suppliers.",
    ],
    proposalImpact:
      "Certify in your proposal that your solution does not include Kaspersky products. If your systems ever used Kaspersky products, document the removal and replacement.",
    commonMistakes: [
      "Not scanning existing systems for legacy Kaspersky installations.",
      "Overlooking Kaspersky components embedded in third-party security suites.",
      "Failing to flow the prohibition down to subcontractors.",
      "Not having a supply chain verification process for software components.",
    ],
    relatedClauses: ["52-204-21", "52-204-25", "52-204-7"],
  },
  {
    slug: "52-204-25",
    number: "52.204-25",
    title: "Prohibition on Contracting for Certain Telecommunications and Video Surveillance",
    metaTitle: "FAR 52.204-25 Telecom Prohibition — RFP Scribe",
    metaDescription:
      "Learn about FAR 52.204-25: Section 889 telecommunications equipment bans, covered entities, and supply chain compliance for government contractors.",
    category: "Cybersecurity",
    summary:
      "Prohibits contractors from providing or using certain telecommunications equipment and services from companies deemed national security risks, including Huawei and ZTE.",
    whenItApplies:
      "Included in all federal contracts. Part A (August 2019) prohibits providing covered equipment. Part B (August 2020) prohibits using covered equipment, even internally.",
    keyRequirements: [
      "Do not provide covered telecommunications equipment or services as part of the contract.",
      "Do not use covered equipment or services in performing the contract, even on internal systems.",
      "Conduct a reasonable inquiry to determine if covered equipment is in your supply chain.",
      "Report any discovery of covered equipment to the contracting officer.",
    ],
    proposalImpact:
      "Your proposal should affirm compliance with Section 889 and describe your supply chain due diligence process. Agencies increasingly ask for detailed representations about telecom equipment.",
    commonMistakes: [
      "Not conducting the required 'reasonable inquiry' into your supply chain.",
      "Overlooking covered components in networking equipment from non-banned manufacturers.",
      "Failing to check subcontractor and supplier equipment for covered components.",
      "Not understanding that Part B applies to internal systems, not just deliverables.",
    ],
    relatedClauses: ["52-204-21", "52-204-23", "52-204-7"],
  },

  // --- Contract Administration ---
  {
    slug: "52-216-7",
    number: "52.216-7",
    title: "Allowable Cost and Payment",
    metaTitle: "FAR 52.216-7 Allowable Cost and Payment — RFP Scribe",
    metaDescription:
      "Understand FAR 52.216-7: allowable cost rules for cost-reimbursement contracts, billing procedures, and what costs the government will and won't pay.",
    category: "Contract Administration",
    summary:
      "Establishes the framework for determining which costs are allowable, allocable, and reasonable under cost-reimbursement contracts.",
    whenItApplies:
      "Included in all cost-reimbursement contracts (CPFF, CPAF, CPIF). It defines how contractors bill for costs and how the government reviews them.",
    keyRequirements: [
      "Only costs that are allowable, allocable, and reasonable may be billed to the contract.",
      "Costs must conform to FAR Part 31 cost principles.",
      "Submit an adequate incurred-cost proposal within six months after the end of each fiscal year.",
      "The government may disallow costs at any time during or after contract performance.",
    ],
    proposalImpact:
      "Your cost proposal for cost-reimbursement work must demonstrate an accounting system capable of tracking allowable costs by contract. DCAA will audit your incurred costs against this clause.",
    commonMistakes: [
      "Billing unallowable costs such as entertainment, alcoholic beverages, or fines.",
      "Not submitting the annual incurred-cost proposal on time.",
      "Lacking an accounting system adequate to segregate costs by contract.",
      "Not understanding which indirect costs are allowable under FAR Part 31.",
    ],
    relatedClauses: ["52-215-2", "52-232-25", "52-244-2"],
  },
  {
    slug: "52-232-25",
    number: "52.232-25",
    title: "Prompt Payment",
    metaTitle: "FAR 52.232-25 Prompt Payment — RFP Scribe",
    metaDescription:
      "Guide to FAR 52.232-25 Prompt Payment: invoice requirements, payment timelines, interest penalties, and how to get paid faster on government contracts.",
    category: "Contract Administration",
    summary:
      "Establishes the government's obligation to pay contractors within specified timeframes and provides for interest penalties on late payments.",
    whenItApplies:
      "Included in virtually all government contracts. It implements the Prompt Payment Act and establishes the rules for invoice submission and payment.",
    keyRequirements: [
      "Government must pay a proper invoice within 30 days of receipt (14 days for certain construction and food contracts).",
      "Interest accrues automatically on late payments at the rate set by the Treasury Department.",
      "Contractor must submit a proper invoice that meets all specified requirements.",
      "Payment due date is calculated from receipt of a proper invoice or acceptance of goods/services, whichever is later.",
    ],
    proposalImpact:
      "Understanding payment timelines affects your cash flow projections. Build realistic assumptions about 30-day payment cycles into your financial planning and pricing.",
    commonMistakes: [
      "Submitting invoices that do not meet 'proper invoice' requirements, delaying the payment clock.",
      "Not including all required information on invoices (contract number, CLIN, period of performance).",
      "Failing to claim interest on late government payments.",
      "Not invoicing promptly after delivering goods or completing service periods.",
    ],
    relatedClauses: ["52-216-7", "52-232-33", "52-212-4"],
  },
  {
    slug: "52-232-33",
    number: "52.232-33",
    title: "Payment by Electronic Funds Transfer — System for Award Management",
    metaTitle: "FAR 52.232-33 EFT Payment via SAM — RFP Scribe",
    metaDescription:
      "Understand FAR 52.232-33: electronic payment requirements, SAM.gov banking setup, and ensuring smooth government contract payments.",
    category: "Contract Administration",
    summary:
      "Requires that all contract payments be made by electronic funds transfer (EFT) using banking information registered in SAM.gov.",
    whenItApplies:
      "Included in virtually all government contracts. The government pays almost exclusively by EFT, and banking information must be current in SAM.gov.",
    keyRequirements: [
      "Register banking information (routing and account numbers) in SAM.gov.",
      "Ensure EFT information is current before submitting invoices.",
      "Notify the contracting officer if banking information changes.",
      "The government is not liable for late payment if EFT information is incorrect.",
    ],
    proposalImpact:
      "Ensure your SAM.gov banking information is set up correctly before contract award. Incorrect EFT data is one of the most common causes of delayed first payments on new contracts.",
    commonMistakes: [
      "Not setting up EFT information in SAM.gov before contract award.",
      "Having outdated banking information that causes payment rejections.",
      "Changing banks during contract performance without updating SAM.gov.",
      "Not verifying that test deposits are received correctly.",
    ],
    relatedClauses: ["52-232-25", "52-204-7", "52-216-7"],
  },
  {
    slug: "52-244-2",
    number: "52.244-2",
    title: "Subcontracts",
    metaTitle: "FAR 52.244-2 Subcontracts — RFP Scribe",
    metaDescription:
      "Guide to FAR 52.244-2: subcontract consent requirements, when government approval is needed, and managing subcontractor relationships on federal contracts.",
    category: "Contract Administration",
    summary:
      "Requires contractors to obtain the contracting officer's consent before awarding certain subcontracts and establishes subcontract management requirements.",
    whenItApplies:
      "Included in cost-reimbursement contracts, time-and-materials contracts, and other contracts where the government has a significant interest in the contractor's subcontracting decisions.",
    keyRequirements: [
      "Obtain contracting officer consent before awarding subcontracts identified in the clause or exceeding specified thresholds.",
      "Provide advance notification of proposed subcontracts as required.",
      "Ensure subcontractors meet applicable requirements (e.g., SAM registration, size status).",
      "Flow down required FAR clauses to subcontracts.",
    ],
    proposalImpact:
      "Your proposal's subcontracting approach must account for the consent process. Identify planned subcontractors early and describe how you will manage the consent timeline to avoid delays in contract start-up.",
    commonMistakes: [
      "Awarding subcontracts without obtaining required consent, risking cost disallowance.",
      "Not building consent processing time into the project schedule.",
      "Failing to flow down required FAR clauses to subcontractors.",
      "Not maintaining documentation of the subcontractor selection process.",
    ],
    relatedClauses: ["52-215-12", "52-219-14", "52-216-7"],
  },

  // --- Intellectual Property ---
  {
    slug: "52-227-14",
    number: "52.227-14",
    title: "Rights in Data — General",
    metaTitle: "FAR 52.227-14 Rights in Data — RFP Scribe",
    metaDescription:
      "Understand FAR 52.227-14: government data rights, unlimited vs. limited rights, and protecting your intellectual property in federal contracts.",
    category: "Intellectual Property",
    summary:
      "Defines the government's rights in data (including software) produced or delivered under the contract, distinguishing between unlimited rights and limited/restricted rights.",
    whenItApplies:
      "Included in most contracts where the contractor will develop, deliver, or use data, software, or technical documentation. This is the default data rights clause for civilian agencies.",
    keyRequirements: [
      "Government receives unlimited rights in data first produced under the contract.",
      "Contractor retains limited rights in data developed at private expense before the contract.",
      "Contractor must identify and mark any data with restricted or limited rights.",
      "Government may use unlimited-rights data for any purpose without restriction.",
    ],
    proposalImpact:
      "If your solution includes pre-existing intellectual property, you must identify it in your proposal and assert limited or restricted rights. Failure to assert rights before delivery generally results in the government receiving unlimited rights.",
    commonMistakes: [
      "Not identifying pre-existing IP and proprietary data in the proposal.",
      "Failing to mark deliverables with appropriate rights legends.",
      "Assuming the government will automatically recognize your IP rights without assertion.",
      "Not negotiating Alternate provisions when you want to protect commercially valuable software.",
    ],
    relatedClauses: ["52-227-16", "52-227-17", "52-222-35"],
  },
  {
    slug: "52-227-16",
    number: "52.227-16",
    title: "Additional Data Requirements",
    metaTitle: "FAR 52.227-16 Additional Data Requirements — RFP Scribe",
    metaDescription:
      "Learn about FAR 52.227-16: the government's right to request additional data during contract performance and how to protect your proprietary information.",
    category: "Intellectual Property",
    summary:
      "Gives the government the right to require delivery of additional data generated during contract performance that was not originally specified as a deliverable.",
    whenItApplies:
      "May be included alongside FAR 52.227-14 in contracts where the government wants to ensure access to data that emerges during performance but was not anticipated in the original scope.",
    keyRequirements: [
      "The government may require delivery of data generated during contract performance.",
      "Requests must be made within a specified timeframe (usually two years after completion).",
      "Data rights provisions of FAR 52.227-14 apply to additionally requested data.",
      "The government will reimburse reasonable costs of reproducing and delivering requested data.",
    ],
    proposalImpact:
      "Be aware that the government may request data beyond the original deliverables list. Your data management approach should account for this possibility, and any proprietary data must be properly marked in advance.",
    commonMistakes: [
      "Not tracking what data is generated during performance for potential future requests.",
      "Failing to mark generated data with appropriate rights legends proactively.",
      "Not budgeting for the possibility of preparing and delivering additional data.",
      "Assuming only specified deliverables are subject to government data rights.",
    ],
    relatedClauses: ["52-227-14", "52-227-17", "52-215-2"],
  },

  // --- DFARS ---
  {
    slug: "252-204-7012",
    number: "252.204-7012",
    title: "Safeguarding Covered Defense Information and Cyber Incident Reporting",
    metaTitle: "DFARS 252.204-7012 Cyber Incident Reporting — RFP Scribe",
    metaDescription:
      "Guide to DFARS 252.204-7012: NIST 800-171 cybersecurity requirements for DoD contractors, cyber incident reporting, and CUI protection obligations.",
    category: "DFARS",
    summary:
      "Requires DoD contractors to implement NIST SP 800-171 security controls and report cyber incidents within 72 hours.",
    whenItApplies:
      "Included in all DoD contracts where the contractor will process, store, or transmit Covered Defense Information (CDI) or operationally critical support. This is the foundational DoD cybersecurity clause.",
    keyRequirements: [
      "Implement all 110 security requirements in NIST SP 800-171.",
      "Report cyber incidents to the DoD within 72 hours of discovery.",
      "Preserve images of affected systems and relevant monitoring data for at least 90 days.",
      "Flow down the clause to subcontractors whose performance involves CDI or operationally critical support.",
    ],
    proposalImpact:
      "Your proposal for any DoD contract handling CDI must demonstrate current NIST 800-171 compliance or present a credible System Security Plan with a Plan of Action and Milestones for closing gaps.",
    commonMistakes: [
      "Claiming full NIST 800-171 compliance without actually implementing all 110 controls.",
      "Not having an incident response plan that meets the 72-hour reporting requirement.",
      "Failing to flow down the clause to subcontractors who access CDI.",
      "Not maintaining a current System Security Plan and POA&M.",
    ],
    relatedClauses: ["52-204-21", "252-204-7019", "252-204-7020"],
  },
  {
    slug: "252-204-7019",
    number: "252.204-7019",
    title: "Notice of NIST SP 800-171 DoD Assessment Requirements",
    metaTitle: "DFARS 252.204-7019 NIST Assessment Requirements — RFP Scribe",
    metaDescription:
      "Understand DFARS 252.204-7019: DoD NIST 800-171 assessment requirements, SPRS scores, and how assessment results affect contract eligibility.",
    category: "DFARS",
    summary:
      "Requires DoD contractors to have a current NIST SP 800-171 assessment score posted in the Supplier Performance Risk System (SPRS) before contract award.",
    whenItApplies:
      "Included in DoD solicitations and contracts that require the contractor to implement NIST 800-171. Works in conjunction with DFARS 252.204-7012.",
    keyRequirements: [
      "Complete a NIST 800-171 self-assessment (Basic) or undergo a Medium/High assessment.",
      "Post assessment results in the SPRS database.",
      "Maintain a current assessment (updated within the past three years).",
      "Ensure subcontractors who handle CDI also have current SPRS scores.",
    ],
    proposalImpact:
      "Your SPRS score is visible to the contracting officer. A low score or missing assessment can delay or prevent award. Complete your assessment and post results well before proposal submission.",
    commonMistakes: [
      "Not having an SPRS score posted before the proposal deadline.",
      "Submitting an inflated self-assessment score that cannot survive a Medium or High assessment.",
      "Not ensuring subcontractors have their own SPRS scores posted.",
      "Letting the assessment expire beyond the three-year validity period.",
    ],
    relatedClauses: ["252-204-7012", "252-204-7020", "52-204-21"],
  },
  {
    slug: "252-204-7020",
    number: "252.204-7020",
    title: "NIST SP 800-171 DoD Assessment Requirements",
    metaTitle: "DFARS 252.204-7020 NIST DoD Assessment — RFP Scribe",
    metaDescription:
      "Guide to DFARS 252.204-7020: contractor obligations during DoD NIST 800-171 assessments, access requirements, and post-assessment compliance.",
    category: "DFARS",
    summary:
      "Establishes contractor obligations during a DoD-conducted assessment of NIST 800-171 implementation, including providing access to facilities and systems.",
    whenItApplies:
      "Included alongside DFARS 252.204-7019 in DoD contracts. Activated when the DoD selects the contractor for a Medium or High confidence assessment.",
    keyRequirements: [
      "Provide the DoD assessment team with access to facilities, systems, and personnel.",
      "Make the System Security Plan and related documentation available for review.",
      "Cooperate fully with the assessment team's procedures and requests.",
      "Address any deficiencies identified during the assessment.",
    ],
    proposalImpact:
      "Your proposal should acknowledge readiness for DoD assessments. Demonstrating that your cybersecurity documentation and controls are audit-ready builds evaluator confidence.",
    commonMistakes: [
      "Not preparing documentation in advance of a potential DoD assessment.",
      "Having significant gaps between your self-assessment score and actual implementation.",
      "Restricting assessor access to systems or documentation.",
      "Not having a remediation plan for assessment findings.",
    ],
    relatedClauses: ["252-204-7012", "252-204-7019", "52-204-21"],
  },

  // --- Termination ---
  {
    slug: "52-212-5",
    number: "52.212-5",
    title: "Contract Terms and Conditions Required to Implement Statutes or Executive Orders — Commercial",
    metaTitle: "FAR 52.212-5 Statutory Flow-Downs (Commercial) — RFP Scribe",
    metaDescription:
      "Understand FAR 52.212-5: the statutory and executive order clauses that apply to commercial contracts and your compliance obligations.",
    category: "Representations",
    summary:
      "Incorporates by reference the FAR clauses required to implement statutes and executive orders applicable to commercial product and service acquisitions.",
    whenItApplies:
      "Included in all commercial item contracts under FAR Part 12. The contracting officer checks boxes to indicate which clauses apply to the specific acquisition.",
    keyRequirements: [
      "Review all checked clauses to understand your compliance obligations.",
      "Comply with applicable socioeconomic, labor, environmental, and cybersecurity requirements.",
      "Flow down applicable clauses to subcontracts for commercial items.",
      "Maintain compliance throughout the contract period of performance.",
    ],
    proposalImpact:
      "This clause is your checklist of compliance obligations. Review every checked clause before pricing your proposal, as some may impose significant costs (e.g., SCA wages, cybersecurity controls).",
    commonMistakes: [
      "Not reviewing the checked clauses, leading to unexpected compliance requirements.",
      "Failing to account for the cost of compliance in your pricing.",
      "Assuming commercial-item contracts have minimal compliance requirements.",
      "Not flowing down applicable clauses to subcontractors.",
    ],
    relatedClauses: ["52-212-4", "52-212-3", "52-222-41"],
  },
  {
    slug: "52-222-35",
    number: "52.222-35",
    title: "Equal Opportunity for Veterans",
    metaTitle: "FAR 52.222-35 Equal Opportunity for Veterans — RFP Scribe",
    metaDescription:
      "Learn about FAR 52.222-35: contractor obligations for veteran employment, VETS-4212 reporting, and affirmative action for protected veterans.",
    category: "Labor",
    summary:
      "Requires contractors to take affirmative action to employ and advance protected veterans, including disabled veterans, recently separated veterans, and Armed Forces service medal veterans.",
    whenItApplies:
      "Included in contracts of $150,000 or more. Implements the Vietnam Era Veterans' Readjustment Assistance Act (VEVRAA) requirements.",
    keyRequirements: [
      "Take affirmative action to employ and advance qualified protected veterans.",
      "List job openings with the appropriate state employment service.",
      "File the annual VETS-4212 report with the Department of Labor.",
      "Include the clause in subcontracts of $150,000 or more.",
    ],
    proposalImpact:
      "Compliance is typically a responsibility determination matter rather than a scored factor. However, demonstrating veteran hiring initiatives can strengthen your socioeconomic narrative.",
    commonMistakes: [
      "Not filing the annual VETS-4212 report.",
      "Failing to list openings with state employment services.",
      "Not including the flow-down in qualifying subcontracts.",
      "Not having a written affirmative action plan for veteran employment.",
    ],
    relatedClauses: ["52-222-26", "52-222-36", "52-219-6"],
  },
  {
    slug: "52-222-36",
    number: "52.222-36",
    title: "Equal Opportunity for Workers with Disabilities",
    metaTitle: "FAR 52.222-36 Equal Opportunity for Disabled Workers — RFP Scribe",
    metaDescription:
      "Guide to FAR 52.222-36: Section 503 disability employment requirements, utilization goals, and affirmative action obligations for federal contractors.",
    category: "Labor",
    summary:
      "Requires contractors to take affirmative action to employ and advance qualified individuals with disabilities under Section 503 of the Rehabilitation Act.",
    whenItApplies:
      "Included in contracts exceeding $15,000. Implements Section 503 of the Rehabilitation Act as amended.",
    keyRequirements: [
      "Take affirmative action to employ and advance individuals with disabilities.",
      "Maintain a 7% utilization goal for individuals with disabilities in each job group.",
      "Invite applicants and employees to self-identify as individuals with disabilities.",
      "Include the clause in subcontracts exceeding $15,000.",
    ],
    proposalImpact:
      "Like other EEO clauses, compliance is a responsibility matter. Contractors with strong disability inclusion programs can highlight this as part of their corporate social responsibility narrative.",
    commonMistakes: [
      "Not tracking disability representation against the 7% utilization goal.",
      "Failing to invite employees to self-identify.",
      "Not providing reasonable accommodations during the hiring process.",
      "Not including the flow-down in qualifying subcontracts.",
    ],
    relatedClauses: ["52-222-26", "52-222-35", "52-219-6"],
  },
  {
    slug: "52-222-46",
    number: "52.222-46",
    title: "Evaluation of Compensation for Professional Employees",
    metaTitle: "FAR 52.222-46 Professional Employee Compensation — RFP Scribe",
    metaDescription:
      "Understand FAR 52.222-46: how the government evaluates proposed compensation for professional employees in service contracts.",
    category: "Labor",
    summary:
      "Requires that proposed compensation for professional employees be realistic and not so low that it undermines recruitment, retention, or quality of performance.",
    whenItApplies:
      "Included in negotiated service contracts where professional employees will perform a significant portion of the work. It applies above the simplified acquisition threshold.",
    keyRequirements: [
      "Proposed professional compensation must be sufficient to attract and retain qualified employees.",
      "The government may evaluate proposed rates for realism.",
      "Unrealistically low professional compensation may be viewed as a performance risk.",
      "Compensation data may be compared against Bureau of Labor Statistics data and industry benchmarks.",
    ],
    proposalImpact:
      "Price your professional labor realistically. Evaluators use this clause to flag proposals with below-market rates as potential performance risks, even in LPTA evaluations.",
    commonMistakes: [
      "Proposing artificially low professional rates to win on price, triggering risk concerns.",
      "Not benchmarking proposed rates against BLS data and industry surveys.",
      "Failing to explain compensation structures that may appear below market (e.g., strong benefits packages).",
      "Not differentiating between SCA-covered and professional employee compensation approaches.",
    ],
    relatedClauses: ["52-222-41", "52-222-42", "52-222-43"],
  },

  // --- Data & IP (additional) ---
  {
    slug: "52-227-17",
    number: "52.227-17",
    title: "Rights in Data — Special Works",
    metaTitle: "FAR 52.227-17 Rights in Data — Special Works — RFP Scribe",
    metaDescription:
      "Learn about FAR 52.227-17: government rights in specially commissioned works, work-for-hire provisions, and copyright implications for contractors.",
    category: "Intellectual Property",
    summary:
      "Gives the government unlimited rights in 'special works' — data specifically created for the government under the contract, such as training materials, reports, or software commissioned by the agency.",
    whenItApplies:
      "Used instead of FAR 52.227-14 when the primary purpose of the contract is to create specific works for the government, such as audiovisual productions, technical manuals, or training courses.",
    keyRequirements: [
      "Government receives unlimited rights in all data produced under the contract.",
      "Copyright in the work may be assigned to the government.",
      "Contractor may not assert copyright without government permission.",
      "Government may authorize others to use, reproduce, and distribute the work.",
    ],
    proposalImpact:
      "If this clause is present, understand that you are creating work-for-hire with no retained IP rights. Price accordingly, as you cannot reuse or commercialize the deliverables.",
    commonMistakes: [
      "Assuming you retain IP rights when this clause grants unlimited rights to the government.",
      "Not pricing the loss of reuse rights into your proposal.",
      "Using pre-existing proprietary content in deliverables without asserting limited rights.",
      "Not negotiating alternative data rights provisions before proposal submission.",
    ],
    relatedClauses: ["52-227-14", "52-227-16", "52-212-4"],
  },
];

// --- Helper Functions ---

export function getFarClause(slug: string): FarClause | undefined {
  return farClauses.find((c) => c.slug === slug);
}

export function getAllFarClauseSlugs(): string[] {
  return farClauses.map((c) => c.slug);
}

export function getFarClausesByCategory(): Record<string, FarClause[]> {
  const grouped: Record<string, FarClause[]> = {};
  for (const clause of farClauses) {
    if (!grouped[clause.category]) {
      grouped[clause.category] = [];
    }
    grouped[clause.category].push(clause);
  }
  return grouped;
}
