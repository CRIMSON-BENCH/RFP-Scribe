export interface SetAside {
  slug: string;
  name: string;
  abbreviation: string;
  title: string;
  metaDescription: string;
  description: string;
  eligibilityCriteria: string[];
  thresholds: string;
  farReference: string;
  advantages: string[];
  tips: string[];
}

const totalSmallBusinessSetAside: SetAside = {
  slug: "total-small-business",
  name: "Total Small Business Set-Aside",
  abbreviation: "SB",
  title:
    "Total Small Business Set-Aside — Thresholds, Eligibility & How to Compete | RFP Scribe",
  metaDescription:
    "Learn Total Small Business Set-Aside eligibility, dollar thresholds, FAR 19.502-2 rules, and proven strategies to compete and win federal small business contracts.",
  description:
    "A Total Small Business Set-Aside restricts competition for a federal contract exclusively to small business concerns. Under FAR 19.502-2, contracting officers must set aside acquisitions when at least two responsible small businesses are expected to submit offers at fair market prices. This is the most common set-aside type in federal procurement and the foundation of the government's small business contracting programs.",
  eligibilityCriteria: [
    "Must be certified as a small business under the applicable NAICS code size standard assigned to the solicitation",
    "Must be registered and active in SAM.gov with current representations and certifications",
    "Must perform at least 50% of the cost of contract performance for services or manufacturing under the Limitations on Subcontracting rule (FAR 52.219-14)",
    "Must be independently owned and operated, organized for profit, and located in the United States or its outlying areas",
  ],
  thresholds:
    "Simplified acquisition threshold for competitive: anticipated value between $10,000 and $250,000 must be set aside; above $250,000 requires Rule of Two. There is no upper dollar limit for total small business set-asides.",
  farReference: "FAR 19.502-2",
  advantages: [
    "Excludes large businesses from competition, dramatically improving win probability for small firms",
    "Applies across all federal agencies and virtually every category of goods and services",
    "No special certification beyond SAM.gov registration and accurate size self-certification is required, making it the most accessible set-aside",
    "Contracting officers must consider small business set-asides before full and open competition, creating a consistent pipeline of opportunities",
    "Helps small businesses build past performance and contract references critical for winning larger awards",
  ],
  tips: [
    "Monitor SAM.gov and agency forecast sites regularly, as total small business set-asides represent the highest volume of restricted opportunities across the federal government",
    "Ensure your SAM.gov registration is current and your NAICS codes are accurate, since an expired registration or incorrect size representation can render your proposal ineligible",
    "Develop teaming arrangements with other small businesses to strengthen your proposal while ensuring compliance with the Limitations on Subcontracting rule",
    "Build relationships with agency small business offices (OSDBUs) to learn about upcoming set-aside opportunities before they are publicly announced",
  ],
};

const partialSmallBusinessSetAside: SetAside = {
  slug: "partial-small-business",
  name: "Partial Small Business Set-Aside",
  abbreviation: "SBP",
  title:
    "Partial Small Business Set-Aside — Thresholds, Eligibility & How to Compete | RFP Scribe",
  metaDescription:
    "Understand Partial Small Business Set-Asides under FAR 19.502-3. Learn how partial set-asides work, eligibility criteria, and strategies to win reserved portions.",
  description:
    "A Partial Small Business Set-Aside reserves a portion of a contract for exclusive competition among small businesses while the remainder is open to full and open competition. Under FAR 19.502-3, this mechanism is used when a total set-aside is not appropriate but a portion of the acquisition can be set aside. Small businesses may compete for both the set-aside and the unrestricted portions.",
  eligibilityCriteria: [
    "Must qualify as a small business under the NAICS code size standard assigned to the set-aside portion of the solicitation",
    "Must be registered and active in SAM.gov with current representations and certifications",
    "Must comply with the Limitations on Subcontracting clause (FAR 52.219-14) for the set-aside portion of the work",
    "Must demonstrate capability to perform the specific scope of work designated for the set-aside portion",
  ],
  thresholds:
    "No specific dollar threshold unique to partial set-asides. The contracting officer determines the split between set-aside and unrestricted portions based on market research. Most commonly used for acquisitions above the simplified acquisition threshold of $250,000 where the total requirement is too large for a total small business set-aside.",
  farReference: "FAR 19.502-3",
  advantages: [
    "Allows small businesses to compete for a guaranteed portion of large contracts that would otherwise be fully open to large businesses",
    "Small businesses can compete for both the set-aside portion and the unrestricted portion, maximizing award potential",
    "Provides a pathway for small businesses to gain experience on large-scale programs normally out of reach",
    "Helps agencies meet small business contracting goals on large acquisitions that might otherwise go entirely to large firms",
  ],
  tips: [
    "Carefully review the solicitation to understand which line items or CLINs are designated as the set-aside portion and tailor your proposal accordingly",
    "Consider bidding on both the set-aside and unrestricted portions to maximize your chances, ensuring pricing is competitive for each portion independently",
    "Highlight specific capabilities for the set-aside scope of work and provide strong past performance references for similar work",
    "Engage with the contracting officer during market research to provide input on how the acquisition might be appropriately divided",
  ],
};

