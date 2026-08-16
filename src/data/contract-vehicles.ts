export interface ContractVehicle {
  slug: string;
  name: string;
  abbreviation: string;
  title: string;
  metaDescription: string;
  description: string;
  managingAgency: string;
  ceiling: string;
  period: string;
  naicsCodes: string[];
  eligibility: string[];
  benefits: string[];
  howToGetOn: string[];
  tips: string[];
}

export const contractVehicles: ContractVehicle[] = [
  {
    slug: "gsa-mas",
    name: "GSA Multiple Award Schedule",
    abbreviation: "GSA MAS",
    title:
      "GSA MAS (Multiple Award Schedule) — Overview, Eligibility & How to Get On | RFP Scribe",
    metaDescription:
      "Learn how to get on the GSA Multiple Award Schedule (MAS). Covers eligibility, pricing, the eMod process, and tips for winning task orders across all federal agencies.",
    description:
      "The GSA Multiple Award Schedule (MAS) is the federal government's premier commercial purchasing program, consolidating all former GSA schedules into a single, streamlined contract vehicle. It allows federal, state, and local agencies to purchase commercial products and services at pre-negotiated prices. With no contract ceiling and over $40 billion in annual sales, the MAS program is the largest and most widely used government contract vehicle.",
    managingAgency: "General Services Administration (GSA)",
    ceiling: "No ceiling (open schedule)",
    period: "20-year ordering period",
    naicsCodes: ["541512", "541519", "541611", "334111", "561210"],
    eligibility: [
      "Must be registered on SAM.gov with an active Unique Entity ID (UEI)",
      "Must demonstrate a minimum of two years of corporate experience in the offered products or services",
      "Must provide financial statements showing adequate financial resources",
      "Must have a satisfactory past performance record (at least two references)",
      "Must comply with the Trade Agreements Act (TAA) for product offerings",
    ],
    benefits: [
      "Access to the largest single government purchasing program with over $40 billion in annual sales",
      "Pre-negotiated pricing simplifies the ordering process for agencies",
      "Open to federal, state, local, and tribal governments through cooperative purchasing",
      "Visibility on GSA Advantage and eBuy platforms drives inbound demand",
      "No ceiling on contract value and a 20-year ordering period",
    ],
    howToGetOn: [
      "Register on SAM.gov and obtain a Unique Entity ID (UEI)",
      "Identify the appropriate Large Category and SIN (Special Item Number) for your offerings",
      "Prepare a GSA Schedule offer package including pricing, technical proposal, and past performance",
      "Submit your offer through GSA eOffer system at eoffer.gsa.gov",
      "Negotiate pricing and terms with the assigned GSA Contracting Officer",
      "Once awarded, upload your catalog to GSA Advantage and begin marketing to agencies",
    ],
    tips: [
      "Price your offerings competitively from the start — GSA applies a Most Favored Customer pricing methodology, and your initial discount structure sets the floor for negotiations.",
      "Register on eBuy immediately after award to receive RFQ notifications and compete for task orders across agencies.",
      "Keep your contract current with eMods for adding new SINs, updating pricing, and refreshing your catalog — stale listings lose visibility.",
      "Invest in a strong GSA Advantage presence with detailed product descriptions, images, and competitive pricing to attract agency buyers.",
    ],
  },
  {
    slug: "sewp-v",
    name: "Solutions for Enterprise-Wide Procurement V",
    abbreviation: "SEWP V",
    title:
      "SEWP V — Overview, Eligibility & How to Get On | RFP Scribe",
    metaDescription:
      "Complete guide to NASA SEWP V: a multi-award GWAC for IT products and services. Learn eligibility requirements, ordering process, and tips for contract holders.",
    description:
      "SEWP V is a NASA-managed Government-Wide Acquisition Contract (GWAC) designed to provide the latest in IT products, product-based services, and cloud solutions. It is one of the fastest and most popular vehicles for federal IT purchases, with typical delivery times of 7-10 days. SEWP V supports both small business and large business contract holders across multiple groups.",
    managingAgency: "National Aeronautics and Space Administration (NASA)",
    ceiling: "$40 billion",
    period: "10-year period of performance (2015-2025, extended)",
    naicsCodes: ["334111", "334118", "541519", "334210", "511210"],
    eligibility: [
      "Must be a manufacturer, reseller, or solution provider of IT products and product-based services",
      "Must demonstrate relevant past performance on IT product delivery contracts",
      "Small business and large business categories available (Groups A-D)",
      "Must be registered on SAM.gov with an active UEI",
      "Must meet NASA-specific quality assurance and cybersecurity requirements",
    ],
    benefits: [
      "One of the fastest ordering vehicles in government with 7-10 day average delivery",
      "Low 0.34% access fee keeps pricing competitive for agencies",
      "Broad IT product and service scope covering hardware, software, cloud, and IoT",
      "Dedicated NASA Program Office provides ordering support and fair opportunity tracking",
      "Government-wide access for all federal agencies and authorized buyers",
    ],
    howToGetOn: [
      "Monitor the NASA SEWP website and beta.SAM.gov for the next SEWP solicitation announcement",
      "Prepare a comprehensive proposal addressing all evaluation factors including technical capability, past performance, and pricing",
      "Ensure your product catalog is complete with current pricing and manufacturer partnerships",
      "Submit your proposal through the designated NASA portal during the open solicitation window",
      "Respond to evaluation notices and any requests for clarification or revised pricing",
      "If awarded, complete onboarding and upload your product catalog to the SEWP ordering platform",
    ],
    tips: [
      "Build strong manufacturer relationships and obtain reseller authorizations before the solicitation opens — NASA verifies OEM partnerships.",
      "Focus on competitive pricing with volume discounts since SEWP agencies compare quotes across all contract holders in real time.",
      "Respond quickly to agency RFQs — SEWP's speed advantage means slow responses lose to faster competitors.",
      "Keep your product catalog updated regularly because outdated listings generate customer complaints and can trigger compliance reviews.",
    ],
  },
  {
    slug: "sewp-vi",
    name: "Solutions for Enterprise-Wide Procurement VI",
    abbreviation: "SEWP VI",
    title:
      "SEWP VI — Overview, Eligibility & How to Get On | RFP Scribe",
    metaDescription:
      "Guide to NASA SEWP VI: the next-generation IT GWAC replacing SEWP V. Covers scope, eligibility, proposal tips, and how to position for award on this vehicle.",
    description:
      "SEWP VI is the successor to the highly successful SEWP V contract, managed by NASA's Goddard Space Flight Center. It continues to provide federal agencies with streamlined access to cutting-edge IT products, cloud computing solutions, artificial intelligence tools, cybersecurity products, and related services. SEWP VI expands the scope of its predecessor to include emerging technologies and modernized ordering processes.",
    managingAgency: "National Aeronautics and Space Administration (NASA)",
    ceiling: "$61.5 billion",
    period: "10-year ordering period (5-year base plus 5-year option)",
    naicsCodes: ["334111", "541519", "518210", "511210", "334118"],
    eligibility: [
      "Must be a manufacturer, value-added reseller, or solution integrator of IT products and services",
      "Must demonstrate past performance on IT product delivery or technology solution contracts",
      "Must meet updated cybersecurity and supply chain risk management requirements",
      "Small business and large business categories available across designated groups",
      "Must be registered on SAM.gov with active UEI and applicable certifications",
    ],
    benefits: [
      "Expanded scope covering AI, quantum computing, IoT, and advanced cybersecurity products",
      "Streamlined digital ordering platform with improved search and comparison tools",
      "Low access fee structure continues to keep SEWP competitive for agency buyers",
      "Government-wide access for all federal departments and authorized purchasers",
      "Enhanced small business participation goals and dedicated set-aside pools",
    ],
    howToGetOn: [
      "Monitor beta.SAM.gov and the NASA SEWP Program Office website for the SEWP VI solicitation",
      "Review the draft RFP and submit questions during the industry engagement period",
      "Prepare your proposal with emphasis on emerging technology capabilities and past performance",
      "Develop competitive pricing and catalog across all proposed product categories",
      "Submit your proposal by the solicitation deadline through the designated portal",
      "Complete post-award onboarding, including catalog upload and compliance verification",
    ],
    tips: [
      "Demonstrate capabilities in emerging technology areas like AI, machine learning, and zero-trust architecture — these are priority areas for SEWP VI.",
      "Start cataloging your product lines and pricing now, since SEWP solicitations require detailed and accurate catalogs at proposal time.",
      "Participate in all industry days and pre-solicitation events to understand evaluation priorities and ask clarifying questions.",
      "If you are a small business, highlight your socioeconomic certifications prominently since SEWP VI has enhanced small business goals.",
    ],
  },
  {
    slug: "cio-sp3",
    name: "Chief Information Officer - Solutions and Partners 3",
    abbreviation: "CIO-SP3",
    title:
      "CIO-SP3 — Overview, Eligibility & How to Get On | RFP Scribe",
    metaDescription:
      "Complete guide to NIH CIO-SP3: a premier GWAC for health IT and biomedical research solutions. Learn eligibility, task areas, and tips for winning task orders.",
    description:
      "CIO-SP3 is a Government-Wide Acquisition Contract managed by the National Institutes of Health (NIH) Information Technology Acquisition and Assessment Center (NITAAC). It provides federal agencies with access to IT solutions and services across ten task areas, with particular strength in health IT, biomedical informatics, and scientific computing. CIO-SP3 has been one of the most heavily used GWACs in the federal government.",
    managingAgency: "National Institutes of Health (NIH) / NITAAC",
    ceiling: "$20 billion",
    period: "10-year ordering period (base plus options, extended through transition to CIO-SP4)",
    naicsCodes: ["541512", "541511", "541519", "541513", "518210"],
    eligibility: [
      "Must demonstrate relevant IT experience across one or more of the ten designated task areas",
      "Must meet small business size standards under applicable NAICS codes (small business tracks only)",
      "Must provide past performance evidence on health IT or federal IT contracts",
      "Must be registered on SAM.gov with active UEI",
      "Must meet NITAAC quality assurance and security compliance requirements",
    ],
    benefits: [
      "Access to a broad federal customer base with agencies across government using CIO-SP3",
      "Strong pipeline of health IT and biomedical research task orders from NIH and HHS",
      "Low 0.75% NITAAC access fee keeps pricing competitive",
      "Established ordering processes and dedicated NITAAC support for contract holders",
      "Multiple small business tracks provide targeted set-aside opportunities",
    ],
    howToGetOn: [
      "CIO-SP3 is a closed vehicle — new awards are no longer being made",
      "Existing contract holders should maintain compliance and pursue task orders through the e-GOS ordering system",
      "Prepare for the transition to CIO-SP4 by monitoring NITAAC announcements",
      "Focus on building past performance and teaming relationships for CIO-SP4 proposals",
      "Register on the NITAAC website to receive notifications about upcoming CIO-SP4 opportunities",
      "Attend NITAAC industry events to network with prime contractors seeking teammates",
    ],
    tips: [
      "Leverage your CIO-SP3 position to build health IT past performance that strengthens your CIO-SP4 proposal.",
      "Respond to task order solicitations quickly and with tailored solutions — CIO-SP3 competitions can move fast.",
      "Maintain a strong relationship with your NITAAC contracting officer to stay informed about upcoming opportunities.",
      "If you are not currently on CIO-SP3, focus your efforts on CIO-SP4 positioning instead.",
    ],
  },
  {
    slug: "cio-sp4",
    name: "Chief Information Officer - Solutions and Partners 4",
    abbreviation: "CIO-SP4",
    title:
      "CIO-SP4 — Overview, Eligibility & How to Get On | RFP Scribe",
    metaDescription:
      "Guide to NIH CIO-SP4: the next-generation IT GWAC from NITAAC. Learn about task areas, self-scoring, eligibility, and strategies for winning this critical vehicle.",
    description:
      "CIO-SP4 is the successor to CIO-SP3, managed by NIH NITAAC. It is a best-in-class GWAC that provides federal agencies with IT solutions and services across an expanded set of task areas including cloud computing, cybersecurity, health IT, artificial intelligence, and enterprise IT modernization. CIO-SP4 introduced a self-scoring methodology for evaluation and has been one of the most anticipated and competitive GWACs in federal procurement history.",
    managingAgency: "National Institutes of Health (NIH) / NITAAC",
    ceiling: "$50 billion",
    period: "10-year ordering period (5-year base plus 5-year option)",
    naicsCodes: ["541512", "541519", "541511", "518210", "541513"],
    eligibility: [
      "Must demonstrate relevant IT capabilities across proposed task areas using the self-scoring methodology",
      "Must meet minimum self-score thresholds for the relevant pool (small business or unrestricted)",
      "Must provide past performance evidence on federal IT contracts within the past five years",
      "Must be registered on SAM.gov with active UEI and applicable socioeconomic certifications",
      "Must comply with updated cybersecurity and supply chain risk management requirements",
    ],
    benefits: [
      "Massive $50 billion ceiling provides long-term revenue potential for contract holders",
      "Expanded task areas cover emerging technologies including AI, blockchain, and quantum computing",
      "Government-wide access drives a diverse pipeline of task orders across all federal agencies",
      "Multiple pools support small business set-asides and full-and-open competition",
      "NITAAC's established infrastructure and ordering platform simplify the acquisition process",
    ],
    howToGetOn: [
      "Monitor beta.SAM.gov and the NITAAC website for CIO-SP4 solicitation updates and amendments",
      "Complete the self-scoring worksheet accurately, documenting relevant experience, certifications, and past performance",
      "Assemble your proposal team and identify teaming partners to strengthen your score in weaker task areas",
      "Prepare a compliant proposal addressing all evaluation criteria including technical capability, past performance, and pricing",
      "Submit your proposal by the deadline and respond promptly to any evaluation notices or clarification requests",
      "If awarded, complete onboarding and begin monitoring the e-GOS system for task order opportunities",
    ],
    tips: [
      "Invest significant effort in the self-scoring worksheet — inaccurate or unsupported scores can lead to disqualification or downward adjustments.",
      "Pursue teaming arrangements with complementary firms to cover task areas where you lack direct experience or certifications.",
      "Build health IT past performance now if you do not have it, since NITAAC's customer base skews toward HHS and biomedical agencies.",
      "Attend all NITAAC industry days and webinars to stay current on evaluation criteria changes and submission requirements.",
    ],
  },
  {
    slug: "oasis-plus",
    name: "One Acquisition Solution for Integrated Services Plus",
    abbreviation: "OASIS+",
    title:
      "OASIS+ — Overview, Eligibility & How to Get On | RFP Scribe",
    metaDescription:
      "Complete guide to GSA OASIS+: the next-gen best-in-class professional services GWAC. Covers domains, eligibility, proposal scoring, and tips for getting on.",
    description:
      "OASIS+ is GSA's next-generation, best-in-class, government-wide contract vehicle for professional services. It replaces the original OASIS and OASIS SB contracts with an expanded, modernized structure spanning eight service domains. OASIS+ is designed to be a comprehensive vehicle for complex professional services including management consulting, engineering, logistics, scientific research, and environmental services. It uses a continuous on-ramp model allowing new vendors to join throughout the contract's life.",
    managingAgency: "General Services Administration (GSA)",
    ceiling: "No predetermined ceiling",
    period: "Base period with rolling on-ramp opportunities",
    naicsCodes: ["541611", "541330", "541620", "561210", "541690"],
    eligibility: [
      "Must demonstrate relevant experience in one or more of the eight OASIS+ service domains",
      "Must meet the scoring thresholds for the relevant pool (small business, HUBZone, SDVOSB, WOSB, or unrestricted)",
      "Must provide past performance evidence on contracts of similar scope and complexity within the past five years",
      "Must be registered on SAM.gov with active UEI and applicable socioeconomic certifications",
      "Must demonstrate adequate financial resources and accounting system compliance",
    ],
    benefits: [
      "No predetermined ceiling provides unlimited revenue potential on a single vehicle",
      "Government-wide access across all federal agencies for professional services",
      "Continuous on-ramp model allows new entrants throughout the contract period",
      "Eight broad service domains cover the full spectrum of professional services",
      "Dedicated small business pools for HUBZone, SDVOSB, WOSB, and 8(a) firms",
    ],
    howToGetOn: [
      "Identify the service domain(s) and pool(s) that align with your company's capabilities",
      "Monitor beta.SAM.gov for OASIS+ on-ramp solicitation announcements",
      "Prepare your proposal with emphasis on relevant past performance, certifications, and domain expertise",
      "Complete the scoring criteria documentation accurately with verifiable evidence",
      "Submit your proposal during the open on-ramp window through the designated GSA portal",
      "If awarded, complete onboarding and begin monitoring for task order opportunities on the OASIS+ portal",
    ],
    tips: [
      "Take advantage of the continuous on-ramp model — if you miss the initial window, prepare for the next opportunity rather than waiting years for a new vehicle.",
      "Focus your proposal on two to three domains where you have the strongest past performance rather than spreading thin across all eight.",
      "Build relationships with large primes who hold OASIS+ positions, as subcontracting provides valuable past performance for future on-ramp attempts.",
      "Track task order opportunities actively — OASIS+ competitions move quickly and require prompt, tailored responses.",
    ],
  },
  {
    slug: "alliant-2",
    name: "Alliant 2",
    abbreviation: "Alliant 2",
    title:
      "Alliant 2 — Overview, Eligibility & How to Get On | RFP Scribe",
    metaDescription:
      "Guide to GSA Alliant 2: a best-in-class GWAC for complex IT services and solutions. Covers scope, eligibility, and strategies for winning task orders.",
    description:
      "Alliant 2 is a GSA-managed, best-in-class Government-Wide Acquisition Contract for IT services and solutions. It provides federal agencies with access to integrated IT solutions including cybersecurity, cloud computing, agile development, data analytics, and emerging technologies. Alliant 2 is the successor to the original Alliant GWAC and supports both unrestricted and small business pools.",
    managingAgency: "General Services Administration (GSA)",
    ceiling: "$50 billion",
    period: "10-year ordering period (5-year base plus 5-year option)",
    naicsCodes: ["541512", "541519", "541511", "518210", "541513"],
    eligibility: [
      "Must demonstrate experience delivering complex IT solutions on federal contracts",
      "Must meet scoring criteria across technical capability, past performance, and relevant experience factors",
      "Must have relevant IT certifications such as CMMI, ISO, or equivalent quality management credentials",
      "Must be registered on SAM.gov with active UEI",
      "Must demonstrate financial stability and adequate accounting systems for cost-reimbursement work",
    ],
    benefits: [
      "Best-in-class designation drives high agency usage and a robust task order pipeline",
      "Broad IT scope covers everything from legacy modernization to cutting-edge emerging technology",
      "$50 billion ceiling provides significant long-term revenue potential",
      "Government-wide access means task orders from every federal department and agency",
      "Strong brand recognition among agency contracting officers and program managers",
    ],
    howToGetOn: [
      "Alliant 2 is currently a closed vehicle — monitor GSA for any future on-ramp announcements",
      "Build relationships with existing Alliant 2 prime contractors for subcontracting opportunities",
      "Pursue teaming arrangements to gain past performance on Alliant 2 task orders",
      "Focus on building the IT credentials and past performance needed for future GSA IT GWACs",
      "Track Alliant 2 task order solicitations for subcontracting and teaming opportunities",
      "Monitor GSA's Alliant 3 or successor vehicle planning for future direct entry opportunities",
    ],
    tips: [
      "If you are on Alliant 2, invest in a dedicated capture team to track and respond to task order solicitations across agencies.",
      "Focus on task orders in your strongest technical areas rather than chasing every opportunity — quality proposals win more than quantity.",
      "Build and maintain agency relationships at the program level, since many Alliant 2 task orders originate from program managers who know what they need.",
      "For firms not on Alliant 2, pursue subcontracting relationships now to build the experience base for successor vehicles.",
    ],
  },
  {
    slug: "stars-iii",
    name: "8(a) Streamlined Technology Acquisition Resources for Services III",
    abbreviation: "STARS III",
    title:
      "STARS III — Overview, Eligibility & How to Get On | RFP Scribe",
    metaDescription:
      "Guide to GSA STARS III: the premier IT services GWAC for small businesses. Learn about eligibility, functional areas, and strategies for winning task orders.",
    description:
      "STARS III is a GSA-managed, small-business-only Government-Wide Acquisition Contract for IT services and solutions. It provides federal agencies with access to small business IT capabilities across functional areas including custom software development, IT help desk support, cybersecurity, cloud migration, and IT program management. STARS III is one of the most important vehicles for small businesses seeking to compete for federal IT services work.",
    managingAgency: "General Services Administration (GSA)",
    ceiling: "$50 billion",
    period: "10-year ordering period (5-year base plus 5-year option)",
    naicsCodes: ["541512", "541519", "541511", "541513", "518210"],
    eligibility: [
      "Must be a small business under the applicable NAICS code size standard",
      "Must demonstrate relevant IT services experience on government or commercial contracts",
      "Must meet self-scoring thresholds across experience, past performance, and capability criteria",
      "Must be registered on SAM.gov with active UEI",
      "Must have adequate financial resources and accounting system capability",
    ],
    benefits: [
      "Small-business-only vehicle eliminates competition from large primes",
      "$50 billion ceiling provides substantial growth potential for small businesses",
      "Government-wide access drives diverse task order opportunities from all agencies",
      "Multiple functional areas cover the full spectrum of IT services",
      "Accelerated ordering procedures help agencies meet small business goals quickly",
    ],
    howToGetOn: [
      "Monitor beta.SAM.gov and the GSA STARS III program website for on-ramp announcements",
      "Prepare your self-scoring documentation with verifiable past performance and certifications",
      "Assemble teaming arrangements to strengthen capabilities in functional areas where you lack experience",
      "Submit your proposal during the open on-ramp window with emphasis on IT services delivery track record",
      "If awarded, complete onboarding and begin actively pursuing task order solicitations",
      "Attend GSA small business events to build visibility with contracting officers",
    ],
    tips: [
      "Focus your self-scoring on areas where you can provide clear, verifiable evidence — inflated scores without documentation lead to disqualification.",
      "Build a past performance portfolio that emphasizes IT services delivery, not just IT product resale, since STARS III is a services vehicle.",
      "Network with agency small business offices to learn about upcoming IT requirements that may flow through STARS III.",
      "Consider mentor-protege partnerships with large IT firms to strengthen your capabilities and competitive positioning.",
    ],
  },
  {
    slug: "8a-stars-iii",
    name: "8(a) STARS III",
    abbreviation: "8(a) STARS III",
    title:
      "8(a) STARS III — Overview, Eligibility & How to Get On | RFP Scribe",
    metaDescription:
      "Guide to GSA 8(a) STARS III: the dedicated IT services GWAC for SBA-certified 8(a) firms. Learn eligibility, sole-source thresholds, and proposal strategies.",
    description:
      "8(a) STARS III is a GSA-managed Government-Wide Acquisition Contract exclusively for SBA-certified 8(a) small businesses providing IT services and solutions. It enables federal agencies to direct sole-source and competitive set-aside IT task orders to 8(a) firms. This vehicle combines the advantages of the 8(a) program with the streamlined ordering processes of a GWAC, making it a powerful tool for 8(a) businesses seeking federal IT work.",
    managingAgency: "General Services Administration (GSA)",
    ceiling: "$50 billion",
    period: "10-year ordering period (5-year base plus 5-year option)",
    naicsCodes: ["541512", "541519", "541511", "541513", "518210"],
    eligibility: [
      "Must be an active SBA-certified 8(a) small business",
      "Must demonstrate IT services experience on government or commercial contracts",
      "Must meet self-scoring criteria for relevant experience and past performance",
      "Must be registered on SAM.gov with active UEI and current 8(a) certification",
      "Must maintain 8(a) certification throughout the ordering period to receive new task orders",
    ],
    benefits: [
      "Access to sole-source IT task orders up to the 8(a) threshold without competition",
      "Exclusive pool for 8(a) firms eliminates competition from non-8(a) businesses",
      "Government-wide vehicle drives task orders from agencies across the federal government",
      "Streamlined GWAC ordering process makes it easy for agencies to direct work to 8(a) firms",
      "Helps 8(a) firms build federal IT past performance during their program term",
    ],
    howToGetOn: [
      "Obtain and maintain your SBA 8(a) certification before applying",
      "Monitor beta.SAM.gov and GSA for 8(a) STARS III solicitation or on-ramp announcements",
      "Prepare your proposal emphasizing IT services capabilities and 8(a) certification status",
      "Complete the self-scoring worksheet with verifiable past performance documentation",
      "Submit your proposal during the designated application window",
      "If awarded, actively market your 8(a) STARS III position to agency program offices and small business liaisons",
    ],
    tips: [
      "Time your 8(a) STARS III application early in your 8(a) program term to maximize the years of available task order eligibility.",
      "Proactively visit agency small business offices to make them aware you hold an 8(a) STARS III contract — many COs are looking for 8(a) IT providers.",
      "Build relationships with agency CIOs and IT program managers who can generate sole-source requirements against your contract.",
      "Have your capability statement, rate card, and past performance references ready to share immediately when agencies express interest.",
    ],
  },
  {
    slug: "vets-2",
    name: "Veterans Technology Services 2",
    abbreviation: "VETS 2",
    title:
      "VETS 2 — Overview, Eligibility & How to Get On | RFP Scribe",
    metaDescription:
      "Guide to GSA VETS 2: the IT services GWAC exclusively for service-disabled veteran-owned small businesses. Covers eligibility, scope, and proposal strategies.",
    description:
      "VETS 2 is a GSA-managed Government-Wide Acquisition Contract exclusively for Service-Disabled Veteran-Owned Small Businesses (SDVOSBs) providing IT services and solutions. It enables federal agencies to meet their SDVOSB contracting goals through a dedicated GWAC platform. VETS 2 covers a broad range of IT services including cybersecurity, cloud computing, software development, and IT management consulting.",
    managingAgency: "General Services Administration (GSA)",
    ceiling: "$5 billion",
    period: "10-year ordering period (5-year base plus 5-year option)",
    naicsCodes: ["541512", "541519", "541511", "541513", "518210"],
    eligibility: [
      "Must be a certified Service-Disabled Veteran-Owned Small Business (SDVOSB)",
      "Must demonstrate relevant IT services experience on government or commercial contracts",
      "Must meet self-scoring criteria across technical capability and past performance factors",
      "Must be registered on SAM.gov with active UEI and SDVOSB certification through SBA",
      "Must maintain SDVOSB certification status throughout the contract period",
    ],
    benefits: [
      "Exclusive SDVOSB vehicle helps agencies meet veteran-owned small business contracting goals",
      "Government-wide access provides task order opportunities from all federal agencies",
      "Reduced competition within a dedicated SDVOSB pool",
      "Streamlined GWAC ordering procedures make it easy for agencies to use",
      "Helps SDVOSBs build federal IT past performance and grow their businesses",
    ],
    howToGetOn: [
      "Obtain and maintain your SDVOSB certification through the SBA's certification program",
      "Monitor beta.SAM.gov and the GSA VETS 2 program page for on-ramp announcements",
      "Prepare your proposal emphasizing IT services capabilities and veteran-owned business credentials",
      "Complete the self-scoring worksheet with verifiable past performance and certification documentation",
      "Submit your proposal during the designated application or on-ramp window",
      "If awarded, actively pursue task orders and market your VETS 2 position to agency contracting offices",
    ],
    tips: [
      "Ensure your SDVOSB certification through SBA (formerly VA CVE) is current and active before applying — certification lapses can disqualify your proposal.",
      "Market your VETS 2 contract position directly to agency Offices of Small and Disadvantaged Business Utilization (OSDBU), which track SDVOSB goals.",
      "Focus on agencies with large IT budgets and strong veteran-owned contracting commitments, such as VA, DoD, and DHS.",
      "Develop teaming relationships with other VETS 2 holders to pursue larger task orders that exceed your individual capacity.",
    ],
  },
  {
    slug: "t4ng",
    name: "Transformation Twenty-One Total Technology Next Generation",
    abbreviation: "T4NG",
    title:
      "T4NG — Overview, Eligibility & How to Get On | RFP Scribe",
    metaDescription:
      "Guide to VA T4NG: the Department of Veterans Affairs' IT services contract vehicle. Covers scope, eligibility, and strategies for winning VA IT task orders.",
    description:
      "T4NG is the Department of Veterans Affairs' primary IT services contract vehicle, providing access to a wide range of IT capabilities including software development, systems integration, cybersecurity, cloud migration, and IT program management. It is a multiple-award IDIQ contract that supports VA's massive IT modernization initiatives across healthcare, benefits, and memorial affairs. T4NG is critical for firms targeting the VA's multi-billion dollar annual IT budget.",
    managingAgency: "Department of Veterans Affairs (VA)",
    ceiling: "$22.3 billion",
    period: "10-year ordering period (5-year base plus 5-year option)",
    naicsCodes: ["541512", "541519", "541511", "541513", "541611"],
    eligibility: [
      "Must demonstrate significant IT services experience on federal contracts, preferably with VA or health IT",
      "Must meet technical and management capability requirements across proposed task areas",
      "Must provide past performance references from contracts of similar scope and complexity",
      "Must be registered on SAM.gov with active UEI",
      "Must comply with VA-specific security, HIPAA, and Section 508 accessibility requirements",
    ],
    benefits: [
      "Direct access to the VA's massive IT budget and modernization programs",
      "Long-term contract period provides stable revenue opportunities",
      "Broad IT scope covers virtually all technology services the VA requires",
      "Strong pipeline of task orders driven by VA's ongoing EHR modernization and IT transformation",
      "Established ordering processes with dedicated VA program management support",
    ],
    howToGetOn: [
      "T4NG is currently a closed vehicle — monitor VA OIT for successor vehicle announcements",
      "Build relationships with VA program offices and existing T4NG prime contractors",
      "Pursue subcontracting opportunities on active T4NG task orders to build VA past performance",
      "Invest in VA-specific credentials including PIV processing, HIPAA compliance training, and Section 508 expertise",
      "Monitor VA's Technology Acquisition Center (TAC) for new contract vehicle solicitations",
      "Attend VA industry events and technology conferences to understand upcoming requirements",
    ],
    tips: [
      "VA IT work requires deep domain knowledge in healthcare IT and veteran benefits systems — invest in hiring or partnering with VA SMEs.",
      "Stay current on VA's EHR modernization program, Cerner/Oracle Health migration, and cybersecurity initiatives, as these drive the largest task orders.",
      "Build a cleared workforce since many VA IT positions require background investigations and PIV credentials.",
      "If pursuing VA IT work, consider obtaining HITRUST or similar health IT certifications to demonstrate compliance capability.",
    ],
  },
  {
    slug: "ites-3s",
    name: "Information Technology Enterprise Solutions - 3 Services",
    abbreviation: "ITES-3S",
    title:
      "ITES-3S — Overview, Eligibility & How to Get On | RFP Scribe",
    metaDescription:
      "Guide to Army ITES-3S: the primary IT services IDIQ for the U.S. Army. Covers scope, task areas, eligibility, and how to position for Army IT work.",
    description:
      "ITES-3S is the U.S. Army's primary IT services contract vehicle, managed by the Army's Computer Hardware Enterprise Software and Solutions (CHESS) program. It provides the Army and authorized DoD buyers with access to IT services including cybersecurity, cloud computing, network engineering, application development, and IT service management. ITES-3S is essential for firms seeking to support the Army's enterprise IT infrastructure.",
    managingAgency: "U.S. Army / CHESS",
    ceiling: "$12.1 billion",
    period: "9-year ordering period (3-year base plus two 3-year options)",
    naicsCodes: ["541512", "541519", "541511", "541513", "541330"],
    eligibility: [
      "Must demonstrate significant IT services experience on DoD or federal contracts",
      "Must have established security clearance capabilities (facility clearance at minimum SECRET level)",
      "Must meet technical evaluation criteria across Army-defined IT services task areas",
      "Must be registered on SAM.gov with active UEI and CAGE code",
      "Must comply with DoD cybersecurity requirements including CMMC certification",
    ],
    benefits: [
      "Direct access to the Army's multi-billion dollar IT services budget",
      "Task orders span the full range of Army IT requirements worldwide",
      "Established ordering procedures through the CHESS storefront platform",
      "Strong pipeline of task orders driven by Army network modernization and cloud migration",
      "DoD-wide ordering authority extends reach beyond Army to other military branches",
    ],
    howToGetOn: [
      "Monitor beta.SAM.gov and the CHESS website for ITES-3S or successor vehicle solicitation announcements",
      "Prepare your proposal emphasizing DoD IT experience, security clearances, and CMMC readiness",
      "Demonstrate strong past performance on Army or DoD IT services contracts of similar complexity",
      "Invest in security clearances and CMMC certification before the solicitation opens",
      "Build teaming relationships with existing ITES contract holders for subcontracting experience",
      "Attend Army IT industry events and engage with CHESS program office for market intelligence",
    ],
    tips: [
      "Security clearances are non-negotiable for ITES-3S work — invest in facility clearance and individual clearances well in advance.",
      "Understand the Army's unified network architecture and cloud strategy, as most task orders align with these modernization priorities.",
      "Build relationships with Army signal units and Network Enterprise Technology Command (NETCOM) program offices where task orders originate.",
      "CMMC certification is increasingly required — start the assessment process early since it can take 12-18 months to complete.",
    ],
  },
  {
    slug: "rs3",
    name: "Responsive Strategic Sourcing for Services",
    abbreviation: "RS3",
    title:
      "RS3 — Overview, Eligibility & How to Get On | RFP Scribe",
    metaDescription:
      "Guide to Army RS3: the IT services and solutions contract for Army intelligence and cyber commands. Learn scope, eligibility, and strategies for winning RS3 work.",
    description:
      "RS3 is a U.S. Army multiple-award IDIQ contract managed by the Army Contracting Command at Aberdeen Proving Ground. It provides IT services and solutions primarily to Army intelligence, cyber, and C4ISR (Command, Control, Communications, Computers, Intelligence, Surveillance, and Reconnaissance) organizations. RS3 covers specialized IT services including signals intelligence, cybersecurity operations, data analytics, and mission-critical systems engineering.",
    managingAgency: "U.S. Army Contracting Command - Aberdeen Proving Ground",
    ceiling: "$37.4 billion",
    period: "10-year ordering period (5-year base plus 5-year option)",
    naicsCodes: ["541512", "541519", "541330", "541715", "541990"],
    eligibility: [
      "Must have established facility clearance at SECRET level or higher, with ability to support TS/SCI work",
      "Must demonstrate experience in intelligence, cyber, or C4ISR IT services",
      "Must meet technical evaluation criteria for proposed functional areas",
      "Must be registered on SAM.gov with active UEI and CAGE code",
      "Must comply with DoD and intelligence community security requirements",
    ],
    benefits: [
      "Access to the Army's intelligence and cyber community requirements worth billions annually",
      "High barrier to entry limits competition and drives premium rates",
      "Task orders span classified and unclassified environments across global Army operations",
      "Strong pipeline from Army Cyber Command, INSCOM, and PEO IEW&S modernization programs",
      "Long-term relationship opportunities with Army intelligence program offices",
    ],
    howToGetOn: [
      "Monitor beta.SAM.gov for RS3 or successor vehicle solicitation announcements",
      "Invest in facility clearance and TS/SCI-cleared workforce well before solicitation release",
      "Build past performance on Army intelligence, cyber, or C4ISR contracts",
      "Develop capabilities in signals intelligence, cyber operations, and mission system engineering",
      "Form teaming arrangements with firms holding complementary clearances and capabilities",
      "Attend Army intelligence community industry events and classified briefings when possible",
    ],
    tips: [
      "RS3 is a high-clearance vehicle — your workforce's security clearance portfolio is a critical discriminator in task order competitions.",
      "Focus on building relationships with Army intelligence program managers at Fort Meade, Fort Huachuca, and Aberdeen Proving Ground.",
      "Invest in specialized certifications like DoD 8570/8140 cybersecurity workforce credentials for your technical staff.",
      "Understand the Army's evolving cyber and intelligence architecture (including TITAN, CJADC2, and Project Convergence) to align proposals with priorities.",
    ],
  },
  {
    slug: "encore-iii",
    name: "Enterprise National Centralized Ordering, Reporting & Exchange III",
    abbreviation: "ENCORE III",
    title:
      "ENCORE III — Overview, Eligibility & How to Get On | RFP Scribe",
    metaDescription:
      "Guide to DISA ENCORE III: the Defense Information Systems Agency's IT services contract vehicle. Learn scope, eligibility, and strategies for winning DISA work.",
    description:
      "ENCORE III is a Defense Information Systems Agency (DISA) managed multiple-award IDIQ contract providing IT services and solutions to DoD and federal agencies. It covers enterprise IT services including network engineering, cybersecurity, cloud computing, systems integration, and telecommunications. ENCORE III supports DISA's mission of providing global enterprise IT infrastructure to the Department of Defense.",
    managingAgency: "Defense Information Systems Agency (DISA)",
    ceiling: "$17.5 billion",
    period: "10-year ordering period (5-year base plus 5-year option)",
    naicsCodes: ["541512", "541519", "517110", "541330", "541513"],
    eligibility: [
      "Must demonstrate extensive IT services experience on DoD enterprise network and infrastructure contracts",
      "Must have established facility clearance capabilities at SECRET level or higher",
      "Must meet DISA technical evaluation criteria across proposed service areas",
      "Must be registered on SAM.gov with active UEI and CAGE code",
      "Must comply with DISA security requirements and DoD cybersecurity standards",
    ],
    benefits: [
      "Direct access to DISA's global enterprise IT infrastructure programs",
      "DoD-wide ordering authority provides task orders from military services and defense agencies",
      "Stable pipeline of large-scale enterprise IT modernization and sustainment requirements",
      "Established relationship with DISA contract management provides streamlined ordering",
      "Opportunity to work on critical national defense communications and network infrastructure",
    ],
    howToGetOn: [
      "Monitor beta.SAM.gov and DISA procurement announcements for ENCORE III or successor vehicle solicitations",
      "Build past performance on DoD enterprise network, telecommunications, and infrastructure contracts",
      "Invest in security clearances and DoD cybersecurity certifications for your workforce",
      "Develop capabilities in DISA's priority areas including JRSS, ICAM, zero-trust networking, and cloud",
      "Form teaming relationships with existing ENCORE contract holders for subcontracting opportunities",
      "Attend DISA Forecast to Industry and related DoD IT industry events",
    ],
    tips: [
      "DISA values deep DoD network infrastructure experience — generic IT services credentials are insufficient for competitive ENCORE proposals.",
      "Understand DISA's transition to zero-trust architecture and Thunderdome, since these priorities drive task order requirements.",
      "Build relationships with DISA program managers at Fort Meade and Scott AFB where most ENCORE task orders originate.",
      "Maintain a workforce with active DoD cybersecurity certifications (DoD 8140) since DISA enforces these requirements strictly.",
    ],
  },
  {
    slug: "netcents-2",
    name: "Network-Centric Solutions 2",
    abbreviation: "NETCENTS-2",
    title:
      "NETCENTS-2 — Overview, Eligibility & How to Get On | RFP Scribe",
    metaDescription:
      "Guide to Air Force NETCENTS-2: the USAF's IT solutions contract vehicle for products and services. Covers scope, eligibility, and strategies for winning task orders.",
    description:
      "NETCENTS-2 is the United States Air Force's enterprise IT contract vehicle, managed by the Air Force Life Cycle Management Center (AFLCMC). It provides the Air Force and authorized DoD buyers with IT products, application services, and netcentric services. NETCENTS-2 covers network infrastructure, application development, cybersecurity, and communications solutions supporting Air Force operations worldwide.",
    managingAgency: "U.S. Air Force / Air Force Life Cycle Management Center (AFLCMC)",
    ceiling: "$11 billion (across all contract areas)",
    period: "9-year ordering period (base plus options)",
    naicsCodes: ["541512", "541519", "334111", "517110", "541330"],
    eligibility: [
      "Must demonstrate significant IT experience on Air Force or DoD contracts",
      "Must have facility clearance capability at SECRET level or higher",
      "Must meet technical evaluation criteria for the specific NETCENTS-2 contract area (Products, Application Services, or Netcentric)",
      "Must be registered on SAM.gov with active UEI and CAGE code",
      "Must comply with Air Force cybersecurity and CMMC requirements",
    ],
    benefits: [
      "Direct access to the Air Force's multi-billion dollar IT acquisition budget",
      "Three contract areas (Products, Application Services, Netcentric) cover the full IT spectrum",
      "Established ordering process through Air Force procurement channels",
      "Strong pipeline from Air Force network modernization, cloud migration, and cyber defense programs",
      "DoD-wide ordering authority extends reach beyond Air Force to other services",
    ],
    howToGetOn: [
      "NETCENTS-2 is a mature vehicle — monitor AFLCMC for successor vehicle announcements",
      "Build Air Force IT past performance through subcontracting on active NETCENTS-2 task orders",
      "Develop capabilities in Air Force priority areas including ABMS, JADC2, and cloud migration",
      "Invest in security clearances and CMMC certification appropriate for Air Force work",
      "Attend Air Force IT industry events and engage with AFLCMC program offices",
      "Monitor beta.SAM.gov for Air Force Enterprise IT successor vehicle solicitations",
    ],
    tips: [
      "Air Force IT acquisitions increasingly emphasize DevSecOps, agile development, and cloud-native solutions — align your capabilities accordingly.",
      "Build relationships with Air Force organizations at Hanscom AFB, Gunter AFB, and Wright-Patterson AFB where IT acquisition decisions are made.",
      "Understand the Air Force's Advanced Battle Management System (ABMS) and Joint All-Domain Command and Control (JADC2) initiatives for task order alignment.",
      "If not currently on NETCENTS-2, focus on positioning for successor vehicles through subcontracting and capability development.",
    ],
  },
  {
    slug: "dhs-eagle-ii",
    name: "Enterprise Acquisition Gateway for Leading-Edge Solutions II",
    abbreviation: "DHS EAGLE II",
    title:
      "DHS EAGLE II — Overview, Eligibility & How to Get On | RFP Scribe",
    metaDescription:
      "Guide to DHS EAGLE II: the Department of Homeland Security's IT services vehicle. Covers functional areas, eligibility, and strategies for winning DHS IT work.",
    description:
      "DHS EAGLE II is the Department of Homeland Security's primary IT services contract vehicle, providing access to IT solutions across multiple functional categories including cybersecurity, enterprise IT, border and immigration technology, and mission support systems. It enables DHS components including CBP, ICE, TSA, CISA, FEMA, and the Coast Guard to procure IT services from pre-qualified contractors.",
    managingAgency: "Department of Homeland Security (DHS)",
    ceiling: "$22 billion",
    period: "10-year ordering period (base plus options)",
    naicsCodes: ["541512", "541519", "541511", "541513", "541611"],
    eligibility: [
      "Must demonstrate significant IT services experience on federal contracts, preferably with DHS or law enforcement agencies",
      "Must meet technical evaluation criteria across proposed functional categories",
      "Must have security clearance capabilities appropriate for DHS work (up to TS/SCI)",
      "Must be registered on SAM.gov with active UEI and CAGE code",
      "Must comply with DHS-specific security requirements including HSPD-12 and DHS 4300A",
    ],
    benefits: [
      "Direct access to DHS's multi-billion dollar IT budget across all major components",
      "Multiple functional categories cover the full spectrum of DHS IT requirements",
      "Strong pipeline from DHS cybersecurity, border technology, and IT modernization programs",
      "Task orders from high-profile agencies including CISA, CBP, TSA, and Secret Service",
      "Dedicated DHS procurement support through the Office of the Chief Information Officer",
    ],
    howToGetOn: [
      "DHS EAGLE II is a mature/closed vehicle — monitor DHS OCIO for successor vehicle planning",
      "Build DHS past performance through subcontracting on active EAGLE II task orders",
      "Develop capabilities in DHS priority areas including CISA cybersecurity, border technology, and immigration systems",
      "Invest in DHS-specific security credentials and suitability processing",
      "Attend DHS industry events and engage with component CIOs and procurement offices",
      "Monitor beta.SAM.gov for DHS enterprise IT successor vehicle solicitations",
    ],
    tips: [
      "DHS IT work requires understanding of the unique mission requirements across components — cybersecurity for CISA is very different from border technology for CBP.",
      "Build relationships with DHS component CIOs and program managers, since task orders originate at the component level even though the vehicle is department-wide.",
      "DHS suitability and security processing can take 6-12 months, so begin workforce clearance investments early.",
      "Focus on CISA's cybersecurity initiatives and CDM program, as these generate some of the largest and most visible DHS IT task orders.",
    ],
  },
  {
    slug: "cio-cs",
    name: "Chief Information Officer - Commodities and Solutions",
    abbreviation: "CIO-CS",
    title:
      "CIO-CS — Overview, Eligibility & How to Get On | RFP Scribe",
    metaDescription:
      "Guide to NIH CIO-CS: the NITAAC GWAC for IT commodities and solutions. Learn about scope, eligibility, ordering, and strategies for contract holders.",
    description:
      "CIO-CS is a Government-Wide Acquisition Contract managed by NIH NITAAC that provides federal agencies with access to IT commodities, hardware, software, and related services. It complements the services-focused CIO-SP contracts by providing a streamlined vehicle for IT product purchases. CIO-CS supports cloud computing services, cybersecurity tools, networking equipment, and commercial off-the-shelf software.",
    managingAgency: "National Institutes of Health (NIH) / NITAAC",
    ceiling: "$20 billion",
    period: "10-year ordering period (5-year base plus 5-year option)",
    naicsCodes: ["334111", "334118", "511210", "541519", "518210"],
    eligibility: [
      "Must be a manufacturer, reseller, or solution provider of IT commodities and products",
      "Must demonstrate relevant past performance on IT product delivery contracts",
      "Must maintain manufacturer authorizations and reseller certifications for proposed products",
      "Must be registered on SAM.gov with active UEI",
      "Must meet NITAAC quality assurance and delivery requirements",
    ],
    benefits: [
      "Government-wide access for IT commodity purchases across all federal agencies",
      "Low NITAAC access fee keeps pricing competitive for buyers",
      "Streamlined ordering through the NITAAC e-GOS platform",
      "Broad product scope covers hardware, software, cloud, and cybersecurity tools",
      "Complement to CIO-SP contracts allows firms to offer both products and services through NITAAC",
    ],
    howToGetOn: [
      "Monitor beta.SAM.gov and NITAAC's website for CIO-CS solicitation announcements and on-ramps",
      "Prepare your product catalog with current pricing and manufacturer authorization letters",
      "Demonstrate past performance on IT commodity delivery contracts to federal agencies",
      "Submit your proposal during the open solicitation window with competitive pricing and broad catalog",
      "If awarded, upload your product catalog to the NITAAC ordering platform promptly",
      "Actively respond to RFQs through the e-GOS system to build order history",
    ],
    tips: [
      "Maintain current manufacturer partnerships and authorized reseller agreements, since NITAAC verifies these during the evaluation process.",
      "Keep your product catalog updated with current pricing — agencies compare quotes across all CIO-CS holders in real time.",
      "Respond to RFQs within 24-48 hours since CIO-CS agencies often select the fastest compliant response.",
      "Bundle value-added services like installation, configuration, and training with your product offerings to differentiate from pure resellers.",
    ],
  },
  {
    slug: "polaris",
    name: "POLARIS",
    abbreviation: "POLARIS",
    title:
      "POLARIS — Overview, Eligibility & How to Get On | RFP Scribe",
    metaDescription:
      "Guide to GSA POLARIS: the small business IT services GWAC. Learn about scope, eligibility, socioeconomic pools, and strategies for positioning your firm.",
    description:
      "POLARIS is a GSA-managed Government-Wide Acquisition Contract designed to provide federal agencies with access to IT services and solutions from small businesses. It features dedicated pools for HUBZone, Women-Owned Small Business (WOSB), and Service-Disabled Veteran-Owned Small Business (SDVOSB) firms. POLARIS is part of GSA's strategy to increase small business participation in federal IT services procurement and drive innovation from emerging technology firms.",
    managingAgency: "General Services Administration (GSA)",
    ceiling: "$15 billion",
    period: "10-year ordering period (5-year base plus 5-year option)",
    naicsCodes: ["541512", "541519", "541511", "541513", "518210"],
    eligibility: [
      "Must be a small business under the applicable NAICS code size standard",
      "Must hold the applicable socioeconomic certification for the targeted pool (HUBZone, WOSB, or SDVOSB)",
      "Must demonstrate relevant IT services experience on government or commercial contracts",
      "Must meet self-scoring criteria for technical capability and past performance",
      "Must be registered on SAM.gov with active UEI and current certifications",
    ],
    benefits: [
      "Dedicated socioeconomic pools reduce competition to firms with matching certifications",
      "Government-wide access drives diverse task order opportunities from all federal agencies",
      "Part of GSA's best-in-class portfolio drives higher agency adoption",
      "Focused on IT services providing access to high-demand cybersecurity, cloud, and development work",
      "Helps agencies meet specific socioeconomic contracting goals through a single vehicle",
    ],
    howToGetOn: [
      "Ensure your socioeconomic certifications (HUBZone, WOSB, or SDVOSB) are current and active",
      "Monitor beta.SAM.gov and GSA's POLARIS program page for solicitation and on-ramp announcements",
      "Prepare your proposal emphasizing IT services capabilities and socioeconomic certification status",
      "Complete self-scoring documentation with verifiable past performance evidence",
      "Submit your proposal during the designated on-ramp window",
      "If awarded, actively pursue task orders and market your POLARIS position to agency small business offices",
    ],
    tips: [
      "POLARIS pools are segmented by socioeconomic status — make sure your certification is exactly matched to your target pool before investing proposal effort.",
      "Market your POLARIS position directly to agency Offices of Small and Disadvantaged Business Utilization (OSDBU), which help agencies find certified firms.",
      "Focus on agencies with the largest IT budgets and strongest commitments to your specific socioeconomic category.",
      "Consider joint ventures with other POLARIS holders to pursue larger task orders while maintaining small business eligibility.",
    ],
  },
  {
    slug: "pacts-iii",
    name: "Program and Construction Task Services III",
    abbreviation: "PACTS III",
    title:
      "PACTS III — Overview, Eligibility & How to Get On | RFP Scribe",
    metaDescription:
      "Guide to GSA PACTS III: a professional and technical services IDIQ for small businesses. Learn scope, eligibility, and strategies for winning task orders.",
    description:
      "PACTS III is a GSA-managed multiple-award IDIQ contract providing federal agencies with access to professional, administrative, and technical services from small businesses. It covers a broad range of non-IT professional services including management consulting, financial analysis, program management, administrative support, and engineering services. PACTS III is a key vehicle for small businesses seeking professional services work across the federal government.",
    managingAgency: "General Services Administration (GSA)",
    ceiling: "$5 billion",
    period: "10-year ordering period (5-year base plus 5-year option)",
    naicsCodes: ["541611", "541612", "561210", "541620", "541690"],
    eligibility: [
      "Must be a small business under the applicable NAICS code size standard",
      "Must demonstrate relevant professional services experience on government or commercial contracts",
      "Must meet evaluation criteria for technical capability and past performance",
      "Must be registered on SAM.gov with active UEI",
      "Must have adequate financial resources and an acceptable accounting system",
    ],
    benefits: [
      "Small-business-only vehicle eliminates competition from large contractors",
      "Broad professional services scope covers consulting, program management, and administrative support",
      "Government-wide access provides diverse task order opportunities",
      "Streamlined ordering process makes it easy for agencies to find and use small businesses",
      "Helps small businesses build a federal past performance portfolio in professional services",
    ],
    howToGetOn: [
      "Monitor beta.SAM.gov and GSA for PACTS III solicitation and on-ramp announcements",
      "Prepare your proposal emphasizing professional services delivery experience and client satisfaction",
      "Document past performance on contracts involving management consulting, program support, or technical services",
      "Identify teaming partners with complementary capabilities to strengthen your proposal",
      "Submit your proposal during the designated solicitation window",
      "If awarded, monitor the GSA portal for task order announcements and respond promptly",
    ],
    tips: [
      "Differentiate your firm with specialized expertise in high-demand areas like financial management, program evaluation, or regulatory compliance.",
      "Build relationships with agency program offices that need professional services support — many task orders come from program managers seeking trusted advisors.",
      "Maintain competitive labor rates with fully burdened rate cards ready to share, as many PACTS III task orders are evaluated on price.",
      "Track task order patterns to identify agencies and offices that use PACTS III frequently and focus your business development accordingly.",
    ],
  },
  {
    slug: "hcats",
    name: "Human Capital and Training Solutions",
    abbreviation: "HCaTS",
    title:
      "HCaTS — Overview, Eligibility & How to Get On | RFP Scribe",
    metaDescription:
      "Guide to GSA HCaTS: the government-wide vehicle for human capital and training services. Learn scope, eligibility, and strategies for winning training task orders.",
    description:
      "HCaTS is a GSA-managed, best-in-class, government-wide contract vehicle for human capital management and training services. It provides federal agencies with access to a broad range of human capital solutions including workforce training, organizational development, leadership coaching, HR consulting, and employee engagement services. HCaTS supports both unrestricted and small business pools.",
    managingAgency: "General Services Administration (GSA)",
    ceiling: "$10 billion (across all pools)",
    period: "10-year ordering period (5-year base plus 5-year option)",
    naicsCodes: ["611430", "541612", "541611", "611710", "561311"],
    eligibility: [
      "Must demonstrate significant experience delivering human capital, training, or organizational development services",
      "Must meet evaluation criteria for technical capability and past performance in workforce development",
      "Must have qualified trainers, coaches, or consultants with relevant certifications",
      "Must be registered on SAM.gov with active UEI",
      "Must demonstrate adequate financial resources for contract performance",
    ],
    benefits: [
      "Best-in-class designation drives strong agency adoption across government",
      "Focused scope in human capital and training reduces competition to specialized firms",
      "Government-wide access provides task orders from virtually every federal agency",
      "Both unrestricted and small business pools provide opportunities for firms of all sizes",
      "Agencies can order instructor-led, virtual, and blended learning solutions through a single vehicle",
    ],
    howToGetOn: [
      "Monitor beta.SAM.gov and GSA for HCaTS solicitation announcements and on-ramp opportunities",
      "Prepare your proposal emphasizing workforce training delivery experience and measurable outcomes",
      "Document past performance on training, organizational development, or human capital consulting contracts",
      "Highlight instructor qualifications, certifications, and specialized training methodologies",
      "Submit your proposal during the designated solicitation window with competitive pricing",
      "If awarded, market your HCaTS position to agency Chief Human Capital Officers and training directors",
    ],
    tips: [
      "Differentiate with measurable training outcomes and ROI data — agencies increasingly demand evidence-based training approaches.",
      "Develop expertise in federal-specific training needs like cybersecurity awareness, leadership development, and diversity and inclusion programs.",
      "Build relationships with agency Chief Human Capital Officers (CHCOs) and Chief Learning Officers who control training budgets.",
      "Offer flexible delivery methods (in-person, virtual, self-paced) since post-pandemic agencies expect hybrid training options.",
    ],
  },
  {
    slug: "bmo",
    name: "Building Maintenance and Operations",
    abbreviation: "BMO",
    title:
      "BMO — Overview, Eligibility & How to Get On | RFP Scribe",
    metaDescription:
      "Guide to GSA BMO: the contract vehicle for building maintenance, janitorial, and facilities services. Learn scope, eligibility, and strategies for winning work.",
    description:
      "BMO is a GSA-managed contract vehicle providing federal agencies with access to building maintenance, janitorial, landscaping, and facilities operations services. It covers the full range of building operations and maintenance services including custodial, HVAC maintenance, electrical and plumbing, pest control, and grounds maintenance. BMO is a critical vehicle for firms providing facilities services to federal buildings nationwide.",
    managingAgency: "General Services Administration (GSA)",
    ceiling: "Varies by zone and task order",
    period: "Varies by contract (typically 5-year base plus options)",
    naicsCodes: ["561210", "561720", "561730", "238220", "561790"],
    eligibility: [
      "Must demonstrate experience providing building maintenance, janitorial, or facilities services",
      "Must meet quality standards for building maintenance including safety and environmental compliance",
      "Must have qualified workforce with relevant trade certifications (HVAC, electrical, plumbing)",
      "Must be registered on SAM.gov with active UEI",
      "Must comply with Service Contract Act (SCA) wage determination requirements",
    ],
    benefits: [
      "Steady, recurring revenue from building maintenance and operations contracts",
      "Federal facilities require consistent maintenance creating long-term business relationships",
      "GSA manages over 8,600 owned and leased buildings creating a large addressable market",
      "Small business set-asides are common in facilities maintenance contracting",
      "Task orders can range from single buildings to multi-facility regional contracts",
    ],
    howToGetOn: [
      "Monitor beta.SAM.gov for GSA BMO and facilities maintenance solicitations in your geographic area",
      "Register on GSA eBuy and GSA Advantage if you hold a GSA Schedule for facilities services",
      "Prepare proposals emphasizing quality metrics, safety record, and workforce qualifications",
      "Obtain relevant certifications including OSHA safety, EPA environmental compliance, and trade credentials",
      "Build past performance on federal or commercial building maintenance contracts",
      "Attend GSA regional office industry events to understand upcoming facilities requirements",
    ],
    tips: [
      "Facilities maintenance contracts are highly localized — focus on geographic areas where you have existing workforce and supply chain capacity.",
      "Emphasize your safety record and OSHA compliance, as GSA heavily weights safety performance in facilities maintenance evaluations.",
      "Invest in green cleaning and sustainable maintenance practices, since GSA increasingly requires environmentally responsible building operations.",
      "Price competitively but account for Service Contract Act wage rates — underbidding SCA requirements leads to contract performance problems.",
    ],
  },
  {
    slug: "mac",
    name: "Multiple Award Construction Contract",
    abbreviation: "MAC",
    title:
      "MAC — Overview, Eligibility & How to Get On | RFP Scribe",
    metaDescription:
      "Guide to USACE MAC contracts: the Army Corps of Engineers' construction IDIQ vehicles. Covers scope, eligibility, bonding, and strategies for winning task orders.",
    description:
      "MAC contracts are multiple-award IDIQ construction vehicles managed by the U.S. Army Corps of Engineers (USACE) and other federal agencies. They provide a pre-competed pool of construction contractors who can receive task orders for building construction, renovation, repair, and infrastructure projects. MAC contracts are a primary mechanism for federal construction procurement and are used extensively by DoD, VA, and civilian agencies.",
    managingAgency: "U.S. Army Corps of Engineers (USACE) and other federal agencies",
    ceiling: "Varies by contract and region (typically $99M - $2B per contract)",
    period: "5-year ordering period (typically 1-year base plus four 1-year options)",
    naicsCodes: ["236220", "236210", "237110", "237310", "238210"],
    eligibility: [
      "Must be a licensed construction contractor with relevant bonding capacity",
      "Must demonstrate experience on construction projects of similar type, size, and complexity",
      "Must have an acceptable safety record with a low Experience Modification Rate (EMR)",
      "Must be registered on SAM.gov with active UEI and CAGE code",
      "Must meet bonding requirements (typically individual task order bonds up to the contract ceiling)",
    ],
    benefits: [
      "Pre-competed status streamlines the task order award process for construction projects",
      "Recurring task orders provide a steady pipeline of construction work",
      "Work spans new construction, renovation, repair, and infrastructure across federal facilities",
      "DoD and civilian agency task orders provide geographic and project-type diversity",
      "Established ordering processes reduce procurement lead times for both contractors and agencies",
    ],
    howToGetOn: [
      "Monitor beta.SAM.gov for USACE MAC solicitations in your geographic region and construction specialty",
      "Prepare your proposal emphasizing construction experience, safety record, and bonding capacity",
      "Document past performance on construction projects of similar scope with federal or commercial clients",
      "Ensure your bonding capacity meets the solicitation requirements through your surety company",
      "Submit your proposal during the open solicitation window for the specific MAC contract in your region",
      "If awarded, respond promptly to task order solicitations and maintain your bonding and insurance capacity",
    ],
    tips: [
      "MAC contracts are regional — focus on geographic areas where you have existing field offices, subcontractor relationships, and workforce capacity.",
      "Safety record is critical — maintain a low EMR and invest in safety programs, since USACE heavily weights safety in both MAC awards and task order evaluations.",
      "Build surety relationships and maintain strong bonding capacity, since task orders often require individual performance and payment bonds.",
      "Respond to task order solicitations within the often-tight deadlines — USACE MAC competitions move quickly and late responses are rejected.",
    ],
  },
  {
    slug: "bpas",
    name: "Blanket Purchase Agreements",
    abbreviation: "BPAs",
    title:
      "BPAs (Blanket Purchase Agreements) — Overview, Eligibility & How to Get On | RFP Scribe",
    metaDescription:
      "Guide to Blanket Purchase Agreements (BPAs): streamlined ordering vehicles for recurring federal purchases. Learn how to establish and manage BPAs effectively.",
    description:
      "Blanket Purchase Agreements (BPAs) are simplified acquisition instruments established by federal agencies with one or more vendors to fill anticipated repetitive needs for supplies or services. BPAs are not contracts themselves but are agreements that allow agencies to place orders against a vendor's existing contract (such as a GSA Schedule) with pre-negotiated terms, pricing, and delivery. They are one of the most common and flexible purchasing mechanisms in federal procurement.",
    managingAgency: "Individual federal agencies (established against existing contracts)",
    ceiling: "Varies (set by the establishing agency, typically $500K - $100M+)",
    period: "Typically 5 years (aligned with the underlying contract period)",
    naicsCodes: ["541512", "541611", "334111", "561210", "541330"],
    eligibility: [
      "Must hold an existing contract vehicle (such as a GSA Schedule) that supports BPA establishment",
      "Must meet the specific requirements outlined in the BPA solicitation or RFQ",
      "Must be registered on SAM.gov with active UEI",
      "Must demonstrate capability to deliver on recurring orders within required timeframes",
      "Must maintain competitive pricing consistent with the underlying contract vehicle",
    ],
    benefits: [
      "Simplified ordering process reduces procurement lead times for both agencies and vendors",
      "Recurring orders provide predictable revenue streams from established agency relationships",
      "Lower administrative burden compared to competing for individual task orders",
      "Agencies prefer BPAs for frequent purchases, driving higher order volumes",
      "BPAs can be sole-source or limited competition, reducing competitive pressure",
    ],
    howToGetOn: [
      "Obtain an underlying contract vehicle (such as GSA MAS) that supports BPA establishment",
      "Monitor agency BPA solicitations on beta.SAM.gov and agency procurement forecast websites",
      "Respond to BPA RFQs with competitive pricing and demonstrated delivery capability",
      "Highlight your ability to provide rapid delivery and responsive customer service in your proposal",
      "If awarded, deliver consistently and build a strong ordering history to encourage renewal",
      "Proactively approach agency contracting officers about establishing BPAs for their recurring needs",
    ],
    tips: [
      "BPAs are relationship-driven — agencies establish them with vendors they trust for reliable delivery and responsive service.",
      "Maintain competitive pricing on your underlying contract vehicle, since BPA pricing is tied to it and agencies compare rates across BPA holders.",
      "Track your BPA spend levels and alert your contracting officer before reaching ceiling limits to ensure uninterrupted ordering.",
      "Proactively identify agencies with recurring procurement needs in your product or service area and propose BPA establishment to their contracting offices.",
    ],
  },
  {
    slug: "idiqs",
    name: "Indefinite Delivery/Indefinite Quantity Contracts",
    abbreviation: "IDIQs",
    title:
      "IDIQs (Indefinite Delivery/Indefinite Quantity) — Overview, Eligibility & How to Get On | RFP Scribe",
    metaDescription:
      "Guide to IDIQ contracts: the most common federal contract type for services and products. Learn structure, ordering, eligibility, and strategies for winning IDIQs.",
    description:
      "Indefinite Delivery/Indefinite Quantity (IDIQ) contracts are the most widely used contract type in federal procurement, providing a framework for agencies to order an indefinite quantity of services or products during a fixed ordering period. IDIQs establish pre-negotiated terms, pricing, and delivery requirements, then allow agencies to issue task orders (for services) or delivery orders (for products) as needs arise. Most major government contract vehicles, including GWACs, are structured as IDIQs.",
    managingAgency: "All federal agencies (the most common contract structure across government)",
    ceiling: "Varies by contract (from millions to tens of billions of dollars)",
    period: "Varies (typically 5-10 years with option periods)",
    naicsCodes: ["541512", "541611", "541330", "334111", "561210"],
    eligibility: [
      "Requirements vary by specific IDIQ solicitation and issuing agency",
      "Must demonstrate technical capability and past performance relevant to the contract scope",
      "Must meet any applicable small business size standards or socioeconomic requirements",
      "Must be registered on SAM.gov with active UEI",
      "Must have adequate financial resources and acceptable accounting systems for contract performance",
    ],
    benefits: [
      "Pre-competed status simplifies the task order process and reduces procurement timelines",
      "Long ordering periods (5-10+ years) provide stable, long-term business relationships",
      "Multiple task orders against a single contract reduce proposal costs compared to standalone competitions",
      "Flexible scope allows contract holders to pursue diverse requirements across the contract's task areas",
      "IDIQs are the gateway to the largest federal spending programs and modernization initiatives",
    ],
    howToGetOn: [
      "Identify target IDIQ contracts by agency, scope, and size that align with your capabilities",
      "Monitor beta.SAM.gov for IDIQ solicitations in your areas of expertise and target agencies",
      "Prepare proposals that address all evaluation criteria with strong past performance and technical approach",
      "Develop teaming relationships with other firms to strengthen proposals for large IDIQ competitions",
      "Submit responsive proposals by the solicitation deadline and respond to any evaluation notices",
      "If awarded, invest in business development and capture to win task order competitions against other IDIQ holders",
    ],
    tips: [
      "Winning the IDIQ is only the first step — the real competition is at the task order level, where you compete against other contract holders for specific requirements.",
      "Invest in capture management for task orders with the same rigor you apply to full and open competitions, since IDIQ task orders can be worth millions individually.",
      "Build relationships with agency program managers and requiring activities who generate the task order requirements that flow through IDIQs.",
      "Track your IDIQ minimum and maximum order levels, and monitor overall contract utilization to understand the competitive landscape among holders.",
    ],
  },
  {
    slug: "gwacs",
    name: "Government-Wide Acquisition Contracts",
    abbreviation: "GWACs",
    title:
      "GWACs (Government-Wide Acquisition Contracts) — Overview, Eligibility & How to Get On | RFP Scribe",
    metaDescription:
      "Guide to GWACs: government-wide IT contract vehicles managed by designated agencies. Learn how GWACs work, major vehicles, eligibility, and strategies for entry.",
    description:
      "Government-Wide Acquisition Contracts (GWACs) are a special category of IDIQ contracts that are pre-competed, multiple-award contracts available for use by all federal agencies for IT solutions and services. GWACs are managed by designated executive agents (GSA, NASA, NIH) and require OMB authorization. They provide the fastest and most efficient procurement path for federal IT purchases, with major vehicles including Alliant 2, SEWP, CIO-SP4, and STARS III.",
    managingAgency: "GSA, NASA, and NIH serve as the primary GWAC executive agents, authorized by OMB",
    ceiling: "Varies by vehicle (from $5 billion to $50+ billion)",
    period: "Typically 10 years (5-year base plus 5-year option)",
    naicsCodes: ["541512", "541519", "541511", "334111", "518210"],
    eligibility: [
      "Must meet the specific eligibility requirements of the target GWAC vehicle",
      "Must demonstrate IT products and/or services capability relevant to the GWAC scope",
      "Must meet evaluation criteria including past performance, technical capability, and pricing",
      "Must be registered on SAM.gov with active UEI and any required socioeconomic certifications",
      "Requirements vary significantly between GWAC vehicles — review each solicitation carefully",
    ],
    benefits: [
      "Government-wide access means task orders from any federal agency, not just the managing agency",
      "Best-in-class designation on major GWACs drives high agency adoption and usage",
      "Pre-competed status reduces procurement timelines from months to weeks for agencies",
      "GWACs collectively represent the largest pool of federal IT spending",
      "Low access fees (typically 0.34% to 0.75%) keep pricing competitive for buyers",
    ],
    howToGetOn: [
      "Identify which GWAC vehicles align with your IT capabilities and business size",
      "Monitor beta.SAM.gov and GWAC executive agent websites for solicitation announcements",
      "Prepare proposals tailored to the specific evaluation criteria of your target GWAC",
      "Build the IT past performance and certifications required by your target vehicle before the solicitation opens",
      "Submit your proposal during the open solicitation or on-ramp window",
      "If awarded, invest in task order capture and business development to convert the vehicle into revenue",
    ],
    tips: [
      "Focus on one or two GWAC vehicles that best match your capabilities rather than pursuing every vehicle — each requires significant proposal investment.",
      "Start building the required past performance, certifications, and teaming relationships two to three years before your target GWAC solicitation opens.",
      "Understand the differences between GWAC vehicles — SEWP focuses on IT products, while Alliant 2 and CIO-SP4 focus on IT services.",
      "Once on a GWAC, dedicate business development resources to tracking and responding to task orders — a GWAC seat without active pursuit generates zero revenue.",
    ],
  },
  {
    slug: "sealand",
    name: "Sea, Land, and Air National Defense",
    abbreviation: "SEALAND",
    title:
      "SEALAND — Overview, Eligibility & How to Get On | RFP Scribe",
    metaDescription:
      "Guide to SEALAND: the DLA contract vehicle for defense logistics, supplies, and equipment. Learn scope, eligibility, and strategies for winning defense supply work.",
    description:
      "SEALAND is a Defense Logistics Agency (DLA) contract vehicle that provides logistics, supply chain management, and materiel support services across all military branches. It covers the procurement and distribution of defense supplies, equipment maintenance, warehousing, transportation, and related logistics services. SEALAND supports the global defense supply chain that ensures military readiness across sea, land, and air domains.",
    managingAgency: "Defense Logistics Agency (DLA)",
    ceiling: "Varies by contract type and commodity area",
    period: "Varies (typically 5-year base plus option periods)",
    naicsCodes: ["336611", "488510", "493110", "541614", "336413"],
    eligibility: [
      "Must demonstrate experience in defense logistics, supply chain management, or materiel support",
      "Must meet DLA quality assurance and delivery performance standards",
      "Must have facility clearance capability appropriate for defense logistics work",
      "Must be registered on SAM.gov with active UEI and CAGE code",
      "Must comply with defense supply chain security and DFARS requirements",
    ],
    benefits: [
      "Access to the DoD's massive logistics and supply chain spending",
      "Stable demand driven by ongoing military operations and readiness requirements",
      "DLA's global reach provides contract opportunities across domestic and international locations",
      "Long-term relationships with military customers who value reliability and performance",
      "Both product supply and logistics services opportunities available",
    ],
    howToGetOn: [
      "Monitor beta.SAM.gov and DLA's Internet Bid Board System (DIBBS) for solicitations",
      "Register in DLA's supplier system and respond to solicitations matching your capabilities",
      "Demonstrate past performance on defense logistics, supply chain, or materiel management contracts",
      "Obtain necessary quality certifications including ISO 9001 and any defense-specific requirements",
      "Invest in supply chain infrastructure and workforce capable of meeting DLA delivery standards",
      "Attend DLA industry events and small business conferences to understand upcoming requirements",
    ],
    tips: [
      "DLA evaluates suppliers heavily on delivery performance and quality — maintain high fill rates and on-time delivery metrics.",
      "Understand DLA's distribution network and how your capabilities fit within the broader defense supply chain.",
      "Invest in electronic data interchange (EDI) and DLA-compatible ordering systems to streamline transactions.",
      "Start with smaller DLA contracts to build past performance before pursuing larger, more complex logistics requirements.",
    ],
  },
  {
    slug: "trim",
    name: "Technology, Resourcing, Information, and Management",
    abbreviation: "TRIM",
    title:
      "TRIM — Overview, Eligibility & How to Get On | RFP Scribe",
    metaDescription:
      "Guide to TRIM: the EPA's IT services and environmental data management contract vehicle. Learn scope, eligibility, and strategies for winning EPA technology work.",
    description:
      "TRIM is an Environmental Protection Agency (EPA) contract vehicle for technology, information management, and resource management services. It supports EPA's mission by providing IT services, environmental data management, scientific computing, and information technology solutions that enable environmental protection and regulatory compliance. TRIM covers application development, data analytics, environmental monitoring systems, and technology infrastructure support.",
    managingAgency: "Environmental Protection Agency (EPA)",
    ceiling: "Varies by task order and contract line",
    period: "5-year base plus option periods",
    naicsCodes: ["541512", "541519", "541620", "541690", "518210"],
    eligibility: [
      "Must demonstrate experience in environmental data management, IT services, or scientific computing",
      "Must have relevant past performance on EPA, environmental, or federal IT contracts",
      "Must meet technical evaluation criteria for proposed service areas",
      "Must be registered on SAM.gov with active UEI",
      "Must comply with EPA security and data management requirements",
    ],
    benefits: [
      "Direct access to EPA's technology and data management requirements",
      "Specialized environmental focus reduces competition to firms with relevant domain expertise",
      "Strong pipeline from EPA's ongoing data modernization and environmental monitoring initiatives",
      "Opportunity to support high-profile environmental programs and regulatory missions",
      "EPA's commitment to small business contracting creates set-aside opportunities",
    ],
    howToGetOn: [
      "Monitor beta.SAM.gov and EPA's procurement website for TRIM and related IT solicitations",
      "Build past performance on environmental data management, scientific computing, or EPA contracts",
      "Develop expertise in EPA-specific systems, databases, and environmental data standards",
      "Prepare proposals emphasizing both IT capabilities and environmental domain knowledge",
      "Form teaming arrangements with firms holding complementary environmental and technology expertise",
      "Attend EPA industry events and engage with EPA's Office of Environmental Information",
    ],
    tips: [
      "EPA work requires a blend of IT expertise and environmental science domain knowledge — invest in hiring or partnering with environmental data specialists.",
      "Understand EPA's key data systems including ECHO, TRI, AQS, and STORET, as many task orders involve supporting or modernizing these platforms.",
      "Build relationships with EPA's Office of Environmental Information and regional IT offices where requirements originate.",
      "Demonstrate experience with environmental regulations and compliance frameworks, as EPA values contractors who understand the mission context of their IT work.",
    ],
  },
  {
    slug: "gsa-it-schedule-70",
    name: "GSA IT Schedule 70 (now consolidated into MAS)",
    abbreviation: "IT Schedule 70",
    title:
      "GSA IT Schedule 70 — Overview, Eligibility & How to Get On | RFP Scribe",
    metaDescription:
      "Guide to GSA IT Schedule 70, now consolidated into the GSA MAS program. Learn the history, transition to MAS, and how to get IT products and services on schedule.",
    description:
      "GSA IT Schedule 70 was the federal government's premier IT purchasing schedule, providing agencies with streamlined access to commercial IT products, software, and services at pre-negotiated prices. In 2020, IT Schedule 70 was consolidated into the GSA Multiple Award Schedule (MAS) as part of GSA's schedule consolidation initiative. Legacy IT Schedule 70 contracts have been transitioned to MAS, and all new IT offerings are now submitted under the unified MAS program.",
    managingAgency: "General Services Administration (GSA)",
    ceiling: "No ceiling (consolidated into MAS open schedule)",
    period: "20-year ordering period (under MAS)",
    naicsCodes: ["541512", "541519", "334111", "511210", "518210"],
    eligibility: [
      "IT Schedule 70 has been consolidated into GSA MAS — new applicants should apply to MAS",
      "Must meet GSA MAS eligibility requirements including two years of corporate experience",
      "Must demonstrate IT products and/or services capability with past performance evidence",
      "Must be registered on SAM.gov with active UEI",
      "Must comply with Trade Agreements Act (TAA) for product offerings",
    ],
    benefits: [
      "Consolidated into GSA MAS providing access to the largest government purchasing program",
      "Legacy IT Schedule 70 brand recognition among agency buyers remains strong",
      "MAS consolidation simplified the application process for IT vendors",
      "Access to GSA Advantage and eBuy platforms for IT product and services marketing",
      "Government-wide access for federal, state, and local government buyers",
    ],
    howToGetOn: [
      "Apply for a GSA MAS contract using the Large Category and SIN codes that correspond to your IT offerings",
      "Prepare your GSA MAS offer package including IT pricing, technical proposal, and past performance",
      "Submit your offer through the GSA eOffer system at eoffer.gsa.gov",
      "Negotiate pricing and terms with the assigned GSA Contracting Officer",
      "Once awarded under MAS, upload your IT catalog to GSA Advantage",
      "Register on eBuy to receive IT-related RFQ notifications from federal buyers",
    ],
    tips: [
      "If you had an IT Schedule 70 contract, your contract has been migrated to MAS — ensure your catalog and pricing are updated in the new MAS format.",
      "Use the IT-specific SINs under MAS Large Category to maintain visibility to IT buyers who search by category.",
      "The MAS consolidation means you can now add non-IT products and services to your contract through eMods, expanding your federal market reach.",
      "Monitor GSA eBuy for IT-specific RFQs and maintain a strong GSA Advantage product listing with competitive pricing.",
    ],
  },
  {
    slug: "ites-sw",
    name: "Information Technology Enterprise Solutions - Software",
    abbreviation: "ITES-SW",
    title:
      "ITES-SW — Overview, Eligibility & How to Get On | RFP Scribe",
    metaDescription:
      "Guide to Army ITES-SW: the Army's contract vehicle for enterprise software and licenses. Covers scope, eligibility, and strategies for selling software to the Army.",
    description:
      "ITES-SW is the U.S. Army's enterprise software contract vehicle, managed by the Army's Computer Hardware Enterprise Software and Solutions (CHESS) program. It provides the Army and authorized DoD buyers with access to commercial off-the-shelf (COTS) software, enterprise licenses, software maintenance, and cloud-based software services. ITES-SW streamlines Army software procurement through pre-negotiated pricing and a centralized ordering platform.",
    managingAgency: "U.S. Army / CHESS",
    ceiling: "$5 billion",
    period: "5-year ordering period (base plus options)",
    naicsCodes: ["511210", "541512", "541519", "518210", "334614"],
    eligibility: [
      "Must be a software publisher, authorized reseller, or value-added reseller with manufacturer certifications",
      "Must demonstrate experience delivering enterprise software solutions to DoD or federal customers",
      "Must maintain current manufacturer/publisher authorization letters for all proposed software products",
      "Must be registered on SAM.gov with active UEI and CAGE code",
      "Must comply with Army cybersecurity and STIG (Security Technical Implementation Guide) requirements",
    ],
    benefits: [
      "Direct access to the Army's enterprise software budget through the CHESS storefront",
      "Pre-negotiated pricing simplifies the procurement process for Army buyers",
      "Centralized ordering through CHESS provides visibility to Army-wide software requirements",
      "Software maintenance and SaaS offerings provide recurring revenue streams",
      "DoD-wide ordering authority extends market reach beyond Army to other military branches",
    ],
    howToGetOn: [
      "Monitor beta.SAM.gov and the CHESS website for ITES-SW solicitation and on-ramp announcements",
      "Secure manufacturer authorization letters for all software products you intend to offer",
      "Prepare your software catalog with competitive pricing aligned to government volume licensing",
      "Demonstrate past performance on enterprise software delivery to DoD or federal agencies",
      "Submit your proposal during the designated solicitation window with complete product catalogs",
      "If awarded, upload your catalog to the CHESS storefront and actively respond to software RFQs",
    ],
    tips: [
      "Maintain current manufacturer partnerships and authorization letters — Army verifies these regularly and can suspend non-compliant vendors.",
      "Price competitively against GSA Schedule and other software vehicles, since Army buyers compare pricing across all available contract vehicles.",
      "Stay current on Army STIG requirements for your software products, as non-compliant software cannot be purchased regardless of pricing.",
      "Offer enterprise license agreements (ELAs) and subscription models, since the Army increasingly prefers these to perpetual licensing for budget flexibility.",
    ],
  },
  {
    slug: "chs-6",
    name: "Consolidated Health Services 6",
    abbreviation: "CHS-6",
    title:
      "CHS-6 — Overview, Eligibility & How to Get On | RFP Scribe",
    metaDescription:
      "Guide to VA CHS-6: the Veterans Affairs healthcare staffing and clinical services contract. Covers scope, eligibility, and strategies for providing healthcare to VA.",
    description:
      "CHS-6 is a Department of Veterans Affairs contract vehicle for healthcare staffing, clinical services, and medical support at VA Medical Centers and Community-Based Outpatient Clinics nationwide. It provides VA facilities with access to physicians, nurses, allied health professionals, and clinical support staff to address staffing gaps and maintain healthcare delivery for veterans. CHS-6 is one of the VA's largest and most critical healthcare procurement vehicles.",
    managingAgency: "Department of Veterans Affairs (VA) / Veterans Health Administration (VHA)",
    ceiling: "Varies by region and clinical specialty",
    period: "5-year ordering period (base plus option years)",
    naicsCodes: ["621111", "621399", "561320", "621610", "621991"],
    eligibility: [
      "Must be a healthcare staffing firm or clinical services provider with licensed medical professionals",
      "Must demonstrate experience providing healthcare staffing to federal, state, or large commercial healthcare facilities",
      "Must maintain proper licensing, credentialing, and malpractice insurance for all clinical staff",
      "Must be registered on SAM.gov with active UEI",
      "Must comply with VA credentialing, privileging, and background investigation requirements for clinical staff",
    ],
    benefits: [
      "Direct access to the VA's massive healthcare staffing requirements across 1,300+ facilities",
      "Steady demand driven by veteran healthcare needs and VA staffing shortages",
      "Long-term contract relationships with VA Medical Centers provide revenue stability",
      "Multiple clinical specialties needed, from primary care to surgical specialists",
      "VA's commitment to healthcare access for veterans drives consistent funding",
    ],
    howToGetOn: [
      "Monitor beta.SAM.gov for VA healthcare staffing and clinical services solicitations",
      "Build a qualified bench of licensed healthcare professionals willing to work at VA facilities",
      "Demonstrate past performance on healthcare staffing contracts with federal or large commercial clients",
      "Ensure all clinical staff meet VA credentialing, privileging, and background investigation requirements",
      "Prepare proposals emphasizing clinical quality, staff retention rates, and recruitment capabilities",
      "Attend VA healthcare industry events and engage with VA Medical Center contracting offices",
    ],
    tips: [
      "VA credentialing and privileging processes take 90-120 days — begin onboarding clinical staff well in advance of task order start dates.",
      "Build a deep bench of licensed clinicians in high-demand specialties including primary care, mental health, and emergency medicine.",
      "Invest in staff retention programs — VA facilities value consistency, and high turnover can lead to poor performance evaluations.",
      "Understand VA-specific clinical requirements including electronic health record (VistA/Cerner) proficiency and VA clinical guidelines.",
    ],
  },
];

export function getContractVehicle(slug: string): ContractVehicle | undefined {
  return contractVehicles.find((v) => v.slug === slug);
}

export function getAllContractVehicleSlugs(): string[] {
  return contractVehicles.map((v) => v.slug);
}
