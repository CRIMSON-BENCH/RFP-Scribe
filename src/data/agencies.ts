export interface Agency {
  slug: string;
  name: string;
  abbreviation: string;
  title: string;
  metaDescription: string;
  description: string;
  annualBudget: string;
  contractSpending: string;
  topNaicsCodes: { code: string; name: string }[];
  commonSetAsides: string[];
  topContractTypes: string[];
  evaluationPriorities: string[];
  tips: string[];
  headquarters: string;
  website: string;
}

export const agencies: Agency[] = [
  // ─── 1. Department of Defense (DOD) ────────────────────────────────────────
  {
    slug: "department-of-defense",
    name: "Department of Defense",
    abbreviation: "DOD",
    title: "Win DOD Contracts | RFPScribe",
    metaDescription:
      "Write winning proposals for Department of Defense contracts. AI-powered RFP tools tailored to DOD evaluation criteria, NAICS codes, and procurement processes.",
    description:
      "The DOD is the largest contracting agency in the federal government, spending over $400 billion annually on everything from weapons systems to IT modernization. Winning proposals must demonstrate deep understanding of mission requirements, compliance with DFARS and ITAR regulations, and the ability to support operations across combatant commands. Past performance on similarly scoped defense contracts is heavily weighted.",
    annualBudget: "$886 billion",
    contractSpending: "$420 billion",
    topNaicsCodes: [
      { code: "541330", name: "Engineering Services" },
      { code: "541512", name: "Computer Systems Design Services" },
      { code: "336411", name: "Aircraft Manufacturing" },
      { code: "541711", name: "Research and Development in Biotechnology" },
      { code: "561210", name: "Facilities Support Services" },
    ],
    commonSetAsides: [
      "Small Business",
      "Service-Disabled Veteran-Owned Small Business (SDVOSB)",
      "HUBZone",
      "8(a) Business Development",
      "Women-Owned Small Business (WOSB)",
    ],
    topContractTypes: [
      "Cost-Plus-Fixed-Fee (CPFF)",
      "Firm-Fixed-Price (FFP)",
      "Cost-Plus-Incentive-Fee (CPIF)",
      "Time-and-Materials (T&M)",
      "Indefinite Delivery/Indefinite Quantity (IDIQ)",
    ],
    evaluationPriorities: [
      "Technical Approach",
      "Past Performance",
      "Cost/Price Realism",
      "Management Approach",
      "Security Clearance Capability",
    ],
    tips: [
      "Ensure all personnel hold or can obtain required security clearances before submitting.",
      "Reference specific DFARS clauses and demonstrate CMMC compliance readiness.",
      "Highlight experience with Joint All-Domain Command and Control (JADC2) where relevant.",
      "Use DOD-specific terminology and reference applicable Military Standards (MIL-STDs).",
      "Address supply chain risk management and domestic sourcing requirements.",
    ],
    headquarters: "The Pentagon, Arlington, VA",
    website: "https://www.defense.gov",
  },

  // ─── 2. Department of the Army ─────────────────────────────────────────────
  {
    slug: "department-of-the-army",
    name: "Department of the Army",
    abbreviation: "Army",
    title: "Win Army Contracts | RFPScribe",
    metaDescription:
      "Write winning proposals for U.S. Army contracts. AI-powered RFP tools for Army procurement, including weapons systems, IT modernization, and logistics.",
    description:
      "The Army is the largest branch of the U.S. military and one of the biggest federal buyers of IT services, logistics support, and combat systems. Proposals should address Army modernization priorities including long-range precision fires, next-generation combat vehicles, and network modernization. Demonstrating experience with Army-specific contracting commands like ACC and PEO structures significantly strengthens bids.",
    annualBudget: "$185 billion",
    contractSpending: "$95 billion",
    topNaicsCodes: [
      { code: "336992", name: "Military Armored Vehicle Manufacturing" },
      { code: "541330", name: "Engineering Services" },
      { code: "541512", name: "Computer Systems Design Services" },
      { code: "561210", name: "Facilities Support Services" },
      { code: "488510", name: "Freight Transportation Arrangement" },
    ],
    commonSetAsides: [
      "Small Business",
      "Service-Disabled Veteran-Owned Small Business (SDVOSB)",
      "8(a) Business Development",
      "HUBZone",
      "Women-Owned Small Business (WOSB)",
    ],
    topContractTypes: [
      "Firm-Fixed-Price (FFP)",
      "Cost-Plus-Fixed-Fee (CPFF)",
      "Cost-Plus-Award-Fee (CPAF)",
      "Indefinite Delivery/Indefinite Quantity (IDIQ)",
      "Time-and-Materials (T&M)",
    ],
    evaluationPriorities: [
      "Technical Approach",
      "Past Performance",
      "Price Reasonableness",
      "Management Approach",
      "Transition Plan",
    ],
    tips: [
      "Reference Army Modernization Priorities and how your solution supports them.",
      "Demonstrate experience working with Army Contracting Command (ACC) structures.",
      "Address Army Regulation (AR) compliance relevant to the contract scope.",
      "Include a detailed transition plan showing minimal disruption to ongoing operations.",
      "Highlight field-tested solutions and Technology Readiness Levels (TRL) where applicable.",
    ],
    headquarters: "The Pentagon, Arlington, VA",
    website: "https://www.army.mil",
  },

  // ─── 3. Department of the Navy ─────────────────────────────────────────────
  {
    slug: "department-of-the-navy",
    name: "Department of the Navy",
    abbreviation: "Navy",
    title: "Win Navy Contracts | RFPScribe",
    metaDescription:
      "Write winning proposals for U.S. Navy contracts. AI-powered RFP tools for naval procurement including shipbuilding, IT systems, and maritime logistics.",
    description:
      "The Navy procures across shipbuilding, aviation, weapons systems, IT infrastructure, and base operations support. Proposals must address unique maritime operating environments and demonstrate understanding of naval warfare systems. The Navy emphasizes cybersecurity compliance under the RMF framework and values contractors who understand the Total Ship Systems Engineering approach.",
    annualBudget: "$255 billion",
    contractSpending: "$110 billion",
    topNaicsCodes: [
      { code: "336611", name: "Ship Building and Repairing" },
      { code: "336414", name: "Guided Missile and Space Vehicle Manufacturing" },
      { code: "541512", name: "Computer Systems Design Services" },
      { code: "541330", name: "Engineering Services" },
      { code: "336413", name: "Other Aircraft Parts Manufacturing" },
    ],
    commonSetAsides: [
      "Small Business",
      "Service-Disabled Veteran-Owned Small Business (SDVOSB)",
      "8(a) Business Development",
      "HUBZone",
      "Women-Owned Small Business (WOSB)",
    ],
    topContractTypes: [
      "Cost-Plus-Incentive-Fee (CPIF)",
      "Cost-Plus-Fixed-Fee (CPFF)",
      "Firm-Fixed-Price (FFP)",
      "Indefinite Delivery/Indefinite Quantity (IDIQ)",
      "Fixed-Price-Incentive-Fee (FPIF)",
    ],
    evaluationPriorities: [
      "Technical Approach",
      "Past Performance",
      "Cost Realism",
      "Management Approach",
      "Quality Assurance Plan",
    ],
    tips: [
      "Address Navy-specific cybersecurity requirements including RMF accreditation.",
      "Demonstrate experience with NAVSEA, NAVAIR, or SPAWAR contracting commands.",
      "Highlight understanding of maritime operational environments and MIL-STD requirements.",
      "Reference Project Overmatch and the Navy's distributed maritime operations strategy.",
      "Include a robust quality management plan referencing ISO 9001 or AS9100 certification.",
    ],
    headquarters: "The Pentagon, Arlington, VA",
    website: "https://www.navy.mil",
  },

  // ─── 4. Department of the Air Force ────────────────────────────────────────
  {
    slug: "department-of-the-air-force",
    name: "Department of the Air Force",
    abbreviation: "USAF",
    title: "Win Air Force Contracts | RFPScribe",
    metaDescription:
      "Write winning proposals for U.S. Air Force contracts. AI-powered RFP tools for aerospace procurement, IT systems, and defense technology.",
    description:
      "The Air Force procures advanced aerospace systems, satellite technology, cyber capabilities, and extensive base operations support. Proposals should align with the Air Force's digital transformation strategy and demonstrate understanding of agile acquisition pathways. The Air Force increasingly uses Other Transaction Authority (OTA) agreements and values rapid prototyping capabilities.",
    annualBudget: "$217 billion",
    contractSpending: "$75 billion",
    topNaicsCodes: [
      { code: "336411", name: "Aircraft Manufacturing" },
      { code: "336414", name: "Guided Missile and Space Vehicle Manufacturing" },
      { code: "541512", name: "Computer Systems Design Services" },
      { code: "541330", name: "Engineering Services" },
      { code: "517410", name: "Satellite Telecommunications" },
    ],
    commonSetAsides: [
      "Small Business",
      "Service-Disabled Veteran-Owned Small Business (SDVOSB)",
      "8(a) Business Development",
      "HUBZone",
      "Women-Owned Small Business (WOSB)",
    ],
    topContractTypes: [
      "Firm-Fixed-Price (FFP)",
      "Cost-Plus-Fixed-Fee (CPFF)",
      "Cost-Plus-Award-Fee (CPAF)",
      "Indefinite Delivery/Indefinite Quantity (IDIQ)",
      "Other Transaction Authority (OTA)",
    ],
    evaluationPriorities: [
      "Technical Approach",
      "Past Performance",
      "Cost/Price",
      "Mission Capability",
      "Schedule Adherence",
    ],
    tips: [
      "Align proposals with the Air Force's Digital Transformation strategy.",
      "Demonstrate experience with agile development and DevSecOps practices.",
      "Highlight rapid prototyping and fielding capabilities.",
      "Reference experience working with Air Force Life Cycle Management Center (AFLCMC).",
      "Address CMMC compliance and zero-trust architecture requirements.",
    ],
    headquarters: "The Pentagon, Arlington, VA",
    website: "https://www.af.mil",
  },

  // ─── 5. United States Space Force ──────────────────────────────────────────
  {
    slug: "united-states-space-force",
    name: "United States Space Force",
    abbreviation: "USSF",
    title: "Win Space Force Contracts | RFPScribe",
    metaDescription:
      "Write winning proposals for U.S. Space Force contracts. AI-powered RFP tools for space systems, satellite technology, and space domain awareness.",
    description:
      "The Space Force is the newest military branch, focused on space superiority, satellite operations, and missile warning systems. Proposals should demonstrate expertise in space systems architecture, orbital mechanics, and space domain awareness. As a rapidly growing organization, the Space Force values innovative commercial solutions and is actively expanding its vendor base through commercial space integration.",
    annualBudget: "$30 billion",
    contractSpending: "$15 billion",
    topNaicsCodes: [
      { code: "336414", name: "Guided Missile and Space Vehicle Manufacturing" },
      { code: "517410", name: "Satellite Telecommunications" },
      { code: "541712", name: "Research and Development in Physical Sciences" },
      { code: "541330", name: "Engineering Services" },
      { code: "541512", name: "Computer Systems Design Services" },
    ],
    commonSetAsides: [
      "Small Business",
      "Service-Disabled Veteran-Owned Small Business (SDVOSB)",
      "8(a) Business Development",
      "HUBZone",
    ],
    topContractTypes: [
      "Other Transaction Authority (OTA)",
      "Firm-Fixed-Price (FFP)",
      "Cost-Plus-Fixed-Fee (CPFF)",
      "Indefinite Delivery/Indefinite Quantity (IDIQ)",
      "Cost-Plus-Incentive-Fee (CPIF)",
    ],
    evaluationPriorities: [
      "Technical Innovation",
      "Mission Assurance",
      "Past Performance",
      "Cost Realism",
      "Speed of Delivery",
    ],
    tips: [
      "Emphasize commercial space capabilities and rapid technology insertion.",
      "Demonstrate understanding of space domain awareness and space control missions.",
      "Highlight experience with Space Systems Command (SSC) or legacy SMC contracts.",
      "Address resilient space architecture and anti-jamming capabilities.",
      "Show familiarity with Tactically Responsive Space (TacRS) concepts.",
    ],
    headquarters: "Peterson Space Force Base, Colorado Springs, CO",
    website: "https://www.spaceforce.mil",
  },

  // ─── 6. United States Marine Corps ─────────────────────────────────────────
  {
    slug: "united-states-marine-corps",
    name: "United States Marine Corps",
    abbreviation: "USMC",
    title: "Win Marine Corps Contracts | RFPScribe",
    metaDescription:
      "Write winning proposals for U.S. Marine Corps contracts. AI-powered RFP tools for expeditionary systems, logistics, and combat support.",
    description:
      "The Marine Corps procures expeditionary combat systems, ground vehicles, aviation platforms, and logistics support tailored to rapid-deployment missions. Proposals must address the unique requirements of expeditionary warfare including deployability, sustainability, and austere environment operations. The Marine Corps Force Design 2030 initiative is driving significant investment in unmanned systems and long-range fires.",
    annualBudget: "$53 billion",
    contractSpending: "$18 billion",
    topNaicsCodes: [
      { code: "336992", name: "Military Armored Vehicle Manufacturing" },
      { code: "541512", name: "Computer Systems Design Services" },
      { code: "561210", name: "Facilities Support Services" },
      { code: "541330", name: "Engineering Services" },
      { code: "336411", name: "Aircraft Manufacturing" },
    ],
    commonSetAsides: [
      "Small Business",
      "Service-Disabled Veteran-Owned Small Business (SDVOSB)",
      "8(a) Business Development",
      "HUBZone",
    ],
    topContractTypes: [
      "Firm-Fixed-Price (FFP)",
      "Cost-Plus-Fixed-Fee (CPFF)",
      "Indefinite Delivery/Indefinite Quantity (IDIQ)",
      "Cost-Plus-Award-Fee (CPAF)",
      "Time-and-Materials (T&M)",
    ],
    evaluationPriorities: [
      "Technical Approach",
      "Past Performance",
      "Price Reasonableness",
      "Expeditionary Suitability",
      "Logistics Supportability",
    ],
    tips: [
      "Address Force Design 2030 and how your solution supports stand-in forces.",
      "Demonstrate expeditionary capability: lightweight, deployable, sustainable in austere conditions.",
      "Highlight experience with Marine Corps Systems Command (MCSC) procurements.",
      "Show understanding of distributed maritime operations and littoral combat.",
      "Include maintainability and logistics footprint reduction in your technical approach.",
    ],
    headquarters: "The Pentagon, Arlington, VA",
    website: "https://www.marines.mil",
  },

  // ─── 7. Defense Logistics Agency (DLA) ─────────────────────────────────────
  {
    slug: "defense-logistics-agency",
    name: "Defense Logistics Agency",
    abbreviation: "DLA",
    title: "Win DLA Contracts | RFPScribe",
    metaDescription:
      "Write winning proposals for Defense Logistics Agency contracts. AI-powered RFP tools for military supply chain, fuel, and spare parts procurement.",
    description:
      "DLA manages the global defense supply chain, providing food, fuel, spare parts, and construction materials to all military branches. DLA is one of the largest contracting agencies by transaction volume, processing millions of orders annually. Proposals should emphasize supply chain reliability, on-time delivery performance, and the ability to scale rapidly during contingency operations.",
    annualBudget: "$42 billion",
    contractSpending: "$38 billion",
    topNaicsCodes: [
      { code: "324110", name: "Petroleum Refineries" },
      { code: "311999", name: "All Other Miscellaneous Food Manufacturing" },
      { code: "332510", name: "Hardware Manufacturing" },
      { code: "424690", name: "Other Chemical and Allied Products Wholesale" },
      { code: "339113", name: "Surgical Appliance and Supplies Manufacturing" },
    ],
    commonSetAsides: [
      "Small Business",
      "Service-Disabled Veteran-Owned Small Business (SDVOSB)",
      "8(a) Business Development",
      "HUBZone",
      "Women-Owned Small Business (WOSB)",
    ],
    topContractTypes: [
      "Firm-Fixed-Price (FFP)",
      "Indefinite Delivery/Indefinite Quantity (IDIQ)",
      "Basic Ordering Agreement (BOA)",
      "Blanket Purchase Agreement (BPA)",
      "Fixed-Price with Economic Price Adjustment (FP-EPA)",
    ],
    evaluationPriorities: [
      "Price",
      "Delivery Schedule",
      "Past Performance",
      "Technical Acceptability",
      "Supply Chain Reliability",
    ],
    tips: [
      "DLA often uses Lowest Price Technically Acceptable (LPTA) evaluations.",
      "Demonstrate a robust supply chain with warehouse and distribution capabilities.",
      "Highlight ability to meet surge requirements during contingency operations.",
      "Ensure compliance with Buy American Act and Berry Amendment requirements.",
      "Register in DLA Internet Bid Board System (DIBBS) for automated solicitations.",
    ],
    headquarters: "Fort Belvoir, VA",
    website: "https://www.dla.mil",
  },

  // ─── 8. Defense Information Systems Agency (DISA) ──────────────────────────
  {
    slug: "defense-information-systems-agency",
    name: "Defense Information Systems Agency",
    abbreviation: "DISA",
    title: "Win DISA Contracts | RFPScribe",
    metaDescription:
      "Write winning proposals for DISA contracts. AI-powered RFP tools for defense IT infrastructure, cybersecurity, and cloud computing procurement.",
    description:
      "DISA provides global IT infrastructure and cybersecurity services to the DOD, managing the Defense Information Systems Network (DISN) and cloud services through milCloud. Proposals must demonstrate expertise in enterprise-scale network operations, zero-trust architecture, and DISA Security Technical Implementation Guides (STIGs). DISA heavily values FedRAMP and Impact Level 5/6 cloud authorization experience.",
    annualBudget: "$12 billion",
    contractSpending: "$8 billion",
    topNaicsCodes: [
      { code: "541512", name: "Computer Systems Design Services" },
      { code: "517110", name: "Wired Telecommunications Carriers" },
      { code: "518210", name: "Data Processing and Hosting Services" },
      { code: "541519", name: "Other Computer Related Services" },
      { code: "541511", name: "Custom Computer Programming Services" },
    ],
    commonSetAsides: [
      "Small Business",
      "Service-Disabled Veteran-Owned Small Business (SDVOSB)",
      "8(a) Business Development",
      "HUBZone",
    ],
    topContractTypes: [
      "Indefinite Delivery/Indefinite Quantity (IDIQ)",
      "Firm-Fixed-Price (FFP)",
      "Cost-Plus-Fixed-Fee (CPFF)",
      "Time-and-Materials (T&M)",
      "Labor-Hour",
    ],
    evaluationPriorities: [
      "Technical Approach",
      "Cybersecurity Compliance",
      "Past Performance",
      "Cost/Price",
      "Security Clearance Capacity",
    ],
    tips: [
      "Demonstrate deep familiarity with DISA STIGs and the DOD Cloud Computing SRG.",
      "Address zero-trust architecture and comply with DOD Zero Trust Reference Architecture.",
      "Highlight IL4/IL5/IL6 cloud authorization experience.",
      "Show experience managing enterprise-scale network operations at global scope.",
      "Reference DISA contract vehicles like ENCORE III and Encore III SB.",
    ],
    headquarters: "Fort Meade, MD",
    website: "https://www.disa.mil",
  },

  // ─── 9. Missile Defense Agency (MDA) ───────────────────────────────────────
  {
    slug: "missile-defense-agency",
    name: "Missile Defense Agency",
    abbreviation: "MDA",
    title: "Win MDA Contracts | RFPScribe",
    metaDescription:
      "Write winning proposals for Missile Defense Agency contracts. AI-powered RFP tools for missile defense systems, sensors, and integration.",
    description:
      "MDA develops and fields the Ballistic Missile Defense System (BMDS), including Ground-based Midcourse Defense, Aegis, THAAD, and Patriot systems. Proposals require demonstrated expertise in systems integration, advanced sensor technology, and missile defense architecture. MDA contracts typically require Top Secret/SCI clearances and demand rigorous systems engineering and test approaches.",
    annualBudget: "$12 billion",
    contractSpending: "$9 billion",
    topNaicsCodes: [
      { code: "336414", name: "Guided Missile and Space Vehicle Manufacturing" },
      { code: "541712", name: "Research and Development in Physical Sciences" },
      { code: "541330", name: "Engineering Services" },
      { code: "334511", name: "Search, Detection, and Navigation Instruments" },
      { code: "541715", name: "R&D in Social Sciences and Humanities" },
    ],
    commonSetAsides: [
      "Small Business",
      "Service-Disabled Veteran-Owned Small Business (SDVOSB)",
      "8(a) Business Development",
    ],
    topContractTypes: [
      "Cost-Plus-Incentive-Fee (CPIF)",
      "Cost-Plus-Fixed-Fee (CPFF)",
      "Cost-Plus-Award-Fee (CPAF)",
      "Firm-Fixed-Price (FFP)",
      "Indefinite Delivery/Indefinite Quantity (IDIQ)",
    ],
    evaluationPriorities: [
      "Technical Approach",
      "Past Performance",
      "Cost Realism",
      "Systems Engineering Methodology",
      "Test and Evaluation Plan",
    ],
    tips: [
      "Demonstrate experience with model-based systems engineering (MBSE) approaches.",
      "Address integration challenges across the layered missile defense architecture.",
      "Highlight test and evaluation experience at MDA test ranges.",
      "Ensure key personnel hold TS/SCI clearances with relevant program access.",
      "Show understanding of the Missile Defense System Operational Test Agency (MDSTOA) process.",
    ],
    headquarters: "Redstone Arsenal, Huntsville, AL",
    website: "https://www.mda.mil",
  },

  // ─── 10. NASA ──────────────────────────────────────────────────────────────
  {
    slug: "nasa",
    name: "National Aeronautics and Space Administration",
    abbreviation: "NASA",
    title: "Win NASA Contracts | RFPScribe",
    metaDescription:
      "Write winning proposals for NASA contracts. AI-powered RFP tools for space exploration, aeronautics research, and scientific mission procurement.",
    description:
      "NASA procures everything from advanced spacecraft and launch services to scientific instruments and IT systems across ten field centers. Proposals must demonstrate technical innovation, safety culture, and mission assurance rigor. NASA uses a unique procurement process with center-specific preferences and values contractors who embrace its collaborative engineering culture and open data practices.",
    annualBudget: "$25 billion",
    contractSpending: "$18 billion",
    topNaicsCodes: [
      { code: "336414", name: "Guided Missile and Space Vehicle Manufacturing" },
      { code: "541712", name: "Research and Development in Physical Sciences" },
      { code: "541330", name: "Engineering Services" },
      { code: "541512", name: "Computer Systems Design Services" },
      { code: "336415", name: "Guided Missile and Space Vehicle Parts Manufacturing" },
    ],
    commonSetAsides: [
      "Small Business",
      "Service-Disabled Veteran-Owned Small Business (SDVOSB)",
      "8(a) Business Development",
      "HUBZone",
      "Women-Owned Small Business (WOSB)",
    ],
    topContractTypes: [
      "Cost-Plus-Award-Fee (CPAF)",
      "Cost-Plus-Fixed-Fee (CPFF)",
      "Firm-Fixed-Price (FFP)",
      "Indefinite Delivery/Indefinite Quantity (IDIQ)",
      "Cost-Plus-Incentive-Fee (CPIF)",
    ],
    evaluationPriorities: [
      "Mission Suitability",
      "Past Performance",
      "Cost/Price",
      "Safety and Mission Assurance",
      "Technical Innovation",
    ],
    tips: [
      "Use NASA-specific evaluation terminology: Mission Suitability, not Technical Approach.",
      "Demonstrate robust safety culture and adherence to NASA-STD-8719 safety standards.",
      "Reference experience with specific NASA centers (JSC, GSFC, JPL, KSC, etc.).",
      "Highlight technology readiness levels (TRL) and maturation plans.",
      "Leverage NASA SEWP V for IT acquisitions and SBIR/STTR for research.",
    ],
    headquarters: "Washington, DC",
    website: "https://www.nasa.gov",
  },

  // ─── 11. Department of Veterans Affairs (VA) ──────────────────────────────
  {
    slug: "department-of-veterans-affairs",
    name: "Department of Veterans Affairs",
    abbreviation: "VA",
    title: "Win VA Contracts | RFPScribe",
    metaDescription:
      "Write winning proposals for Department of Veterans Affairs contracts. AI-powered RFP tools for healthcare, IT modernization, and benefits administration.",
    description:
      "The VA is the second-largest federal agency and operates the nation's largest integrated healthcare system with over 1,300 facilities. Proposals should focus on veteran-centric outcomes, healthcare IT modernization, and experience with VA-specific systems like VistA and the Cerner EHR migration. The VA mandates veteran-owned small business preferences through the Veterans First Contracting Program.",
    annualBudget: "$325 billion",
    contractSpending: "$38 billion",
    topNaicsCodes: [
      { code: "621111", name: "Offices of Physicians" },
      { code: "541512", name: "Computer Systems Design Services" },
      { code: "236220", name: "Commercial and Institutional Building Construction" },
      { code: "524114", name: "Direct Health and Medical Insurance Carriers" },
      { code: "541511", name: "Custom Computer Programming Services" },
    ],
    commonSetAsides: [
      "Service-Disabled Veteran-Owned Small Business (SDVOSB)",
      "Veteran-Owned Small Business (VOSB)",
      "Small Business",
      "8(a) Business Development",
      "Women-Owned Small Business (WOSB)",
    ],
    topContractTypes: [
      "Firm-Fixed-Price (FFP)",
      "Indefinite Delivery/Indefinite Quantity (IDIQ)",
      "Time-and-Materials (T&M)",
      "Blanket Purchase Agreement (BPA)",
      "Cost-Plus-Fixed-Fee (CPFF)",
    ],
    evaluationPriorities: [
      "Technical Approach",
      "Past Performance",
      "Veteran-Owned Status",
      "Price Reasonableness",
      "Veteran-Centric Outcomes",
    ],
    tips: [
      "VA gives mandatory preference to verified SDVOSBs and VOSBs under Veterans First.",
      "Verify your business in the SBA Veteran Small Business Certification program.",
      "Demonstrate experience with VA healthcare systems and HIPAA compliance.",
      "Address the VA's EHR modernization program and Cerner/Oracle Health integration.",
      "Use T4NG and other VA-specific contract vehicles for IT services.",
    ],
    headquarters: "Washington, DC",
    website: "https://www.va.gov",
  },

  // ─── 12. General Services Administration (GSA) ────────────────────────────
  {
    slug: "general-services-administration",
    name: "General Services Administration",
    abbreviation: "GSA",
    title: "Win GSA Contracts | RFPScribe",
    metaDescription:
      "Write winning proposals for GSA contracts and schedule holders. AI-powered RFP tools for government-wide procurement, IT, and facilities management.",
    description:
      "GSA manages government-wide acquisition contracts and the federal real estate portfolio spanning over 370 million square feet. GSA serves as the federal government's primary acquisition arm, managing the Multiple Award Schedule (MAS) program and government-wide contract vehicles like OASIS+ and Alliant 2. Winning proposals emphasize best value, commercial pricing practices, and the ability to serve multiple federal agencies.",
    annualBudget: "$42 billion",
    contractSpending: "$65 billion",
    topNaicsCodes: [
      { code: "541512", name: "Computer Systems Design Services" },
      { code: "236220", name: "Commercial and Institutional Building Construction" },
      { code: "561210", name: "Facilities Support Services" },
      { code: "541611", name: "Administrative Management Consulting" },
      { code: "238220", name: "Plumbing and HVAC Contractors" },
    ],
    commonSetAsides: [
      "Small Business",
      "8(a) Business Development",
      "HUBZone",
      "Service-Disabled Veteran-Owned Small Business (SDVOSB)",
      "Women-Owned Small Business (WOSB)",
    ],
    topContractTypes: [
      "Indefinite Delivery/Indefinite Quantity (IDIQ)",
      "Firm-Fixed-Price (FFP)",
      "Multiple Award Schedule (MAS)",
      "Blanket Purchase Agreement (BPA)",
      "Government-Wide Acquisition Contract (GWAC)",
    ],
    evaluationPriorities: [
      "Technical Approach",
      "Past Performance",
      "Price (Most Favored Customer)",
      "Relevant Experience",
      "Socioeconomic Status",
    ],
    tips: [
      "For MAS offers, provide Commercial Sales Practices documentation with transparent pricing.",
      "Leverage GSA eBuy for RFQ opportunities across all schedule holders.",
      "Demonstrate experience serving multiple federal agencies on simultaneous task orders.",
      "Address GSA's Sustainable Facilities requirements for construction and O&M proposals.",
      "Reference OASIS+ for professional services and Alliant 2 for IT.",
    ],
    headquarters: "Washington, DC",
    website: "https://www.gsa.gov",
  },

  // ─── 13. Department of Homeland Security (DHS) ────────────────────────────
  {
    slug: "department-of-homeland-security",
    name: "Department of Homeland Security",
    abbreviation: "DHS",
    title: "Win DHS Contracts | RFPScribe",
    metaDescription:
      "Write winning proposals for Department of Homeland Security contracts. AI-powered RFP tools for cybersecurity, border security, and emergency management.",
    description:
      "DHS oversees 22 component agencies focused on counterterrorism, cybersecurity, border security, and emergency management. Proposals must address the agency's evolving threat landscape and demonstrate rapid deployment capabilities. DHS prioritizes small business participation and uses several department-wide contract vehicles including EAGLE II and FirstSource III.",
    annualBudget: "$62 billion",
    contractSpending: "$22 billion",
    topNaicsCodes: [
      { code: "541512", name: "Computer Systems Design Services" },
      { code: "561612", name: "Security Guards and Patrol Services" },
      { code: "541519", name: "Other Computer Related Services" },
      { code: "541611", name: "Administrative Management Consulting" },
      { code: "541330", name: "Engineering Services" },
    ],
    commonSetAsides: [
      "Small Business",
      "8(a) Business Development",
      "Service-Disabled Veteran-Owned Small Business (SDVOSB)",
      "HUBZone",
      "Women-Owned Small Business (WOSB)",
    ],
    topContractTypes: [
      "Indefinite Delivery/Indefinite Quantity (IDIQ)",
      "Firm-Fixed-Price (FFP)",
      "Cost-Plus-Fixed-Fee (CPFF)",
      "Time-and-Materials (T&M)",
      "Blanket Purchase Agreement (BPA)",
    ],
    evaluationPriorities: [
      "Technical Approach",
      "Past Performance",
      "Price Reasonableness",
      "Management Approach",
      "Small Business Participation",
    ],
    tips: [
      "Demonstrate understanding of DHS-specific acquisition regulations (HSAR).",
      "Address DHS cybersecurity mandates including CDM and EINSTEIN programs.",
      "Highlight cleared personnel with DHS suitability or Secret clearances.",
      "Use DHS contract vehicles like EAGLE II, FirstSource III, and PACTS III.",
      "Show experience supporting multiple DHS component agencies simultaneously.",
    ],
    headquarters: "Washington, DC",
    website: "https://www.dhs.gov",
  },

  // ─── 14. Customs and Border Protection (CBP) ──────────────────────────────
  {
    slug: "customs-and-border-protection",
    name: "U.S. Customs and Border Protection",
    abbreviation: "CBP",
    title: "Win CBP Contracts | RFPScribe",
    metaDescription:
      "Write winning proposals for CBP contracts. AI-powered RFP tools for border security technology, surveillance systems, and trade facilitation.",
    description:
      "CBP is the largest federal law enforcement agency, responsible for border security, trade facilitation, and immigration enforcement. Proposals should address surveillance technology, detection systems, and trade compliance solutions. CBP increasingly invests in autonomous surveillance systems, biometric identification, and integrated border technology solutions.",
    annualBudget: "$19 billion",
    contractSpending: "$7 billion",
    topNaicsCodes: [
      { code: "561612", name: "Security Guards and Patrol Services" },
      { code: "541512", name: "Computer Systems Design Services" },
      { code: "334511", name: "Search, Detection, and Navigation Instruments" },
      { code: "541330", name: "Engineering Services" },
      { code: "561210", name: "Facilities Support Services" },
    ],
    commonSetAsides: [
      "Small Business",
      "8(a) Business Development",
      "Service-Disabled Veteran-Owned Small Business (SDVOSB)",
      "HUBZone",
    ],
    topContractTypes: [
      "Firm-Fixed-Price (FFP)",
      "Indefinite Delivery/Indefinite Quantity (IDIQ)",
      "Time-and-Materials (T&M)",
      "Blanket Purchase Agreement (BPA)",
      "Cost-Plus-Fixed-Fee (CPFF)",
    ],
    evaluationPriorities: [
      "Technical Approach",
      "Past Performance",
      "Price Reasonableness",
      "Operational Readiness",
      "Personnel Qualifications",
    ],
    tips: [
      "Address CBP's integrated border enforcement technology requirements.",
      "Demonstrate biometric and facial recognition system experience.",
      "Highlight ability to deploy solutions in remote and austere border environments.",
      "Show understanding of the Automated Commercial Environment (ACE) for trade contracts.",
      "Ensure all proposed personnel can obtain CBP Background Investigation clearance.",
    ],
    headquarters: "Washington, DC",
    website: "https://www.cbp.gov",
  },

  // ─── 15. Immigration and Customs Enforcement (ICE) ────────────────────────
  {
    slug: "immigration-and-customs-enforcement",
    name: "U.S. Immigration and Customs Enforcement",
    abbreviation: "ICE",
    title: "Win ICE Contracts | RFPScribe",
    metaDescription:
      "Write winning proposals for ICE contracts. AI-powered RFP tools for immigration enforcement, investigations, and detention facility management.",
    description:
      "ICE enforces immigration and customs laws through Homeland Security Investigations (HSI) and Enforcement and Removal Operations (ERO). Proposals should demonstrate expertise in law enforcement support, detention facility management, or financial investigations technology. ICE values contractors who can rapidly scale operations and maintain strict chain-of-custody and evidence management protocols.",
    annualBudget: "$9 billion",
    contractSpending: "$4.5 billion",
    topNaicsCodes: [
      { code: "561612", name: "Security Guards and Patrol Services" },
      { code: "541611", name: "Administrative Management Consulting" },
      { code: "541512", name: "Computer Systems Design Services" },
      { code: "561210", name: "Facilities Support Services" },
      { code: "488510", name: "Freight Transportation Arrangement" },
    ],
    commonSetAsides: [
      "Small Business",
      "8(a) Business Development",
      "Service-Disabled Veteran-Owned Small Business (SDVOSB)",
      "HUBZone",
    ],
    topContractTypes: [
      "Firm-Fixed-Price (FFP)",
      "Indefinite Delivery/Indefinite Quantity (IDIQ)",
      "Cost-Plus-Fixed-Fee (CPFF)",
      "Time-and-Materials (T&M)",
      "Blanket Purchase Agreement (BPA)",
    ],
    evaluationPriorities: [
      "Technical Approach",
      "Past Performance",
      "Price Reasonableness",
      "Staffing Plan",
      "Quality Control Plan",
    ],
    tips: [
      "Demonstrate experience supporting federal law enforcement operations.",
      "Address compliance with detention standards and oversight requirements.",
      "Highlight surge staffing capabilities for rapid operational scaling.",
      "Show experience with case management and evidence tracking systems.",
      "Ensure personnel can pass extensive background investigations.",
    ],
    headquarters: "Washington, DC",
    website: "https://www.ice.gov",
  },

  // ─── 16. Transportation Security Administration (TSA) ─────────────────────
  {
    slug: "transportation-security-administration",
    name: "Transportation Security Administration",
    abbreviation: "TSA",
    title: "Win TSA Contracts | RFPScribe",
    metaDescription:
      "Write winning proposals for TSA contracts. AI-powered RFP tools for aviation security, screening technology, and transportation security systems.",
    description:
      "TSA secures the nation's transportation systems, primarily aviation, through passenger and baggage screening across 440+ airports. Proposals should demonstrate expertise in security screening technology, biometrics, and large-scale workforce management. TSA is modernizing checkpoint technology and expanding PreCheck enrollment, creating opportunities in AI-driven threat detection and identity verification.",
    annualBudget: "$11 billion",
    contractSpending: "$4 billion",
    topNaicsCodes: [
      { code: "561612", name: "Security Guards and Patrol Services" },
      { code: "334511", name: "Search, Detection, and Navigation Instruments" },
      { code: "541512", name: "Computer Systems Design Services" },
      { code: "541330", name: "Engineering Services" },
      { code: "611430", name: "Professional and Management Development Training" },
    ],
    commonSetAsides: [
      "Small Business",
      "8(a) Business Development",
      "Service-Disabled Veteran-Owned Small Business (SDVOSB)",
      "HUBZone",
    ],
    topContractTypes: [
      "Firm-Fixed-Price (FFP)",
      "Indefinite Delivery/Indefinite Quantity (IDIQ)",
      "Cost-Plus-Fixed-Fee (CPFF)",
      "Blanket Purchase Agreement (BPA)",
      "Time-and-Materials (T&M)",
    ],
    evaluationPriorities: [
      "Technical Approach",
      "Past Performance",
      "Price Reasonableness",
      "Deployment Schedule",
      "Training Plan",
    ],
    tips: [
      "Demonstrate experience with Credential Authentication Technology (CAT) systems.",
      "Address TSA's Computed Tomography (CT) checkpoint screening modernization.",
      "Highlight biometric identity verification and enrollment experience.",
      "Show capability for nationwide deployment and maintenance across 440+ airports.",
      "Reference TSA's Innovation Task Force (ITF) for emerging technology solutions.",
    ],
    headquarters: "Springfield, VA",
    website: "https://www.tsa.gov",
  },

  // ─── 17. Federal Emergency Management Agency (FEMA) ───────────────────────
  {
    slug: "federal-emergency-management-agency",
    name: "Federal Emergency Management Agency",
    abbreviation: "FEMA",
    title: "Win FEMA Contracts | RFPScribe",
    metaDescription:
      "Write winning proposals for FEMA contracts. AI-powered RFP tools for disaster response, emergency management, and hazard mitigation.",
    description:
      "FEMA coordinates federal disaster response and recovery, managing billions in emergency preparedness grants and disaster relief operations. Proposals must demonstrate rapid mobilization capability, experience with the Stafford Act, and the ability to operate under National Incident Management System (NIMS) frameworks. FEMA increasingly pre-positions contracts to enable faster disaster response.",
    annualBudget: "$35 billion",
    contractSpending: "$8 billion",
    topNaicsCodes: [
      { code: "236220", name: "Commercial and Institutional Building Construction" },
      { code: "561210", name: "Facilities Support Services" },
      { code: "562910", name: "Remediation Services" },
      { code: "541611", name: "Administrative Management Consulting" },
      { code: "488510", name: "Freight Transportation Arrangement" },
    ],
    commonSetAsides: [
      "Small Business",
      "8(a) Business Development",
      "HUBZone",
      "Service-Disabled Veteran-Owned Small Business (SDVOSB)",
      "Women-Owned Small Business (WOSB)",
    ],
    topContractTypes: [
      "Indefinite Delivery/Indefinite Quantity (IDIQ)",
      "Firm-Fixed-Price (FFP)",
      "Time-and-Materials (T&M)",
      "Cost-Plus-Fixed-Fee (CPFF)",
      "Blanket Purchase Agreement (BPA)",
    ],
    evaluationPriorities: [
      "Technical Approach",
      "Past Performance",
      "Price Reasonableness",
      "Mobilization Speed",
      "Surge Capacity",
    ],
    tips: [
      "Demonstrate 72-hour mobilization capability for disaster response contracts.",
      "Show NIMS/ICS certification and experience operating in unified command structures.",
      "Highlight experience with FEMA Public Assistance and Hazard Mitigation programs.",
      "Address ability to scale workforce rapidly during major disaster declarations.",
      "Pre-position resources and maintain standby personnel for pre-awarded IDIQ contracts.",
    ],
    headquarters: "Washington, DC",
    website: "https://www.fema.gov",
  },

  // ─── 18. United States Secret Service ─────────────────────────────────────
  {
    slug: "united-states-secret-service",
    name: "United States Secret Service",
    abbreviation: "USSS",
    title: "Win Secret Service Contracts | RFPScribe",
    metaDescription:
      "Write winning proposals for Secret Service contracts. AI-powered RFP tools for protective operations, financial crimes investigation, and security technology.",
    description:
      "The Secret Service conducts protective operations for senior government officials and investigates financial crimes including counterfeiting and cyber fraud. Proposals require demonstrated expertise in protective security technology, cybersecurity, or financial forensics. Due to the sensitive nature of operations, all contracts require thorough background investigations and many require Top Secret clearances.",
    annualBudget: "$3.2 billion",
    contractSpending: "$1.2 billion",
    topNaicsCodes: [
      { code: "561612", name: "Security Guards and Patrol Services" },
      { code: "541512", name: "Computer Systems Design Services" },
      { code: "334511", name: "Search, Detection, and Navigation Instruments" },
      { code: "541519", name: "Other Computer Related Services" },
      { code: "541611", name: "Administrative Management Consulting" },
    ],
    commonSetAsides: [
      "Small Business",
      "8(a) Business Development",
      "Service-Disabled Veteran-Owned Small Business (SDVOSB)",
    ],
    topContractTypes: [
      "Firm-Fixed-Price (FFP)",
      "Indefinite Delivery/Indefinite Quantity (IDIQ)",
      "Time-and-Materials (T&M)",
      "Blanket Purchase Agreement (BPA)",
      "Cost-Plus-Fixed-Fee (CPFF)",
    ],
    evaluationPriorities: [
      "Technical Approach",
      "Past Performance",
      "Security Clearance Capacity",
      "Price Reasonableness",
      "Personnel Qualifications",
    ],
    tips: [
      "All key personnel must be able to obtain Top Secret clearances.",
      "Demonstrate experience supporting protective operations or dignitary security.",
      "Highlight cybercrime investigation and digital forensics capabilities.",
      "Address physical security technology integration for protective venues.",
      "Show understanding of National Special Security Events (NSSE) operations.",
    ],
    headquarters: "Washington, DC",
    website: "https://www.secretservice.gov",
  },

  // ─── 19. United States Coast Guard ────────────────────────────────────────
  {
    slug: "united-states-coast-guard",
    name: "United States Coast Guard",
    abbreviation: "USCG",
    title: "Win Coast Guard Contracts | RFPScribe",
    metaDescription:
      "Write winning proposals for Coast Guard contracts. AI-powered RFP tools for maritime security, cutter procurement, and marine environmental protection.",
    description:
      "The Coast Guard conducts maritime law enforcement, search and rescue, port security, and environmental protection missions. Proposals should address maritime-specific requirements including vessel maintenance, navigation systems, and command-and-control technology. The Coast Guard's major acquisition programs include cutter recapitalization and C4ISR modernization, requiring shipbuilding and systems integration expertise.",
    annualBudget: "$14 billion",
    contractSpending: "$4 billion",
    topNaicsCodes: [
      { code: "336611", name: "Ship Building and Repairing" },
      { code: "541512", name: "Computer Systems Design Services" },
      { code: "541330", name: "Engineering Services" },
      { code: "336413", name: "Other Aircraft Parts Manufacturing" },
      { code: "561210", name: "Facilities Support Services" },
    ],
    commonSetAsides: [
      "Small Business",
      "Service-Disabled Veteran-Owned Small Business (SDVOSB)",
      "8(a) Business Development",
      "HUBZone",
    ],
    topContractTypes: [
      "Firm-Fixed-Price (FFP)",
      "Cost-Plus-Fixed-Fee (CPFF)",
      "Indefinite Delivery/Indefinite Quantity (IDIQ)",
      "Cost-Plus-Incentive-Fee (CPIF)",
      "Time-and-Materials (T&M)",
    ],
    evaluationPriorities: [
      "Technical Approach",
      "Past Performance",
      "Cost Realism",
      "Schedule Performance",
      "Safety Record",
    ],
    tips: [
      "Address Coast Guard-specific mission areas: maritime safety, security, and stewardship.",
      "Demonstrate shipbuilding or marine systems maintenance experience.",
      "Highlight compliance with USCG and International Maritime Organization (IMO) standards.",
      "Show understanding of the Coast Guard's multi-mission platform requirements.",
      "Reference the Coast Guard's Surface and Air Asset recapitalization programs.",
    ],
    headquarters: "Washington, DC",
    website: "https://www.uscg.mil",
  },

  // ─── 20. Environmental Protection Agency (EPA) ────────────────────────────
  {
    slug: "environmental-protection-agency",
    name: "Environmental Protection Agency",
    abbreviation: "EPA",
    title: "Win EPA Contracts | RFPScribe",
    metaDescription:
      "Write winning proposals for EPA contracts. AI-powered RFP tools for environmental remediation, pollution control, and regulatory compliance.",
    description:
      "EPA protects human health and the environment through regulation, enforcement, and research across air, water, land, and toxic substances programs. Proposals must demonstrate scientific rigor, regulatory expertise, and experience with environmental remediation technologies. EPA heavily values environmental justice considerations and community engagement in contractor proposals.",
    annualBudget: "$12 billion",
    contractSpending: "$5 billion",
    topNaicsCodes: [
      { code: "562910", name: "Remediation Services" },
      { code: "541620", name: "Environmental Consulting Services" },
      { code: "562211", name: "Hazardous Waste Treatment and Disposal" },
      { code: "541712", name: "Research and Development in Physical Sciences" },
      { code: "541380", name: "Testing Laboratories" },
    ],
    commonSetAsides: [
      "Small Business",
      "8(a) Business Development",
      "HUBZone",
      "Service-Disabled Veteran-Owned Small Business (SDVOSB)",
      "Women-Owned Small Business (WOSB)",
    ],
    topContractTypes: [
      "Cost-Plus-Fixed-Fee (CPFF)",
      "Indefinite Delivery/Indefinite Quantity (IDIQ)",
      "Firm-Fixed-Price (FFP)",
      "Time-and-Materials (T&M)",
      "Cost-Plus-Award-Fee (CPAF)",
    ],
    evaluationPriorities: [
      "Technical Approach",
      "Past Performance",
      "Cost Reasonableness",
      "Environmental Justice Plan",
      "Key Personnel Qualifications",
    ],
    tips: [
      "Address environmental justice and equity considerations in all proposals.",
      "Demonstrate experience with Superfund, RCRA, or Clean Water Act programs.",
      "Highlight laboratory accreditation (NELAP) and quality assurance certifications.",
      "Reference EPA contract vehicles like Superfund Technical Assessment and Response Team (START).",
      "Show understanding of EPA's regional structure and state delegation programs.",
    ],
    headquarters: "Washington, DC",
    website: "https://www.epa.gov",
  },

  // ─── 21. Department of Health and Human Services (HHS) ────────────────────
  {
    slug: "department-of-health-and-human-services",
    name: "Department of Health and Human Services",
    abbreviation: "HHS",
    title: "Win HHS Contracts | RFPScribe",
    metaDescription:
      "Write winning proposals for HHS contracts. AI-powered RFP tools for healthcare, public health, biomedical research, and social services procurement.",
    description:
      "HHS is the principal agency for protecting the health of Americans, encompassing major operating divisions including CDC, NIH, CMS, and FDA. Proposals should demonstrate healthcare domain expertise, HIPAA compliance, and understanding of public health data systems. HHS values evidence-based approaches and increasingly requires health equity and accessibility considerations.",
    annualBudget: "$1.7 trillion",
    contractSpending: "$28 billion",
    topNaicsCodes: [
      { code: "541711", name: "Research and Development in Biotechnology" },
      { code: "541512", name: "Computer Systems Design Services" },
      { code: "541611", name: "Administrative Management Consulting" },
      { code: "621999", name: "All Other Miscellaneous Ambulatory Health Care" },
      { code: "541612", name: "Human Resources Consulting Services" },
    ],
    commonSetAsides: [
      "Small Business",
      "8(a) Business Development",
      "HUBZone",
      "Service-Disabled Veteran-Owned Small Business (SDVOSB)",
      "Women-Owned Small Business (WOSB)",
    ],
    topContractTypes: [
      "Cost-Plus-Fixed-Fee (CPFF)",
      "Indefinite Delivery/Indefinite Quantity (IDIQ)",
      "Firm-Fixed-Price (FFP)",
      "Time-and-Materials (T&M)",
      "Cost-Plus-Award-Fee (CPAF)",
    ],
    evaluationPriorities: [
      "Technical Approach",
      "Past Performance",
      "Cost Reasonableness",
      "Key Personnel",
      "Health Equity Plan",
    ],
    tips: [
      "Demonstrate HIPAA compliance and experience with Protected Health Information (PHI).",
      "Address health equity and disparities reduction in technical approaches.",
      "Highlight experience with CIO-SP3 (now CIO-SP4) for IT requirements.",
      "Show understanding of HHS operating division-specific requirements and culture.",
      "Reference Section 508 accessibility compliance for IT and communication deliverables.",
    ],
    headquarters: "Washington, DC",
    website: "https://www.hhs.gov",
  },

  // ─── 22. Centers for Disease Control and Prevention (CDC) ─────────────────
  {
    slug: "centers-for-disease-control-and-prevention",
    name: "Centers for Disease Control and Prevention",
    abbreviation: "CDC",
    title: "Win CDC Contracts | RFPScribe",
    metaDescription:
      "Write winning proposals for CDC contracts. AI-powered RFP tools for public health surveillance, epidemiology, and health communications procurement.",
    description:
      "CDC leads the nation's public health response, procuring services in epidemiological research, laboratory science, health communications, and IT systems for disease surveillance. Proposals must demonstrate scientific credibility, experience with public health data systems, and the ability to support rapid emergency response operations. CDC values diversity in contractor teams and evidence-based methodologies.",
    annualBudget: "$17 billion",
    contractSpending: "$7 billion",
    topNaicsCodes: [
      { code: "541711", name: "Research and Development in Biotechnology" },
      { code: "541512", name: "Computer Systems Design Services" },
      { code: "541690", name: "Other Scientific and Technical Consulting" },
      { code: "541613", name: "Marketing Consulting Services" },
      { code: "541380", name: "Testing Laboratories" },
    ],
    commonSetAsides: [
      "Small Business",
      "8(a) Business Development",
      "HUBZone",
      "Service-Disabled Veteran-Owned Small Business (SDVOSB)",
      "Women-Owned Small Business (WOSB)",
    ],
    topContractTypes: [
      "Cost-Plus-Fixed-Fee (CPFF)",
      "Firm-Fixed-Price (FFP)",
      "Indefinite Delivery/Indefinite Quantity (IDIQ)",
      "Time-and-Materials (T&M)",
      "Blanket Purchase Agreement (BPA)",
    ],
    evaluationPriorities: [
      "Technical Approach",
      "Past Performance",
      "Key Personnel Qualifications",
      "Cost Reasonableness",
      "Public Health Experience",
    ],
    tips: [
      "Demonstrate experience with disease surveillance systems and public health informatics.",
      "Highlight laboratory biosafety and biosecurity qualifications (BSL-2/BSL-3).",
      "Address health communications and social marketing campaign experience.",
      "Show ability to support emergency operations center (EOC) activations.",
      "Reference experience with CDC's enterprise IT systems and data modernization initiatives.",
    ],
    headquarters: "Atlanta, GA",
    website: "https://www.cdc.gov",
  },

  // ─── 23. National Institutes of Health (NIH) ──────────────────────────────
  {
    slug: "national-institutes-of-health",
    name: "National Institutes of Health",
    abbreviation: "NIH",
    title: "Win NIH Contracts | RFPScribe",
    metaDescription:
      "Write winning proposals for NIH contracts. AI-powered RFP tools for biomedical research, clinical trials, and scientific IT procurement.",
    description:
      "NIH is the largest biomedical research agency in the world, comprising 27 institutes and centers that fund and conduct research. Proposals should demonstrate deep scientific expertise, experience with clinical research protocols, and familiarity with NIH's peer review processes. NIH contracts range from laboratory support and clinical trial management to large-scale IT systems supporting research data management.",
    annualBudget: "$48 billion",
    contractSpending: "$12 billion",
    topNaicsCodes: [
      { code: "541711", name: "Research and Development in Biotechnology" },
      { code: "541712", name: "Research and Development in Physical Sciences" },
      { code: "541512", name: "Computer Systems Design Services" },
      { code: "621511", name: "Medical Laboratories" },
      { code: "541380", name: "Testing Laboratories" },
    ],
    commonSetAsides: [
      "Small Business",
      "8(a) Business Development",
      "HUBZone",
      "Service-Disabled Veteran-Owned Small Business (SDVOSB)",
      "Women-Owned Small Business (WOSB)",
    ],
    topContractTypes: [
      "Cost-Plus-Fixed-Fee (CPFF)",
      "Cost-Plus-Award-Fee (CPAF)",
      "Indefinite Delivery/Indefinite Quantity (IDIQ)",
      "Firm-Fixed-Price (FFP)",
      "Time-and-Materials (T&M)",
    ],
    evaluationPriorities: [
      "Technical/Scientific Merit",
      "Key Personnel Qualifications",
      "Past Performance",
      "Cost Realism",
      "Organizational Resources",
    ],
    tips: [
      "Propose key personnel with advanced degrees (PhD, MD) and peer-reviewed publications.",
      "Demonstrate IRB and human subjects research protection compliance.",
      "Highlight experience with NIH IT systems including NITAAC contract vehicles (CIO-SP4, SEWP).",
      "Address data sharing and open science requirements per NIH Data Management policies.",
      "Show familiarity with the specific institute or center issuing the solicitation.",
    ],
    headquarters: "Bethesda, MD",
    website: "https://www.nih.gov",
  },

  // ─── 24. Centers for Medicare & Medicaid Services (CMS) ───────────────────
  {
    slug: "centers-for-medicare-and-medicaid-services",
    name: "Centers for Medicare & Medicaid Services",
    abbreviation: "CMS",
    title: "Win CMS Contracts | RFPScribe",
    metaDescription:
      "Write winning proposals for CMS contracts. AI-powered RFP tools for healthcare IT, claims processing, and Medicare/Medicaid program support.",
    description:
      "CMS administers Medicare, Medicaid, and the Health Insurance Marketplace, managing over $1.5 trillion in annual healthcare spending. Proposals must demonstrate healthcare IT expertise, claims processing experience, and understanding of complex healthcare regulations. CMS is undergoing significant IT modernization and values contractors who can support cloud migration, data analytics, and interoperability standards.",
    annualBudget: "$1.5 trillion",
    contractSpending: "$6 billion",
    topNaicsCodes: [
      { code: "541512", name: "Computer Systems Design Services" },
      { code: "524114", name: "Direct Health and Medical Insurance Carriers" },
      { code: "541511", name: "Custom Computer Programming Services" },
      { code: "541611", name: "Administrative Management Consulting" },
      { code: "518210", name: "Data Processing and Hosting Services" },
    ],
    commonSetAsides: [
      "Small Business",
      "8(a) Business Development",
      "HUBZone",
      "Service-Disabled Veteran-Owned Small Business (SDVOSB)",
      "Women-Owned Small Business (WOSB)",
    ],
    topContractTypes: [
      "Cost-Plus-Fixed-Fee (CPFF)",
      "Indefinite Delivery/Indefinite Quantity (IDIQ)",
      "Firm-Fixed-Price (FFP)",
      "Time-and-Materials (T&M)",
      "Cost-Plus-Award-Fee (CPAF)",
    ],
    evaluationPriorities: [
      "Technical Approach",
      "Past Performance",
      "Cost Realism",
      "Key Personnel",
      "Quality Assurance Surveillance Plan",
    ],
    tips: [
      "Demonstrate experience with Medicare and Medicaid claims processing systems.",
      "Address CMS's cloud migration strategy and FISMA compliance requirements.",
      "Highlight HL7 FHIR interoperability and healthcare data standards experience.",
      "Show understanding of CMS's agile development methodology and DevSecOps practices.",
      "Reference experience with HealthCare.gov or Medicare Administrative Contractors (MAC).",
    ],
    headquarters: "Baltimore, MD",
    website: "https://www.cms.gov",
  },

  // ─── 25. Food and Drug Administration (FDA) ──────────────────────────────
  {
    slug: "food-and-drug-administration",
    name: "Food and Drug Administration",
    abbreviation: "FDA",
    title: "Win FDA Contracts | RFPScribe",
    metaDescription:
      "Write winning proposals for FDA contracts. AI-powered RFP tools for regulatory science, food safety, drug review, and medical device evaluation.",
    description:
      "FDA regulates food, drugs, biologics, medical devices, cosmetics, and tobacco products, ensuring safety and efficacy. Proposals should demonstrate regulatory science expertise, laboratory capabilities, and understanding of FDA's review and approval processes. FDA values scientific rigor and increasingly procures AI/ML capabilities for regulatory review, supply chain monitoring, and post-market surveillance.",
    annualBudget: "$7 billion",
    contractSpending: "$3 billion",
    topNaicsCodes: [
      { code: "541711", name: "Research and Development in Biotechnology" },
      { code: "541380", name: "Testing Laboratories" },
      { code: "541512", name: "Computer Systems Design Services" },
      { code: "541690", name: "Other Scientific and Technical Consulting" },
      { code: "541611", name: "Administrative Management Consulting" },
    ],
    commonSetAsides: [
      "Small Business",
      "8(a) Business Development",
      "HUBZone",
      "Service-Disabled Veteran-Owned Small Business (SDVOSB)",
    ],
    topContractTypes: [
      "Indefinite Delivery/Indefinite Quantity (IDIQ)",
      "Cost-Plus-Fixed-Fee (CPFF)",
      "Firm-Fixed-Price (FFP)",
      "Time-and-Materials (T&M)",
      "Blanket Purchase Agreement (BPA)",
    ],
    evaluationPriorities: [
      "Technical/Scientific Merit",
      "Key Personnel Qualifications",
      "Past Performance",
      "Cost Reasonableness",
      "Quality Management Plan",
    ],
    tips: [
      "Propose key personnel with regulatory science expertise and relevant advanced degrees.",
      "Demonstrate GLP, GMP, and GCP compliance experience.",
      "Address FDA's IT modernization initiatives including cloud migration.",
      "Highlight experience with FDA centers (CDER, CBER, CDRH, CFSAN, CVM, CTP).",
      "Show understanding of Real-World Evidence (RWE) and digital health technologies.",
    ],
    headquarters: "Silver Spring, MD",
    website: "https://www.fda.gov",
  },

  // ─── 26. U.S. Department of Agriculture (USDA) ───────────────────────────
  {
    slug: "us-department-of-agriculture",
    name: "U.S. Department of Agriculture",
    abbreviation: "USDA",
    title: "Win USDA Contracts | RFPScribe",
    metaDescription:
      "Write winning proposals for USDA contracts. AI-powered RFP tools for agriculture, food safety, rural development, and natural resource conservation.",
    description:
      "USDA encompasses 29 agencies managing agriculture, food safety, nutrition programs, rural development, and natural resource conservation. Proposals should address specific mission area expertise across the USDA's diverse portfolio. USDA values rural community impact, environmental stewardship, and equity in program delivery, and increasingly invests in precision agriculture technology and climate-smart practices.",
    annualBudget: "$220 billion",
    contractSpending: "$8 billion",
    topNaicsCodes: [
      { code: "115310", name: "Support Activities for Forestry" },
      { code: "541690", name: "Other Scientific and Technical Consulting" },
      { code: "541512", name: "Computer Systems Design Services" },
      { code: "541620", name: "Environmental Consulting Services" },
      { code: "311999", name: "All Other Miscellaneous Food Manufacturing" },
    ],
    commonSetAsides: [
      "Small Business",
      "8(a) Business Development",
      "HUBZone",
      "Service-Disabled Veteran-Owned Small Business (SDVOSB)",
      "Women-Owned Small Business (WOSB)",
    ],
    topContractTypes: [
      "Firm-Fixed-Price (FFP)",
      "Indefinite Delivery/Indefinite Quantity (IDIQ)",
      "Cost-Plus-Fixed-Fee (CPFF)",
      "Time-and-Materials (T&M)",
      "Blanket Purchase Agreement (BPA)",
    ],
    evaluationPriorities: [
      "Technical Approach",
      "Past Performance",
      "Price Reasonableness",
      "Key Personnel",
      "Rural Community Impact",
    ],
    tips: [
      "Address equity and access considerations for underserved rural communities.",
      "Demonstrate experience with specific USDA agencies (Forest Service, NRCS, FSA, APHIS).",
      "Highlight climate-smart agriculture and environmental stewardship expertise.",
      "Show understanding of USDA's IT modernization through the Farmers.gov platform.",
      "Reference experience with USDA commodity programs and food distribution networks.",
    ],
    headquarters: "Washington, DC",
    website: "https://www.usda.gov",
  },

  // ─── 27. Department of Energy (DOE) ───────────────────────────────────────
  {
    slug: "department-of-energy",
    name: "Department of Energy",
    abbreviation: "DOE",
    title: "Win DOE Contracts | RFPScribe",
    metaDescription:
      "Write winning proposals for Department of Energy contracts. AI-powered RFP tools for energy research, nuclear security, and environmental cleanup.",
    description:
      "DOE manages national nuclear weapons stockpile stewardship, funds energy research, and leads environmental cleanup of legacy nuclear sites. Proposals must address complex regulatory environments including nuclear quality assurance (NQA-1) and DOE Order compliance. DOE operates through 17 national laboratories managed by contractors, creating unique management and operating (M&O) contract opportunities.",
    annualBudget: "$52 billion",
    contractSpending: "$38 billion",
    topNaicsCodes: [
      { code: "541712", name: "Research and Development in Physical Sciences" },
      { code: "562910", name: "Remediation Services" },
      { code: "237130", name: "Power and Communication Line Construction" },
      { code: "541330", name: "Engineering Services" },
      { code: "541511", name: "Custom Computer Programming Services" },
    ],
    commonSetAsides: [
      "Small Business",
      "8(a) Business Development",
      "HUBZone",
      "Service-Disabled Veteran-Owned Small Business (SDVOSB)",
      "Women-Owned Small Business (WOSB)",
    ],
    topContractTypes: [
      "Cost-Plus-Award-Fee (CPAF)",
      "Cost-Plus-Fixed-Fee (CPFF)",
      "Management and Operating (M&O)",
      "Firm-Fixed-Price (FFP)",
      "Indefinite Delivery/Indefinite Quantity (IDIQ)",
    ],
    evaluationPriorities: [
      "Technical Approach",
      "Management Approach",
      "Past Performance",
      "Cost Realism",
      "Safety and Health Plan",
    ],
    tips: [
      "Address DOE-specific safety requirements including 10 CFR 851 Worker Safety and Health.",
      "Demonstrate NQA-1 nuclear quality assurance program experience.",
      "Highlight DOE Order compliance and Integrated Safety Management System (ISMS) knowledge.",
      "Show experience with DOE national laboratories and their unique cultures.",
      "Reference DOE's clean energy initiatives and Loan Programs Office opportunities.",
    ],
    headquarters: "Washington, DC",
    website: "https://www.energy.gov",
  },

  // ─── 28. Department of Justice (DOJ) ──────────────────────────────────────
  {
    slug: "department-of-justice",
    name: "Department of Justice",
    abbreviation: "DOJ",
    title: "Win DOJ Contracts | RFPScribe",
    metaDescription:
      "Write winning proposals for Department of Justice contracts. AI-powered RFP tools for law enforcement, legal services, IT systems, and corrections.",
    description:
      "DOJ encompasses federal law enforcement, prosecution, corrections, and legal services through components including the FBI, DEA, ATF, BOP, and U.S. Marshals Service. Proposals must address law enforcement sensitivity requirements and demonstrate experience with criminal justice systems. DOJ values IT modernization, data analytics for law enforcement, and evidence-based criminal justice reform approaches.",
    annualBudget: "$40 billion",
    contractSpending: "$10 billion",
    topNaicsCodes: [
      { code: "541611", name: "Administrative Management Consulting" },
      { code: "541512", name: "Computer Systems Design Services" },
      { code: "561621", name: "Security Systems Services" },
      { code: "541511", name: "Custom Computer Programming Services" },
      { code: "561210", name: "Facilities Support Services" },
    ],
    commonSetAsides: [
      "Small Business",
      "8(a) Business Development",
      "Service-Disabled Veteran-Owned Small Business (SDVOSB)",
      "HUBZone",
      "Women-Owned Small Business (WOSB)",
    ],
    topContractTypes: [
      "Firm-Fixed-Price (FFP)",
      "Indefinite Delivery/Indefinite Quantity (IDIQ)",
      "Cost-Plus-Fixed-Fee (CPFF)",
      "Time-and-Materials (T&M)",
      "Blanket Purchase Agreement (BPA)",
    ],
    evaluationPriorities: [
      "Technical Approach",
      "Past Performance",
      "Price Reasonableness",
      "Key Personnel Qualifications",
      "Security Clearance Capacity",
    ],
    tips: [
      "Ensure key personnel can obtain DOJ security clearances at required levels.",
      "Demonstrate experience supporting federal law enforcement operations.",
      "Address CJIS Security Policy compliance for criminal justice information systems.",
      "Highlight litigation support and e-discovery experience for legal service contracts.",
      "Show understanding of DOJ component-specific requirements (FBI, DEA, BOP, USMS).",
    ],
    headquarters: "Washington, DC",
    website: "https://www.justice.gov",
  },

  // ─── 29. Federal Bureau of Investigation (FBI) ────────────────────────────
  {
    slug: "federal-bureau-of-investigation",
    name: "Federal Bureau of Investigation",
    abbreviation: "FBI",
    title: "Win FBI Contracts | RFPScribe",
    metaDescription:
      "Write winning proposals for FBI contracts. AI-powered RFP tools for counterterrorism, cybersecurity, forensics, and intelligence analysis.",
    description:
      "The FBI is the nation's premier law enforcement and domestic intelligence agency, combating terrorism, cybercrime, and public corruption. Proposals require Top Secret/SCI clearances and must demonstrate expertise in intelligence analysis, cyber forensics, or law enforcement technology. The FBI values innovative technology solutions and has expanded procurement in AI, biometrics, and advanced analytics.",
    annualBudget: "$11 billion",
    contractSpending: "$5 billion",
    topNaicsCodes: [
      { code: "541512", name: "Computer Systems Design Services" },
      { code: "541519", name: "Other Computer Related Services" },
      { code: "541611", name: "Administrative Management Consulting" },
      { code: "561621", name: "Security Systems Services" },
      { code: "541511", name: "Custom Computer Programming Services" },
    ],
    commonSetAsides: [
      "Small Business",
      "8(a) Business Development",
      "Service-Disabled Veteran-Owned Small Business (SDVOSB)",
      "HUBZone",
    ],
    topContractTypes: [
      "Firm-Fixed-Price (FFP)",
      "Indefinite Delivery/Indefinite Quantity (IDIQ)",
      "Cost-Plus-Fixed-Fee (CPFF)",
      "Time-and-Materials (T&M)",
      "Blanket Purchase Agreement (BPA)",
    ],
    evaluationPriorities: [
      "Technical Approach",
      "Security Clearance Capacity",
      "Past Performance",
      "Key Personnel Qualifications",
      "Price Reasonableness",
    ],
    tips: [
      "All contractor personnel typically require TS/SCI clearances with polygraph.",
      "Demonstrate experience with CJIS systems and FBI-specific security requirements.",
      "Highlight advanced analytics, AI/ML, and biometric technology capabilities.",
      "Address Next Generation Identification (NGI) and related biometric systems experience.",
      "Show understanding of the FBI's field office structure and FBIHQ operations.",
    ],
    headquarters: "Washington, DC",
    website: "https://www.fbi.gov",
  },

  // ─── 30. Drug Enforcement Administration (DEA) ────────────────────────────
  {
    slug: "drug-enforcement-administration",
    name: "Drug Enforcement Administration",
    abbreviation: "DEA",
    title: "Win DEA Contracts | RFPScribe",
    metaDescription:
      "Write winning proposals for DEA contracts. AI-powered RFP tools for drug enforcement, forensic laboratory, and intelligence system procurement.",
    description:
      "DEA enforces controlled substances laws and combats drug trafficking organizations domestically and internationally. Proposals should demonstrate law enforcement support expertise, forensic laboratory capabilities, or intelligence analysis technology. DEA values contractors who understand the interagency drug enforcement landscape and can support operations in challenging international environments.",
    annualBudget: "$3.5 billion",
    contractSpending: "$1.5 billion",
    topNaicsCodes: [
      { code: "541512", name: "Computer Systems Design Services" },
      { code: "541380", name: "Testing Laboratories" },
      { code: "541611", name: "Administrative Management Consulting" },
      { code: "541519", name: "Other Computer Related Services" },
      { code: "561210", name: "Facilities Support Services" },
    ],
    commonSetAsides: [
      "Small Business",
      "8(a) Business Development",
      "Service-Disabled Veteran-Owned Small Business (SDVOSB)",
      "HUBZone",
    ],
    topContractTypes: [
      "Firm-Fixed-Price (FFP)",
      "Indefinite Delivery/Indefinite Quantity (IDIQ)",
      "Time-and-Materials (T&M)",
      "Blanket Purchase Agreement (BPA)",
      "Cost-Plus-Fixed-Fee (CPFF)",
    ],
    evaluationPriorities: [
      "Technical Approach",
      "Past Performance",
      "Security Clearance Capacity",
      "Price Reasonableness",
      "Key Personnel Qualifications",
    ],
    tips: [
      "Personnel must pass extensive DEA background investigations.",
      "Demonstrate forensic laboratory and controlled substance analysis capabilities.",
      "Highlight experience with law enforcement intelligence systems and HIDTA programs.",
      "Address international operations support experience in Latin America and globally.",
      "Show understanding of controlled substance scheduling and diversion investigation.",
    ],
    headquarters: "Arlington, VA",
    website: "https://www.dea.gov",
  },

  // ─── 31. Bureau of Alcohol, Tobacco, Firearms and Explosives (ATF) ───────
  {
    slug: "bureau-of-alcohol-tobacco-firearms-and-explosives",
    name: "Bureau of Alcohol, Tobacco, Firearms and Explosives",
    abbreviation: "ATF",
    title: "Win ATF Contracts | RFPScribe",
    metaDescription:
      "Write winning proposals for ATF contracts. AI-powered RFP tools for firearms tracing, explosives analysis, and regulatory enforcement technology.",
    description:
      "ATF regulates the firearms and explosives industries and investigates violent crime involving firearms, explosives, arson, and alcohol/tobacco diversion. Proposals should demonstrate expertise in forensic technology, firearms tracing systems, or regulatory compliance support. ATF values innovative detection and tracing technologies and is modernizing its IT systems for case management and regulatory processing.",
    annualBudget: "$1.8 billion",
    contractSpending: "$600 million",
    topNaicsCodes: [
      { code: "541512", name: "Computer Systems Design Services" },
      { code: "541380", name: "Testing Laboratories" },
      { code: "541611", name: "Administrative Management Consulting" },
      { code: "541519", name: "Other Computer Related Services" },
      { code: "561621", name: "Security Systems Services" },
    ],
    commonSetAsides: [
      "Small Business",
      "8(a) Business Development",
      "Service-Disabled Veteran-Owned Small Business (SDVOSB)",
      "HUBZone",
    ],
    topContractTypes: [
      "Firm-Fixed-Price (FFP)",
      "Indefinite Delivery/Indefinite Quantity (IDIQ)",
      "Time-and-Materials (T&M)",
      "Blanket Purchase Agreement (BPA)",
      "Cost-Plus-Fixed-Fee (CPFF)",
    ],
    evaluationPriorities: [
      "Technical Approach",
      "Past Performance",
      "Price Reasonableness",
      "Key Personnel Qualifications",
      "Security Requirements Compliance",
    ],
    tips: [
      "Demonstrate experience with eTrace, NIBIN, or firearms tracing technology.",
      "Highlight forensic laboratory and ballistics analysis capabilities.",
      "Address regulatory system modernization experience for licensing and compliance.",
      "Show understanding of ATF's investigative mission and field division structure.",
      "Ensure personnel can pass DOJ/ATF background investigation requirements.",
    ],
    headquarters: "Washington, DC",
    website: "https://www.atf.gov",
  },

  // ─── 32. Department of Transportation (DOT) ──────────────────────────────
  {
    slug: "department-of-transportation",
    name: "Department of Transportation",
    abbreviation: "DOT",
    title: "Win DOT Contracts | RFPScribe",
    metaDescription:
      "Write winning proposals for Department of Transportation contracts. AI-powered RFP tools for transportation infrastructure, safety, and technology.",
    description:
      "DOT oversees the nation's transportation systems through modal administrations including FAA, FHWA, FTA, and NHTSA. Proposals should address transportation safety, infrastructure modernization, and emerging mobility technologies. DOT values data-driven approaches, multimodal integration, and environmental sustainability in transportation planning and operations.",
    annualBudget: "$105 billion",
    contractSpending: "$8 billion",
    topNaicsCodes: [
      { code: "237310", name: "Highway, Street, and Bridge Construction" },
      { code: "541330", name: "Engineering Services" },
      { code: "541512", name: "Computer Systems Design Services" },
      { code: "488510", name: "Freight Transportation Arrangement" },
      { code: "541611", name: "Administrative Management Consulting" },
    ],
    commonSetAsides: [
      "Small Business",
      "8(a) Business Development",
      "Disadvantaged Business Enterprise (DBE)",
      "HUBZone",
      "Women-Owned Small Business (WOSB)",
    ],
    topContractTypes: [
      "Firm-Fixed-Price (FFP)",
      "Cost-Plus-Fixed-Fee (CPFF)",
      "Indefinite Delivery/Indefinite Quantity (IDIQ)",
      "Time-and-Materials (T&M)",
      "Blanket Purchase Agreement (BPA)",
    ],
    evaluationPriorities: [
      "Technical Approach",
      "Past Performance",
      "Price Reasonableness",
      "Safety Plan",
      "Key Personnel Qualifications",
    ],
    tips: [
      "Address DOT safety priorities and align with the National Roadway Safety Strategy.",
      "Demonstrate experience with specific DOT modal administrations (FAA, FHWA, FTA).",
      "Highlight connected and automated vehicle technology experience.",
      "Show understanding of Disadvantaged Business Enterprise (DBE) requirements.",
      "Reference experience with USDOT Volpe National Transportation Systems Center.",
    ],
    headquarters: "Washington, DC",
    website: "https://www.transportation.gov",
  },

  // ─── 33. Federal Aviation Administration (FAA) ────────────────────────────
  {
    slug: "federal-aviation-administration",
    name: "Federal Aviation Administration",
    abbreviation: "FAA",
    title: "Win FAA Contracts | RFPScribe",
    metaDescription:
      "Write winning proposals for FAA contracts. AI-powered RFP tools for air traffic control, aviation safety, and NextGen modernization.",
    description:
      "FAA regulates civil aviation, manages the National Airspace System (NAS), and operates the air traffic control system for the world's busiest airspace. Proposals must address aviation safety-critical systems, air traffic management technology, and NextGen modernization. FAA has unique acquisition regulations and uses the eFAST contract vehicle extensively for small business services.",
    annualBudget: "$20 billion",
    contractSpending: "$7 billion",
    topNaicsCodes: [
      { code: "541330", name: "Engineering Services" },
      { code: "334511", name: "Search, Detection, and Navigation Instruments" },
      { code: "541512", name: "Computer Systems Design Services" },
      { code: "488119", name: "Other Airport Operations" },
      { code: "541511", name: "Custom Computer Programming Services" },
    ],
    commonSetAsides: [
      "Small Business",
      "8(a) Business Development",
      "Service-Disabled Veteran-Owned Small Business (SDVOSB)",
      "HUBZone",
      "Women-Owned Small Business (WOSB)",
    ],
    topContractTypes: [
      "Cost-Plus-Fixed-Fee (CPFF)",
      "Firm-Fixed-Price (FFP)",
      "Indefinite Delivery/Indefinite Quantity (IDIQ)",
      "Time-and-Materials (T&M)",
      "Cost-Plus-Award-Fee (CPAF)",
    ],
    evaluationPriorities: [
      "Technical Approach",
      "Past Performance",
      "Cost Realism",
      "Safety Assurance",
      "Key Personnel Qualifications",
    ],
    tips: [
      "FAA uses the Acquisition Management System (AMS), not standard FAR in all cases.",
      "Leverage eFAST for small business contract opportunities.",
      "Demonstrate safety-critical systems development and DO-178C/DO-254 compliance.",
      "Highlight experience with NAS modernization and NextGen technologies.",
      "Address UAS integration and Advanced Air Mobility (AAM) experience.",
    ],
    headquarters: "Washington, DC",
    website: "https://www.faa.gov",
  },

  // ─── 34. Federal Highway Administration (FHWA) ───────────────────────────
  {
    slug: "federal-highway-administration",
    name: "Federal Highway Administration",
    abbreviation: "FHWA",
    title: "Win FHWA Contracts | RFPScribe",
    metaDescription:
      "Write winning proposals for FHWA contracts. AI-powered RFP tools for highway infrastructure, bridge engineering, and transportation research.",
    description:
      "FHWA provides financial and technical assistance to state and local governments for highway construction and maintenance, administering the Federal-Aid Highway Program. Proposals should demonstrate highway engineering expertise, environmental compliance, and experience with state DOT partnerships. FHWA emphasizes Every Day Counts innovation initiatives and values accelerated project delivery methods.",
    annualBudget: "$55 billion",
    contractSpending: "$2 billion",
    topNaicsCodes: [
      { code: "237310", name: "Highway, Street, and Bridge Construction" },
      { code: "541330", name: "Engineering Services" },
      { code: "541620", name: "Environmental Consulting Services" },
      { code: "541512", name: "Computer Systems Design Services" },
      { code: "541690", name: "Other Scientific and Technical Consulting" },
    ],
    commonSetAsides: [
      "Small Business",
      "8(a) Business Development",
      "Disadvantaged Business Enterprise (DBE)",
      "HUBZone",
      "Women-Owned Small Business (WOSB)",
    ],
    topContractTypes: [
      "Firm-Fixed-Price (FFP)",
      "Indefinite Delivery/Indefinite Quantity (IDIQ)",
      "Cost-Plus-Fixed-Fee (CPFF)",
      "Time-and-Materials (T&M)",
      "Blanket Purchase Agreement (BPA)",
    ],
    evaluationPriorities: [
      "Technical Approach",
      "Past Performance",
      "Price Reasonableness",
      "Innovation",
      "Environmental Compliance",
    ],
    tips: [
      "Reference experience with Federal-Aid Highway Program and 23 CFR compliance.",
      "Demonstrate knowledge of FHWA's Every Day Counts innovation initiatives.",
      "Highlight experience with Turner-Fairbank Highway Research Center programs.",
      "Address NEPA compliance and environmental streamlining in project delivery.",
      "Show proficiency with highway performance monitoring and asset management systems.",
    ],
    headquarters: "Washington, DC",
    website: "https://highways.dot.gov",
  },

  // ─── 35. Department of the Interior (DOI) ─────────────────────────────────
  {
    slug: "department-of-the-interior",
    name: "Department of the Interior",
    abbreviation: "DOI",
    title: "Win DOI Contracts | RFPScribe",
    metaDescription:
      "Write winning proposals for Department of the Interior contracts. AI-powered RFP tools for natural resources, land management, and conservation.",
    description:
      "DOI manages 500 million acres of public lands and oversees natural resource conservation, tribal affairs, and energy development on federal lands. Proposals must address environmental stewardship, cultural resource preservation, and the unique regulatory framework governing federal lands. DOI values tribal consultation experience and increasingly emphasizes climate resilience and renewable energy development on public lands.",
    annualBudget: "$18 billion",
    contractSpending: "$5 billion",
    topNaicsCodes: [
      { code: "115310", name: "Support Activities for Forestry" },
      { code: "541620", name: "Environmental Consulting Services" },
      { code: "541330", name: "Engineering Services" },
      { code: "237110", name: "Water and Sewer Line Construction" },
      { code: "541512", name: "Computer Systems Design Services" },
    ],
    commonSetAsides: [
      "Small Business",
      "8(a) Business Development",
      "HUBZone",
      "Indian Economic Enterprise (IEE)",
      "Service-Disabled Veteran-Owned Small Business (SDVOSB)",
    ],
    topContractTypes: [
      "Firm-Fixed-Price (FFP)",
      "Indefinite Delivery/Indefinite Quantity (IDIQ)",
      "Cost-Plus-Fixed-Fee (CPFF)",
      "Time-and-Materials (T&M)",
      "Blanket Purchase Agreement (BPA)",
    ],
    evaluationPriorities: [
      "Technical Approach",
      "Past Performance",
      "Price Reasonableness",
      "Environmental Compliance",
      "Tribal Consultation Experience",
    ],
    tips: [
      "Address Buy Indian Act requirements for contracts supporting tribal programs.",
      "Demonstrate NEPA compliance and environmental impact assessment experience.",
      "Highlight wildfire management and prescribed burn operations expertise.",
      "Show cultural resource management and Section 106 consultation experience.",
      "Reference experience with specific DOI bureaus (NPS, BLM, BIA, FWS, BOEM).",
    ],
    headquarters: "Washington, DC",
    website: "https://www.doi.gov",
  },

  // ─── 36. National Park Service (NPS) ──────────────────────────────────────
  {
    slug: "national-park-service",
    name: "National Park Service",
    abbreviation: "NPS",
    title: "Win NPS Contracts | RFPScribe",
    metaDescription:
      "Write winning proposals for National Park Service contracts. AI-powered RFP tools for park facility construction, conservation, and visitor services.",
    description:
      "NPS manages 423 national park sites encompassing 85 million acres, procuring facility construction, environmental remediation, and interpretive services. Proposals must demonstrate sensitivity to natural and cultural resource preservation and experience working in protected environments. NPS values sustainability, historic preservation expertise, and the ability to work in remote and environmentally sensitive locations.",
    annualBudget: "$4 billion",
    contractSpending: "$1.5 billion",
    topNaicsCodes: [
      { code: "236220", name: "Commercial and Institutional Building Construction" },
      { code: "541620", name: "Environmental Consulting Services" },
      { code: "541310", name: "Architectural Services" },
      { code: "237110", name: "Water and Sewer Line Construction" },
      { code: "561210", name: "Facilities Support Services" },
    ],
    commonSetAsides: [
      "Small Business",
      "8(a) Business Development",
      "HUBZone",
      "Service-Disabled Veteran-Owned Small Business (SDVOSB)",
      "Women-Owned Small Business (WOSB)",
    ],
    topContractTypes: [
      "Firm-Fixed-Price (FFP)",
      "Indefinite Delivery/Indefinite Quantity (IDIQ)",
      "Time-and-Materials (T&M)",
      "Cost-Plus-Fixed-Fee (CPFF)",
      "Blanket Purchase Agreement (BPA)",
    ],
    evaluationPriorities: [
      "Technical Approach",
      "Past Performance",
      "Price Reasonableness",
      "Environmental Sensitivity",
      "Historic Preservation Compliance",
    ],
    tips: [
      "Demonstrate Secretary of the Interior's Standards for historic treatment compliance.",
      "Address environmental protection measures for work in sensitive park environments.",
      "Highlight experience with deferred maintenance and facility rehabilitation projects.",
      "Show understanding of NPS concession management and visitor services operations.",
      "Include sustainability and green building practices (LEED, Guiding Principles).",
    ],
    headquarters: "Washington, DC",
    website: "https://www.nps.gov",
  },

  // ─── 37. Bureau of Land Management (BLM) ──────────────────────────────────
  {
    slug: "bureau-of-land-management",
    name: "Bureau of Land Management",
    abbreviation: "BLM",
    title: "Win BLM Contracts | RFPScribe",
    metaDescription:
      "Write winning proposals for BLM contracts. AI-powered RFP tools for public land management, energy leasing, and environmental assessment.",
    description:
      "BLM manages 245 million surface acres of public land, primarily in the Western United States, for multiple uses including energy development, grazing, recreation, and conservation. Proposals should address land management expertise, environmental compliance, and understanding of multiple-use sustained-yield principles. BLM increasingly procures renewable energy siting, wildfire management, and GIS technology services.",
    annualBudget: "$1.8 billion",
    contractSpending: "$800 million",
    topNaicsCodes: [
      { code: "115310", name: "Support Activities for Forestry" },
      { code: "541620", name: "Environmental Consulting Services" },
      { code: "541370", name: "Surveying and Mapping Services" },
      { code: "541690", name: "Other Scientific and Technical Consulting" },
      { code: "213112", name: "Support Activities for Oil and Gas Operations" },
    ],
    commonSetAsides: [
      "Small Business",
      "8(a) Business Development",
      "HUBZone",
      "Service-Disabled Veteran-Owned Small Business (SDVOSB)",
    ],
    topContractTypes: [
      "Firm-Fixed-Price (FFP)",
      "Indefinite Delivery/Indefinite Quantity (IDIQ)",
      "Time-and-Materials (T&M)",
      "Cost-Plus-Fixed-Fee (CPFF)",
      "Blanket Purchase Agreement (BPA)",
    ],
    evaluationPriorities: [
      "Technical Approach",
      "Past Performance",
      "Price Reasonableness",
      "Environmental Compliance",
      "Key Personnel Qualifications",
    ],
    tips: [
      "Demonstrate NEPA and FLPMA compliance experience on public lands.",
      "Highlight wildfire management, prescribed fire, and fuels reduction expertise.",
      "Address renewable energy siting and environmental assessment for solar/wind projects.",
      "Show GIS and geospatial analysis capabilities for land management planning.",
      "Reference experience working in remote Western U.S. locations.",
    ],
    headquarters: "Washington, DC",
    website: "https://www.blm.gov",
  },

  // ─── 38. Bureau of Indian Affairs (BIA) ───────────────────────────────────
  {
    slug: "bureau-of-indian-affairs",
    name: "Bureau of Indian Affairs",
    abbreviation: "BIA",
    title: "Win BIA Contracts | RFPScribe",
    metaDescription:
      "Write winning proposals for BIA contracts. AI-powered RFP tools for tribal programs, Indian education, and trust resource management.",
    description:
      "BIA provides services to 574 federally recognized tribes, managing trust responsibilities for Indian lands, resources, and self-governance programs. Proposals must demonstrate cultural competency, tribal consultation experience, and understanding of the federal trust responsibility. BIA applies Buy Indian Act preferences, giving Indian-owned businesses priority in contracting.",
    annualBudget: "$4 billion",
    contractSpending: "$1.5 billion",
    topNaicsCodes: [
      { code: "236220", name: "Commercial and Institutional Building Construction" },
      { code: "541611", name: "Administrative Management Consulting" },
      { code: "541620", name: "Environmental Consulting Services" },
      { code: "611110", name: "Elementary and Secondary Schools" },
      { code: "237310", name: "Highway, Street, and Bridge Construction" },
    ],
    commonSetAsides: [
      "Indian Economic Enterprise (IEE) / Buy Indian Act",
      "Small Business",
      "8(a) Business Development",
      "HUBZone",
    ],
    topContractTypes: [
      "Firm-Fixed-Price (FFP)",
      "Indefinite Delivery/Indefinite Quantity (IDIQ)",
      "Cost-Plus-Fixed-Fee (CPFF)",
      "Time-and-Materials (T&M)",
      "Blanket Purchase Agreement (BPA)",
    ],
    evaluationPriorities: [
      "Technical Approach",
      "Past Performance",
      "Indian Ownership Status",
      "Price Reasonableness",
      "Cultural Competency",
    ],
    tips: [
      "Buy Indian Act gives mandatory preference to Indian-owned businesses (IEE).",
      "Demonstrate experience working with tribal governments and tribal organizations.",
      "Show understanding of federal trust responsibility and self-determination principles.",
      "Highlight cultural resource management and traditional knowledge sensitivity.",
      "Address experience with BIA-funded school construction, road, and water infrastructure.",
    ],
    headquarters: "Washington, DC",
    website: "https://www.bia.gov",
  },

  // ─── 39. Department of Labor (DOL) ────────────────────────────────────────
  {
    slug: "department-of-labor",
    name: "Department of Labor",
    abbreviation: "DOL",
    title: "Win DOL Contracts | RFPScribe",
    metaDescription:
      "Write winning proposals for Department of Labor contracts. AI-powered RFP tools for workforce development, occupational safety, and employment programs.",
    description:
      "DOL oversees workforce development, occupational safety, employment standards, and labor statistics through agencies including OSHA, ETA, and BLS. Proposals should demonstrate expertise in workforce training, occupational safety research, or employment data systems. DOL values evidence-based program design and increasingly invests in AI-powered workforce analytics and apprenticeship technology platforms.",
    annualBudget: "$14 billion",
    contractSpending: "$3 billion",
    topNaicsCodes: [
      { code: "611430", name: "Professional and Management Development Training" },
      { code: "541612", name: "Human Resources Consulting Services" },
      { code: "541611", name: "Administrative Management Consulting" },
      { code: "541512", name: "Computer Systems Design Services" },
      { code: "541690", name: "Other Scientific and Technical Consulting" },
    ],
    commonSetAsides: [
      "Small Business",
      "8(a) Business Development",
      "HUBZone",
      "Service-Disabled Veteran-Owned Small Business (SDVOSB)",
      "Women-Owned Small Business (WOSB)",
    ],
    topContractTypes: [
      "Cost-Plus-Fixed-Fee (CPFF)",
      "Firm-Fixed-Price (FFP)",
      "Indefinite Delivery/Indefinite Quantity (IDIQ)",
      "Time-and-Materials (T&M)",
      "Blanket Purchase Agreement (BPA)",
    ],
    evaluationPriorities: [
      "Technical Approach",
      "Past Performance",
      "Cost Reasonableness",
      "Key Personnel Qualifications",
      "Program Evaluation Methodology",
    ],
    tips: [
      "Demonstrate experience with DOL-funded workforce development programs.",
      "Address evidence-based program evaluation and logic model development.",
      "Highlight data analytics and labor market information system experience.",
      "Show understanding of Davis-Bacon Act and Service Contract Act requirements.",
      "Reference registered apprenticeship and Job Corps program experience.",
    ],
    headquarters: "Washington, DC",
    website: "https://www.dol.gov",
  },

  // ─── 40. Occupational Safety and Health Administration (OSHA) ─────────────
  {
    slug: "occupational-safety-and-health-administration",
    name: "Occupational Safety and Health Administration",
    abbreviation: "OSHA",
    title: "Win OSHA Contracts | RFPScribe",
    metaDescription:
      "Write winning proposals for OSHA contracts. AI-powered RFP tools for workplace safety training, compliance technology, and enforcement support.",
    description:
      "OSHA ensures safe and healthy working conditions through workplace standards, enforcement, and compliance assistance. Proposals should demonstrate occupational safety and health expertise, training development capabilities, and experience with OSHA standards and inspection processes. OSHA procures training materials, research studies, and IT systems supporting compliance and enforcement operations.",
    annualBudget: "$700 million",
    contractSpending: "$250 million",
    topNaicsCodes: [
      { code: "541690", name: "Other Scientific and Technical Consulting" },
      { code: "611430", name: "Professional and Management Development Training" },
      { code: "541611", name: "Administrative Management Consulting" },
      { code: "541512", name: "Computer Systems Design Services" },
      { code: "541380", name: "Testing Laboratories" },
    ],
    commonSetAsides: [
      "Small Business",
      "8(a) Business Development",
      "HUBZone",
      "Service-Disabled Veteran-Owned Small Business (SDVOSB)",
    ],
    topContractTypes: [
      "Firm-Fixed-Price (FFP)",
      "Cost-Plus-Fixed-Fee (CPFF)",
      "Indefinite Delivery/Indefinite Quantity (IDIQ)",
      "Time-and-Materials (T&M)",
      "Blanket Purchase Agreement (BPA)",
    ],
    evaluationPriorities: [
      "Technical Approach",
      "Past Performance",
      "Key Personnel Qualifications",
      "Price Reasonableness",
      "Training Methodology",
    ],
    tips: [
      "Demonstrate Certified Safety Professional (CSP) or CIH credentials for key personnel.",
      "Highlight experience developing OSHA-compliant training curricula.",
      "Address experience with OSHA standards development and rulemaking support.",
      "Show understanding of OSHA's cooperative programs (VPP, SHARP, Alliance).",
      "Reference industrial hygiene monitoring and exposure assessment capabilities.",
    ],
    headquarters: "Washington, DC",
    website: "https://www.osha.gov",
  },

  // ─── 41. Department of Commerce (DOC) ─────────────────────────────────────
  {
    slug: "department-of-commerce",
    name: "Department of Commerce",
    abbreviation: "DOC",
    title: "Win Commerce Department Contracts | RFPScribe",
    metaDescription:
      "Write winning proposals for Department of Commerce contracts. AI-powered RFP tools for economic development, trade, and technology policy.",
    description:
      "DOC promotes economic growth through bureaus including NOAA, Census, NIST, USPTO, and the International Trade Administration. Proposals should address the specific bureau's mission and demonstrate expertise in economic analysis, technology research, or data science. DOC values innovation in data collection and analysis, and increasingly invests in semiconductor manufacturing support and broadband infrastructure.",
    annualBudget: "$16 billion",
    contractSpending: "$5 billion",
    topNaicsCodes: [
      { code: "541512", name: "Computer Systems Design Services" },
      { code: "541611", name: "Administrative Management Consulting" },
      { code: "541712", name: "Research and Development in Physical Sciences" },
      { code: "541690", name: "Other Scientific and Technical Consulting" },
      { code: "541511", name: "Custom Computer Programming Services" },
    ],
    commonSetAsides: [
      "Small Business",
      "8(a) Business Development",
      "HUBZone",
      "Service-Disabled Veteran-Owned Small Business (SDVOSB)",
      "Women-Owned Small Business (WOSB)",
    ],
    topContractTypes: [
      "Firm-Fixed-Price (FFP)",
      "Cost-Plus-Fixed-Fee (CPFF)",
      "Indefinite Delivery/Indefinite Quantity (IDIQ)",
      "Time-and-Materials (T&M)",
      "Blanket Purchase Agreement (BPA)",
    ],
    evaluationPriorities: [
      "Technical Approach",
      "Past Performance",
      "Cost Reasonableness",
      "Key Personnel Qualifications",
      "Innovation",
    ],
    tips: [
      "Tailor proposals to the specific DOC bureau (NOAA, Census, NIST, ITA, USPTO).",
      "Demonstrate data science and advanced analytics capabilities.",
      "Highlight experience with CHIPS Act implementation and semiconductor programs.",
      "Address broadband deployment and digital equity program support.",
      "Show understanding of export control and international trade compliance.",
    ],
    headquarters: "Washington, DC",
    website: "https://www.commerce.gov",
  },

  // ─── 42. National Oceanic and Atmospheric Administration (NOAA) ───────────
  {
    slug: "national-oceanic-and-atmospheric-administration",
    name: "National Oceanic and Atmospheric Administration",
    abbreviation: "NOAA",
    title: "Win NOAA Contracts | RFPScribe",
    metaDescription:
      "Write winning proposals for NOAA contracts. AI-powered RFP tools for weather forecasting, ocean research, fisheries, and satellite systems.",
    description:
      "NOAA provides weather forecasts, manages ocean and coastal resources, conducts atmospheric research, and operates environmental satellites. Proposals should demonstrate expertise in earth sciences, marine biology, or satellite systems. NOAA values advanced computing for weather modeling, autonomous ocean observation platforms, and environmental data management capabilities.",
    annualBudget: "$7 billion",
    contractSpending: "$3 billion",
    topNaicsCodes: [
      { code: "541712", name: "Research and Development in Physical Sciences" },
      { code: "541690", name: "Other Scientific and Technical Consulting" },
      { code: "541512", name: "Computer Systems Design Services" },
      { code: "334511", name: "Search, Detection, and Navigation Instruments" },
      { code: "336611", name: "Ship Building and Repairing" },
    ],
    commonSetAsides: [
      "Small Business",
      "8(a) Business Development",
      "HUBZone",
      "Service-Disabled Veteran-Owned Small Business (SDVOSB)",
      "Women-Owned Small Business (WOSB)",
    ],
    topContractTypes: [
      "Cost-Plus-Fixed-Fee (CPFF)",
      "Firm-Fixed-Price (FFP)",
      "Indefinite Delivery/Indefinite Quantity (IDIQ)",
      "Time-and-Materials (T&M)",
      "Cost-Plus-Award-Fee (CPAF)",
    ],
    evaluationPriorities: [
      "Technical/Scientific Merit",
      "Past Performance",
      "Cost Realism",
      "Key Personnel Qualifications",
      "Environmental Stewardship",
    ],
    tips: [
      "Propose key personnel with relevant earth science or marine biology advanced degrees.",
      "Demonstrate high-performance computing experience for weather and climate modeling.",
      "Highlight satellite systems integration and remote sensing data processing.",
      "Address NOAA's Climate and Weather Ready Nation strategic objectives.",
      "Show experience with autonomous and uncrewed ocean observation systems.",
    ],
    headquarters: "Silver Spring, MD",
    website: "https://www.noaa.gov",
  },

  // ─── 43. U.S. Census Bureau ───────────────────────────────────────────────
  {
    slug: "us-census-bureau",
    name: "U.S. Census Bureau",
    abbreviation: "Census",
    title: "Win Census Bureau Contracts | RFPScribe",
    metaDescription:
      "Write winning proposals for Census Bureau contracts. AI-powered RFP tools for survey operations, data systems, and statistical analysis.",
    description:
      "The Census Bureau conducts the decennial census and over 130 annual surveys measuring the nation's population, economy, and communities. Proposals should demonstrate expertise in large-scale survey operations, statistical methodology, and data processing technology. The Census Bureau values innovation in data collection methods, privacy-preserving data products, and cloud-based data processing infrastructure.",
    annualBudget: "$4 billion",
    contractSpending: "$2 billion",
    topNaicsCodes: [
      { code: "541512", name: "Computer Systems Design Services" },
      { code: "541611", name: "Administrative Management Consulting" },
      { code: "541511", name: "Custom Computer Programming Services" },
      { code: "518210", name: "Data Processing and Hosting Services" },
      { code: "541690", name: "Other Scientific and Technical Consulting" },
    ],
    commonSetAsides: [
      "Small Business",
      "8(a) Business Development",
      "HUBZone",
      "Service-Disabled Veteran-Owned Small Business (SDVOSB)",
    ],
    topContractTypes: [
      "Cost-Plus-Fixed-Fee (CPFF)",
      "Firm-Fixed-Price (FFP)",
      "Indefinite Delivery/Indefinite Quantity (IDIQ)",
      "Time-and-Materials (T&M)",
      "Cost-Plus-Award-Fee (CPAF)",
    ],
    evaluationPriorities: [
      "Technical Approach",
      "Past Performance",
      "Cost Realism",
      "Key Personnel Qualifications",
      "Data Quality Assurance",
    ],
    tips: [
      "Demonstrate experience with large-scale survey operations and data collection.",
      "Address statistical disclosure avoidance and differential privacy methodologies.",
      "Highlight cloud infrastructure and big data processing capabilities.",
      "Show understanding of Title 13 confidentiality requirements.",
      "Reference experience supporting American Community Survey or Economic Census programs.",
    ],
    headquarters: "Suitland, MD",
    website: "https://www.census.gov",
  },

  // ─── 44. U.S. Patent and Trademark Office (USPTO) ────────────────────────
  {
    slug: "us-patent-and-trademark-office",
    name: "U.S. Patent and Trademark Office",
    abbreviation: "USPTO",
    title: "Win USPTO Contracts | RFPScribe",
    metaDescription:
      "Write winning proposals for USPTO contracts. AI-powered RFP tools for patent examination systems, IT modernization, and IP search technology.",
    description:
      "USPTO examines patent and trademark applications and maintains the nation's intellectual property registration systems. Proposals should demonstrate expertise in IT modernization, document management, and search technology. USPTO is a fee-funded agency that values efficiency improvements and is heavily investing in AI-powered patent search, examination tools, and cloud migration.",
    annualBudget: "$4 billion",
    contractSpending: "$1.5 billion",
    topNaicsCodes: [
      { code: "541512", name: "Computer Systems Design Services" },
      { code: "541511", name: "Custom Computer Programming Services" },
      { code: "518210", name: "Data Processing and Hosting Services" },
      { code: "541519", name: "Other Computer Related Services" },
      { code: "541611", name: "Administrative Management Consulting" },
    ],
    commonSetAsides: [
      "Small Business",
      "8(a) Business Development",
      "HUBZone",
      "Service-Disabled Veteran-Owned Small Business (SDVOSB)",
    ],
    topContractTypes: [
      "Firm-Fixed-Price (FFP)",
      "Indefinite Delivery/Indefinite Quantity (IDIQ)",
      "Time-and-Materials (T&M)",
      "Cost-Plus-Fixed-Fee (CPFF)",
      "Blanket Purchase Agreement (BPA)",
    ],
    evaluationPriorities: [
      "Technical Approach",
      "Past Performance",
      "Price Reasonableness",
      "Key Personnel Qualifications",
      "Innovation",
    ],
    tips: [
      "Demonstrate AI/ML and natural language processing capabilities for patent search.",
      "Address cloud migration experience (AWS GovCloud/Azure Government).",
      "Highlight document management and workflow automation expertise.",
      "Show understanding of intellectual property examination processes.",
      "Reference experience with large-scale document retrieval and classification systems.",
    ],
    headquarters: "Alexandria, VA",
    website: "https://www.uspto.gov",
  },

  // ─── 45. Department of the Treasury ───────────────────────────────────────
  {
    slug: "department-of-the-treasury",
    name: "Department of the Treasury",
    abbreviation: "Treasury",
    title: "Win Treasury Department Contracts | RFPScribe",
    metaDescription:
      "Write winning proposals for Treasury Department contracts. AI-powered RFP tools for financial systems, tax administration, and economic policy support.",
    description:
      "Treasury manages federal finances, collects taxes, produces currency, and enforces financial sanctions. Proposals should demonstrate expertise in financial systems, cybersecurity, and regulatory compliance technology. Treasury values contractors with financial sector experience and increasingly invests in fintech modernization, cryptocurrency monitoring, and anti-money laundering technology.",
    annualBudget: "$16 billion",
    contractSpending: "$6 billion",
    topNaicsCodes: [
      { code: "541512", name: "Computer Systems Design Services" },
      { code: "541511", name: "Custom Computer Programming Services" },
      { code: "541611", name: "Administrative Management Consulting" },
      { code: "518210", name: "Data Processing and Hosting Services" },
      { code: "541519", name: "Other Computer Related Services" },
    ],
    commonSetAsides: [
      "Small Business",
      "8(a) Business Development",
      "HUBZone",
      "Service-Disabled Veteran-Owned Small Business (SDVOSB)",
      "Women-Owned Small Business (WOSB)",
    ],
    topContractTypes: [
      "Firm-Fixed-Price (FFP)",
      "Indefinite Delivery/Indefinite Quantity (IDIQ)",
      "Cost-Plus-Fixed-Fee (CPFF)",
      "Time-and-Materials (T&M)",
      "Blanket Purchase Agreement (BPA)",
    ],
    evaluationPriorities: [
      "Technical Approach",
      "Past Performance",
      "Cost Reasonableness",
      "Security Clearance Capacity",
      "Key Personnel Qualifications",
    ],
    tips: [
      "Demonstrate experience with financial systems and payment processing platforms.",
      "Address OFAC sanctions compliance and anti-money laundering technology.",
      "Highlight cybersecurity capabilities for critical financial infrastructure.",
      "Show understanding of Treasury's bureau structure (IRS, BFS, OCC, FinCEN, BEP, Mint).",
      "Reference cryptocurrency and blockchain analysis capabilities where relevant.",
    ],
    headquarters: "Washington, DC",
    website: "https://home.treasury.gov",
  },

  // ─── 46. Internal Revenue Service (IRS) ───────────────────────────────────
  {
    slug: "internal-revenue-service",
    name: "Internal Revenue Service",
    abbreviation: "IRS",
    title: "Win IRS Contracts | RFPScribe",
    metaDescription:
      "Write winning proposals for IRS contracts. AI-powered RFP tools for tax administration IT, taxpayer services, and compliance technology.",
    description:
      "The IRS administers the federal tax system, processing over 150 million individual returns and collecting trillions in revenue annually. Proposals must demonstrate experience with large-scale transaction processing, taxpayer-facing digital services, and data analytics for compliance. The IRS is undergoing a massive multi-year IT modernization funded by the Inflation Reduction Act, creating significant opportunities in cloud migration, AI, and customer experience.",
    annualBudget: "$14 billion",
    contractSpending: "$5 billion",
    topNaicsCodes: [
      { code: "541512", name: "Computer Systems Design Services" },
      { code: "541511", name: "Custom Computer Programming Services" },
      { code: "518210", name: "Data Processing and Hosting Services" },
      { code: "541611", name: "Administrative Management Consulting" },
      { code: "541519", name: "Other Computer Related Services" },
    ],
    commonSetAsides: [
      "Small Business",
      "8(a) Business Development",
      "HUBZone",
      "Service-Disabled Veteran-Owned Small Business (SDVOSB)",
      "Women-Owned Small Business (WOSB)",
    ],
    topContractTypes: [
      "Indefinite Delivery/Indefinite Quantity (IDIQ)",
      "Firm-Fixed-Price (FFP)",
      "Cost-Plus-Fixed-Fee (CPFF)",
      "Time-and-Materials (T&M)",
      "Blanket Purchase Agreement (BPA)",
    ],
    evaluationPriorities: [
      "Technical Approach",
      "Past Performance",
      "Cost Realism",
      "Key Personnel Qualifications",
      "Transition Plan",
    ],
    tips: [
      "Address IRS modernization plan priorities: digital services, data, and operations.",
      "Demonstrate experience with legacy system modernization at enterprise scale.",
      "Highlight cloud migration and agile development methodology experience.",
      "Show understanding of tax administration and 6103 taxpayer data confidentiality.",
      "Reference experience with customer experience (CX) improvement in government.",
    ],
    headquarters: "Washington, DC",
    website: "https://www.irs.gov",
  },

  // ─── 47. Department of State ──────────────────────────────────────────────
  {
    slug: "department-of-state",
    name: "Department of State",
    abbreviation: "State",
    title: "Win State Department Contracts | RFPScribe",
    metaDescription:
      "Write winning proposals for State Department contracts. AI-powered RFP tools for diplomatic operations, IT systems, and embassy construction.",
    description:
      "The State Department conducts U.S. foreign policy through 270+ diplomatic posts worldwide, procuring IT infrastructure, construction, security, and professional services. Proposals must address overseas operations, diplomatic security requirements, and the unique challenges of supporting a globally distributed workforce. The State Department values cultural competency, multilingual capabilities, and experience operating in high-threat environments.",
    annualBudget: "$60 billion",
    contractSpending: "$12 billion",
    topNaicsCodes: [
      { code: "236220", name: "Commercial and Institutional Building Construction" },
      { code: "541512", name: "Computer Systems Design Services" },
      { code: "561612", name: "Security Guards and Patrol Services" },
      { code: "541611", name: "Administrative Management Consulting" },
      { code: "541930", name: "Translation and Interpretation Services" },
    ],
    commonSetAsides: [
      "Small Business",
      "8(a) Business Development",
      "Service-Disabled Veteran-Owned Small Business (SDVOSB)",
      "HUBZone",
      "Women-Owned Small Business (WOSB)",
    ],
    topContractTypes: [
      "Firm-Fixed-Price (FFP)",
      "Indefinite Delivery/Indefinite Quantity (IDIQ)",
      "Cost-Plus-Fixed-Fee (CPFF)",
      "Cost-Plus-Award-Fee (CPAF)",
      "Time-and-Materials (T&M)",
    ],
    evaluationPriorities: [
      "Technical Approach",
      "Past Performance",
      "Cost/Price",
      "Security Clearance Capacity",
      "Key Personnel Qualifications",
    ],
    tips: [
      "All key personnel must hold or be eligible for Top Secret clearances.",
      "Demonstrate experience supporting overseas operations in austere environments.",
      "Highlight Overseas Building Operations (OBO) construction standards knowledge.",
      "Address Diplomatic Security and Bureau of Information Resource Management requirements.",
      "Show multilingual capabilities and cultural competency for the target region.",
    ],
    headquarters: "Washington, DC",
    website: "https://www.state.gov",
  },

  // ─── 48. U.S. Agency for International Development (USAID) ───────────────
  {
    slug: "us-agency-for-international-development",
    name: "U.S. Agency for International Development",
    abbreviation: "USAID",
    title: "Win USAID Contracts | RFPScribe",
    metaDescription:
      "Write winning proposals for USAID contracts. AI-powered RFP tools for international development, humanitarian assistance, and global health.",
    description:
      "USAID leads U.S. international development and humanitarian assistance across 100+ countries, addressing global health, food security, democracy, and economic growth. Proposals must demonstrate field experience in developing countries, monitoring and evaluation expertise, and understanding of USAID's program cycle. USAID uses unique procurement mechanisms including cooperative agreements, and values local partner capacity building.",
    annualBudget: "$28 billion",
    contractSpending: "$8 billion",
    topNaicsCodes: [
      { code: "541611", name: "Administrative Management Consulting" },
      { code: "541720", name: "Research and Development in Social Sciences" },
      { code: "813211", name: "Grantmaking Foundations" },
      { code: "541690", name: "Other Scientific and Technical Consulting" },
      { code: "541512", name: "Computer Systems Design Services" },
    ],
    commonSetAsides: [
      "Small Business",
      "8(a) Business Development",
      "Service-Disabled Veteran-Owned Small Business (SDVOSB)",
      "Women-Owned Small Business (WOSB)",
    ],
    topContractTypes: [
      "Cost-Plus-Fixed-Fee (CPFF)",
      "Indefinite Delivery/Indefinite Quantity (IDIQ)",
      "Firm-Fixed-Price (FFP)",
      "Time-and-Materials (T&M)",
      "Cost-Plus-Award-Fee (CPAF)",
    ],
    evaluationPriorities: [
      "Technical Approach",
      "Past Performance",
      "Key Personnel Qualifications",
      "Institutional Capacity",
      "Cost Realism",
    ],
    tips: [
      "Demonstrate field presence and experience in target countries or regions.",
      "Address USAID's localization agenda and local partner capacity building.",
      "Highlight monitoring, evaluation, and learning (MEL) frameworks and experience.",
      "Show understanding of USAID's ADS (Automated Directives System) procurement rules.",
      "Propose key personnel with relevant international development experience and language skills.",
    ],
    headquarters: "Washington, DC",
    website: "https://www.usaid.gov",
  },

  // ─── 49. Department of Housing and Urban Development (HUD) ────────────────
  {
    slug: "department-of-housing-and-urban-development",
    name: "Department of Housing and Urban Development",
    abbreviation: "HUD",
    title: "Win HUD Contracts | RFPScribe",
    metaDescription:
      "Write winning proposals for HUD contracts. AI-powered RFP tools for affordable housing, community development, and fair housing enforcement.",
    description:
      "HUD promotes affordable housing, community development, and fair housing through programs like FHA mortgage insurance, Section 8 vouchers, and Community Development Block Grants. Proposals should demonstrate housing policy expertise, IT modernization capabilities, and experience with HUD's complex grant management systems. HUD values equity-centered approaches and increasingly invests in housing data analytics and climate resilience.",
    annualBudget: "$73 billion",
    contractSpending: "$3 billion",
    topNaicsCodes: [
      { code: "541611", name: "Administrative Management Consulting" },
      { code: "541512", name: "Computer Systems Design Services" },
      { code: "236220", name: "Commercial and Institutional Building Construction" },
      { code: "541511", name: "Custom Computer Programming Services" },
      { code: "531390", name: "Other Activities Related to Real Estate" },
    ],
    commonSetAsides: [
      "Small Business",
      "8(a) Business Development",
      "HUBZone",
      "Service-Disabled Veteran-Owned Small Business (SDVOSB)",
      "Women-Owned Small Business (WOSB)",
    ],
    topContractTypes: [
      "Firm-Fixed-Price (FFP)",
      "Indefinite Delivery/Indefinite Quantity (IDIQ)",
      "Cost-Plus-Fixed-Fee (CPFF)",
      "Time-and-Materials (T&M)",
      "Blanket Purchase Agreement (BPA)",
    ],
    evaluationPriorities: [
      "Technical Approach",
      "Past Performance",
      "Price Reasonableness",
      "Key Personnel Qualifications",
      "Equity and Access Plan",
    ],
    tips: [
      "Demonstrate experience with HUD programs: FHA, Section 8, CDBG, HOME.",
      "Address housing equity and fair housing compliance in proposals.",
      "Highlight IT modernization experience for financial and grant management systems.",
      "Show understanding of Affirmatively Furthering Fair Housing (AFFH) requirements.",
      "Reference experience with HUD's real estate assessment and environmental review processes.",
    ],
    headquarters: "Washington, DC",
    website: "https://www.hud.gov",
  },

  // ─── 50. Social Security Administration (SSA) ────────────────────────────
  {
    slug: "social-security-administration",
    name: "Social Security Administration",
    abbreviation: "SSA",
    title: "Win SSA Contracts | RFPScribe",
    metaDescription:
      "Write winning proposals for SSA contracts. AI-powered RFP tools for benefits administration, IT modernization, and citizen services technology.",
    description:
      "SSA administers Social Security retirement, disability, and supplemental income programs serving over 70 million Americans. Proposals must demonstrate expertise in large-scale citizen-facing IT systems, disability determination processes, and benefits administration. SSA is undertaking major IT modernization to replace legacy COBOL systems and improve the customer experience across digital channels.",
    annualBudget: "$1.4 trillion",
    contractSpending: "$3 billion",
    topNaicsCodes: [
      { code: "541512", name: "Computer Systems Design Services" },
      { code: "541511", name: "Custom Computer Programming Services" },
      { code: "541611", name: "Administrative Management Consulting" },
      { code: "518210", name: "Data Processing and Hosting Services" },
      { code: "524114", name: "Direct Health and Medical Insurance Carriers" },
    ],
    commonSetAsides: [
      "Small Business",
      "8(a) Business Development",
      "HUBZone",
      "Service-Disabled Veteran-Owned Small Business (SDVOSB)",
      "Women-Owned Small Business (WOSB)",
    ],
    topContractTypes: [
      "Indefinite Delivery/Indefinite Quantity (IDIQ)",
      "Firm-Fixed-Price (FFP)",
      "Cost-Plus-Fixed-Fee (CPFF)",
      "Time-and-Materials (T&M)",
      "Blanket Purchase Agreement (BPA)",
    ],
    evaluationPriorities: [
      "Technical Approach",
      "Past Performance",
      "Cost Realism",
      "Key Personnel Qualifications",
      "Transition Plan",
    ],
    tips: [
      "Demonstrate legacy system modernization experience (mainframe to cloud migration).",
      "Address customer experience improvement for high-volume citizen services.",
      "Highlight disability determination and adjudication system experience.",
      "Show understanding of SSA's field office network and service delivery model.",
      "Reference Section 508 accessibility compliance for all citizen-facing solutions.",
    ],
    headquarters: "Baltimore, MD",
    website: "https://www.ssa.gov",
  },

  // ─── 51. Small Business Administration (SBA) ─────────────────────────────
  {
    slug: "small-business-administration",
    name: "Small Business Administration",
    abbreviation: "SBA",
    title: "Win SBA Contracts | RFPScribe",
    metaDescription:
      "Write winning proposals for SBA contracts. AI-powered RFP tools for small business lending technology, counseling programs, and disaster assistance.",
    description:
      "SBA supports small businesses through lending programs, counseling, government contracting assistance, and disaster loans. Proposals should demonstrate expertise in financial services technology, small business program management, and disaster recovery operations. SBA values contractors who understand the small business ecosystem and can support high-volume loan processing during disaster declarations.",
    annualBudget: "$1.2 billion",
    contractSpending: "$600 million",
    topNaicsCodes: [
      { code: "541611", name: "Administrative Management Consulting" },
      { code: "541512", name: "Computer Systems Design Services" },
      { code: "522390", name: "Other Activities Related to Credit Intermediation" },
      { code: "541511", name: "Custom Computer Programming Services" },
      { code: "611430", name: "Professional and Management Development Training" },
    ],
    commonSetAsides: [
      "Small Business",
      "8(a) Business Development",
      "HUBZone",
      "Service-Disabled Veteran-Owned Small Business (SDVOSB)",
      "Women-Owned Small Business (WOSB)",
    ],
    topContractTypes: [
      "Firm-Fixed-Price (FFP)",
      "Indefinite Delivery/Indefinite Quantity (IDIQ)",
      "Time-and-Materials (T&M)",
      "Blanket Purchase Agreement (BPA)",
      "Cost-Plus-Fixed-Fee (CPFF)",
    ],
    evaluationPriorities: [
      "Technical Approach",
      "Past Performance",
      "Price Reasonableness",
      "Small Business Participation",
      "Key Personnel Qualifications",
    ],
    tips: [
      "SBA strongly favors small business contractors for its own procurements.",
      "Demonstrate experience with government lending and loan servicing systems.",
      "Highlight disaster loan processing and surge capacity capabilities.",
      "Show understanding of 8(a), HUBZone, and WOSB certification programs.",
      "Address experience with SBA's SCORE, SBDC, and WBC counseling networks.",
    ],
    headquarters: "Washington, DC",
    website: "https://www.sba.gov",
  },

  // ─── 52. Office of Personnel Management (OPM) ────────────────────────────
  {
    slug: "office-of-personnel-management",
    name: "Office of Personnel Management",
    abbreviation: "OPM",
    title: "Win OPM Contracts | RFPScribe",
    metaDescription:
      "Write winning proposals for OPM contracts. AI-powered RFP tools for federal workforce management, background investigations, and retirement systems.",
    description:
      "OPM manages the federal civilian workforce through hiring policies, retirement and benefits administration, and employee development programs. Proposals should demonstrate expertise in HR technology, background investigation systems, and federal employee benefits administration. OPM is modernizing its IT infrastructure and investing in improved federal hiring processes and workforce analytics.",
    annualBudget: "$2 billion",
    contractSpending: "$1 billion",
    topNaicsCodes: [
      { code: "541612", name: "Human Resources Consulting Services" },
      { code: "541512", name: "Computer Systems Design Services" },
      { code: "541511", name: "Custom Computer Programming Services" },
      { code: "541611", name: "Administrative Management Consulting" },
      { code: "611430", name: "Professional and Management Development Training" },
    ],
    commonSetAsides: [
      "Small Business",
      "8(a) Business Development",
      "HUBZone",
      "Service-Disabled Veteran-Owned Small Business (SDVOSB)",
    ],
    topContractTypes: [
      "Firm-Fixed-Price (FFP)",
      "Indefinite Delivery/Indefinite Quantity (IDIQ)",
      "Cost-Plus-Fixed-Fee (CPFF)",
      "Time-and-Materials (T&M)",
      "Blanket Purchase Agreement (BPA)",
    ],
    evaluationPriorities: [
      "Technical Approach",
      "Past Performance",
      "Price Reasonableness",
      "Key Personnel Qualifications",
      "Security Clearance Capacity",
    ],
    tips: [
      "Demonstrate federal HR policy and classification expertise.",
      "Address USAJobs and federal hiring process modernization experience.",
      "Highlight retirement benefits administration and actuarial system capabilities.",
      "Show understanding of the federal background investigation process.",
      "Reference experience with Federal Employee Health Benefits (FEHB) program administration.",
    ],
    headquarters: "Washington, DC",
    website: "https://www.opm.gov",
  },

  // ─── 53. Department of Education ──────────────────────────────────────────
  {
    slug: "department-of-education",
    name: "Department of Education",
    abbreviation: "ED",
    title: "Win Education Department Contracts | RFPScribe",
    metaDescription:
      "Write winning proposals for Department of Education contracts. AI-powered RFP tools for student aid systems, education research, and policy support.",
    description:
      "The Department of Education administers federal student aid programs, conducts education research, and enforces civil rights in education. Proposals should demonstrate expertise in student loan servicing systems, education data analytics, and large-scale IT operations. ED values contractors who understand the Federal Student Aid (FSA) portfolio and can support financial processing at massive scale.",
    annualBudget: "$240 billion",
    contractSpending: "$4 billion",
    topNaicsCodes: [
      { code: "541512", name: "Computer Systems Design Services" },
      { code: "541511", name: "Custom Computer Programming Services" },
      { code: "522320", name: "Financial Transactions Processing" },
      { code: "541611", name: "Administrative Management Consulting" },
      { code: "541720", name: "Research and Development in Social Sciences" },
    ],
    commonSetAsides: [
      "Small Business",
      "8(a) Business Development",
      "HUBZone",
      "Service-Disabled Veteran-Owned Small Business (SDVOSB)",
      "Women-Owned Small Business (WOSB)",
    ],
    topContractTypes: [
      "Cost-Plus-Fixed-Fee (CPFF)",
      "Indefinite Delivery/Indefinite Quantity (IDIQ)",
      "Firm-Fixed-Price (FFP)",
      "Time-and-Materials (T&M)",
      "Cost-Plus-Award-Fee (CPAF)",
    ],
    evaluationPriorities: [
      "Technical Approach",
      "Past Performance",
      "Cost Realism",
      "Key Personnel Qualifications",
      "Data Security Plan",
    ],
    tips: [
      "Demonstrate Federal Student Aid (FSA) system experience and FAFSA processing.",
      "Address FERPA compliance and student data privacy requirements.",
      "Highlight financial transaction processing at scale (billions in annual disbursements).",
      "Show experience with education research methodologies and IES standards.",
      "Reference experience with major ED IT systems like Common Origination and Disbursement (COD).",
    ],
    headquarters: "Washington, DC",
    website: "https://www.ed.gov",
  },

  // ─── 54. Nuclear Regulatory Commission (NRC) ─────────────────────────────
  {
    slug: "nuclear-regulatory-commission",
    name: "Nuclear Regulatory Commission",
    abbreviation: "NRC",
    title: "Win NRC Contracts | RFPScribe",
    metaDescription:
      "Write winning proposals for NRC contracts. AI-powered RFP tools for nuclear safety regulation, reactor licensing, and radioactive materials oversight.",
    description:
      "NRC regulates civilian nuclear power plants, research reactors, and radioactive materials to protect public health and safety. Proposals must demonstrate nuclear engineering expertise, regulatory analysis capabilities, and understanding of the NRC licensing process. NRC increasingly procures advanced reactor licensing support and values contractors with experience in probabilistic risk assessment and nuclear safety analysis.",
    annualBudget: "$900 million",
    contractSpending: "$350 million",
    topNaicsCodes: [
      { code: "541690", name: "Other Scientific and Technical Consulting" },
      { code: "541330", name: "Engineering Services" },
      { code: "541512", name: "Computer Systems Design Services" },
      { code: "541712", name: "Research and Development in Physical Sciences" },
      { code: "562211", name: "Hazardous Waste Treatment and Disposal" },
    ],
    commonSetAsides: [
      "Small Business",
      "8(a) Business Development",
      "HUBZone",
      "Service-Disabled Veteran-Owned Small Business (SDVOSB)",
    ],
    topContractTypes: [
      "Cost-Plus-Fixed-Fee (CPFF)",
      "Indefinite Delivery/Indefinite Quantity (IDIQ)",
      "Firm-Fixed-Price (FFP)",
      "Time-and-Materials (T&M)",
      "Labor-Hour",
    ],
    evaluationPriorities: [
      "Technical Approach",
      "Key Personnel Qualifications",
      "Past Performance",
      "Cost Realism",
      "Nuclear Safety Expertise",
    ],
    tips: [
      "Propose key personnel with nuclear engineering degrees and NRC experience.",
      "Demonstrate probabilistic risk assessment (PRA) and safety analysis capabilities.",
      "Address advanced reactor technology licensing support (SMR, non-light water reactors).",
      "Show understanding of 10 CFR regulatory framework and NRC inspection processes.",
      "Highlight experience with NRC's IT systems and electronic hearing docket systems.",
    ],
    headquarters: "Rockville, MD",
    website: "https://www.nrc.gov",
  },

  // ─── 55. National Science Foundation (NSF) ────────────────────────────────
  {
    slug: "national-science-foundation",
    name: "National Science Foundation",
    abbreviation: "NSF",
    title: "Win NSF Contracts | RFPScribe",
    metaDescription:
      "Write winning proposals for NSF contracts. AI-powered RFP tools for scientific research support, STEM education, and research infrastructure.",
    description:
      "NSF funds fundamental research across all fields of science and engineering, supporting about 25% of all federally funded academic research. Proposals should demonstrate scientific program management expertise, IT systems for research administration, and understanding of the merit review process. NSF values innovation, broadening participation in STEM, and supporting research at the frontiers of knowledge.",
    annualBudget: "$10 billion",
    contractSpending: "$2 billion",
    topNaicsCodes: [
      { code: "541712", name: "Research and Development in Physical Sciences" },
      { code: "541512", name: "Computer Systems Design Services" },
      { code: "541611", name: "Administrative Management Consulting" },
      { code: "611310", name: "Colleges and Universities" },
      { code: "541711", name: "Research and Development in Biotechnology" },
    ],
    commonSetAsides: [
      "Small Business",
      "8(a) Business Development",
      "HUBZone",
      "Service-Disabled Veteran-Owned Small Business (SDVOSB)",
      "Women-Owned Small Business (WOSB)",
    ],
    topContractTypes: [
      "Cost-Plus-Fixed-Fee (CPFF)",
      "Firm-Fixed-Price (FFP)",
      "Indefinite Delivery/Indefinite Quantity (IDIQ)",
      "Time-and-Materials (T&M)",
      "Blanket Purchase Agreement (BPA)",
    ],
    evaluationPriorities: [
      "Technical/Scientific Merit",
      "Past Performance",
      "Key Personnel Qualifications",
      "Cost Reasonableness",
      "Broader Impacts",
    ],
    tips: [
      "Address NSF's Broader Impacts criterion in all proposals.",
      "Demonstrate experience supporting merit review and panel management processes.",
      "Highlight IT modernization for research administration and grants management.",
      "Show understanding of NSF's directorate structure and research priorities.",
      "Reference experience with Antarctic research support and major research facilities.",
    ],
    headquarters: "Alexandria, VA",
    website: "https://www.nsf.gov",
  },

  // ─── 56. Smithsonian Institution ──────────────────────────────────────────
  {
    slug: "smithsonian-institution",
    name: "Smithsonian Institution",
    abbreviation: "SI",
    title: "Win Smithsonian Contracts | RFPScribe",
    metaDescription:
      "Write winning proposals for Smithsonian contracts. AI-powered RFP tools for museum operations, collections management, and facility maintenance.",
    description:
      "The Smithsonian is the world's largest museum, education, and research complex, comprising 21 museums, the National Zoo, and nine research facilities. Proposals should demonstrate expertise in collections management, exhibit design, facility maintenance, or scientific research support. The Smithsonian values digital innovation for collections access and is investing in IT modernization, digitization, and virtual museum experiences.",
    annualBudget: "$1.6 billion",
    contractSpending: "$500 million",
    topNaicsCodes: [
      { code: "236220", name: "Commercial and Institutional Building Construction" },
      { code: "541512", name: "Computer Systems Design Services" },
      { code: "561210", name: "Facilities Support Services" },
      { code: "541310", name: "Architectural Services" },
      { code: "541712", name: "Research and Development in Physical Sciences" },
    ],
    commonSetAsides: [
      "Small Business",
      "8(a) Business Development",
      "HUBZone",
      "Service-Disabled Veteran-Owned Small Business (SDVOSB)",
    ],
    topContractTypes: [
      "Firm-Fixed-Price (FFP)",
      "Indefinite Delivery/Indefinite Quantity (IDIQ)",
      "Time-and-Materials (T&M)",
      "Cost-Plus-Fixed-Fee (CPFF)",
      "Blanket Purchase Agreement (BPA)",
    ],
    evaluationPriorities: [
      "Technical Approach",
      "Past Performance",
      "Price Reasonableness",
      "Key Personnel Qualifications",
      "Collections Preservation Experience",
    ],
    tips: [
      "Demonstrate experience with museum collections management and preservation.",
      "Address historic preservation requirements for National Mall facilities.",
      "Highlight digitization and digital asset management capabilities.",
      "Show understanding of Smithsonian's unique procurement authority (not strictly FAR).",
      "Reference experience with exhibit design, fabrication, and multimedia installations.",
    ],
    headquarters: "Washington, DC",
    website: "https://www.si.edu",
  },

  // ─── 57. Government Accountability Office (GAO) ──────────────────────────
  {
    slug: "government-accountability-office",
    name: "Government Accountability Office",
    abbreviation: "GAO",
    title: "Win GAO Contracts | RFPScribe",
    metaDescription:
      "Write winning proposals for GAO contracts. AI-powered RFP tools for auditing support, program evaluation, and IT systems procurement.",
    description:
      "GAO is the audit and evaluation arm of Congress, examining how the federal government spends taxpayer dollars and providing evidence-based recommendations. Proposals should demonstrate expertise in audit methodology, program evaluation, and analytical technology. GAO procures IT services, research support, and specialized subject matter expertise to supplement its professional audit staff.",
    annualBudget: "$750 million",
    contractSpending: "$200 million",
    topNaicsCodes: [
      { code: "541611", name: "Administrative Management Consulting" },
      { code: "541512", name: "Computer Systems Design Services" },
      { code: "541211", name: "Offices of Certified Public Accountants" },
      { code: "541511", name: "Custom Computer Programming Services" },
      { code: "541690", name: "Other Scientific and Technical Consulting" },
    ],
    commonSetAsides: [
      "Small Business",
      "8(a) Business Development",
      "Service-Disabled Veteran-Owned Small Business (SDVOSB)",
      "HUBZone",
    ],
    topContractTypes: [
      "Firm-Fixed-Price (FFP)",
      "Time-and-Materials (T&M)",
      "Indefinite Delivery/Indefinite Quantity (IDIQ)",
      "Blanket Purchase Agreement (BPA)",
      "Labor-Hour",
    ],
    evaluationPriorities: [
      "Technical Approach",
      "Key Personnel Qualifications",
      "Past Performance",
      "Price Reasonableness",
      "Analytical Methodology",
    ],
    tips: [
      "GAO operates under its own procurement authority, not strictly FAR-based.",
      "Propose key personnel with audit, CPA, or program evaluation credentials.",
      "Demonstrate experience with Government Auditing Standards (Yellow Book).",
      "Highlight data analytics and visualization capabilities for audit findings.",
      "Address IT modernization and cybersecurity assessment expertise.",
    ],
    headquarters: "Washington, DC",
    website: "https://www.gao.gov",
  },

  // ─── 58. Office of Management and Budget (OMB) ───────────────────────────
  {
    slug: "office-of-management-and-budget",
    name: "Office of Management and Budget",
    abbreviation: "OMB",
    title: "Win OMB Contracts | RFPScribe",
    metaDescription:
      "Write winning proposals for OMB contracts. AI-powered RFP tools for federal budget analysis, policy development, and management improvement.",
    description:
      "OMB oversees the federal budget, regulatory review, and management improvement across the executive branch. Proposals should demonstrate expertise in federal budget analysis, performance management, and regulatory policy. OMB is a small but influential agency that procures specialized analytical support and IT systems for budget formulation, execution tracking, and government-wide performance management.",
    annualBudget: "$125 million",
    contractSpending: "$60 million",
    topNaicsCodes: [
      { code: "541611", name: "Administrative Management Consulting" },
      { code: "541512", name: "Computer Systems Design Services" },
      { code: "541511", name: "Custom Computer Programming Services" },
      { code: "541690", name: "Other Scientific and Technical Consulting" },
      { code: "518210", name: "Data Processing and Hosting Services" },
    ],
    commonSetAsides: [
      "Small Business",
      "8(a) Business Development",
      "Service-Disabled Veteran-Owned Small Business (SDVOSB)",
    ],
    topContractTypes: [
      "Firm-Fixed-Price (FFP)",
      "Time-and-Materials (T&M)",
      "Indefinite Delivery/Indefinite Quantity (IDIQ)",
      "Blanket Purchase Agreement (BPA)",
      "Labor-Hour",
    ],
    evaluationPriorities: [
      "Technical Approach",
      "Key Personnel Qualifications",
      "Past Performance",
      "Price Reasonableness",
      "Subject Matter Expertise",
    ],
    tips: [
      "Demonstrate federal budget process and OMB Circular compliance expertise.",
      "Address experience with MAX budget formulation system or equivalent.",
      "Highlight regulatory impact analysis and cost-benefit analysis capabilities.",
      "Show understanding of the President's Management Agenda priorities.",
      "Ensure all personnel can obtain EOP (Executive Office of the President) clearances.",
    ],
    headquarters: "Washington, DC",
    website: "https://www.whitehouse.gov/omb",
  },

  // ─── 59. U.S. Citizenship and Immigration Services (USCIS) ───────────────
  {
    slug: "us-citizenship-and-immigration-services",
    name: "U.S. Citizenship and Immigration Services",
    abbreviation: "USCIS",
    title: "Win USCIS Contracts | RFPScribe",
    metaDescription:
      "Write winning proposals for USCIS contracts. AI-powered RFP tools for immigration processing systems, document fraud detection, and customer service.",
    description:
      "USCIS administers the nation's lawful immigration system, processing millions of applications for citizenship, visas, and asylum annually. Proposals should demonstrate expertise in high-volume case processing, document verification technology, and customer-facing digital services. USCIS is modernizing its paper-heavy processes through electronic filing systems and AI-powered fraud detection.",
    annualBudget: "$5 billion",
    contractSpending: "$2 billion",
    topNaicsCodes: [
      { code: "541512", name: "Computer Systems Design Services" },
      { code: "541611", name: "Administrative Management Consulting" },
      { code: "541511", name: "Custom Computer Programming Services" },
      { code: "561210", name: "Facilities Support Services" },
      { code: "561320", name: "Temporary Help Services" },
    ],
    commonSetAsides: [
      "Small Business",
      "8(a) Business Development",
      "Service-Disabled Veteran-Owned Small Business (SDVOSB)",
      "HUBZone",
    ],
    topContractTypes: [
      "Firm-Fixed-Price (FFP)",
      "Indefinite Delivery/Indefinite Quantity (IDIQ)",
      "Cost-Plus-Fixed-Fee (CPFF)",
      "Time-and-Materials (T&M)",
      "Blanket Purchase Agreement (BPA)",
    ],
    evaluationPriorities: [
      "Technical Approach",
      "Past Performance",
      "Price Reasonableness",
      "Key Personnel Qualifications",
      "Quality Assurance Plan",
    ],
    tips: [
      "Demonstrate experience with high-volume document processing and case management.",
      "Address fraud detection and document authentication technology capabilities.",
      "Highlight customer experience improvement and multilingual service delivery.",
      "Show understanding of immigration law and benefit adjudication processes.",
      "Reference experience with USCIS ELIS or similar electronic immigration systems.",
    ],
    headquarters: "Camp Springs, MD",
    website: "https://www.uscis.gov",
  },

  // ─── 60. Cybersecurity and Infrastructure Security Agency (CISA) ──────────
  {
    slug: "cybersecurity-and-infrastructure-security-agency",
    name: "Cybersecurity and Infrastructure Security Agency",
    abbreviation: "CISA",
    title: "Win CISA Contracts | RFPScribe",
    metaDescription:
      "Write winning proposals for CISA contracts. AI-powered RFP tools for cybersecurity, critical infrastructure protection, and election security.",
    description:
      "CISA leads the national effort to defend critical infrastructure and improve cybersecurity across federal, state, and private sector networks. Proposals must demonstrate deep cybersecurity expertise, experience with threat intelligence operations, and understanding of critical infrastructure sectors. CISA is rapidly expanding and values contractors with expertise in zero-trust architecture, supply chain risk management, and operational technology security.",
    annualBudget: "$3.5 billion",
    contractSpending: "$2 billion",
    topNaicsCodes: [
      { code: "541512", name: "Computer Systems Design Services" },
      { code: "541519", name: "Other Computer Related Services" },
      { code: "541511", name: "Custom Computer Programming Services" },
      { code: "541330", name: "Engineering Services" },
      { code: "561621", name: "Security Systems Services" },
    ],
    commonSetAsides: [
      "Small Business",
      "8(a) Business Development",
      "Service-Disabled Veteran-Owned Small Business (SDVOSB)",
      "HUBZone",
    ],
    topContractTypes: [
      "Indefinite Delivery/Indefinite Quantity (IDIQ)",
      "Firm-Fixed-Price (FFP)",
      "Cost-Plus-Fixed-Fee (CPFF)",
      "Time-and-Materials (T&M)",
      "Blanket Purchase Agreement (BPA)",
    ],
    evaluationPriorities: [
      "Technical Approach",
      "Cybersecurity Expertise",
      "Past Performance",
      "Key Personnel Qualifications",
      "Cost Reasonableness",
    ],
    tips: [
      "Demonstrate experience with CDM, EINSTEIN, and federal network monitoring programs.",
      "Address zero-trust architecture implementation and maturity assessment.",
      "Highlight industrial control systems (ICS) and OT security experience.",
      "Show understanding of CISA's critical infrastructure sector partnership model.",
      "Reference experience with vulnerability disclosure programs and BOD/ED compliance.",
    ],
    headquarters: "Arlington, VA",
    website: "https://www.cisa.gov",
  },

  // ─── 61. U.S. Cyber Command (USCYBERCOM) ─────────────────────────────────
  {
    slug: "us-cyber-command",
    name: "U.S. Cyber Command",
    abbreviation: "USCYBERCOM",
    title: "Win Cyber Command Contracts | RFPScribe",
    metaDescription:
      "Write winning proposals for U.S. Cyber Command contracts. AI-powered RFP tools for offensive/defensive cyber operations and cyber workforce development.",
    description:
      "U.S. Cyber Command directs, synchronizes, and coordinates cyberspace planning and operations to defend DOD networks and conduct full-spectrum military cyberspace operations. Proposals require TS/SCI clearances and must demonstrate expertise in offensive and defensive cyber operations, threat hunting, and cyber mission force support. USCYBERCOM values rapid capability development and integration with Joint Force operations.",
    annualBudget: "$15 billion",
    contractSpending: "$5 billion",
    topNaicsCodes: [
      { code: "541512", name: "Computer Systems Design Services" },
      { code: "541519", name: "Other Computer Related Services" },
      { code: "541511", name: "Custom Computer Programming Services" },
      { code: "541330", name: "Engineering Services" },
      { code: "541715", name: "R&D in Social Sciences and Humanities" },
    ],
    commonSetAsides: [
      "Small Business",
      "8(a) Business Development",
      "Service-Disabled Veteran-Owned Small Business (SDVOSB)",
    ],
    topContractTypes: [
      "Indefinite Delivery/Indefinite Quantity (IDIQ)",
      "Cost-Plus-Fixed-Fee (CPFF)",
      "Firm-Fixed-Price (FFP)",
      "Time-and-Materials (T&M)",
      "Other Transaction Authority (OTA)",
    ],
    evaluationPriorities: [
      "Technical Approach",
      "Security Clearance Capacity",
      "Past Performance",
      "Key Personnel Qualifications",
      "Cost Realism",
    ],
    tips: [
      "All personnel require TS/SCI clearances with cyber-specific accesses.",
      "Demonstrate Cyber Mission Force (CMF) support experience.",
      "Highlight offensive cyber operations tool development and integration.",
      "Address Joint cyber operations and coordination with service cyber components.",
      "Show experience with the USCYBERCOM Joint Operations Center (JOC).",
    ],
    headquarters: "Fort Meade, MD",
    website: "https://www.cybercom.mil",
  },

  // ─── 62. Defense Advanced Research Projects Agency (DARPA) ────────────────
  {
    slug: "defense-advanced-research-projects-agency",
    name: "Defense Advanced Research Projects Agency",
    abbreviation: "DARPA",
    title: "Win DARPA Contracts | RFPScribe",
    metaDescription:
      "Write winning proposals for DARPA contracts. AI-powered RFP tools for breakthrough defense technology, advanced research, and innovation programs.",
    description:
      "DARPA makes pivotal investments in breakthrough technologies for national security, operating through program managers who have significant autonomy to pursue high-risk, high-reward research. Proposals must demonstrate cutting-edge technical innovation and a bold vision for transformative capability. DARPA uses Broad Agency Announcements (BAAs), not traditional RFPs, and values creative approaches that challenge conventional thinking.",
    annualBudget: "$4.5 billion",
    contractSpending: "$3.5 billion",
    topNaicsCodes: [
      { code: "541712", name: "Research and Development in Physical Sciences" },
      { code: "541711", name: "Research and Development in Biotechnology" },
      { code: "541715", name: "R&D in Social Sciences and Humanities" },
      { code: "541512", name: "Computer Systems Design Services" },
      { code: "334511", name: "Search, Detection, and Navigation Instruments" },
    ],
    commonSetAsides: [
      "Small Business",
      "SBIR/STTR",
      "8(a) Business Development",
    ],
    topContractTypes: [
      "Other Transaction Authority (OTA)",
      "Cost-Plus-Fixed-Fee (CPFF)",
      "Cooperative Agreement",
      "Firm-Fixed-Price (FFP)",
      "Broad Agency Announcement (BAA)",
    ],
    evaluationPriorities: [
      "Technical Innovation",
      "Scientific/Technical Merit",
      "Potential for Military Application",
      "Key Personnel Expertise",
      "Cost Reasonableness",
    ],
    tips: [
      "DARPA uses BAAs, not traditional RFPs: respond to specific program solicitations.",
      "Emphasize revolutionary over evolutionary approaches to technical problems.",
      "Demonstrate how your research creates transformative military capability.",
      "Include measurable milestones and go/no-go decision points in your plan.",
      "Engage directly with DARPA program managers before submitting proposals.",
    ],
    headquarters: "Arlington, VA",
    website: "https://www.darpa.mil",
  },

  // ─── 63. National Geospatial-Intelligence Agency (NGA) ───────────────────
  {
    slug: "national-geospatial-intelligence-agency",
    name: "National Geospatial-Intelligence Agency",
    abbreviation: "NGA",
    title: "Win NGA Contracts | RFPScribe",
    metaDescription:
      "Write winning proposals for NGA contracts. AI-powered RFP tools for geospatial intelligence, mapping, satellite imagery, and GEOINT analytics.",
    description:
      "NGA provides geospatial intelligence (GEOINT) to support national security, delivering maps, imagery analysis, and geospatial data to warfighters and policymakers. Proposals require TS/SCI clearances and must demonstrate expertise in geospatial analysis, remote sensing, and AI/ML for imagery exploitation. NGA is investing heavily in commercial satellite imagery integration, 3D mapping, and machine learning for automated feature extraction.",
    annualBudget: "$10 billion (estimated)",
    contractSpending: "$5 billion (estimated)",
    topNaicsCodes: [
      { code: "541370", name: "Surveying and Mapping Services" },
      { code: "541512", name: "Computer Systems Design Services" },
      { code: "541511", name: "Custom Computer Programming Services" },
      { code: "518210", name: "Data Processing and Hosting Services" },
      { code: "541330", name: "Engineering Services" },
    ],
    commonSetAsides: [
      "Small Business",
      "8(a) Business Development",
      "Service-Disabled Veteran-Owned Small Business (SDVOSB)",
    ],
    topContractTypes: [
      "Indefinite Delivery/Indefinite Quantity (IDIQ)",
      "Cost-Plus-Fixed-Fee (CPFF)",
      "Firm-Fixed-Price (FFP)",
      "Time-and-Materials (T&M)",
      "Other Transaction Authority (OTA)",
    ],
    evaluationPriorities: [
      "Technical Approach",
      "Security Clearance Capacity",
      "Past Performance",
      "Key Personnel Qualifications",
      "Cost Realism",
    ],
    tips: [
      "All personnel require TS/SCI clearances with additional IC accesses.",
      "Demonstrate expertise in GIS platforms, remote sensing, and imagery analysis.",
      "Highlight AI/ML capabilities for automated geospatial feature extraction.",
      "Address experience with commercial satellite imagery providers (Maxar, Planet, etc.).",
      "Show understanding of NGA's GEOINT Services framework and data standards.",
    ],
    headquarters: "Springfield, VA",
    website: "https://www.nga.mil",
  },

  // ─── 64. National Reconnaissance Office (NRO) ────────────────────────────
  {
    slug: "national-reconnaissance-office",
    name: "National Reconnaissance Office",
    abbreviation: "NRO",
    title: "Win NRO Contracts | RFPScribe",
    metaDescription:
      "Write winning proposals for NRO contracts. AI-powered RFP tools for satellite systems, space reconnaissance, and intelligence collection platforms.",
    description:
      "NRO designs, builds, launches, and operates the nation's reconnaissance satellites, providing intelligence to the IC and DOD. Proposals require TS/SCI clearances with special access programs and must demonstrate expertise in space systems engineering, satellite manufacturing, or ground systems operations. NRO is pursuing a more diverse and resilient satellite architecture, opening opportunities for commercial space integration.",
    annualBudget: "$18 billion (estimated)",
    contractSpending: "$12 billion (estimated)",
    topNaicsCodes: [
      { code: "336414", name: "Guided Missile and Space Vehicle Manufacturing" },
      { code: "334511", name: "Search, Detection, and Navigation Instruments" },
      { code: "541712", name: "Research and Development in Physical Sciences" },
      { code: "541330", name: "Engineering Services" },
      { code: "541512", name: "Computer Systems Design Services" },
    ],
    commonSetAsides: [
      "Small Business",
      "8(a) Business Development",
      "Service-Disabled Veteran-Owned Small Business (SDVOSB)",
    ],
    topContractTypes: [
      "Cost-Plus-Incentive-Fee (CPIF)",
      "Cost-Plus-Fixed-Fee (CPFF)",
      "Firm-Fixed-Price (FFP)",
      "Indefinite Delivery/Indefinite Quantity (IDIQ)",
      "Other Transaction Authority (OTA)",
    ],
    evaluationPriorities: [
      "Technical Approach",
      "Mission Assurance",
      "Security Clearance Capacity",
      "Past Performance",
      "Cost Realism",
    ],
    tips: [
      "TS/SCI with SAP access is required for virtually all NRO contracts.",
      "Demonstrate satellite bus, payload, or ground systems engineering experience.",
      "Address mission assurance and space vehicle reliability requirements.",
      "Highlight commercial space integration and responsive space capabilities.",
      "Show systems engineering expertise across the satellite lifecycle.",
    ],
    headquarters: "Chantilly, VA",
    website: "https://www.nro.gov",
  },

  // ─── 65. National Security Agency (NSA) ───────────────────────────────────
  {
    slug: "national-security-agency",
    name: "National Security Agency",
    abbreviation: "NSA",
    title: "Win NSA Contracts | RFPScribe",
    metaDescription:
      "Write winning proposals for NSA contracts. AI-powered RFP tools for signals intelligence, cybersecurity, and information assurance procurement.",
    description:
      "NSA conducts signals intelligence (SIGINT) collection and analysis while also serving as the national manager for National Security Systems cybersecurity. Proposals require TS/SCI clearances with polygraph and must demonstrate expertise in cryptography, high-performance computing, or advanced data analytics. NSA values mathematical and computer science expertise and is expanding procurement in AI, quantum computing, and cloud-based analytics.",
    annualBudget: "$12 billion (estimated)",
    contractSpending: "$7 billion (estimated)",
    topNaicsCodes: [
      { code: "541512", name: "Computer Systems Design Services" },
      { code: "541511", name: "Custom Computer Programming Services" },
      { code: "541519", name: "Other Computer Related Services" },
      { code: "541712", name: "Research and Development in Physical Sciences" },
      { code: "334511", name: "Search, Detection, and Navigation Instruments" },
    ],
    commonSetAsides: [
      "Small Business",
      "8(a) Business Development",
      "Service-Disabled Veteran-Owned Small Business (SDVOSB)",
    ],
    topContractTypes: [
      "Cost-Plus-Fixed-Fee (CPFF)",
      "Indefinite Delivery/Indefinite Quantity (IDIQ)",
      "Firm-Fixed-Price (FFP)",
      "Time-and-Materials (T&M)",
      "Cost-Plus-Award-Fee (CPAF)",
    ],
    evaluationPriorities: [
      "Technical Approach",
      "Security Clearance Capacity",
      "Key Personnel Qualifications",
      "Past Performance",
      "Cost Realism",
    ],
    tips: [
      "All personnel require TS/SCI clearances with full-scope polygraph.",
      "Demonstrate advanced mathematics, cryptography, or computer science expertise.",
      "Highlight high-performance computing and large-scale data analytics capabilities.",
      "Address experience with NSA/CSS information assurance standards and CNSS policies.",
      "Show quantum computing, AI/ML, or advanced analytics research capabilities.",
    ],
    headquarters: "Fort Meade, MD",
    website: "https://www.nsa.gov",
  },

  // ─── 66. Defense Intelligence Agency (DIA) ───────────────────────────────
  {
    slug: "defense-intelligence-agency",
    name: "Defense Intelligence Agency",
    abbreviation: "DIA",
    title: "Win DIA Contracts | RFPScribe",
    metaDescription:
      "Write winning proposals for DIA contracts. AI-powered RFP tools for defense intelligence analysis, HUMINT support, and intelligence IT systems.",
    description:
      "DIA provides military intelligence to warfighters, defense policymakers, and force planners through all-source analysis and human intelligence (HUMINT) operations. Proposals require TS/SCI clearances and must demonstrate intelligence analysis, collection management, or defense intelligence IT expertise. DIA values expertise in military capabilities assessment, counterintelligence, and intelligence integration across combatant commands.",
    annualBudget: "$3.5 billion (estimated)",
    contractSpending: "$2 billion (estimated)",
    topNaicsCodes: [
      { code: "541512", name: "Computer Systems Design Services" },
      { code: "541611", name: "Administrative Management Consulting" },
      { code: "541519", name: "Other Computer Related Services" },
      { code: "541511", name: "Custom Computer Programming Services" },
      { code: "541690", name: "Other Scientific and Technical Consulting" },
    ],
    commonSetAsides: [
      "Small Business",
      "8(a) Business Development",
      "Service-Disabled Veteran-Owned Small Business (SDVOSB)",
    ],
    topContractTypes: [
      "Cost-Plus-Fixed-Fee (CPFF)",
      "Indefinite Delivery/Indefinite Quantity (IDIQ)",
      "Firm-Fixed-Price (FFP)",
      "Time-and-Materials (T&M)",
      "Labor-Hour",
    ],
    evaluationPriorities: [
      "Technical Approach",
      "Security Clearance Capacity",
      "Key Personnel Qualifications",
      "Past Performance",
      "Cost Realism",
    ],
    tips: [
      "All personnel require TS/SCI clearances, many positions require polygraph.",
      "Demonstrate all-source intelligence analysis and production experience.",
      "Highlight defense attache system and HUMINT support capabilities.",
      "Address experience with DIA's intelligence IT enterprise (JWICS, DI2E).",
      "Show foreign military capability assessment and order of battle analysis expertise.",
    ],
    headquarters: "Joint Base Anacostia-Bolling, Washington, DC",
    website: "https://www.dia.mil",
  },

  // ─── 67. U.S. Special Operations Command (SOCOM) ─────────────────────────
  {
    slug: "us-special-operations-command",
    name: "U.S. Special Operations Command",
    abbreviation: "SOCOM",
    title: "Win SOCOM Contracts | RFPScribe",
    metaDescription:
      "Write winning proposals for SOCOM contracts. AI-powered RFP tools for special operations equipment, ISR systems, and SOF-specific technology.",
    description:
      "SOCOM oversees special operations forces across all military branches, with unique procurement authority (MFP-11) for SOF-peculiar equipment and services. Proposals must address the unique requirements of special operations including rapid fielding, low-signature operations, and harsh environment durability. SOCOM values innovation and uses simplified acquisition procedures and OTAs to accelerate capability delivery.",
    annualBudget: "$14 billion",
    contractSpending: "$6 billion",
    topNaicsCodes: [
      { code: "541512", name: "Computer Systems Design Services" },
      { code: "334511", name: "Search, Detection, and Navigation Instruments" },
      { code: "541330", name: "Engineering Services" },
      { code: "336992", name: "Military Armored Vehicle Manufacturing" },
      { code: "541711", name: "Research and Development in Biotechnology" },
    ],
    commonSetAsides: [
      "Small Business",
      "Service-Disabled Veteran-Owned Small Business (SDVOSB)",
      "8(a) Business Development",
      "HUBZone",
    ],
    topContractTypes: [
      "Other Transaction Authority (OTA)",
      "Firm-Fixed-Price (FFP)",
      "Cost-Plus-Fixed-Fee (CPFF)",
      "Indefinite Delivery/Indefinite Quantity (IDIQ)",
      "Simplified Acquisition Procedures",
    ],
    evaluationPriorities: [
      "Technical Innovation",
      "Past Performance",
      "Speed of Delivery",
      "Security Clearance Capacity",
      "Cost Reasonableness",
    ],
    tips: [
      "SOCOM has its own acquisition authority (MFP-11) separate from service branches.",
      "Demonstrate rapid prototyping and accelerated fielding capabilities.",
      "Highlight experience supporting SOF operations in austere and denied environments.",
      "Address ISR, communications, and edge computing for small team operations.",
      "Engage with SOFWERX for technology collaboration and prototype demonstrations.",
    ],
    headquarters: "MacDill Air Force Base, Tampa, FL",
    website: "https://www.socom.mil",
  },

  // ─── 68. U.S. Transportation Command (TRANSCOM) ──────────────────────────
  {
    slug: "us-transportation-command",
    name: "U.S. Transportation Command",
    abbreviation: "TRANSCOM",
    title: "Win TRANSCOM Contracts | RFPScribe",
    metaDescription:
      "Write winning proposals for TRANSCOM contracts. AI-powered RFP tools for military logistics, airlift, sealift, and transportation management.",
    description:
      "TRANSCOM provides global military transportation and distribution management, coordinating airlift, sealift, and surface transportation for the DOD. Proposals should demonstrate expertise in large-scale logistics operations, transportation management systems, and global supply chain visibility. TRANSCOM values commercial transportation innovation and partners extensively with commercial carriers through programs like CRAF and the Voluntary Intermodal Sealift Agreement.",
    annualBudget: "$8 billion",
    contractSpending: "$5 billion",
    topNaicsCodes: [
      { code: "488510", name: "Freight Transportation Arrangement" },
      { code: "541512", name: "Computer Systems Design Services" },
      { code: "481112", name: "Scheduled Freight Air Transportation" },
      { code: "483111", name: "Deep Sea Freight Transportation" },
      { code: "541611", name: "Administrative Management Consulting" },
    ],
    commonSetAsides: [
      "Small Business",
      "Service-Disabled Veteran-Owned Small Business (SDVOSB)",
      "8(a) Business Development",
      "HUBZone",
    ],
    topContractTypes: [
      "Firm-Fixed-Price (FFP)",
      "Indefinite Delivery/Indefinite Quantity (IDIQ)",
      "Cost-Plus-Fixed-Fee (CPFF)",
      "Time-and-Materials (T&M)",
      "Fixed-Price with Economic Price Adjustment (FP-EPA)",
    ],
    evaluationPriorities: [
      "Technical Approach",
      "Past Performance",
      "Price Reasonableness",
      "Global Reach Capability",
      "Surge Capacity",
    ],
    tips: [
      "Demonstrate global transportation and logistics management at DOD scale.",
      "Address in-transit visibility and supply chain tracking technology.",
      "Highlight experience with Defense Transportation System (DTS) and SDDC operations.",
      "Show surge capacity and contingency logistics support capabilities.",
      "Reference CRAF or VISA program participation for commercial carriers.",
    ],
    headquarters: "Scott Air Force Base, IL",
    website: "https://www.transcom.mil",
  },

  // ─── 69. U.S. Army Corps of Engineers (USACE) ────────────────────────────
  {
    slug: "us-army-corps-of-engineers",
    name: "U.S. Army Corps of Engineers",
    abbreviation: "USACE",
    title: "Win USACE Contracts | RFPScribe",
    metaDescription:
      "Write winning proposals for Army Corps of Engineers contracts. AI-powered RFP tools for military construction, civil works, and environmental remediation.",
    description:
      "USACE is the world's largest public engineering organization, managing military construction, civil works infrastructure, and environmental programs. Proposals must demonstrate construction management, engineering design, and environmental remediation expertise. USACE uses a unique best-value contracting approach emphasizing past performance and technical capability, with strong small business targets across its eight divisions and 38 districts.",
    annualBudget: "$28 billion",
    contractSpending: "$22 billion",
    topNaicsCodes: [
      { code: "236220", name: "Commercial and Institutional Building Construction" },
      { code: "237990", name: "Other Heavy and Civil Engineering Construction" },
      { code: "541330", name: "Engineering Services" },
      { code: "562910", name: "Remediation Services" },
      { code: "237110", name: "Water and Sewer Line Construction" },
    ],
    commonSetAsides: [
      "Small Business",
      "8(a) Business Development",
      "Service-Disabled Veteran-Owned Small Business (SDVOSB)",
      "HUBZone",
      "Women-Owned Small Business (WOSB)",
    ],
    topContractTypes: [
      "Firm-Fixed-Price (FFP)",
      "Indefinite Delivery/Indefinite Quantity (IDIQ)",
      "Design-Build",
      "Design-Bid-Build",
      "Cost-Plus-Fixed-Fee (CPFF)",
    ],
    evaluationPriorities: [
      "Past Performance",
      "Technical Approach",
      "Price Reasonableness",
      "Safety Record",
      "Small Business Participation",
    ],
    tips: [
      "Past performance is typically the most heavily weighted evaluation factor.",
      "Register in the USACE Contractor Performance Assessment Reporting System (CPARS).",
      "Demonstrate Experience Modification Rate (EMR) below 1.0 for safety.",
      "Address USACE-specific requirements including EM 385-1-1 safety manual compliance.",
      "Target specific USACE districts for relationship building and local requirements.",
    ],
    headquarters: "Washington, DC",
    website: "https://www.usace.army.mil",
  },

  // ─── 70. Naval Facilities Engineering Systems Command (NAVFAC) ────────────
  {
    slug: "naval-facilities-engineering-systems-command",
    name: "Naval Facilities Engineering Systems Command",
    abbreviation: "NAVFAC",
    title: "Win NAVFAC Contracts | RFPScribe",
    metaDescription:
      "Write winning proposals for NAVFAC contracts. AI-powered RFP tools for Navy construction, facilities management, and environmental services.",
    description:
      "NAVFAC plans, builds, and maintains Navy and Marine Corps shore facilities worldwide, managing construction, environmental, and public works programs. Proposals must demonstrate military construction experience, environmental compliance expertise, and ability to work on active military installations. NAVFAC uses multiple IDIQ contract vehicles and values contractors who understand Navy operational requirements and can maintain facility readiness.",
    annualBudget: "$14 billion",
    contractSpending: "$12 billion",
    topNaicsCodes: [
      { code: "236220", name: "Commercial and Institutional Building Construction" },
      { code: "541330", name: "Engineering Services" },
      { code: "562910", name: "Remediation Services" },
      { code: "561210", name: "Facilities Support Services" },
      { code: "238210", name: "Electrical Contractors" },
    ],
    commonSetAsides: [
      "Small Business",
      "8(a) Business Development",
      "Service-Disabled Veteran-Owned Small Business (SDVOSB)",
      "HUBZone",
      "Women-Owned Small Business (WOSB)",
    ],
    topContractTypes: [
      "Firm-Fixed-Price (FFP)",
      "Indefinite Delivery/Indefinite Quantity (IDIQ)",
      "Design-Build",
      "Cost-Plus-Fixed-Fee (CPFF)",
      "Job Order Contract (JOC)",
    ],
    evaluationPriorities: [
      "Past Performance",
      "Technical Approach",
      "Price Reasonableness",
      "Safety Record",
      "Small Business Utilization",
    ],
    tips: [
      "Register in NAVFAC's eSolicitation system and contractor databases.",
      "Demonstrate military construction (MILCON) experience on active installations.",
      "Address anti-terrorism/force protection (ATFP) requirements for facility design.",
      "Highlight environmental remediation experience under CERCLA and RCRA.",
      "Show understanding of Navy shore infrastructure and Installation Restoration programs.",
    ],
    headquarters: "Washington Navy Yard, Washington, DC",
    website: "https://www.navfac.navy.mil",
  },

  // ─── 71. GSA Federal Acquisition Service (GSA FAS) ───────────────────────
  {
    slug: "gsa-federal-acquisition-service",
    name: "GSA Federal Acquisition Service",
    abbreviation: "GSA FAS",
    title: "Win GSA FAS Contracts | RFPScribe",
    metaDescription:
      "Write winning proposals for GSA FAS contracts. AI-powered RFP tools for government-wide IT, professional services, and supply chain procurement.",
    description:
      "GSA FAS provides federal agencies with products, services, and solutions through the Multiple Award Schedule (MAS), government-wide contract vehicles, and assisted acquisition services. Proposals should demonstrate competitive pricing, commercial market expertise, and the ability to serve multiple federal customers. GSA FAS manages over $75 billion in annual procurement and values contractors who offer best-value commercial solutions.",
    annualBudget: "$800 million (operating budget)",
    contractSpending: "$75 billion (managed spend)",
    topNaicsCodes: [
      { code: "541512", name: "Computer Systems Design Services" },
      { code: "541611", name: "Administrative Management Consulting" },
      { code: "334111", name: "Electronic Computer Manufacturing" },
      { code: "541511", name: "Custom Computer Programming Services" },
      { code: "423420", name: "Office Equipment Wholesale" },
    ],
    commonSetAsides: [
      "Small Business",
      "8(a) Business Development",
      "HUBZone",
      "Service-Disabled Veteran-Owned Small Business (SDVOSB)",
      "Women-Owned Small Business (WOSB)",
    ],
    topContractTypes: [
      "Multiple Award Schedule (MAS)",
      "Government-Wide Acquisition Contract (GWAC)",
      "Indefinite Delivery/Indefinite Quantity (IDIQ)",
      "Blanket Purchase Agreement (BPA)",
      "Firm-Fixed-Price (FFP)",
    ],
    evaluationPriorities: [
      "Price (Most Favored Customer)",
      "Technical Approach",
      "Past Performance",
      "Relevant Experience",
      "Commercial Sales Practices",
    ],
    tips: [
      "Submit Commercial Sales Practices (CSP) disclosures with transparent pricing.",
      "Maintain competitive pricing aligned with commercial market rates.",
      "Respond promptly to eBuy RFQs for task order opportunities.",
      "Demonstrate ability to serve diverse federal agency customers simultaneously.",
      "Leverage OASIS+, Alliant 2, SEWP, and other GSA GWAC vehicles.",
    ],
    headquarters: "Washington, DC",
    website: "https://www.gsa.gov/about-us/organization/federal-acquisition-service",
  },

  // ─── 72. GSA Public Buildings Service (GSA PBS) ──────────────────────────
  {
    slug: "gsa-public-buildings-service",
    name: "GSA Public Buildings Service",
    abbreviation: "GSA PBS",
    title: "Win GSA PBS Contracts | RFPScribe",
    metaDescription:
      "Write winning proposals for GSA PBS contracts. AI-powered RFP tools for federal building construction, leasing, and facilities management.",
    description:
      "GSA PBS manages the federal government's real estate portfolio of over 370 million square feet across 8,600 owned and leased properties. Proposals should demonstrate construction management, building operations, and real estate expertise. GSA PBS values sustainable design, energy efficiency, and historic preservation in federal buildings, and is pursuing aggressive net-zero and electrification goals.",
    annualBudget: "$12 billion",
    contractSpending: "$8 billion",
    topNaicsCodes: [
      { code: "236220", name: "Commercial and Institutional Building Construction" },
      { code: "561210", name: "Facilities Support Services" },
      { code: "238220", name: "Plumbing and HVAC Contractors" },
      { code: "541310", name: "Architectural Services" },
      { code: "541330", name: "Engineering Services" },
    ],
    commonSetAsides: [
      "Small Business",
      "8(a) Business Development",
      "HUBZone",
      "Service-Disabled Veteran-Owned Small Business (SDVOSB)",
      "Women-Owned Small Business (WOSB)",
    ],
    topContractTypes: [
      "Firm-Fixed-Price (FFP)",
      "Indefinite Delivery/Indefinite Quantity (IDIQ)",
      "Design-Build",
      "Construction Manager as Constructor (CMc)",
      "Blanket Purchase Agreement (BPA)",
    ],
    evaluationPriorities: [
      "Technical Approach",
      "Past Performance",
      "Price Reasonableness",
      "Sustainability Plan",
      "Safety Record",
    ],
    tips: [
      "Demonstrate experience with federal building construction and renovation.",
      "Address Guiding Principles for Sustainable Federal Buildings compliance.",
      "Highlight LEED certification and net-zero energy building experience.",
      "Show understanding of PBS leasing processes and tenant improvement requirements.",
      "Reference P100 Facilities Standards and historic preservation requirements.",
    ],
    headquarters: "Washington, DC",
    website: "https://www.gsa.gov/about-us/organization/public-buildings-service",
  },

  // ─── 73. Defense Contract Management Agency (DCMA) ───────────────────────
  {
    slug: "defense-contract-management-agency",
    name: "Defense Contract Management Agency",
    abbreviation: "DCMA",
    title: "Win DCMA Contracts | RFPScribe",
    metaDescription:
      "Write winning proposals for DCMA contracts. AI-powered RFP tools for contract oversight, quality assurance, and defense acquisition support.",
    description:
      "DCMA provides contract administration services for the DOD, managing over 300,000 contracts worth trillions of dollars at more than 10,000 contractor facilities. Proposals should demonstrate expertise in contract management, quality assurance, and defense acquisition processes. DCMA values contractors who can support government oversight of major defense programs and maintain quality surveillance operations.",
    annualBudget: "$1.5 billion",
    contractSpending: "$500 million",
    topNaicsCodes: [
      { code: "541611", name: "Administrative Management Consulting" },
      { code: "541512", name: "Computer Systems Design Services" },
      { code: "541330", name: "Engineering Services" },
      { code: "541690", name: "Other Scientific and Technical Consulting" },
      { code: "541511", name: "Custom Computer Programming Services" },
    ],
    commonSetAsides: [
      "Small Business",
      "8(a) Business Development",
      "Service-Disabled Veteran-Owned Small Business (SDVOSB)",
      "HUBZone",
    ],
    topContractTypes: [
      "Firm-Fixed-Price (FFP)",
      "Indefinite Delivery/Indefinite Quantity (IDIQ)",
      "Time-and-Materials (T&M)",
      "Cost-Plus-Fixed-Fee (CPFF)",
      "Blanket Purchase Agreement (BPA)",
    ],
    evaluationPriorities: [
      "Technical Approach",
      "Past Performance",
      "Key Personnel Qualifications",
      "Price Reasonableness",
      "Quality Management Expertise",
    ],
    tips: [
      "Demonstrate defense acquisition workforce (DAWIA) certification or equivalent.",
      "Address earned value management system (EVMS) analysis capabilities.",
      "Highlight experience with contractor performance assessment and CPARS.",
      "Show understanding of DCMA's contract administration mission across industrial base.",
      "Reference quality assurance and government source inspection experience.",
    ],
    headquarters: "Fort Lee, VA",
    website: "https://www.dcma.mil",
  },

  // ─── 74. Defense Health Agency (DHA) ──────────────────────────────────────
  {
    slug: "defense-health-agency",
    name: "Defense Health Agency",
    abbreviation: "DHA",
    title: "Win DHA Contracts | RFPScribe",
    metaDescription:
      "Write winning proposals for Defense Health Agency contracts. AI-powered RFP tools for military healthcare, TRICARE, and medical IT systems.",
    description:
      "DHA manages the Military Health System (MHS), providing healthcare to 9.6 million beneficiaries through military hospitals, clinics, and the TRICARE health plan. Proposals must demonstrate healthcare IT expertise, medical logistics capabilities, or clinical services experience within military healthcare settings. DHA is unifying health IT systems across the services through MHS GENESIS (Cerner/Oracle Health EHR) deployment.",
    annualBudget: "$55 billion",
    contractSpending: "$15 billion",
    topNaicsCodes: [
      { code: "621111", name: "Offices of Physicians" },
      { code: "541512", name: "Computer Systems Design Services" },
      { code: "524114", name: "Direct Health and Medical Insurance Carriers" },
      { code: "339113", name: "Surgical Appliance and Supplies Manufacturing" },
      { code: "541611", name: "Administrative Management Consulting" },
    ],
    commonSetAsides: [
      "Small Business",
      "Service-Disabled Veteran-Owned Small Business (SDVOSB)",
      "8(a) Business Development",
      "HUBZone",
      "Women-Owned Small Business (WOSB)",
    ],
    topContractTypes: [
      "Indefinite Delivery/Indefinite Quantity (IDIQ)",
      "Firm-Fixed-Price (FFP)",
      "Cost-Plus-Fixed-Fee (CPFF)",
      "Time-and-Materials (T&M)",
      "Cost-Plus-Award-Fee (CPAF)",
    ],
    evaluationPriorities: [
      "Technical Approach",
      "Past Performance",
      "Key Personnel Qualifications",
      "Cost Realism",
      "Patient Safety Plan",
    ],
    tips: [
      "Demonstrate experience with MHS GENESIS (Cerner/Oracle Health) deployment.",
      "Address HIPAA compliance and DOD health data privacy requirements.",
      "Highlight experience with military treatment facility operations.",
      "Show understanding of TRICARE benefit administration and managed care.",
      "Reference medical logistics and pharmaceutical supply chain capabilities.",
    ],
    headquarters: "Falls Church, VA",
    website: "https://www.health.mil",
  },

  // ─── 75. Defense Threat Reduction Agency (DTRA) ──────────────────────────
  {
    slug: "defense-threat-reduction-agency",
    name: "Defense Threat Reduction Agency",
    abbreviation: "DTRA",
    title: "Win DTRA Contracts | RFPScribe",
    metaDescription:
      "Write winning proposals for DTRA contracts. AI-powered RFP tools for WMD defense, threat reduction, and CBRN detection technology.",
    description:
      "DTRA counters weapons of mass destruction (WMD) threats through threat reduction programs, WMD detection technology, and nuclear deterrence support. Proposals require security clearances and must demonstrate expertise in CBRN defense, arms control verification, or WMD threat assessment. DTRA values innovative detection technologies and supports the Cooperative Threat Reduction (Nunn-Lugar) program for global WMD security.",
    annualBudget: "$3 billion",
    contractSpending: "$2 billion",
    topNaicsCodes: [
      { code: "541712", name: "Research and Development in Physical Sciences" },
      { code: "541330", name: "Engineering Services" },
      { code: "541512", name: "Computer Systems Design Services" },
      { code: "334511", name: "Search, Detection, and Navigation Instruments" },
      { code: "541690", name: "Other Scientific and Technical Consulting" },
    ],
    commonSetAsides: [
      "Small Business",
      "8(a) Business Development",
      "Service-Disabled Veteran-Owned Small Business (SDVOSB)",
      "HUBZone",
    ],
    topContractTypes: [
      "Cost-Plus-Fixed-Fee (CPFF)",
      "Indefinite Delivery/Indefinite Quantity (IDIQ)",
      "Firm-Fixed-Price (FFP)",
      "Other Transaction Authority (OTA)",
      "Broad Agency Announcement (BAA)",
    ],
    evaluationPriorities: [
      "Technical/Scientific Merit",
      "Past Performance",
      "Security Clearance Capacity",
      "Key Personnel Qualifications",
      "Cost Realism",
    ],
    tips: [
      "Demonstrate CBRN detection, decontamination, or consequence management expertise.",
      "Address arms control and treaty verification experience.",
      "Highlight nuclear survivability and hardened facility expertise.",
      "Show understanding of the Cooperative Threat Reduction (CTR) program.",
      "Propose key personnel with WMD-related scientific and engineering credentials.",
    ],
    headquarters: "Fort Belvoir, VA",
    website: "https://www.dtra.mil",
  },
];

// ─── Helper Functions ────────────────────────────────────────────────────────

export function getAgency(slug: string): Agency | undefined {
  return agencies.find((a) => a.slug === slug);
}

export function getAllAgencySlugs(): string[] {
  return agencies.map((a) => a.slug);
}