const eightASoleSource: SetAside = {
  slug: "8a-sole-source",
  name: "8(a) Sole Source",
  abbreviation: "8AN",
  title:
    "8(a) Sole Source — Thresholds, Eligibility & How to Compete | RFP Scribe",
  metaDescription:
    "Master 8(a) Sole Source contracting under FAR 19.805-1. Learn dollar thresholds, SBA program requirements, and strategies to win non-competitive 8(a) awards.",
  description:
    "The 8(a) Sole Source award allows federal agencies to award contracts directly to 8(a) Business Development Program participants without competition. Under FAR 19.805-1, agencies may award sole source contracts when the anticipated value falls within established thresholds and the firm can perform the work. The SBA must accept the requirement on behalf of the 8(a) firm through an offering letter process.",
  eligibilityCriteria: [
    "Must be a current participant in good standing in the SBA's 8(a) Business Development Program with an active program term",
    "The firm's owner(s) must be socially and economically disadvantaged individuals as defined by 13 CFR 124.103 and 124.104",
    "Must be registered in SAM.gov with current 8(a) certification reflected in representations and certifications",
    "Must demonstrate capability, competency, and relevant past performance to perform the specific contract requirements",
    "The SBA must accept the requirement into the 8(a) program on behalf of the firm",
  ],
  thresholds:
    "Sole-source awards up to $4.5M for services, $7M for manufacturing. Below these thresholds, the contracting officer may award directly to an 8(a) participant without competition. Above these thresholds, the acquisition must be competed among eligible 8(a) firms. There is no minimum dollar threshold.",
  farReference: "FAR 19.805-1",
  advantages: [
    "No competition required, eliminating proposal preparation costs and the uncertainty of competitive evaluation",
    "Faster procurement timeline compared to full and open competition with fewer administrative steps",
    "Allows 8(a) firms to build substantial past performance and revenue quickly during their limited program term",
    "Provides a direct relationship between the firm and the agency, fostering long-term partnership opportunities",
  ],
  tips: [
    "Build direct relationships with agency program managers and contracting officers who have requirements matching your capabilities, as sole source awards originate from agency need paired with a known firm",
    "Work closely with your assigned SBA Business Opportunity Specialist (BOS) to identify opportunities and ensure your firm is positioned for sole source consideration",
    "Proactively market your firm to agencies by attending industry days, scheduling capability briefings, and responding to sources sought notices",
    "Track your sole source award totals against competitive thresholds to plan your business development pipeline strategically throughout the program year",
  ],
};

