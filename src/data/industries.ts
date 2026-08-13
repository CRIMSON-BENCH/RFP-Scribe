export interface IndustryPage {
  slug: string; // e.g. "cybersecurity-rfps"
  name: string; // e.g. "Cybersecurity"
  title: string; // SEO title
  metaDescription: string;
  heroHeadline: string; // e.g. "Win Cybersecurity Government Contracts"
  overview: string; // 3-4 sentences about this industry in federal contracting
  marketSize: string; // e.g. "$18.7B annually"
  topAgencies: string[]; // 5 agencies that buy the most in this vertical
  keyNaicsCodes: string[]; // 3-5 NAICS codes with descriptions
  certifications: string[]; // Relevant certs (e.g., FedRAMP, CMMC, etc.)
  winTips: string[]; // 4 specific tips for winning in this vertical
  commonRfpTypes: string[]; // 3-4 types of RFPs in this space
}

export const industries: IndustryPage[] = [
  {
    slug: "cybersecurity-rfps",
    name: "Cybersecurity",
    title: "Cybersecurity RFPs: Win Government Contracts",
    metaDescription:
      "Write winning cybersecurity RFPs faster with AI. Explore federal buyers, NAICS codes, CMMC and FedRAMP requirements, and proposal tactics that convert.",
    heroHeadline: "Win Cybersecurity Government Contracts",
    overview:
      "Federal cybersecurity demand has surged as agencies race to meet CISA's Binding Operational Directives, zero-trust mandates from OMB M-22-09, and CMMC flow-down requirements for the defense industrial base. Buyers span security operations centers, penetration testing, identity and access management, and incident response retainers. Competition is dense with both large primes holding IDIQ vehicles and specialized boutiques winning task orders on technical merit. Proposals live or die on demonstrated compliance maturity, cleared staff availability, and evidence of prior incident response outcomes rather than generic security language.",
    marketSize: "$22.5B annually",
    topAgencies: [
      "Department of Homeland Security (CISA)",
      "Department of Defense",
      "Department of Veterans Affairs",
      "Department of the Treasury",
      "Department of Energy",
    ],
    keyNaicsCodes: [
      "541512 - Computer Systems Design Services",
      "541519 - Other Computer Related Services",
      "541611 - Administrative Management and General Management Consulting",
      "561621 - Security Systems Services (except Locksmiths)",
    ],
    certifications: [
      "CMMC Level 2/3",
      "FedRAMP Moderate/High Authorization",
      "FISMA Compliance",
      "ISO/IEC 27001",
      "StateRAMP",
      "NIST 800-171 Attestation",
    ],
    winTips: [
      "Lead your technical volume with a zero-trust architecture diagram mapped directly to the agency's OMB M-22-09 milestones rather than generic security boilerplate.",
      "Quantify past incident response performance with specific metrics: mean time to detect, mean time to contain, and number of findings remediated within SLA.",
      "List cleared personnel by clearance level and polygraph status up front for DoD and IC-adjacent work; unfilled clearance gaps are a common disqualifier.",
      "Address CMMC flow-down obligations explicitly for any subcontractors touching CUI, since evaluators increasingly score supply-chain security posture.",
    ],
    commonRfpTypes: [
      "Security Operations Center (SOC) monitoring and management",
      "Penetration testing and red team assessments",
      "Zero-trust architecture implementation",
      "Incident response and forensics retainer contracts",
    ],
  },
  {
    slug: "it-services-rfps",
    name: "IT Services",
    title: "IT Services RFPs: Win Government Contracts",
    metaDescription:
      "Speed up IT services RFP responses with AI-powered drafting. Find top federal IT buyers, key NAICS codes, GSA Schedule tips, and win strategies here.",
    heroHeadline: "Win IT Services Government Contracts",
    overview:
      "IT services is the broadest and most heavily contested category in federal procurement, covering application development, systems integration, help desk operations, and legacy modernization under initiatives like the Technology Modernization Fund. Most spend flows through large multiple-award vehicles such as GSA's Alliant 2, CIO-SP3, and agency-specific IDIQs, which means winning a spot on the vehicle is often the real first battle. Task order competitions that follow are typically fast, price-sensitive, and staffed-labor heavy, rewarding contractors who can mobilize qualified personnel within days of award. Agencies increasingly weight past performance on similar-scope task orders over raw company size.",
    marketSize: "$96B annually",
    topAgencies: [
      "General Services Administration",
      "Department of Defense",
      "Department of Veterans Affairs",
      "Department of Homeland Security",
      "Department of Health and Human Services",
    ],
    keyNaicsCodes: [
      "541512 - Computer Systems Design Services",
      "541513 - Computer Facilities Management Services",
      "518210 - Data Processing, Hosting, and Related Services",
      "541519 - Other Computer Related Services",
    ],
    certifications: [
      "CMMI Level 3/5 Appraisal",
      "ISO 9001",
      "ISO/IEC 20000-1",
      "ITIL Foundation (staff-level)",
      "GSA MAS Schedule Holder",
    ],
    winTips: [
      "Map your staffing plan to the exact labor categories in the vehicle's rate card and show bench depth, not just named key personnel, to survive incumbent capture.",
      "Cite CPARS ratings from task orders of comparable size and scope; agencies discount past performance narratives that can't be traced to a verifiable contract number.",
      "For recompetes, build a transition-in plan that shows zero service disruption in the first 30 days, since incumbent displacement risk is a top evaluator concern.",
      "Price labor categories realistically against the Independent Government Cost Estimate range; IT services awards are frequently decided on best value trade-off, not lowest price.",
    ],
    commonRfpTypes: [
      "Application development and modernization",
      "Managed IT and help desk support",
      "Systems integration task orders",
      "Legacy system migration and sustainment",
    ],
  },
  {
    slug: "cloud-computing-rfps",
    name: "Cloud Computing",
    title: "Cloud Computing RFPs: Win Government Contracts",
    metaDescription:
      "Draft cloud computing government RFPs with AI assistance. Learn which agencies buy the most cloud services, required NAICS codes, and FedRAMP win tips.",
    heroHeadline: "Win Cloud Computing Government Contracts",
    overview:
      "Federal cloud spending is concentrated in a handful of enormous vehicles, most notably the Pentagon's Joint Warfighting Cloud Capability, which distributes multibillion-dollar task orders across the major hyperscalers and their integration partners. Civilian agencies buy cloud migration, FedRAMP-authorized SaaS, and hosting services through GSA's MAS IT Schedule and agency-specific BPAs. Because FedRAMP authorization can take 12-18 months and six figures to obtain, smaller vendors typically compete as integrators reselling or wrapping already-authorized platforms rather than seeking authorization themselves. Evaluators scrutinize data residency, IL4/IL5 boundary controls, and exit/portability clauses closely given past vendor lock-in complaints.",
    marketSize: "$13.4B annually",
    topAgencies: [
      "Department of Defense",
      "General Services Administration",
      "Department of Homeland Security",
      "Internal Revenue Service",
      "Department of Energy",
    ],
    keyNaicsCodes: [
      "518210 - Data Processing, Hosting, and Related Services",
      "541512 - Computer Systems Design Services",
      "541519 - Other Computer Related Services",
    ],
    certifications: [
      "FedRAMP High/Moderate Authorization",
      "DoD Impact Level 4/5 (IL4/IL5)",
      "ISO/IEC 27001",
      "SOC 2 Type II",
    ],
    winTips: [
      "If you're not the FedRAMP-authorized platform yourself, name the specific authorized product you integrate with and cite its P-ATO number to remove evaluator doubt.",
      "Address data egress costs and exit strategy in your technical volume; agencies now score vendor lock-in risk after several high-profile stranded-data incidents.",
      "Show a concrete cost-optimization methodology (rightsizing, reserved capacity, FinOps reporting) since cloud RFPs increasingly evaluate total cost of ownership, not just migration price.",
      "For DoD opportunities, state your IL4/IL5 boundary and cATO status explicitly in the executive summary rather than burying it in an appendix.",
    ],
    commonRfpTypes: [
      "Cloud migration and modernization services",
      "FedRAMP-authorized SaaS/PaaS subscriptions",
      "Multi-cloud management and FinOps support",
      "Cloud security and continuous monitoring",
    ],
  },
  {
    slug: "healthcare-it-rfps",
    name: "Healthcare IT",
    title: "Healthcare IT RFPs: Win Government Contracts",
    metaDescription:
      "Win healthcare IT government contracts with AI-drafted RFP responses. See top federal health buyers, NAICS codes, HITRUST/ONC certs, and proposal tips.",
    heroHeadline: "Win Healthcare IT Government Contracts",
    overview:
      "Healthcare IT spans electronic health record modernization, telehealth platforms, and claims-processing systems, with the VA's Electronic Health Record Modernization program and CMS's Medicare/Medicaid systems among the largest recurring buys in government. Interoperability mandates under the 21st Century Cures Act and ONC certification requirements shape almost every RFP, forcing vendors to prove standards compliance (FHIR, HL7) rather than build proprietary formats. HHS agencies also run substantial public health data modernization work following pandemic-era funding, sustaining demand even as emergency appropriations wind down. Security requirements stack HIPAA on top of FedRAMP/FISMA, making dual compliance a genuine differentiator.",
    marketSize: "$9.1B annually",
    topAgencies: [
      "Department of Veterans Affairs",
      "Centers for Medicare & Medicaid Services (HHS)",
      "Defense Health Agency (DoD)",
      "Indian Health Service",
      "Social Security Administration",
    ],
    keyNaicsCodes: [
      "541511 - Custom Computer Programming Services",
      "621999 - All Other Miscellaneous Ambulatory Health Care Services",
      "518210 - Data Processing, Hosting, and Related Services",
    ],
    certifications: [
      "ONC Health IT Certification",
      "HITRUST CSF",
      "HIPAA Compliance Attestation",
      "FedRAMP Moderate/High",
      "FHIR/HL7 Interoperability Conformance",
    ],
    winTips: [
      "Document FHIR and HL7v2 interoperability testing results directly against the agency's target EHR platform, since vague 'interoperability-ready' claims get scored down.",
      "Show HIPAA and HITRUST compliance as a joint narrative with your FedRAMP authorization, because evaluators check that both frameworks are satisfied simultaneously, not sequentially.",
      "Include clinical workflow validation from actual providers or nurse informaticists on your team; healthcare IT panels weight clinical usability alongside technical architecture.",
      "For VA opportunities, reference specific EHRM (Oracle Health) integration experience by name, since generic EHR experience is treated as a lower-relevance past performance example.",
    ],
    commonRfpTypes: [
      "Electronic health record implementation and support",
      "Health data interoperability platforms",
      "Telehealth and remote patient monitoring systems",
      "Claims processing and health data analytics",
    ],
  },
  {
    slug: "construction-rfps",
    name: "Construction",
    title: "Construction RFPs: Win Government Contracts",
    metaDescription:
      "Build winning federal construction bids with AI-powered proposal writing. Get NAICS codes, bonding requirements, top agency buyers, and win strategies.",
    heroHeadline: "Win Construction Government Contracts",
    overview:
      "Federal construction spans new facility builds, renovations, and infrastructure work carried out primarily through the Army Corps of Engineers, NAVFAC, and GSA's Public Buildings Service, with sealed bidding and design-build IDIQs both common depending on project complexity. Bonding capacity is often the real gatekeeper before technical merit is even evaluated, since agencies require performance and payment bonds sized to project value under the Miller Act. Small business set-asides, including 8(a), HUBZone, and SDVOSB, make up a large share of task orders under $10M, creating real opportunity for smaller contractors who can demonstrate bonding and safety history. Schedule and safety performance data from CPARS carries heavy weight because cost overruns and delays are the most common protest and termination triggers.",
    marketSize: "$34B annually",
    topAgencies: [
      "U.S. Army Corps of Engineers",
      "General Services Administration (Public Buildings Service)",
      "Department of Veterans Affairs",
      "Naval Facilities Engineering Systems Command (NAVFAC)",
      "Department of State (Bureau of Overseas Buildings Operations)",
    ],
    keyNaicsCodes: [
      "236220 - Commercial and Institutional Building Construction",
      "237310 - Highway, Street, and Bridge Construction",
      "238160 - Roofing Contractors",
      "237990 - Other Heavy and Civil Engineering Construction",
    ],
    certifications: [
      "SAM.gov Active Registration",
      "8(a)/HUBZone/SDVOSB Set-Aside Eligibility",
      "OSHA 30-Hour Certification",
      "Surety Bonding (Miller Act compliant)",
      "LEED Accredited Professional (for sustainable builds)",
    ],
    winTips: [
      "State your bonding capacity and surety company by name in the qualifications volume; contracting officers eliminate bidders whose bonding can't cover project value before reading further.",
      "Attach a safety record with your Experience Modification Rate (EMR) and OSHA recordable incident rate, since a rate above 1.0 is a common technical disqualifier on federal builds.",
      "Build your schedule narrative around a realistic critical path with named subcontractors already under teaming agreements, not placeholder trade categories.",
      "For design-build RFPs, submit a bridging concept that shows constructability review already performed, which signals lower change-order risk to the source selection team.",
    ],
    commonRfpTypes: [
      "Design-build facility construction",
      "Renovation and modernization projects",
      "Job Order Contracting (JOC) task orders",
      "Infrastructure and site work IDIQs",
    ],
  },
  {
    slug: "environmental-services-rfps",
    name: "Environmental Services",
    title: "Environmental Services RFPs: Win Govt Contracts",
    metaDescription:
      "Win environmental services government contracts faster with AI RFP drafting. Explore EPA and DoD buyers, NAICS codes, certifications, and win tactics.",
    heroHeadline: "Win Environmental Services Government Contracts",
    overview:
      "Environmental services work for the federal government centers on Superfund and formerly-used-defense-site remediation, environmental impact assessments required under NEPA, and compliance monitoring at active installations. The EPA and Army Corps of Engineers run the largest remediation IDIQs, often multi-decade in scope given the pace of groundwater and soil cleanup projects. Climate resilience and PFAS remediation funding has expanded scope significantly in recent years, creating new task order categories at agencies that historically bought little environmental work. Technical proposals are evaluated heavily on regulatory compliance history and the credentials of named environmental professionals, since a single permit violation on a past contract can sink an otherwise strong bid.",
    marketSize: "$7.2B annually",
    topAgencies: [
      "Environmental Protection Agency",
      "U.S. Army Corps of Engineers",
      "Department of Energy",
      "Department of the Interior",
      "Department of Defense",
    ],
    keyNaicsCodes: [
      "562910 - Remediation Services",
      "541620 - Environmental Consulting Services",
      "562211 - Hazardous Waste Treatment and Disposal",
    ],
    certifications: [
      "OSHA HAZWOPER 40-Hour",
      "NEPA Documentation Proficiency",
      "RCRA/CERCLA Compliance Credentials",
      "Professional Wetland Scientist (PWS) certification",
    ],
    winTips: [
      "Name your Professional Geologist or Professional Engineer of record and their state licensure directly in the technical volume; unlicensed remediation leads are an automatic weakness flag.",
      "Address PFAS testing and remediation methodology explicitly even on unrelated scopes, since agencies now screen for PFAS awareness across nearly all environmental task orders.",
      "Provide a clean compliance history summary covering any NOVs (Notices of Violation) on past contracts; silence on this topic reads as concealment to evaluators.",
      "Show community and stakeholder engagement experience for NEPA-triggering projects, since public comment management is frequently a separate scored technical factor.",
    ],
    commonRfpTypes: [
      "Site remediation and groundwater treatment",
      "NEPA environmental impact assessments",
      "PFAS investigation and cleanup",
      "Hazardous waste management and disposal",
    ],
  },
  {
    slug: "logistics-supply-chain-rfps",
    name: "Logistics & Supply Chain",
    title: "Logistics RFPs: Win Government Contracts",
    metaDescription:
      "Win logistics and supply chain government contracts with AI-powered RFPs. Find DLA buyers, key NAICS codes, certifications, and proposal win tips.",
    heroHeadline: "Win Logistics & Supply Chain Government Contracts",
    overview:
      "The Defense Logistics Agency anchors federal logistics spend, managing procurement and distribution of everything from fuel to medical supplies across nine supply chains that together dwarf most civilian agency budgets. Transportation, warehousing, and freight brokerage RFPs typically run through GSA Schedule 48 and DLA's own contracting vehicles, with performance measured against strict delivery windows tied to warfighter readiness. Supply chain risk management has become a formal evaluation factor since the 2021 executive order on supply chain resilience, requiring bidders to document sourcing transparency for critical components. Contractors that can show real-time visibility technology alongside physical logistics capability increasingly out-compete pure freight-forwarding bids.",
    marketSize: "$16.8B annually",
    topAgencies: [
      "Defense Logistics Agency",
      "U.S. Transportation Command (DoD)",
      "General Services Administration",
      "Department of Veterans Affairs",
      "United States Postal Service",
    ],
    keyNaicsCodes: [
      "488510 - Freight Transportation Arrangement",
      "493110 - General Warehousing and Storage",
      "336992 - Military Armored Vehicle, Tank, and Tank Component Manufacturing",
    ],
    certifications: [
      "TAPA (Transported Asset Protection Association) Certification",
      "ISO 28000 Supply Chain Security",
      "SAM.gov and WAWF Registration",
      "C-TPAT (Customs-Trade Partnership Against Terrorism)",
    ],
    winTips: [
      "Provide on-time delivery performance percentages from prior task orders, since DLA and TRANSCOM evaluate logistics bids almost entirely on quantifiable reliability metrics.",
      "Document your supply chain risk management program, including component sourcing traceability, to satisfy the Federal Acquisition Supply Chain Security Act review criteria.",
      "Show real-time shipment visibility and tracking technology in the technical volume; agencies increasingly treat this as a baseline requirement rather than a differentiator.",
      "For DLA subsistence or medical supply chains, detail your cold-chain and shelf-life management protocols with specific temperature-monitoring equipment named.",
    ],
    commonRfpTypes: [
      "Freight transportation and distribution services",
      "Warehousing and inventory management",
      "Supply chain risk assessment and monitoring",
      "Third-party logistics (3PL) support contracts",
    ],
  },
  {
    slug: "engineering-rfps",
    name: "Engineering",
    title: "Engineering RFPs: Win Government Contracts",
    metaDescription:
      "Draft winning engineering services RFPs with AI. See top federal engineering buyers, NAICS codes, PE licensing requirements, and proposal win tips.",
    heroHeadline: "Win Engineering Government Contracts",
    overview:
      "Federal engineering services cover civil, structural, mechanical, and electrical design work primarily procured through the Brooks Act's qualifications-based selection process, which evaluates firms on technical competence and past performance before price is even discussed. The Army Corps of Engineers, NAVFAC, and FHWA run the largest recurring A/E IDIQs, often structured as multiple-award task order contracts refreshed every five to ten years. Because QBS removes price as an initial factor, SF330 qualification packages and named professional engineer credentials carry disproportionate weight compared to most other federal verticals. Firms that pair strong technical staff credentials with a track record of on-budget, on-schedule delivery consistently outperform larger but less specialized competitors.",
    marketSize: "$12.9B annually",
    topAgencies: [
      "U.S. Army Corps of Engineers",
      "Naval Facilities Engineering Systems Command (NAVFAC)",
      "Federal Highway Administration",
      "Department of Energy",
      "General Services Administration",
    ],
    keyNaicsCodes: [
      "541330 - Engineering Services",
      "541990 - All Other Professional, Scientific, and Technical Services",
      "237990 - Other Heavy and Civil Engineering Construction",
    ],
    certifications: [
      "Professional Engineer (PE) Licensure",
      "SF330 Qualifications Package Readiness",
      "ISO 9001 Quality Management",
      "LEED AP (for sustainable design work)",
    ],
    winTips: [
      "Structure your SF330 around the specific project types in the solicitation's scope, not a generic firm capability statement, since QBS evaluators score direct relevance heavily.",
      "List PE license numbers and states of licensure for every named technical lead; missing licensure detail is one of the most common reasons SF330 packages get marked non-responsive.",
      "Include quality control procedures with named QC reviewers separate from design staff, since agencies specifically look for independent design review in Brooks Act evaluations.",
      "Show design-to-construction cost accuracy from past projects (bid vs. engineer's estimate variance) as concrete evidence of estimating discipline.",
    ],
    commonRfpTypes: [
      "Architect-Engineer (A/E) IDIQ task orders",
      "Structural and civil design services",
      "Environmental and site engineering studies",
      "Construction management and inspection services",
    ],
  },
  {
    slug: "defense-military-rfps",
    name: "Defense & Military",
    title: "Defense RFPs: Win Government Contracts",
    metaDescription:
      "Win defense and military government contracts with AI-drafted proposals. Explore DoD buyers, NAICS codes, security clearance tips, and win strategies.",
    heroHeadline: "Win Defense & Military Government Contracts",
    overview:
      "Defense and military procurement is the largest single category of federal contracting, spanning weapons systems, platform sustainment, and operational support services across the Army, Navy, Air Force, and Space Force. Major acquisitions follow the DoD's structured milestone process under the Adaptive Acquisition Framework, while sustainment and services work moves through IDIQs at commands like AMCOM, NAVSEA, and AFLCMC. Security clearance availability, ITAR compliance, and CMMC certification are prerequisites before most defense RFPs will even consider a bidder, making them gating factors rather than scored criteria. Small and mid-size firms increasingly compete successfully as subcontractors or Other Transaction Authority (OTA) participants, which offer faster, less bureaucratic paths into defense innovation programs.",
    marketSize: "$148B annually",
    topAgencies: [
      "Department of the Army",
      "Department of the Navy",
      "Department of the Air Force",
      "Defense Logistics Agency",
      "Missile Defense Agency",
    ],
    keyNaicsCodes: [
      "336411 - Aircraft Manufacturing",
      "541712 - Research and Development in the Physical, Engineering, and Life Sciences",
      "541330 - Engineering Services",
      "928110 - National Security",
    ],
    certifications: [
      "CMMC Level 2/3",
      "ITAR Registration",
      "Facility Security Clearance (FCL)",
      "DCAA-Approved Accounting System",
      "DFARS 252.204-7012 Compliance",
    ],
    winTips: [
      "State your Facility Security Clearance level and DCAA-compliant accounting system status in the executive summary, since these are frequently pass/fail gates before technical evaluation begins.",
      "For OTA and innovation program submissions, emphasize speed-to-prototype and dual-use commercial technology rather than traditional FAR-based compliance narratives.",
      "Address ITAR and export control handling explicitly for any technical data package, as evaluators check this even on unclassified services contracts touching defense systems.",
      "Show mission-relevant operational experience (deployed, garrison, or fleet support) rather than generic 'defense industry' language, since program offices favor demonstrated understanding of warfighter context.",
    ],
    commonRfpTypes: [
      "Weapons systems sustainment and logistics support",
      "Platform maintenance, repair, and overhaul (MRO)",
      "Other Transaction Authority (OTA) prototype agreements",
      "Base operations and installation support services",
    ],
  },
  {
    slug: "facilities-management-rfps",
    name: "Facilities Management",
    title: "Facilities Mgmt RFPs: Win Govt Contracts",
    metaDescription:
      "Win facilities management government contracts with AI-powered RFP writing. See top federal buyers, NAICS codes, certifications, and proposal win tips.",
    heroHeadline: "Win Facilities Management Government Contracts",
    overview:
      "Facilities management covers janitorial, HVAC maintenance, grounds keeping, and integrated building operations for the roughly 370 million square feet GSA manages plus VA hospitals, military installations, and national park facilities. Most work is procured as multi-year performance-based contracts under NAICS 561210, with pricing built around fixed monthly rates rather than time-and-materials billing. Energy performance contracting and sustainability requirements under federal building efficiency mandates have added technical scope beyond traditional janitorial and maintenance work. Past performance on comparable-size facility portfolios and a documented preventive maintenance program are the two factors evaluators weight most heavily.",
    marketSize: "$10.6B annually",
    topAgencies: [
      "General Services Administration",
      "Department of Veterans Affairs",
      "Department of Defense",
      "United States Postal Service",
      "National Park Service (Department of the Interior)",
    ],
    keyNaicsCodes: [
      "561210 - Facilities Support Services",
      "561720 - Janitorial Services",
      "238220 - Plumbing, Heating, and Air-Conditioning Contractors",
    ],
    certifications: [
      "BOMA Facilities Management Certification",
      "Certified Facility Manager (CFM)",
      "Green Seal or LEED O&M Certification",
      "OSHA 30-Hour Certification",
    ],
    winTips: [
      "Present a documented preventive maintenance schedule with asset-level tracking software named specifically, since evaluators distinguish reactive-only bidders from true PM programs.",
      "Show staffing ratios (FTEs per square foot) benchmarked against the current contract's known staffing levels to demonstrate you understand the actual workload, not just the stated square footage.",
      "Include energy and sustainability metrics from past contracts, since federal building efficiency mandates now appear as scored technical factors even in janitorial-heavy solicitations.",
      "Address transition risk directly with a 30/60/90-day mobilization plan, since facilities recompetes are decided heavily on continuity-of-operations confidence.",
    ],
    commonRfpTypes: [
      "Base facilities operations and maintenance (O&M)",
      "Janitorial and custodial services",
      "HVAC and mechanical systems maintenance",
      "Energy performance and building management contracts",
    ],
  },
  {
    slug: "professional-consulting-rfps",
    name: "Professional Consulting",
    title: "Consulting RFPs: Win Government Contracts",
    metaDescription:
      "Win professional consulting government contracts with AI-drafted RFPs. Explore top federal buyers, NAICS codes, GSA MAS tips, and win strategies here.",
    heroHeadline: "Win Professional Consulting Government Contracts",
    overview:
      "Federal management consulting spans organizational transformation, program management support, and policy analysis, purchased overwhelmingly through GSA's Multiple Award Schedule and agency-specific advisory and assistance services (A&AS) IDIQs. Large primes dominate headline contract values, but task orders are frequently subcontracted or set aside for small businesses with niche subject-matter expertise the primes lack in-house. Statements of work are often broadly worded, which rewards proposals that translate vague objectives into concrete, measurable deliverables rather than restating the RFP language back to the government. Labor category rate justification under GSA MAS pricing rules is a frequent source of protest, making documented rate build-ups an underrated proposal asset.",
    marketSize: "$19.3B annually",
    topAgencies: [
      "General Services Administration",
      "Department of Defense",
      "Department of Health and Human Services",
      "Department of State",
      "Department of the Treasury",
    ],
    keyNaicsCodes: [
      "541611 - Administrative Management and General Management Consulting Services",
      "541618 - Other Management Consulting Services",
      "541690 - Other Scientific and Technical Consulting Services",
    ],
    certifications: [
      "GSA MAS Schedule Holder (Professional Services)",
      "PMP (Project Management Professional) staff certification",
      "ISO 9001 Quality Management",
      "8(a)/WOSB/SDVOSB Set-Aside Eligibility (where applicable)",
    ],
    winTips: [
      "Translate broad statement-of-work objectives into a specific, measurable deliverables table with dates, since generic 'we understand your challenges' narratives consistently score lower.",
      "Justify labor category rates with a documented build-up methodology tied to your GSA MAS pricing, which reduces protest risk and speeds contracting officer review.",
      "Name subject-matter experts with specific prior-agency experience rather than credentialed generalists; niche relevance beats broad seniority in consulting evaluations.",
      "Include a knowledge-transfer and change-management plan, since agencies increasingly penalize consulting proposals that leave no lasting internal capability after contract end.",
    ],
    commonRfpTypes: [
      "Program and project management support",
      "Organizational transformation and change management",
      "Policy analysis and strategic planning support",
      "GSA MAS task order competitions",
    ],
  },
  {
    slug: "financial-services-rfps",
    name: "Financial Services",
    title: "Financial Services RFPs: Win Govt Contracts",
    metaDescription:
      "Win federal financial services contracts with AI-powered RFP drafting. See top agency buyers, NAICS codes, certifications, and specific win tactics.",
    heroHeadline: "Win Financial Services Government Contracts",
    overview:
      "Federal financial services work includes payment processing, audit and accounting support, debt collection, and financial systems modernization, concentrated heavily at Treasury, the Social Security Administration, and the IRS. Much of this spend runs through Financial Management Line of Business shared service providers, meaning new entrants often need to partner with an existing designated provider rather than bid solo. Compliance with the CFO Act, GAAP/FASAB standards, and Treasury's Financial Management Modernization initiative shapes almost every technical requirement. Because financial systems handle sensitive payment and beneficiary data, FISMA and NIST 800-53 security controls are layered on top of standard financial-management competency requirements.",
    marketSize: "$4.6B annually",
    topAgencies: [
      "Department of the Treasury",
      "Social Security Administration",
      "Internal Revenue Service",
      "General Services Administration",
      "Department of Education (Federal Student Aid)",
    ],
    keyNaicsCodes: [
      "522320 - Financial Transactions Processing, Reserve, and Clearinghouse Activities",
      "541219 - Other Accounting Services",
      "541211 - Offices of Certified Public Accountants",
    ],
    certifications: [
      "CPA (Certified Public Accountant) staff credentials",
      "CGFM (Certified Government Financial Manager)",
      "FISMA/NIST 800-53 Security Control Compliance",
      "PCI DSS (for payment processing work)",
    ],
    winTips: [
      "If you're not a designated Financial Management Line of Business provider, name your teaming partner that is, since standalone bids are frequently deemed non-compliant on FMLoB-covered work.",
      "Show GAAP and FASAB standards fluency with specific examples of audit findings resolved on past federal engagements, not generic 'clean audit' claims.",
      "Detail your NIST 800-53 control implementation for any system touching payment or beneficiary data, since financial systems face some of the strictest security scoring in government.",
      "Include reconciliation accuracy metrics (error rates, days-to-close) from comparable engagements to substantiate operational competence beyond compliance checkboxes.",
    ],
    commonRfpTypes: [
      "Financial systems modernization and ERP implementation",
      "Audit readiness and financial statement support",
      "Debt collection and payment processing services",
      "Grants and financial assistance management support",
    ],
  },
  {
    slug: "telecommunications-rfps",
    name: "Telecommunications",
    title: "Telecom RFPs: Win Government Contracts",
    metaDescription:
      "Win telecommunications government contracts with AI-drafted RFPs. Explore GSA EIS buyers, key NAICS codes, certifications, and proposal win tips.",
    heroHeadline: "Win Telecommunications Government Contracts",
    overview:
      "Federal telecommunications procurement is dominated by GSA's Enterprise Infrastructure Solutions (EIS) contract, a 15-year, multibillion-dollar vehicle through which nearly every civilian agency now buys network, voice, and managed communications services as legacy Networx contracts retire. DoD networking runs largely through DISA, with stricter security accreditation requirements given classified and tactical network integration. FirstNet, the nationwide public safety broadband network managed with AT&T under DHS oversight, has created a distinct sub-market for public-safety-grade connectivity vendors. EIS transition delays across government have made migration project management experience nearly as valuable as core telecom engineering capability in recent solicitations.",
    marketSize: "$8.2B annually",
    topAgencies: [
      "General Services Administration",
      "Defense Information Systems Agency (DoD)",
      "Department of Homeland Security (FirstNet)",
      "Department of Veterans Affairs",
      "Federal Communications Commission",
    ],
    keyNaicsCodes: [
      "517311 - Wired Telecommunications Carriers",
      "517312 - Wireless Telecommunications Carriers (except Satellite)",
      "541512 - Computer Systems Design Services",
    ],
    certifications: [
      "GSA EIS Contract Holder or Authorized Reseller",
      "DoD Information Assurance Certification",
      "TIA-942 Data Center Standards Compliance",
      "FirstNet Authorized Partner Status",
    ],
    winTips: [
      "For EIS-related work, show specific Networx-to-EIS transition project experience, since agencies are still actively migrating and prioritize proven migration methodology over network engineering alone.",
      "Detail your service assurance and outage response SLAs with historical uptime percentages, as reliability metrics are the top-weighted technical factor in most telecom RFPs.",
      "For DoD networking bids, address DISA's security accreditation timeline explicitly in your schedule, since underestimating accreditation lead time is a common proposal weakness.",
      "If bidding through FirstNet, cite public-safety-specific experience (priority and preemption handling) separately from standard commercial wireless service experience.",
    ],
    commonRfpTypes: [
      "GSA EIS network transition and managed services",
      "Data center and network infrastructure support",
      "Public safety broadband (FirstNet) services",
      "Unified communications and VoIP deployment",
    ],
  },
  {
    slug: "training-education-rfps",
    name: "Training & Education",
    title: "Training RFPs: Win Government Contracts",
    metaDescription:
      "Win training and education government contracts using AI-powered RFP writing. See top agency buyers, NAICS codes, certifications, and win strategies.",
    heroHeadline: "Win Training & Education Government Contracts",
    overview:
      "Federal training and education procurement covers military schoolhouse instruction, professional development for the civilian workforce, and curriculum design, with DoD's individual and unit-level training programs representing the largest recurring spend category. The Office of Personnel Management sets government-wide training standards that shape RFP requirements even outside DoD, particularly around instructional systems design methodology (ADDIE) and learning management system interoperability (SCORM/xAPI). Simulation and virtual/augmented reality training delivery has grown rapidly, especially in military and first-responder contexts, creating a distinct technical sub-market from traditional classroom instruction. Evaluators weight instructor credentials and instructional design methodology heavily, since poorly designed curricula are a common source of post-award performance issues.",
    marketSize: "$6.8B annually",
    topAgencies: [
      "Department of Defense",
      "Department of Veterans Affairs",
      "Department of Education",
      "Office of Personnel Management",
      "Department of State",
    ],
    keyNaicsCodes: [
      "611430 - Professional and Management Development Training",
      "611710 - Educational Support Services",
      "541612 - Human Resources Consulting Services",
    ],
    certifications: [
      "ADDIE Instructional Design Methodology Proficiency",
      "SCORM/xAPI Learning Content Compliance",
      "ATD (Association for Talent Development) Certification",
      "ISO 29990 Learning Services Standard",
    ],
    winTips: [
      "Name your instructional design methodology (ADDIE, SAM, or agile ID) explicitly and show a sample curriculum map, since generic 'we develop custom training' language is heavily discounted.",
      "List instructor credentials and subject-matter certifications individually rather than as an aggregate bio; agencies score named-instructor qualifications directly against course content.",
      "For military training, cite specific schoolhouse or unit-level experience (branch, MOS/rating relevance) rather than general adult-education background.",
      "If proposing simulation or VR/AR delivery, include measurable learning-outcome data from prior deployments, since novelty of technology alone does not win technical evaluations.",
    ],
    commonRfpTypes: [
      "Curriculum design and instructional systems development",
      "Classroom and virtual instructor-led training delivery",
      "Simulation and VR/AR training systems",
      "Learning management system (LMS) support",
    ],
  },
  {
    slug: "research-development-rfps",
    name: "Research & Development",
    title: "R&D RFPs: Win Government Contracts",
    metaDescription:
      "Win federal R&D and BAA-funded contracts with AI-powered proposal writing. Explore top agency buyers, NAICS codes, certifications, and win tips.",
    heroHeadline: "Win Research & Development Government Contracts",
    overview:
      "Federal R&D funding flows through a mix of contracts, grants, and Broad Agency Announcements (BAAs), with DARPA, the Air Force Research Laboratory, and NIH among the largest and most methodologically distinct buyers. BAA-based awards differ fundamentally from standard FAR contracts, evaluating unsolicited or loosely-scoped white papers on scientific merit and innovation rather than compliance with a fixed statement of work. SBIR/STTR set-aside programs give small research firms a structured, lower-competition entry path that many large primes cannot access directly. Technical proposals succeed or fail on the credibility of the principal investigator's publication record and the scientific rigor of the proposed methodology, well before cost realism is considered.",
    marketSize: "$64B annually",
    topAgencies: [
      "National Institutes of Health",
      "Defense Advanced Research Projects Agency (DARPA)",
      "National Science Foundation",
      "Department of Energy",
      "Air Force Research Laboratory",
    ],
    keyNaicsCodes: [
      "541715 - R&D in Physical, Engineering, and Life Sciences",
      "541712 - R&D in Physical, Engineering, and Life Sciences (except Biotech)",
      "541711 - R&D in Biotechnology",
    ],
    certifications: [
      "SBIR/STTR Eligibility Certification",
      "DCAA-Approved Accounting System",
      "Institutional Review Board (IRB) Approval (for human subjects research)",
      "Animal Welfare Assurance (for applicable life sciences research)",
    ],
    winTips: [
      "Lead with the principal investigator's publication record and prior grant history specific to the proposed research area, since PI credibility is the single highest-weighted BAA evaluation factor.",
      "Write the technical approach as a falsifiable hypothesis with defined success metrics, not an open-ended exploration, since program managers score scientific rigor over ambition.",
      "For SBIR/STTR Phase I to Phase II transitions, show explicit commercialization potential alongside the science, since agencies increasingly require a credible path to non-federal revenue.",
      "Address negative or null results from preliminary data honestly rather than omitting them; reviewers are research scientists themselves and treat selective reporting as a credibility risk.",
    ],
    commonRfpTypes: [
      "Broad Agency Announcement (BAA) white papers and proposals",
      "SBIR/STTR Phase I, II, and III awards",
      "Basic and applied research grants/contracts",
      "Prototype and technology demonstration projects",
    ],
  },
  {
    slug: "staffing-rfps",
    name: "Staffing",
    title: "Staffing RFPs: Win Government Contracts",
    metaDescription:
      "Win federal staffing and temp labor contracts with AI-powered RFP writing. See top agency buyers, NAICS codes, certifications, and win strategies.",
    heroHeadline: "Win Staffing Government Contracts",
    overview:
      "Federal staffing contracts supply administrative, technical, and clinical temporary personnel to agencies through GSA's Multiple Award Schedule and dedicated staffing IDIQs, with VA medical staffing and DoD administrative support among the highest-volume recurring needs. Because staffing is fundamentally a labor-rate business, price realism and fill-rate performance history carry more weight than in almost any other federal vertical. Service Contract Act wage determinations set wage floors by labor category and locality, and proposals that misapply these determinations are routinely rejected during compliance review. Fill rate and retention statistics from existing federal task orders are the single most requested past-performance data point, since staffing failures directly and visibly disrupt agency operations.",
    marketSize: "$5.9B annually",
    topAgencies: [
      "Department of Veterans Affairs",
      "General Services Administration",
      "Department of Defense",
      "Department of Homeland Security",
      "Department of Health and Human Services",
    ],
    keyNaicsCodes: [
      "561320 - Temporary Help Services",
      "561330 - Professional Employer Organizations",
      "561311 - Employment Placement Agencies",
    ],
    certifications: [
      "GSA MAS Schedule 621 I (Staffing)",
      "Joint Commission Staffing Standards (for clinical staffing)",
      "Service Contract Act (SCA) Wage Determination Compliance",
      "TS/SCI Facility Clearance (for cleared staffing)",
    ],
    winTips: [
      "Report fill rate and average time-to-fill by labor category from your most recent comparable federal task order; agencies treat this as the primary technical discriminator.",
      "Apply the exact Service Contract Act wage determination for the performance locality and show your math, since misapplied wage rates are a leading cause of technical non-responsiveness.",
      "Include a retention and backfill plan with specific bench-candidate pipeline numbers, not just a general recruiting capability statement.",
      "For clinical or cleared staffing, list credentialing turnaround time as a measurable SLA, since credential-verification delays are a common source of past performance complaints.",
    ],
    commonRfpTypes: [
      "Administrative and clerical temporary staffing",
      "Clinical and medical staffing support",
      "IT and technical contract staffing",
      "Cleared personnel staffing task orders",
    ],
  },
  {
    slug: "maritime-shipbuilding-rfps",
    name: "Maritime & Shipbuilding",
    title: "Maritime RFPs: Win Government Contracts",
    metaDescription:
      "Win maritime and shipbuilding government contracts with AI-drafted RFPs. Explore Navy and Coast Guard buyers, NAICS codes, certs, and win tactics.",
    heroHeadline: "Win Maritime & Shipbuilding Government Contracts",
    overview:
      "Naval Sea Systems Command drives the overwhelming majority of federal maritime spend, covering new-construction shipbuilding, fleet maintenance availabilities, and combat systems integration across the surface and submarine fleets. The Coast Guard's offshore patrol cutter and icebreaker programs add a second major buying center with distinct hull classes and regulatory requirements under the Jones Act, which mandates domestic construction for most federally funded vessels. Shipyard capacity constraints have made maintenance availability scheduling and workforce credential depth as important to award decisions as pure technical design capability. NAVSEA's push toward digital twin and model-based systems engineering is reshaping technical evaluation criteria for new-construction proposals specifically.",
    marketSize: "$36B annually",
    topAgencies: [
      "Naval Sea Systems Command (NAVSEA)",
      "United States Coast Guard",
      "Maritime Administration (Department of Transportation)",
      "Military Sealift Command",
      "Department of the Navy",
    ],
    keyNaicsCodes: [
      "336611 - Ship Building and Repairing",
      "488390 - Other Support Activities for Water Transportation",
      "811310 - Commercial and Industrial Machinery and Equipment Repair and Maintenance",
    ],
    certifications: [
      "NAVSEA Shipyard Qualification/Accreditation",
      "ABS (American Bureau of Shipping) Certification",
      "ISO 9001/AS9100 Quality Management",
      "Jones Act Domestic Construction Compliance",
    ],
    winTips: [
      "Detail your shipyard's dry dock capacity and current availability calendar, since scheduling feasibility is often verified against your actual facility before technical merit is scored.",
      "Address Jones Act domestic-build compliance explicitly for new-construction proposals, as foreign-content ambiguity is a frequent cause of proposal rejection.",
      "Show welder and marine trades workforce certification counts by specialty, since shipyard labor credential depth is now a scored technical factor amid industry-wide workforce shortages.",
      "For maintenance availabilities, provide historical on-time completion rates for comparable hull classes, since schedule slippage history directly affects source selection confidence.",
    ],
    commonRfpTypes: [
      "New-construction shipbuilding contracts",
      "Fleet maintenance and repair availabilities",
      "Combat systems integration and testing",
      "Vessel design and naval architecture services",
    ],
  },
  {
    slug: "aerospace-rfps",
    name: "Aerospace",
    title: "Aerospace RFPs: Win Government Contracts",
    metaDescription:
      "Win aerospace government contracts with AI-powered RFP drafting. Explore Air Force, NASA, and Space Force buyers, NAICS codes, and win strategies.",
    heroHeadline: "Win Aerospace Government Contracts",
    overview:
      "Federal aerospace procurement spans manned and unmanned aircraft, propulsion systems, and an increasingly large space domain led by the newly matured Space Force and NASA's science and exploration directorates. Major weapons system programs follow rigorous milestone-based acquisition, while sustainment and MRO work for existing fleets moves through IDIQs at Air Force Life Cycle Management Center and similar commands. Space-related procurement has diversified rapidly beyond traditional primes as commercial launch and small-satellite capabilities matured, with Space Force's commercial services offices actively courting non-traditional vendors. AS9100 aerospace quality certification and demonstrated flight-test or airworthiness credentials are effectively mandatory gates before most technical evaluations begin.",
    marketSize: "$81B annually",
    topAgencies: [
      "Department of the Air Force",
      "National Aeronautics and Space Administration",
      "Department of the Navy",
      "United States Space Force",
      "Defense Logistics Agency",
    ],
    keyNaicsCodes: [
      "336411 - Aircraft Manufacturing",
      "336412 - Aircraft Engine and Engine Parts Manufacturing",
      "541712 - Research and Development in the Physical, Engineering, and Life Sciences",
    ],
    certifications: [
      "AS9100 Aerospace Quality Management",
      "FAA Airworthiness Certification (where applicable)",
      "ITAR Registration",
      "NADCAP Special Process Accreditation",
    ],
    winTips: [
      "Lead with AS9100 certification status and NADCAP accreditations by specific process, since aerospace evaluators screen quality credentials before reviewing technical approach.",
      "For MRO and sustainment bids, show turnaround time and first-pass yield metrics from comparable platforms, as these are the primary technical discriminators in recompetes.",
      "If pursuing Space Force commercial services opportunities, frame your proposal around commercial-item pricing and rapid iteration rather than traditional milestone-based defense acquisition language.",
      "Address flight safety and airworthiness certification pathway explicitly for any new hardware or software touching flight-critical systems.",
    ],
    commonRfpTypes: [
      "Aircraft and engine sustainment/MRO contracts",
      "Space launch and satellite services",
      "Avionics and flight systems development",
      "Aerospace research and prototype development",
    ],
  },
  {
    slug: "energy-utilities-rfps",
    name: "Energy & Utilities",
    title: "Energy RFPs: Win Government Contracts",
    metaDescription:
      "Win energy and utilities government contracts with AI-drafted RFPs. See top DOE and DoD buyers, NAICS codes, certifications, and win strategies.",
    heroHeadline: "Win Energy & Utilities Government Contracts",
    overview:
      "Federal energy procurement covers utility infrastructure operations, renewable energy development on federal land, and Energy Savings Performance Contracts (ESPCs) that fund efficiency upgrades through guaranteed future utility savings rather than upfront appropriations. The Department of Energy's national laboratory system and DoD installation energy resilience programs are the two largest recurring buying centers, with microgrid and energy security work growing rapidly following recent grid resilience executive orders. ESPC and Utility Energy Service Contract (UESC) structures require specialized measurement-and-verification methodology that differs substantially from standard construction or services proposals. Contractors that can document actual realized energy savings against ESPC guarantees, not just projected savings, hold a durable advantage in recompetes.",
    marketSize: "$17.4B annually",
    topAgencies: [
      "Department of Energy",
      "Department of Defense",
      "General Services Administration",
      "Tennessee Valley Authority",
      "Department of the Interior",
    ],
    keyNaicsCodes: [
      "221118 - Other Electric Power Generation",
      "237130 - Power and Communication Line and Related Structures Construction",
      "541330 - Engineering Services",
    ],
    certifications: [
      "Energy Savings Performance Contract (ESPC) Qualification",
      "Certified Energy Manager (CEM)",
      "IPMVP (International Performance Measurement and Verification Protocol) Certification",
      "NERC Reliability Standards Compliance (for grid work)",
    ],
    winTips: [
      "Present measurement-and-verification methodology aligned to IPMVP Option C or D explicitly, since ESPC evaluators reject savings projections that don't cite a recognized M&V protocol.",
      "Show realized-versus-guaranteed savings performance from prior ESPC task orders, since this track record is the single strongest differentiator in DOE and DoD energy recompetes.",
      "For microgrid and resilience projects, address islanding capability and black-start testing results specifically, not just generation capacity figures.",
      "Include utility rate schedule analysis specific to the installation's local utility, since generic regional energy-cost assumptions are a common technical weakness cited by evaluators.",
    ],
    commonRfpTypes: [
      "Energy Savings Performance Contracts (ESPC)",
      "Microgrid and energy resilience projects",
      "Renewable energy development on federal land",
      "Utility infrastructure operations and maintenance",
    ],
  },
  {
    slug: "manufacturing-rfps",
    name: "Manufacturing",
    title: "Manufacturing RFPs: Win Government Contracts",
    metaDescription:
      "Win federal manufacturing contracts with AI-powered RFP writing. Explore DoD and DLA buyers, NAICS codes, certifications, and specific win tips.",
    heroHeadline: "Win Manufacturing Government Contracts",
    overview:
      "Federal manufacturing procurement ranges from military vehicle components to precision parts for weapons systems, with the Defense Logistics Agency and individual military services buying both finished goods and spare parts through long-running IDIQs. The Berry Amendment and Buy American Act requirements restrict sourcing for textiles, food, and certain specialty metals to domestic production, making sourcing documentation a routine compliance requirement rather than an edge case. Quality management system certification, typically AS9100 for aerospace-adjacent work or ISO 9001 more broadly, is table stakes before most manufacturing RFPs will be considered responsive. First article testing and production rate capacity are scrutinized closely, since agencies have been burned repeatedly by manufacturers who win on price but cannot scale to sustained production volume.",
    marketSize: "$29B annually",
    topAgencies: [
      "Defense Logistics Agency",
      "Department of the Army",
      "Department of the Navy",
      "Department of the Air Force",
      "National Aeronautics and Space Administration",
    ],
    keyNaicsCodes: [
      "332999 - All Other Miscellaneous Fabricated Metal Product Manufacturing",
      "336992 - Military Armored Vehicle, Tank, and Tank Component Manufacturing",
      "333999 - All Other Miscellaneous General Purpose Machinery Manufacturing",
    ],
    certifications: [
      "ISO 9001 / AS9100 Quality Management",
      "Berry Amendment Compliance",
      "ITAR Registration (for defense articles)",
      "NIST 800-171 Compliance (for CUI-handling manufacturers)",
    ],
    winTips: [
      "Document Berry Amendment or Buy American sourcing compliance with a bill-of-materials-level traceability chart, not a general domestic-sourcing statement.",
      "Show production rate capacity with actual throughput data from your facility, since agencies specifically evaluate scale-up risk after prior award failures tied to undersized manufacturers.",
      "Include first article testing history and pass rates from comparable part families, as this is treated as the strongest available proxy for quality risk.",
      "Address supply chain sourcing for critical raw materials and subcomponents explicitly, since single-source dependency is now a common evaluator concern under supply chain security policy.",
    ],
    commonRfpTypes: [
      "Spare parts and component manufacturing IDIQs",
      "First article and production-rate manufacturing contracts",
      "Military vehicle and equipment component production",
      "Precision machining and fabrication task orders",
    ],
  },
  {
    slug: "legal-services-rfps",
    name: "Legal Services",
    title: "Legal Services RFPs: Win Govt Contracts",
    metaDescription:
      "Win federal legal services contracts with AI-powered RFP writing. See top agency buyers, NAICS codes, certifications, and specific proposal win tips.",
    heroHeadline: "Win Legal Services Government Contracts",
    overview:
      "Federal legal services contracts support litigation document review, immigration case adjudication support, and specialized regulatory counsel, with the Department of Justice and the Executive Office for Immigration Review among the largest recurring buyers given ongoing immigration court backlogs. Much of this work is structured as attorney and paralegal staffing under GSA Schedule or agency-specific legal support IDIQs, evaluated on a blend of labor rate competitiveness and bar admission/security clearance credentials. E-discovery and document review at scale has become a distinct technical sub-market requiring specific litigation support software proficiency beyond traditional legal research skill. Conflict-of-interest screening and confidentiality protocols receive close scrutiny given the sensitive nature of most federal legal engagements.",
    marketSize: "$2.4B annually",
    topAgencies: [
      "Department of Justice",
      "Executive Office for Immigration Review",
      "Social Security Administration",
      "Department of the Interior",
      "Department of Health and Human Services",
    ],
    keyNaicsCodes: [
      "541110 - Offices of Lawyers",
      "541191 - Title Abstract and Settlement Offices",
      "541199 - All Other Legal Services",
    ],
    certifications: [
      "State Bar Admission (relevant jurisdiction)",
      "Public Trust or Secret Clearance (for immigration/DOJ work)",
      "Relativity or comparable e-discovery platform certification",
      "ABA-Approved Paralegal Certification (for support staff)",
    ],
    winTips: [
      "List bar admissions and clearance levels by individual attorney rather than an aggregate firm statement, since staffing-based legal RFPs score named-credential detail directly.",
      "Name your e-discovery platform and processing throughput capacity explicitly for document review task orders, as this is frequently a scored technical factor, not an assumed capability.",
      "Detail your conflict-of-interest screening process and confidentiality protocols, since federal legal engagements weight this more heavily than in typical commercial legal RFPs.",
      "For immigration court support work, cite specific case volume handled and adjudication turnaround time from comparable EOIR or USCIS engagements.",
    ],
    commonRfpTypes: [
      "Document review and e-discovery support",
      "Attorney and paralegal staffing task orders",
      "Immigration case processing support",
      "Regulatory and litigation support services",
    ],
  },
  {
    slug: "marketing-communications-rfps",
    name: "Marketing & Communications",
    title: "Marketing RFPs: Win Government Contracts",
    metaDescription:
      "Win marketing and communications government contracts with AI-drafted RFPs. Explore top agency buyers, NAICS codes, certifications, and win tips.",
    heroHeadline: "Win Marketing & Communications Government Contracts",
    overview:
      "Federal marketing and communications work spans public health campaigns, recruitment advertising, and public diplomacy content, with HHS/CDC public health messaging and DoD recruitment marketing among the largest recurring buys. Agencies increasingly require Section 508 accessibility compliance and plain-language standards under the Plain Writing Act as baseline technical requirements rather than optional best practices. Paid media buys must navigate specific federal advertising placement rules, and campaign effectiveness is measured against agency-defined behavior-change metrics rather than typical commercial marketing KPIs like engagement rate alone. Creative concept testing with the actual target demographic, not internal agency stakeholders, is frequently a distinct scored deliverable in these RFPs.",
    marketSize: "$4.1B annually",
    topAgencies: [
      "Department of Health and Human Services (CDC)",
      "Department of Defense (recruitment commands)",
      "Department of State",
      "U.S. Census Bureau",
      "Department of Veterans Affairs",
    ],
    keyNaicsCodes: [
      "541810 - Advertising Agencies",
      "541820 - Public Relations Agencies",
      "541613 - Marketing Consulting Services",
    ],
    certifications: [
      "Section 508 Accessibility Compliance",
      "Plain Writing Act Compliance Proficiency",
      "Google/Meta Certified Media Buying Credentials",
      "GSA MAS Schedule (Marketing/Advertising)",
    ],
    winTips: [
      "Show Section 508 accessibility testing built into your creative production workflow, since non-compliant deliverables are a common source of post-award rework and disputes.",
      "Tie proposed campaign KPIs to the agency's stated behavior-change objective (vaccination uptake, enlistment, program enrollment) rather than generic reach and impression metrics.",
      "Include target-audience concept testing methodology as a distinct deliverable with a defined sample size, since agencies increasingly score audience validation separately from creative quality.",
      "Address federal media buying compliance (equal opportunity placement, appropriations restrictions on lobbying-adjacent content) explicitly to avoid technical non-responsiveness findings.",
    ],
    commonRfpTypes: [
      "Public health and behavior-change ad campaigns",
      "Recruitment and outreach marketing services",
      "Public affairs and strategic communications support",
      "Brand and creative development contracts",
    ],
  },
  {
    slug: "data-analytics-rfps",
    name: "Data Analytics",
    title: "Data Analytics RFPs: Win Govt Contracts",
    metaDescription:
      "Win data analytics government contracts with AI-powered RFP writing. Explore top federal buyers, NAICS codes, certifications, and proposal win tips.",
    heroHeadline: "Win Data Analytics Government Contracts",
    overview:
      "Federal data analytics demand has expanded rapidly as agencies implement the Federal Data Strategy and Evidence Act requirements to use data more systematically in policy and operational decisions. DoD, DHS, and CMS run the largest analytics programs, spanning predictive maintenance analytics, fraud detection, and population health analysis of claims data. Data governance and lineage documentation have become explicit technical requirements as agencies face increasing scrutiny over algorithmic decision-making and data quality in mission-critical systems. Contractors who can demonstrate rigorous data validation methodology and clear visualization for non-technical decision-makers consistently outperform those who lead only with model sophistication.",
    marketSize: "$10.3B annually",
    topAgencies: [
      "Department of Defense",
      "Department of Homeland Security",
      "Centers for Medicare & Medicaid Services (HHS)",
      "U.S. Census Bureau",
      "Internal Revenue Service",
    ],
    keyNaicsCodes: [
      "541511 - Custom Computer Programming Services",
      "518210 - Data Processing, Hosting, and Related Services",
      "541690 - Other Scientific and Technical Consulting Services",
    ],
    certifications: [
      "FedRAMP Moderate/High (for hosted analytics platforms)",
      "NIST AI Risk Management Framework Alignment",
      "ISO/IEC 27001",
      "CAP (Certified Analytics Professional) staff credentials",
    ],
    winTips: [
      "Document your data governance and lineage tracking methodology explicitly, since Evidence Act compliance now appears as a distinct scored factor in most federal analytics RFPs.",
      "Show data quality validation steps (completeness, accuracy, bias testing) with specific metrics rather than asserting 'clean, reliable data' as a general claim.",
      "Include decision-maker-facing visualization examples in your technical volume, since agencies specifically evaluate how analytics outputs translate to non-technical program staff.",
      "For predictive or fraud-detection models, address false-positive rate management explicitly, since operational burden from false positives is a recurring complaint in past federal deployments.",
    ],
    commonRfpTypes: [
      "Predictive analytics and fraud detection systems",
      "Data governance and Evidence Act compliance support",
      "Business intelligence and dashboard development",
      "Population health and claims data analysis",
    ],
  },
  {
    slug: "artificial-intelligence-rfps",
    name: "Artificial Intelligence",
    title: "AI RFPs: Win Government Contracts",
    metaDescription:
      "Win artificial intelligence government contracts with AI-powered RFP writing. Explore CDAO and DARPA buyers, NAICS codes, and specific win tips.",
    heroHeadline: "Win Artificial Intelligence Government Contracts",
    overview:
      "Federal AI procurement has accelerated sharply since the establishment of DoD's Chief Digital and AI Office (CDAO) and OMB's government-wide AI governance requirements under recent executive orders, which mandate risk classification and human-in-the-loop review for higher-impact AI use cases. DARPA and the intelligence community continue funding frontier AI research, while CDAO, DHS, and civilian CIO offices increasingly buy applied AI for operational use cases like predictive logistics and document processing. Responsible AI documentation, including model cards, bias testing results, and explainability methodology, has moved from optional to functionally mandatory in technical evaluations. Contractors that can show a working, tested system rather than a conceptual AI capability statement have a decisive advantage given widespread agency skepticism after several high-profile AI vendor overpromises.",
    marketSize: "$6.4B annually",
    topAgencies: [
      "Department of Defense (Chief Digital and AI Office)",
      "Defense Advanced Research Projects Agency (DARPA)",
      "Department of Homeland Security",
      "National Institutes of Health",
      "General Services Administration",
    ],
    keyNaicsCodes: [
      "541511 - Custom Computer Programming Services",
      "541715 - R&D in Physical, Engineering, and Life Sciences",
      "518210 - Data Processing, Hosting, and Related Services",
    ],
    certifications: [
      "NIST AI Risk Management Framework (AI RMF) Alignment",
      "FedRAMP Moderate/High (for hosted AI platforms)",
      "DoD Responsible AI Guidelines Compliance",
      "ISO/IEC 42001 AI Management System",
    ],
    winTips: [
      "Submit a working demo or documented pilot results rather than a conceptual capability description, since evaluators are explicitly instructed to discount unproven AI claims after past vendor overpromises.",
      "Provide a model card with bias testing results and explainability methodology, since NIST AI RMF alignment is increasingly a scored requirement, not a nice-to-have.",
      "Address human-in-the-loop review points explicitly for any higher-risk use case, since unmitigated full-autonomy proposals face heightened scrutiny under current federal AI governance policy.",
      "Show data provenance and training data rights clearly, as intellectual property and data-sourcing disputes are a growing source of federal AI procurement protests.",
    ],
    commonRfpTypes: [
      "Applied AI/ML pilot and operational deployment",
      "Predictive maintenance and logistics AI systems",
      "Document processing and natural language AI",
      "Responsible AI governance and risk assessment support",
    ],
  },
  {
    slug: "medical-biotech-rfps",
    name: "Medical & Biotech",
    title: "Medical & Biotech RFPs: Win Govt Contracts",
    metaDescription:
      "Win medical and biotech government contracts with AI-powered RFP writing. Explore BARDA and NIH buyers, NAICS codes, and specific proposal win tips.",
    heroHeadline: "Win Medical & Biotech Government Contracts",
    overview:
      "Federal medical and biotech procurement spans vaccine and therapeutic development, medical countermeasure stockpiling, and clinical research support, with BARDA and NIH together representing the largest and most methodologically rigorous buying centers in government. BARDA's Other Transaction Authority agreements have become the dominant vehicle for pandemic preparedness and advanced development work, offering faster award timelines than traditional FAR contracts in exchange for milestone-based deliverables. FDA regulatory pathway experience is treated as a near-mandatory qualification, since agencies need confidence that funded products can actually reach approval, not just complete research. Good Manufacturing Practice (GMP) and Good Clinical Practice (GCP) compliance documentation is scrutinized as closely as the underlying science in technical evaluations.",
    marketSize: "$15.8B annually",
    topAgencies: [
      "Biomedical Advanced Research and Development Authority (BARDA, HHS)",
      "National Institutes of Health",
      "Department of Veterans Affairs",
      "Department of Defense (Defense Health Agency)",
      "Food and Drug Administration",
    ],
    keyNaicsCodes: [
      "541714 - Research and Development in Biotechnology",
      "621511 - Medical Laboratories",
      "325414 - Biological Product (except Diagnostic) Manufacturing",
    ],
    certifications: [
      "cGMP (Current Good Manufacturing Practice) Compliance",
      "GCP (Good Clinical Practice) Certification",
      "CLIA (Clinical Laboratory Improvement Amendments) Certification",
      "FDA Regulatory Pathway Documentation (IND/BLA experience)",
    ],
    winTips: [
      "Cite specific FDA regulatory pathway experience (IND, BLA, or EUA submissions) by name and outcome, since agencies weight regulatory success history above pure research capability.",
      "Present GMP and GCP compliance documentation as a dedicated section, not folded into general quality assurance language, since biotech technical reviewers evaluate this independently.",
      "For BARDA OTA proposals, structure your milestone plan around go/no-go decision points with clear, objective success criteria rather than continuous incremental progress.",
      "Show manufacturing scale-up and supply chain resilience explicitly for any countermeasure or vaccine proposal, since production capacity risk is scrutinized as heavily as clinical efficacy data.",
    ],
    commonRfpTypes: [
      "Medical countermeasure development (BARDA OTA)",
      "Clinical research and trial support services",
      "Biological product manufacturing and stockpiling",
      "Medical laboratory and diagnostic testing services",
    ],
  },
];

export function getIndustry(slug: string): IndustryPage | undefined {
  return industries.find((i) => i.slug === slug);
}

export function getAllIndustrySlugs(): string[] {
  return industries.map((i) => i.slug);
}