const eightACompetitive: SetAside = {
  slug: "8a-competitive",
  name: "8(a) Competitive",
  abbreviation: "8A",
  title:
    "8(a) Competitive — Thresholds, Eligibility & How to Compete | RFP Scribe",
  metaDescription:
    "Navigate 8(a) Competitive set-asides under FAR 19.805-2. Learn eligibility, dollar thresholds, and proven strategies to win competitive 8(a) contract awards.",
  description:
    "An 8(a) Competitive Set-Aside restricts competition exclusively to firms participating in the SBA's 8(a) Business Development Program. Under FAR 19.805-2, when the anticipated contract value exceeds sole source thresholds, the requirement must be competed among 8(a) participants if at least two eligible firms are expected to submit offers. The SBA must accept the requirement before the solicitation is issued.",
  eligibilityCriteria: [
    "Must be a current participant in the SBA's 8(a) Business Development Program at the time of offer and at the time of award",
    "Must qualify as small under the NAICS code size standard assigned to the solicitation",
    "Must be registered in SAM.gov with 8(a) certification accurately reflected in representations and certifications",
    "Must comply with the Limitations on Subcontracting rule (FAR 52.219-14), performing the required percentage of work with its own employees",
    "Must be in good standing in the 8(a) program with no pending suspension, termination, or early graduation actions",
  ],
  thresholds:
    "Competition among 8(a) firms is required when anticipated contract value exceeds $4.5M for services or $7M for manufacturing and the Rule of Two is met. Below these thresholds, the contracting officer may compete or award sole source. There is no upper dollar limit for 8(a) competitive awards.",
  farReference: "FAR 19.805-2",
  advantages: [
    "Competition is limited exclusively to 8(a) firms, significantly reducing the competitive field compared to full and open or total small business set-asides",
    "Provides access to high-value contracts above sole source thresholds that can substantially grow revenue",
    "Awards count toward multiple agency contracting goals, making agencies highly motivated to use the 8(a) competitive mechanism",
    "Builds competitive past performance that strengthens future full and open proposals",
    "Multiple award contracts and IDIQ vehicles can be set aside for 8(a) competition, providing long-term revenue streams",
  ],
  tips: [
    "Monitor SAM.gov for solicitations coded as 8(a) competitive set-asides and set up saved searches with email notifications for your primary NAICS codes",
    "Invest in proposal quality, as 8(a) competitive awards are evaluated under standard best value or LPTA methodologies just like unrestricted competitions",
    "Build teaming relationships with other 8(a) firms to strengthen your competitive position on larger or more complex requirements",
    "Develop strong past performance on smaller 8(a) sole source and other set-aside awards before pursuing high-value 8(a) competitive opportunities",
  ],
};

const sdvosbSetAside: SetAside = {
  slug: "sdvosb-set-aside",
  name: "SDVOSB Set-Aside",
  abbreviation: "SDVOSB",
  title:
    "SDVOSB Set-Aside — Thresholds, Eligibility & How to Compete | RFP Scribe",
  metaDescription:
    "Complete guide to SDVOSB set-aside contracts under FAR 19.1405. Learn SBA VetCert requirements, VA Veterans First rules, and tips to win veteran-owned awards.",
  description:
    "A Service-Disabled Veteran-Owned Small Business (SDVOSB) Set-Aside restricts competition to firms owned and controlled by service-disabled veterans. Under FAR 19.1405, contracting officers may set aside acquisitions when at least two responsible SDVOSB concerns are expected to submit offers at fair market prices. All SDVOSB firms must be certified through the SBA's Veterans Small Business Certification Program (VetCert).",
  eligibilityCriteria: [
    "Must be owned and controlled by one or more service-disabled veterans with at least 51% unconditional ownership",
    "The service-disabled veteran owner(s) must manage daily business operations and hold the highest officer position",
    "Must be certified through the SBA's Veterans Small Business Certification Program (VetCert) at vetcert.sba.gov",
    "Must qualify as small under the NAICS code size standard assigned to the solicitation",
    "Must be registered in SAM.gov with SDVOSB status accurately reflected and comply with FAR 52.219-27",
  ],
  thresholds:
    "No specific dollar threshold unique to SDVOSB set-asides for civilian agencies; the contracting officer uses discretion based on market research. For VA acquisitions under Veterans First, contracting officers must consider SDVOSB set-asides before any other vehicle regardless of dollar value. The government-wide SDVOSB contracting goal is 3% of total federal prime contracting dollars.",
  farReference: "FAR 19.1405",
  advantages: [
    "Competition restricted to SBA-certified SDVOSBs creates a significantly smaller competitive pool than total small business set-asides",
    "The VA's Veterans First program provides mandatory set-aside consideration before any other socioeconomic program on VA contracts",
    "The 3% government-wide SDVOSB goal drives agencies to actively seek SDVOSB vendors across all federal departments",
    "SDVOSB status can be combined with other certifications (8(a), HUBZone) for maximum competitive advantage",
  ],
  tips: [
    "Complete the SBA VetCert certification process well in advance of pursuing SDVOSB set-asides, as verification can take several months",
    "For VA opportunities, ensure compliance with the Veterans First Contracting Program's additional requirements including VA-specific limitations on subcontracting",
    "Build relationships with agency Veterans Employment and SDVOSB Coordinators who can advocate for SDVOSB set-asides during acquisition planning",
    "Maintain thorough documentation of the service-disabled veteran's role in daily management and decision-making, as this is a common area of challenge protests",
  ],
};

const sdvosbSoleSource: SetAside = {
  slug: "sdvosb-sole-source",
  name: "SDVOSB Sole Source",
  abbreviation: "SDVOSBN",
  title:
    "SDVOSB Sole Source — Thresholds, Eligibility & How to Compete | RFP Scribe",
  metaDescription:
    "Win SDVOSB Sole Source contracts under FAR 19.1406. Learn dollar thresholds, VetCert eligibility, and positioning strategies for non-competitive veteran-owned awards.",
  description:
    "An SDVOSB Sole Source award allows federal agencies to award a contract directly to a Service-Disabled Veteran-Owned Small Business without competition. Under FAR 19.1406, contracting officers may make sole source awards when the anticipated value does not exceed established thresholds and the SDVOSB can perform the work at a fair and reasonable price. Unlike 8(a) sole source awards, SDVOSB sole source awards do not require SBA acceptance of the requirement.",
  eligibilityCriteria: [
    "Must be certified as an SDVOSB through the SBA's Veterans Small Business Certification Program (VetCert)",
    "Must be owned and controlled by one or more service-disabled veterans with at least 51% unconditional ownership",
    "The service-disabled veteran must control the management and daily business operations of the firm",
    "Must qualify as small under the NAICS code assigned to the solicitation and be registered in SAM.gov",
    "Must demonstrate capability, competency, and past performance necessary to perform the contract successfully",
  ],
  thresholds:
    "Sole-source awards up to $4.5M for services, $7M for manufacturing (including all options). Above these thresholds, the requirement must be competed among SDVOSBs or through another appropriate mechanism. The contracting officer must determine that the price is fair and reasonable through market research or price analysis.",
  farReference: "FAR 19.1406",
  advantages: [
    "No competition required, eliminating proposal costs and reducing time from requirement identification to contract award",
    "Does not require SBA involvement or acceptance unlike 8(a) sole source, streamlining the administrative process significantly",
    "Faster award timelines than competitive procurements, often 60-90 days or less from requirement identification to execution",
    "Builds critical past performance references and revenue that support future growth into larger competitive opportunities",
    "Allows agencies to quickly fill urgent requirements while simultaneously meeting SDVOSB contracting goals",
  ],
  tips: [
    "Target agencies with unmet SDVOSB goals, as these agencies are most motivated to award SDVOSB sole source contracts",
    "Create a polished capability statement mapping your strengths to agency mission requirements and distribute it during capability briefings",
    "Build direct relationships with program managers who own requirements, as sole source awards typically originate from a PM identifying a specific firm",
    "Prepare a sole source justification template aligned with FAR 6.302-5 and offer it to contracting officers to reduce their administrative burden",
  ],
};

const hubzoneSetAside: SetAside = {
  slug: "hubzone-set-aside",
  name: "HUBZone Set-Aside",
  abbreviation: "HZC",
  title:
    "HUBZone Set-Aside — Thresholds, Eligibility & How to Compete | RFP Scribe",
  metaDescription:
    "Navigate HUBZone set-aside contracting under FAR 19.1305. Learn SBA certification, principal office rules, 35% employee residency, and winning proposal strategies.",
  description:
    "A HUBZone (Historically Underutilized Business Zone) Set-Aside restricts competition to small businesses certified by the SBA as HUBZone firms. Under FAR 19.1305, contracting officers may set aside acquisitions when at least two responsible HUBZone concerns are expected to submit offers at fair market prices. The program stimulates economic development by providing contracting preferences to firms maintaining their principal office and at least 35% of employees in designated HUBZone areas.",
  eligibilityCriteria: [
    "Must be certified as a HUBZone small business by the SBA through the certification program at certify.sba.gov",
    "Must maintain its principal office in a designated HUBZone area where the greatest number of employees perform work",
    "At least 35% of the firm's employees must reside in a HUBZone area",
    "Must be small under the size standard corresponding to the NAICS code assigned to the solicitation",
    "Must be owned and controlled at least 51% by U.S. citizens, a Community Development Corporation, an agricultural cooperative, an Indian tribe, or a Native Hawaiian organization",
  ],
  thresholds:
    "No specific dollar threshold unique to HUBZone set-asides; the contracting officer uses discretion based on market research. The government-wide HUBZone contracting goal is 3% of total federal prime contracting dollars. In full and open competitions, HUBZone firms receive a 10% price evaluation preference.",
  farReference: "FAR 19.1305",
  advantages: [
    "Access to a dedicated set-aside category with fewer eligible competitors than total small business set-asides",
    "10% price evaluation preference in full and open competitions provides a significant competitive edge against large businesses",
    "The 3% government-wide goal drives agencies to actively seek HUBZone vendors across all federal departments",
    "HUBZone certification can be held simultaneously with 8(a), SDVOSB, and WOSB designations for maximum flexibility",
    "HUBZone firms receive priority consideration during federal emergency response contracting actions",
  ],
  tips: [
    "Use the SBA's HUBZone mapping tool at maps.certify.sba.gov to verify your principal office and employee residences are in designated HUBZone areas before applying",
    "Monitor employee residency compliance continuously, as falling below 35% HUBZone residency can result in decertification and contract award challenges",
    "Leverage the 10% price evaluation preference in full and open competitions as a strategic advantage even when HUBZone set-asides are not available",
    "Understand that HUBZone areas are redesignated periodically and develop a contingency plan in case your principal office area loses its designation",
  ],
};

const hubzoneSoleSource: SetAside = {
  slug: "hubzone-sole-source",
  name: "HUBZone Sole Source",
  abbreviation: "HZS",
  title:
    "HUBZone Sole Source — Thresholds, Eligibility & How to Compete | RFP Scribe",
  metaDescription:
    "Secure HUBZone Sole Source contracts under FAR 19.1306. Learn dollar thresholds, SBA certification requirements, and positioning strategies for non-competitive awards.",
  description:
    "A HUBZone Sole Source award allows federal agencies to award a contract directly to a certified HUBZone small business without competition. Under FAR 19.1306, contracting officers may make sole source awards when the anticipated value falls within established thresholds and no reasonable expectation exists that two or more qualified HUBZone firms would submit offers. Unlike 8(a) sole source awards, HUBZone sole source awards do not require SBA involvement in the procurement process.",
  eligibilityCriteria: [
    "Must hold current HUBZone certification from the SBA through certify.sba.gov at the time of offer and award",
    "Must maintain its principal office in a designated HUBZone area with at least 35% of employees residing in HUBZone areas",
    "Must qualify as small under the NAICS code size standard assigned to the solicitation",
    "Must demonstrate capability, competency, and past performance to successfully perform the contract requirements",
  ],
  thresholds:
    "Sole-source awards up to $4.5M for services, $7M for manufacturing (including all options). Above these thresholds, the requirement must be competed among HUBZone firms or through another procurement method. There is no minimum dollar threshold for HUBZone sole source awards.",
  farReference: "FAR 19.1306",
  advantages: [
    "No competition required, eliminating proposal preparation costs and evaluation uncertainty",
    "Streamlined process without SBA involvement unlike 8(a) sole source, which speeds overall procurement timeline",
    "Builds past performance references and revenue while helping the agency meet its 3% HUBZone contracting goal",
    "Shorter procurement timelines compared to competitive set-asides for faster contract execution",
  ],
  tips: [
    "Target agencies underperforming against their HUBZone contracting goals, as they are most motivated to find qualified HUBZone firms for sole source awards",
    "Prepare a comprehensive capabilities package including relevant past performance, key personnel qualifications, and clear HUBZone compliance documentation",
    "Maintain impeccable HUBZone compliance documentation, as a failed SBA program examination can disqualify you from pending and future sole source awards",
    "Offer to assist the contracting officer with market research by providing information about the limited number of qualified HUBZone firms in your NAICS code",
  ],
};

const wosbSetAside: SetAside = {
  slug: "wosb-set-aside",
  name: "WOSB Set-Aside",
  abbreviation: "WOSB",
  title:
    "WOSB Set-Aside — Thresholds, Eligibility & How to Compete | RFP Scribe",
  metaDescription:
    "Master WOSB set-aside contracting under FAR 19.1505. Learn certification requirements, eligible NAICS codes, and strategies for women-owned small business awards.",
  description:
    "A Women-Owned Small Business (WOSB) Set-Aside restricts competition to certified WOSBs under the WOSB Federal Contracting Program. Under FAR 19.1505, contracting officers may set aside acquisitions when the NAICS code is one where SBA has determined WOSBs are substantially underrepresented and at least two responsible WOSBs are expected to submit offers. All WOSBs must be certified through an SBA-approved certifier or the SBA directly.",
  eligibilityCriteria: [
    "Must be at least 51% unconditionally and directly owned and controlled by one or more women who are U.S. citizens",
    "The women owners must manage daily business operations and make long-term strategic decisions for the company",
    "Must be certified as a WOSB through the SBA's certification program or an SBA-approved third-party certifier",
    "Must qualify as small under the NAICS code size standard assigned to the solicitation, and the NAICS code must be listed as substantially underrepresented (13 CFR 127.501)",
  ],
  thresholds:
    "No specific dollar threshold for WOSB competitive set-asides. The contracting officer must determine a reasonable expectation of at least two certified WOSB offers at fair market prices. The government-wide WOSB contracting goal is 5% of total federal prime contracting dollars. WOSB set-asides are limited to NAICS codes identified as substantially underrepresented in 13 CFR 127.501.",
  farReference: "FAR 19.1505",
  advantages: [
    "Restricts competition to certified WOSBs, significantly narrowing the competitive field in designated NAICS codes",
    "The 5% government-wide goal is the largest socioeconomic contracting goal, driving strong agency demand for WOSB vendors",
    "WOSB certification can be held simultaneously with 8(a), SDVOSB, and HUBZone for maximum strategic flexibility",
    "Multiple-award contracts and IDIQ vehicles can be set aside for WOSBs, providing access to long-term contract vehicles",
  ],
  tips: [
    "Verify that your primary NAICS codes are included in the SBA's list of substantially underrepresented industries (13 CFR 127.501) before investing in WOSB set-aside pursuit",
    "Complete WOSB certification well in advance of pursuing opportunities, as the process requires documentation of ownership and control",
    "Maintain thorough documentation of women owners' management control and strategic decision-making authority, as these are commonly challenged in status protests",
    "Consider pursuing EDWOSB certification if you qualify, as it opens additional NAICS codes and sole source authority not available to standard WOSB firms",
  ],
};

const edwosbSetAside: SetAside = {
  slug: "edwosb-set-aside",
  name: "EDWOSB Set-Aside",
  abbreviation: "EDWOSB",
  title:
    "EDWOSB Set-Aside — Thresholds, Eligibility & How to Compete | RFP Scribe",
  metaDescription:
    "Navigate EDWOSB set-aside contracting under FAR 19.1505. Learn economic disadvantage thresholds, expanded NAICS eligibility, and strategies for women-owned awards.",
  description:
    "An Economically Disadvantaged Women-Owned Small Business (EDWOSB) Set-Aside restricts competition to certified EDWOSBs under the WOSB Federal Contracting Program. Under FAR 19.1505, EDWOSBs can compete in NAICS codes designated as either substantially underrepresented or underrepresented, giving them access to a broader range of industries than standard WOSBs. The EDWOSB designation also provides eligibility for sole source awards not available to standard WOSB firms.",
  eligibilityCriteria: [
    "Must meet all WOSB eligibility requirements, including at least 51% unconditional ownership and control by one or more women who are U.S. citizens",
    "The women owners must be economically disadvantaged, with personal net worth less than $850,000 (excluding firm equity and primary residence)",
    "Adjusted gross income must not exceed $400,000 averaged over the three preceding years, and total assets must not exceed $6.5 million",
    "Must be certified as an EDWOSB through the SBA's certification program or an SBA-approved third-party certifier",
    "Must qualify as small under the NAICS code assigned to the solicitation and be registered in SAM.gov with EDWOSB status reflected",
  ],
  thresholds:
    "No specific dollar threshold for EDWOSB competitive set-asides beyond the Rule of Two requirement. EDWOSBs can compete in NAICS codes designated as either substantially underrepresented or underrepresented, which is a broader list than available to standard WOSBs. The government-wide WOSB contracting goal of 5% applies to both WOSBs and EDWOSBs combined.",
  farReference: "FAR 19.1505",
  advantages: [
    "Access to a broader list of eligible NAICS codes than standard WOSBs, including both substantially underrepresented and underrepresented industries",
    "Eligibility for sole source awards up to $4.5M for services and $7M for manufacturing, which standard WOSBs cannot receive",
    "Restricted competition among certified EDWOSBs creates an even smaller competitive pool than WOSB set-asides",
    "Can be combined with other certifications such as 8(a) and HUBZone to maximize contracting opportunities across multiple categories",
  ],
  tips: [
    "Review the complete list of NAICS codes available to EDWOSBs at 13 CFR 127.501 to identify the full scope of your opportunity landscape",
    "Gather and organize all financial documentation needed to demonstrate economic disadvantage well before applying for certification",
    "Leverage your EDWOSB sole source eligibility by marketing capabilities directly to contracting officers who may benefit from the streamlined process",
    "Maintain annual recertification compliance and monitor changes to NAICS code designations, as the SBA periodically updates the lists",
  ],
};

const edwosbSoleSource: SetAside = {
  slug: "edwosb-sole-source",
  name: "EDWOSB Sole Source",
  abbreviation: "EDWOSBN",
  title:
    "EDWOSB Sole Source — Thresholds, Eligibility & How to Compete | RFP Scribe",
  metaDescription:
    "Secure EDWOSB Sole Source awards under FAR 19.1506. Learn dollar thresholds, economic disadvantage requirements, and strategies for non-competitive EDWOSB contracts.",
  description:
    "An EDWOSB Sole Source award allows federal agencies to award contracts directly to certified EDWOSBs without competition. Under FAR 19.1506, contracting officers may make sole source awards when the anticipated value falls within established thresholds and the requirement is in a NAICS code designated as underrepresented or substantially underrepresented. This sole source authority is unique to EDWOSBs and not available to standard WOSB firms.",
  eligibilityCriteria: [
    "Must hold current EDWOSB certification demonstrating both women ownership/control and economic disadvantage",
    "Must meet economic disadvantage thresholds: personal net worth below $850,000, adjusted gross income below $400,000 (three-year average), and total assets below $6.5 million",
    "Must qualify as small under the solicitation's NAICS code, which must be listed as underrepresented or substantially underrepresented",
    "Must demonstrate capability, relevant past performance, and responsibility to perform the contract successfully",
    "Must be registered in SAM.gov with EDWOSB status accurately reflected",
  ],
  thresholds:
    "Sole-source awards up to $4.5M for services, $7M for manufacturing (including all options). Above these thresholds, the requirement must be competed among EDWOSBs or processed through another procurement method. There is no minimum dollar threshold. The NAICS code must be designated as underrepresented or substantially underrepresented for women-owned businesses.",
  farReference: "FAR 19.1506",
  advantages: [
    "Only available to EDWOSBs, not standard WOSBs, providing a unique competitive advantage for firms meeting the economic disadvantage criteria",
    "No competition required, eliminating proposal preparation costs and evaluation uncertainty",
    "Streamlined procurement process enabling faster contract award timelines compared to competitive set-asides",
    "Helps agencies meet WOSB contracting goals efficiently, particularly when competitive set-asides may not yield sufficient competition",
  ],
  tips: [
    "Market your EDWOSB sole source eligibility directly to contracting officers, as many are not fully aware of this procurement authority or how to use it",
    "Prepare a capability statement that highlights your EDWOSB certification, sole source eligibility, relevant NAICS codes, and past performance aligned to the agency's mission",
    "Target agencies behind on WOSB contracting goals, as they have the strongest motivation to use EDWOSB sole source authority",
    "Develop template sole source justification language that contracting officers can adapt, reducing their administrative burden",
  ],
};

const indianEconomicEnterprise: SetAside = {
  slug: "indian-economic-enterprise",
  name: "Indian Economic Enterprise (IEE)",
  abbreviation: "IEE",
  title:
    "Indian Economic Enterprise Set-Aside — Thresholds, Eligibility & How to Compete | RFP Scribe",
  metaDescription:
    "Understand Indian Economic Enterprise (IEE) set-asides under the Buy Indian Act. Learn BIA and IHS eligibility rules for Native-owned businesses and award strategies.",
  description:
    "An Indian Economic Enterprise (IEE) Set-Aside restricts competition to Indian Economic Enterprises under the Buy Indian Act (25 USC 47). This set-aside is primarily used by the Bureau of Indian Affairs (BIA) and the Indian Health Service (IHS). An IEE must be at least 51% owned by one or more Indians or Indian tribes, and the Indian owners must control and operate the enterprise.",
  eligibilityCriteria: [
    "Must be at least 51% owned by one or more Indians (enrolled members of a federally recognized Indian tribe) or an Indian tribe",
    "The Indian owner(s) must control and operate the enterprise, including management, daily operations, and strategic direction",
    "Must be organized for profit, conducting a commercially useful function, and not merely serving as a pass-through entity",
    "Must be registered in SAM.gov and self-represent as an Indian Economic Enterprise",
  ],
  thresholds:
    "No specific dollar threshold for IEE set-asides. The Buy Indian Act requires BIA and IHS to give preference to Indian Economic Enterprises for all acquisitions regardless of dollar value, provided fair market offers are expected. Sole source thresholds align with simplified acquisition procedures and agency-specific policies.",
  farReference: "DIAR 1480.601",
  advantages: [
    "Competition restricted exclusively to Indian Economic Enterprises creates a highly targeted competitive pool for qualified Native-owned businesses",
    "The Buy Indian Act creates a mandatory preference, meaning BIA and IHS must consider IEE set-asides before any other procurement method",
    "No SBA certification is required; IEE status is based on self-representation in SAM.gov subject to verification of tribal enrollment and ownership",
    "Applies to all acquisition types including supplies, services, and construction, providing broad opportunities across multiple NAICS codes",
    "Both sole source and competitive IEE awards are available, giving contracting officers flexibility to match procurement method to market conditions",
  ],
  tips: [
    "Ensure all Indian owners have current tribal enrollment documentation from a federally recognized tribe, as this is the foundational eligibility requirement",
    "Register your firm correctly in SAM.gov as an Indian Economic Enterprise and keep representations and certifications up to date",
    "Build relationships with BIA and IHS acquisition offices, as these are the primary agencies that use Buy Indian Act authority",
    "Connect with tribal business development organizations and the National Center for American Indian Enterprise Development for networking and market intelligence",
  ],
};

export const setAsides: SetAside[] = [
  totalSmallBusinessSetAside,
  partialSmallBusinessSetAside,
  eightASoleSource,
  eightACompetitive,
  sdvosbSetAside,
  sdvosbSoleSource,
  hubzoneSetAside,
  hubzoneSoleSource,
  wosbSetAside,
  edwosbSetAside,
  edwosbSoleSource,
  indianEconomicEnterprise,
];

export function getSetAside(slug: string): SetAside | undefined {
  return setAsides.find((s) => s.slug === slug);
}

export function getAllSetAsideSlugs(): string[] {
  return setAsides.map((s) => s.slug);
}
