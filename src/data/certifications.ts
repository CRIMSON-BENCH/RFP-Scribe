export interface Certification {
  slug: string;
  name: string;
  abbreviation: string;
  title: string;
  metaDescription: string;
  description: string;
  eligibility: string[];
  benefits: string[];
  howToApply: string[];
  renewalPeriod: string;
  managingAgency: string;
  relatedSetAsides: string[];
  tips: string[];
}

const eightA: Certification = {
  slug: "8a-business-development-program",
  name: "8(a) Business Development Program",
  abbreviation: "8(a)",
  title: "8(a) Business Development Program | RFPScribe Guide",
  metaDescription:
    "Learn how the SBA 8(a) Business Development Program helps small disadvantaged businesses win federal contracts. RFPScribe guides you through eligibility and application.",
  description:
    "The 8(a) Business Development Program is a nine-year business development program created by the Small Business Administration (SBA) to help small, disadvantaged businesses compete in the federal marketplace. Participants can receive sole-source contracts up to $4.5 million for goods and services and $7.5 million for manufacturing. The program also provides mentoring, procurement assistance, business counseling, training, financial assistance, surety bonding, and other management and technical guidance.",
  eligibility: [
    "Must be a small business as defined by SBA size standards for its primary NAICS code",
    "Must be unconditionally owned and controlled by one or more socially and economically disadvantaged individuals who are U.S. citizens",
    "The individual's adjusted gross income must not exceed $350,000 averaged over three years",
    "The individual's total assets must not exceed $750,000, excluding the value of the business and primary residence",
    "The business must demonstrate potential for success with at least two years of operation",
    "The owner must show good character and must not have been debarred or suspended from federal contracting",
    "The business must have a net worth of less than $750,000 at the time of application",
  ],
  benefits: [
    "Access to sole-source federal contracts up to $4.5M for services and $7.5M for manufacturing",
    "Competitive advantage through set-aside contract opportunities reserved exclusively for 8(a) firms",
    "Mentorship and business development assistance from the SBA",
    "Joint venture opportunities with established firms through the mentor-protege program",
    "Access to surplus government property and supplies",
    "SBA-backed bonding assistance for construction and service contracts",
    "Reduced fees for SBA-guaranteed loans",
    "Executive development and training workshops",
    "Specialized business training, counseling, and marketing assistance",
  ],
  howToApply: [
    "Register your business in SAM.gov and obtain a Unique Entity ID (UEI)",
    "Complete your SBA business profile at certify.sba.gov",
    "Gather required documentation including tax returns, financial statements, resumes, and business plans",
    "Submit the online application through the SBA's certify.sba.gov portal",
    "Provide proof of social disadvantage through a personal narrative statement describing specific instances of discrimination",
    "Demonstrate economic disadvantage through personal financial statements and tax records",
    "Wait for SBA review, which typically takes 90 days from receipt of a complete application",
    "Respond promptly to any SBA requests for additional information or clarification",
  ],
  renewalPeriod:
    "The program lasts nine years total. Participants undergo an annual review during the first four years (developmental stage) and annually during the last five years (transitional stage). No renewal is available after the nine-year term expires.",
  managingAgency: "U.S. Small Business Administration (SBA)",
  relatedSetAsides: [
    "8(a) Sole Source",
    "8(a) Competitive",
    "8(a) Joint Venture",
    "Small Disadvantaged Business (SDB) set-asides",
  ],
  tips: [
    "Start preparing your personal narrative statement early -- it is the most scrutinized part of the application and must detail specific discriminatory experiences",
    "Build a two-year track record of revenue and contracts before applying to strengthen your potential for success case",
    "Develop relationships with SBA district office counselors who can guide you through the application process",
    "Attend Procurement Technical Assistance Center (PTAC) workshops to understand the federal contracting landscape before entering the program",
    "Once approved, immediately register in the Dynamic Small Business Search (DSBS) and actively market to contracting officers",
    "Take full advantage of the mentoring and training resources offered in the developmental stage",
  ],
};

const sdvosb: Certification = {
  slug: "service-disabled-veteran-owned-small-business",
  name: "Service-Disabled Veteran-Owned Small Business",
  abbreviation: "SDVOSB",
  title:
    "Service-Disabled Veteran-Owned Small Business (SDVOSB) | RFPScribe Guide",
  metaDescription:
    "Complete guide to SDVOSB certification for government contracting. RFPScribe explains eligibility, benefits, and how to win set-aside federal contracts.",
  description:
    "The Service-Disabled Veteran-Owned Small Business (SDVOSB) program provides contracting advantages to small businesses owned and controlled by service-disabled veterans. The federal government has a statutory goal of awarding at least 3% of all federal contracting dollars to SDVOSBs each year. Since January 2023, the SBA manages the SDVOSB certification through the Veteran Small Business Certification (VetCert) program, replacing the previous VA verification process.",
  eligibility: [
    "The business must be a small business according to SBA size standards for its primary NAICS code",
    "At least 51% of the business must be unconditionally and directly owned by one or more service-disabled veterans",
    "The management and daily business operations must be controlled by one or more service-disabled veterans",
    "The service-disabled veteran must have a service-connected disability as determined by the Department of Veterans Affairs or Department of Defense",
    "The service-disabled veteran owner must hold the highest officer position in the company",
    "The business must be organized as a for-profit entity and operate in the United States",
  ],
  benefits: [
    "Access to SDVOSB sole-source contracts up to $4.5M for services and $7.5M for manufacturing",
    "Eligibility for SDVOSB set-aside competitions with reduced competition",
    "The federal government's 3% SDVOSB contracting goal creates strong procurement demand",
    "Price evaluation preference of up to 10% in full and open competitions",
    "Can be combined with other socioeconomic certifications like 8(a) and HUBZone for maximum advantage",
    "Access to VA-specific contracting opportunities under the Veterans First Contracting Program",
    "Enhanced credibility and marketability when pursuing subcontracting opportunities with large prime contractors",
  ],
  howToApply: [
    "Obtain your service-connected disability rating from the Department of Veterans Affairs",
    "Register your business in SAM.gov with an active Unique Entity ID (UEI)",
    "Create an account on the SBA's VetCert portal at veterans.certify.sba.gov",
    "Complete the online application form with business ownership and control information",
    "Upload required documents including DD-214, VA disability rating letter, business formation documents, and financial records",
    "Submit the application and monitor your email for any SBA follow-up requests",
    "SBA review typically takes 90 days or fewer from receipt of a complete application",
  ],
  renewalPeriod:
    "SDVOSB certification must be recertified every three years. Businesses must also recertify upon any change in ownership or control. Annual self-representations in SAM.gov are also required.",
  managingAgency:
    "U.S. Small Business Administration (SBA) through the Veteran Small Business Certification (VetCert) program",
  relatedSetAsides: [
    "SDVOSB Sole Source",
    "SDVOSB Set-Aside",
    "VA Veterans First Contracting Program",
    "SDVOSB Joint Venture",
  ],
  tips: [
    "Ensure your VA disability rating letter is current and clearly documents your service-connected disability percentage",
    "Structure your business so the service-disabled veteran owner holds the highest officer position and can demonstrate day-to-day management control",
    "If the veteran has a permanent and total disability rating, a spouse or permanent caregiver may control daily operations",
    "Register in the VA's VetBiz database as well as SAM.gov to maximize visibility to contracting officers",
    "Build relationships with VA contracting officers and attend VA industry days and forecast events",
    "Consider pursuing Department of Defense contracts, which have aggressive SDVOSB subcontracting goals for large prime contractors",
  ],
};

const vosb: Certification = {
  slug: "veteran-owned-small-business",
  name: "Veteran-Owned Small Business",
  abbreviation: "VOSB",
  title: "Veteran-Owned Small Business (VOSB) | RFPScribe Guide",
  metaDescription:
    "Understand VOSB certification for federal contracting. RFPScribe walks you through eligibility, the VetCert process, and how to leverage veteran-owned status.",
  description:
    "The Veteran-Owned Small Business (VOSB) certification recognizes small businesses that are owned and controlled by veterans. While the VOSB designation does not carry the same mandatory set-aside authority as SDVOSB, it provides significant advantages in federal contracting, particularly with the Department of Veterans Affairs under the Veterans First Contracting Program. The SBA manages VOSB certification through the VetCert program, providing a unified verification process.",
  eligibility: [
    "The business must meet SBA small business size standards for its primary NAICS code",
    "At least 51% of the business must be unconditionally and directly owned by one or more veterans",
    "The management and daily operations must be controlled by one or more veterans",
    "The veteran owner must hold the highest officer position in the company",
    "The veteran must have been honorably discharged from the U.S. Armed Forces (Army, Navy, Air Force, Marines, Coast Guard, Space Force, or reserves)",
    "The business must be a for-profit entity operating in the United States or its territories",
  ],
  benefits: [
    "Eligibility for VA Veterans First Contracting Program set-asides and sole-source awards",
    "Enhanced visibility in SAM.gov and the Dynamic Small Business Search as a verified VOSB",
    "Credibility advantage when responding to solicitations that include veteran-owned subcontracting goals",
    "Access to SBA training, counseling, and mentoring resources for veteran entrepreneurs",
    "Some state and local governments offer additional preferences and set-asides for certified VOSBs",
    "Many large prime contractors actively seek VOSB subcontractors to meet their own subcontracting plan goals",
  ],
  howToApply: [
    "Confirm honorable discharge status with your DD-214 or equivalent separation documentation",
    "Register your business in SAM.gov with a Unique Entity ID (UEI)",
    "Visit the SBA VetCert portal at veterans.certify.sba.gov and create an account",
    "Complete the online application and provide documentation of veteran status and business ownership",
    "Upload DD-214, business formation documents, operating agreements, and evidence of control",
    "Submit the application and await SBA review, typically completed within 90 days",
    "Respond to any SBA inquiries or requests for additional documentation promptly",
  ],
  renewalPeriod:
    "VOSB certification must be renewed every three years through the VetCert program. Annual recertification of small business status in SAM.gov is also required. Any ownership or control changes must be reported immediately.",
  managingAgency:
    "U.S. Small Business Administration (SBA) through the Veteran Small Business Certification (VetCert) program",
  relatedSetAsides: [
    "VA Veterans First Contracting Program",
    "VOSB Set-Aside (VA-specific)",
    "VOSB Sole Source (VA-specific)",
  ],
  tips: [
    "Even without government-wide set-asides, VOSB certification is valuable for VA contract opportunities under Veterans First",
    "Consider whether you may qualify for SDVOSB certification, which provides broader set-aside authority across all federal agencies",
    "Include your VOSB certification prominently in capability statements and marketing materials",
    "Attend VA Vendor Outreach Sessions and National Veterans Small Business Engagement events",
    "Partner with prime contractors who need veteran-owned subcontractors to satisfy their subcontracting plans",
    "Keep your DD-214 and business documents organized and readily accessible for any SBA inquiries during the review",
  ],
};

const hubzone: Certification = {
  slug: "hubzone",
  name: "Historically Underutilized Business Zone",
  abbreviation: "HUBZone",
  title: "HUBZone Certification | RFPScribe Guide",
  metaDescription:
    "Master HUBZone certification for federal contracting. RFPScribe covers eligibility, the application process, and strategies to win HUBZone set-aside contracts.",
  description:
    "The Historically Underutilized Business Zone (HUBZone) program helps small businesses in urban and rural communities gain preferential access to federal procurement opportunities. The program's goal is to stimulate economic development and create jobs in distressed areas. The federal government has a statutory goal of awarding at least 3% of all federal prime contract dollars to HUBZone-certified small businesses. HUBZone firms receive a 10% price evaluation preference in full and open contract competitions.",
  eligibility: [
    "The business must be a small business by SBA size standards for its primary NAICS code",
    "The business must be owned and controlled at least 51% by U.S. citizens, a Community Development Corporation, an agricultural cooperative, an Indian tribe, or a Native Hawaiian organization",
    "The principal office of the business must be located in a designated HUBZone area",
    "At least 35% of the business's employees must reside in a HUBZone area",
    "The business must not have been debarred or suspended from federal contracting",
    "Use the SBA HUBZone map at maps.certify.sba.gov to verify your address qualifies as a HUBZone",
  ],
  benefits: [
    "Access to HUBZone sole-source contracts up to $4.5M for services and $7.5M for manufacturing",
    "10% price evaluation preference in full and open contract competitions",
    "Eligibility for HUBZone set-aside competitions with reduced competition",
    "The federal government's 3% HUBZone contracting goal creates dedicated procurement opportunities",
    "Can be combined with other certifications like 8(a) and SDVOSB for compounded advantages",
    "Qualification for subcontracting opportunities with large prime contractors meeting HUBZone subcontracting goals",
    "Helps businesses located in economically distressed areas access the federal market",
  ],
  howToApply: [
    "Verify your principal office location and employee residences fall within designated HUBZone areas using the SBA HUBZone map",
    "Register your business in SAM.gov and obtain a Unique Entity ID (UEI)",
    "Create an account on certify.sba.gov and begin the HUBZone application",
    "Provide documentation of business ownership including articles of incorporation, operating agreements, and stock certificates",
    "Submit payroll records, employee addresses, and lease or deed for your principal office to prove HUBZone compliance",
    "Upload tax returns, proof of U.S. citizenship for owners, and a list of all employees with their home addresses",
    "Submit the application and await SBA review, which typically takes 90 days or fewer",
    "Be prepared for a potential site visit by SBA representatives to verify your principal office location",
  ],
  renewalPeriod:
    "HUBZone certification must be recertified every three years. The SBA may also conduct program examinations at any time. Businesses must update their information in the SBA's HUBZone system whenever there are material changes in employee counts or office location.",
  managingAgency: "U.S. Small Business Administration (SBA)",
  relatedSetAsides: [
    "HUBZone Sole Source",
    "HUBZone Set-Aside",
    "HUBZone Price Evaluation Preference",
    "HUBZone Joint Venture",
  ],
  tips: [
    "Verify your HUBZone status before applying -- use the SBA's online HUBZone map tool to confirm your office and employee addresses qualify",
    "Maintain detailed employee address records and update them regularly to ensure the 35% residency requirement is always met",
    "If you relocate your principal office, verify the new location is still in a HUBZone before moving",
    "HUBZone boundaries are redesigned periodically based on census data -- monitor changes that could affect your eligibility",
    "Consider hiring employees from HUBZone areas to maintain the 35% threshold as your workforce grows",
    "Combine HUBZone with 8(a) certification for maximum competitive advantage in set-aside procurements",
  ],
};

const wosb: Certification = {
  slug: "women-owned-small-business",
  name: "Women-Owned Small Business",
  abbreviation: "WOSB",
  title: "Women-Owned Small Business (WOSB) | RFPScribe Guide",
  metaDescription:
    "Navigate WOSB certification for federal contracts. RFPScribe explains eligibility requirements, application steps, and how to access women-owned set-asides.",
  description:
    "The Women-Owned Small Business (WOSB) Federal Contracting Program provides greater access to federal contracting opportunities for women-owned small businesses. The program authorizes contracting officers to set aside certain federal contracts for eligible WOSBs in industries where women-owned businesses are underrepresented. The federal government has a statutory goal of awarding at least 5% of all federal contracting dollars to WOSBs. Since 2020, the SBA certifies WOSBs through certify.sba.gov, replacing the previous self-certification process.",
  eligibility: [
    "The business must be a small business under SBA size standards for its primary NAICS code",
    "At least 51% of the business must be unconditionally and directly owned by one or more women who are U.S. citizens",
    "The management and daily operations must be controlled by one or more women who own the business",
    "Women must hold the highest officer positions and make long-term strategic decisions for the business",
    "Women owners must work full-time during normal business hours and devote full-time to the business",
    "The business must be organized as a for-profit entity operating in the United States",
  ],
  benefits: [
    "Access to WOSB set-aside contracts in industries where women-owned businesses are underrepresented",
    "Access to WOSB sole-source contracts up to $4.5M for services and $7.5M for manufacturing",
    "The federal government's 5% WOSB contracting goal is the highest of all socioeconomic categories",
    "Enhanced visibility and credibility in the federal marketplace as a certified WOSB",
    "Can be combined with other certifications such as 8(a), HUBZone, and SDVOSB",
    "Many large prime contractors seek WOSB subcontractors to meet their subcontracting plan goals",
    "Access to SBA resources, training, and mentoring programs specifically for women entrepreneurs",
  ],
  howToApply: [
    "Register your business in SAM.gov and obtain a Unique Entity ID (UEI)",
    "Visit certify.sba.gov and create an account for the WOSB certification application",
    "Complete the online application with information about business ownership and control",
    "Upload documents proving women's ownership including articles of incorporation, operating agreements, stock certificates, and bylaws",
    "Provide personal financial documents including tax returns and proof of U.S. citizenship for women owners",
    "Submit evidence of women's control and management of the business including resumes and organizational charts",
    "SBA review typically takes 90 days from submission of a complete application",
    "Alternatively, obtain WOSB certification from an SBA-approved third-party certifier",
  ],
  renewalPeriod:
    "WOSB certification must be recertified every three years through certify.sba.gov. Businesses must also make annual representations of their WOSB status in SAM.gov. Any changes in ownership or control must be reported to the SBA immediately.",
  managingAgency: "U.S. Small Business Administration (SBA)",
  relatedSetAsides: [
    "WOSB Set-Aside",
    "WOSB Sole Source",
    "EDWOSB Set-Aside",
    "EDWOSB Sole Source",
  ],
  tips: [
    "Check the NAICS codes designated for WOSB set-asides -- not all industries are eligible for WOSB set-aside contracts",
    "Consider whether you also qualify for EDWOSB status, which opens additional set-aside opportunities in more NAICS codes",
    "Ensure that women owners are documented as holding the highest officer positions with authority over long-term decision-making",
    "Keep business governance documents current and consistent with ownership and control requirements",
    "Attend SBA Women's Business Center events and workshops for networking and procurement training",
    "Actively market to agencies with strong WOSB contracting track records such as HHS, DOD, and GSA",
  ],
};

const edwosb: Certification = {
  slug: "economically-disadvantaged-women-owned-small-business",
  name: "Economically Disadvantaged Women-Owned Small Business",
  abbreviation: "EDWOSB",
  title:
    "Economically Disadvantaged Women-Owned Small Business (EDWOSB) | RFPScribe Guide",
  metaDescription:
    "Get your EDWOSB certification for federal contracting with RFPScribe's complete guide. Learn eligibility, economic thresholds, and how to win EDWOSB set-asides.",
  description:
    "The Economically Disadvantaged Women-Owned Small Business (EDWOSB) program is a subset of the WOSB program that provides additional contracting opportunities for women-owned businesses where the women owners are also economically disadvantaged. EDWOSB-certified firms can compete for set-aside contracts in an expanded list of NAICS codes beyond what is available to WOSB-only firms. This program targets women entrepreneurs who face both gender-based barriers and economic barriers to accessing federal contracts.",
  eligibility: [
    "Must meet all WOSB eligibility requirements including 51% ownership and control by women who are U.S. citizens",
    "The women owners must demonstrate economic disadvantage with an adjusted gross income averaging no more than $350,000 over three years",
    "The women owners' personal net worth must not exceed $750,000, excluding ownership in the business and primary residence",
    "The fair market value of all assets of each woman owner must not exceed $6 million",
    "The business must be small under SBA size standards for its primary NAICS code",
    "The business must operate primarily in the United States as a for-profit entity",
  ],
  benefits: [
    "Access to EDWOSB set-aside contracts in a broader range of NAICS codes than standard WOSB set-asides",
    "Eligibility for EDWOSB sole-source contracts up to $4.5M for services and $7.5M for manufacturing",
    "EDWOSB firms also qualify for all standard WOSB set-aside and sole-source opportunities",
    "Greater competitive advantage due to a smaller pool of certified EDWOSB firms",
    "Can be combined with 8(a), HUBZone, and other certifications for compounded advantages",
    "Access to SBA resources specifically designed for economically disadvantaged women business owners",
    "Strong demand from federal agencies seeking to meet WOSB and EDWOSB contracting goals",
  ],
  howToApply: [
    "Meet all WOSB certification requirements and follow the same application process at certify.sba.gov",
    "Provide additional documentation demonstrating economic disadvantage of the women owners",
    "Submit personal financial statements showing net worth does not exceed $750,000 (excluding business and primary residence)",
    "Provide three years of personal tax returns demonstrating adjusted gross income averaging $350,000 or less",
    "Upload asset documentation to prove the fair market value of all assets does not exceed $6 million",
    "Complete the EDWOSB-specific sections of the application on certify.sba.gov",
    "SBA review typically takes 90 days from receipt of a complete application",
  ],
  renewalPeriod:
    "EDWOSB certification must be recertified every three years. Economic disadvantage must be demonstrated at each recertification. Annual SAM.gov representations and prompt reporting of ownership or financial changes are also required.",
  managingAgency: "U.S. Small Business Administration (SBA)",
  relatedSetAsides: [
    "EDWOSB Set-Aside",
    "EDWOSB Sole Source",
    "WOSB Set-Aside",
    "WOSB Sole Source",
  ],
  tips: [
    "EDWOSB covers more NAICS codes than WOSB alone -- review the full list of eligible NAICS codes on the SBA website",
    "Keep meticulous financial records to demonstrate ongoing economic disadvantage at recertification",
    "Plan personal finances carefully to remain within the $350,000 income and $750,000 net worth thresholds",
    "If you grow past the economic thresholds, you may still qualify as a WOSB even if you lose EDWOSB status",
    "Leverage the smaller EDWOSB competitive pool by actively pursuing sole-source opportunities",
    "Network with other EDWOSB firms for teaming and joint venture opportunities on larger contracts",
  ],
};

const mentorProtege: Certification = {
  slug: "mentor-protege-program",
  name: "Mentor-Protege Program",
  abbreviation: "MPP",
  title: "SBA Mentor-Protege Program | RFPScribe Guide",
  metaDescription:
    "Understand the SBA Mentor-Protege Program for small businesses. RFPScribe explains how to form joint ventures, find mentors, and win larger government contracts.",
  description:
    "The SBA All Small Mentor-Protege Program allows small businesses to form joint ventures with larger, more experienced firms to compete for government contracts that the small business could not perform independently. The mentor provides technical, management, financial, or other business development assistance to the protege firm. Joint ventures formed under this program can combine the mentor's experience and resources with the protege's small business status, allowing the team to bid on contracts while the protege retains its small business size status for the joint venture.",
  eligibility: [
    "The protege must be a certified small business and may hold any socioeconomic certification (8(a), SDVOSB, WOSB, HUBZone, etc.)",
    "The protege must not have received an SBA mentor-protege agreement with two other firms that are not 8(a) participants",
    "The mentor must be a for-profit business and may be of any size, including large businesses",
    "The mentor must demonstrate a commitment and ability to provide meaningful developmental assistance",
    "The mentor-protege relationship must not result in the mentor gaining undue control over the protege",
    "The protege must be in good standing with the SBA and not be suspended or debarred",
    "Both parties must enter into a written mentor-protege agreement with specific developmental goals and milestones",
  ],
  benefits: [
    "Protege firms can form joint ventures with mentors and still qualify as small for set-aside contracts",
    "Access to the mentor's technical expertise, past performance, and contract management capabilities",
    "Ability to compete for and win larger contracts that the protege could not perform alone",
    "The mentor provides business development, financial, and technical assistance at no cost to the protege",
    "Joint ventures benefit from the mentor's bonding capacity, facilities, and equipment",
    "The protege gains real-world contract performance experience and builds its own past performance record",
    "Multiple mentor-protege relationships are allowed, expanding teaming options",
  ],
  howToApply: [
    "Identify a potential mentor firm that has relevant experience and a genuine interest in your business development",
    "Negotiate and draft a comprehensive mentor-protege agreement outlining specific developmental goals, assistance to be provided, and duration",
    "Register both firms in SAM.gov and ensure the protege's small business certifications are current",
    "Submit the mentor-protege agreement to the SBA for review and approval through certify.sba.gov",
    "Include a detailed business development plan showing how the mentor will build the protege's capacity",
    "Provide documentation of both firms' capabilities, financial standing, and relevant past performance",
    "Upon SBA approval, form a joint venture entity with a written joint venture agreement for pursuing contracts",
  ],
  renewalPeriod:
    "Mentor-protege agreements are approved for an initial period and can last up to six years. Annual reviews are conducted by the SBA to assess whether developmental milestones are being met. Extensions may be granted based on demonstrated progress.",
  managingAgency: "U.S. Small Business Administration (SBA)",
  relatedSetAsides: [
    "8(a) Joint Venture",
    "SDVOSB Joint Venture",
    "WOSB Joint Venture",
    "HUBZone Joint Venture",
    "Small Business Joint Venture",
  ],
  tips: [
    "Choose a mentor whose expertise genuinely complements your weaknesses and whose work aligns with the contracts you want to pursue",
    "Draft a detailed mentor-protege agreement with measurable milestones so the SBA can see concrete developmental outcomes",
    "Ensure the joint venture agreement gives the protege meaningful work and management responsibilities, not just a figurehead role",
    "Use the joint venture to build your past performance record -- make sure contract performance is documented under your firm's name",
    "Attend SBA matchmaking events and industry days to find potential mentors who are actively looking for protege partners",
    "Be aware that the SBA scrutinizes mentor-protege relationships closely to prevent affiliation and pass-through arrangements",
  ],
};

const sdb: Certification = {
  slug: "small-disadvantaged-business",
  name: "Small Disadvantaged Business",
  abbreviation: "SDB",
  title: "Small Disadvantaged Business (SDB) | RFPScribe Guide",
  metaDescription:
    "Learn about Small Disadvantaged Business status for federal contracting. RFPScribe explains the SDB price evaluation adjustment and how it helps win contracts.",
  description:
    "Small Disadvantaged Business (SDB) status is a designation for small businesses that are at least 51% owned and controlled by one or more individuals who are socially and economically disadvantaged. SDB status is distinct from the 8(a) program -- a business can self-certify as an SDB without being enrolled in the 8(a) program. SDB-certified firms benefit from a price evaluation adjustment of up to 10% when bidding on federal contracts in certain industries. The SDB designation supports the federal government's goal of awarding at least 5% of federal contracting dollars to disadvantaged businesses.",
  eligibility: [
    "The business must be small under SBA size standards for its primary NAICS code",
    "At least 51% of the business must be owned and controlled by one or more socially and economically disadvantaged individuals",
    "Socially disadvantaged individuals include those subjected to racial or ethnic prejudice or cultural bias -- certain groups are presumed disadvantaged including Black Americans, Hispanic Americans, Native Americans, Asian Pacific Americans, and Subcontinent Asian Americans",
    "Individuals not in a presumed group may establish social disadvantage through a preponderance of evidence",
    "The disadvantaged owner's personal net worth must not exceed $750,000, excluding the business and primary residence",
    "The owner must be a U.S. citizen and demonstrate good character",
  ],
  benefits: [
    "Price evaluation adjustment of up to 10% in full and open competitions in authorized industries",
    "Qualification for SDB set-aside contracts",
    "Enhanced visibility in SAM.gov as an SDB for contracting officers searching for disadvantaged firms",
    "Contributes to satisfying prime contractors' SDB subcontracting goals",
    "Can be combined with other certifications like SDVOSB, WOSB, and HUBZone",
    "No program term limit unlike the 8(a) program's nine-year cap",
    "SDB status is a stepping stone or alternative to the 8(a) program for firms that want certification without the full program commitment",
  ],
  howToApply: [
    "Register your business in SAM.gov and ensure your Unique Entity ID (UEI) is active",
    "Apply for SDB certification through the SBA's certify.sba.gov portal",
    "Provide documentation of social disadvantage including a personal narrative or evidence of membership in a presumed disadvantaged group",
    "Submit financial documentation demonstrating economic disadvantage including personal financial statements and tax returns",
    "Upload business ownership documents including articles of incorporation, operating agreements, and stock ledgers",
    "Submit the application and await SBA review, typically completed within 90 days",
    "Once approved, update your SAM.gov profile to reflect your SDB certification",
  ],
  renewalPeriod:
    "SDB certification must be recertified every three years through the SBA. Annual self-certification in SAM.gov is required. Businesses must report any changes in ownership, control, or economic status to the SBA promptly.",
  managingAgency: "U.S. Small Business Administration (SBA)",
  relatedSetAsides: [
    "SDB Set-Aside",
    "SDB Price Evaluation Adjustment",
    "8(a) Competitive (for firms also in 8(a))",
    "Small Business Set-Aside",
  ],
  tips: [
    "SDB certification is separate from 8(a) -- you can hold SDB status without the time-limited 8(a) program commitment",
    "The 10% price evaluation adjustment can make the difference in close competitive procurements",
    "If you belong to a presumed disadvantaged group, the social disadvantage portion of the application is straightforward",
    "Maintain financial records that clearly demonstrate ongoing economic disadvantage for recertification",
    "Market your SDB status to prime contractors who need to meet SDB subcontracting plan goals",
    "Consider applying for 8(a) if you want access to sole-source contracts in addition to the SDB price evaluation preference",
  ],
};

const abilityOne: Certification = {
  slug: "abilityone",
  name: "AbilityOne Program",
  abbreviation: "AbilityOne",
  title: "AbilityOne Program | RFPScribe Guide",
  metaDescription:
    "Explore the AbilityOne Program for employing people who are blind or have significant disabilities. RFPScribe covers eligibility, the procurement list, and contracting.",
  description:
    "The AbilityOne Program is one of the largest sources of employment for people who are blind or have significant disabilities in the United States. Under the Javits-Wagner-O'Day (JWOD) Act, the program requires federal agencies to purchase specified products and services from participating nonprofit agencies. The U.S. AbilityOne Commission maintains a Procurement List of products and services that federal agencies are required to purchase from AbilityOne-participating nonprofits. These mandatory-source contracts provide stable, long-term employment for individuals with disabilities.",
  eligibility: [
    "The organization must be a qualified nonprofit agency (NPA) organized under the laws of the United States or any state",
    "The NPA must operate in the interest of people who are blind or have significant disabilities",
    "At least 75% of direct labor hours for products and services must be performed by individuals who are blind or have significant disabilities",
    "The NPA must comply with applicable occupational health and safety standards",
    "The NPA must maintain records demonstrating the ratio of disabled to non-disabled workers",
    "Products or services must be added to the AbilityOne Procurement List before mandatory-source purchasing applies",
    "The NPA must be authorized by one of two central nonprofit agencies: National Industries for the Blind (NIB) or SourceAmerica",
  ],
  benefits: [
    "Mandatory-source procurement status means federal agencies must purchase Procurement List items from AbilityOne NPAs before seeking other sources",
    "Long-term, stable government contracts provide predictable revenue and employment",
    "Contracts are not subject to competitive bidding once a product or service is on the Procurement List",
    "The program provides a meaningful mission of creating employment for people with disabilities",
    "Access to a wide range of product and service categories including janitorial, food service, manufacturing, and IT services",
    "Support and technical assistance from NIB or SourceAmerica in developing proposals and managing contracts",
    "Federal agencies receive credit toward their socioeconomic contracting goals when purchasing from AbilityOne NPAs",
  ],
  howToApply: [
    "Establish a nonprofit organization that serves people who are blind or have significant disabilities",
    "Contact National Industries for the Blind (NIB) if your organization primarily serves people who are blind, or SourceAmerica for other significant disabilities",
    "Work with NIB or SourceAmerica to identify products or services suitable for addition to the Procurement List",
    "Develop a proposal demonstrating your NPA's capability to provide the product or service with at least 75% direct labor from individuals with qualifying disabilities",
    "Submit the proposal through NIB or SourceAmerica, which will evaluate it and forward qualifying proposals to the U.S. AbilityOne Commission",
    "The Commission reviews the proposal and, if approved, adds the product or service to the Procurement List with a fair market price",
    "Once on the Procurement List, register in SAM.gov and coordinate with federal contracting officers for order fulfillment",
  ],
  renewalPeriod:
    "AbilityOne participation is ongoing as long as the NPA maintains compliance with program requirements. The U.S. AbilityOne Commission conducts periodic compliance reviews. The 75% direct labor ratio must be maintained continuously. Pricing is reviewed and adjusted periodically.",
  managingAgency:
    "U.S. AbilityOne Commission (formerly the Committee for Purchase From People Who Are Blind or Severely Disabled)",
  relatedSetAsides: [
    "AbilityOne Mandatory Source",
    "JWOD Act Procurement List",
    "AbilityOne Base Supply Center",
  ],
  tips: [
    "AbilityOne is fundamentally different from other small business certifications -- it is a mandatory-source program for qualified nonprofits, not a small business set-aside",
    "Partner with NIB or SourceAmerica early in the process, as they provide critical technical assistance and serve as the gateway to the Commission",
    "Focus on building robust quality control and contract management systems, as maintaining high service standards is essential for retaining Procurement List contracts",
    "Invest in training and support infrastructure for employees with disabilities to ensure the 75% direct labor ratio is sustainable",
    "Explore the full range of product and service categories available -- AbilityOne covers everything from office supplies to complex IT services",
    "Maintain meticulous payroll and labor tracking records to demonstrate compliance during Commission audits",
  ],
};

const indianOwned: Certification = {
  slug: "indian-owned-business",
  name: "Indian-Owned Business",
  abbreviation: "IOB",
  title: "Indian-Owned Business Certification | RFPScribe Guide",
  metaDescription:
    "Learn about Indian-Owned Business preferences in federal contracting. RFPScribe covers Buy Indian Act procurement, tribal enterprise advantages, and eligibility.",
  description:
    "Indian-Owned Businesses receive special procurement preferences under the Buy Indian Act, which authorizes the Department of the Interior (Bureau of Indian Affairs) and the Indian Health Service (IHS) to give preference to Indian-owned and controlled businesses when purchasing products and services. This preference is a powerful contracting tool that allows qualifying businesses to receive set-aside and sole-source contracts from these agencies. Indian Economic Enterprises and Indian Small Business Economic Enterprises can access these preferences, which are designed to promote economic development in Indian Country.",
  eligibility: [
    "The business must be an Indian Economic Enterprise, meaning it is at least 51% owned by one or more Indians or Indian tribes",
    "An Indian is defined as a member of a federally recognized Indian tribe or an individual who is an Alaska Native",
    "Indian tribes, bands, nations, or other organized groups recognized by the federal government qualify as Indian owners",
    "The business must be organized for profit and performing a useful business function",
    "The Indian owners must control the management and daily operations of the business",
    "For Indian Small Business Economic Enterprise status, the business must also meet SBA small business size standards",
    "The business must be registered in SAM.gov and self-represent as an Indian-owned entity",
  ],
  benefits: [
    "Preference in contracting from the Bureau of Indian Affairs (BIA) and Indian Health Service (IHS) under the Buy Indian Act",
    "Access to sole-source contracts from BIA and IHS without dollar thresholds in many cases",
    "Set-aside competitions restricted to Indian Economic Enterprises, significantly reducing competition",
    "Preferential treatment in subcontracting opportunities under BIA and IHS prime contracts",
    "Some additional state and tribal government contracting preferences for Indian-owned businesses",
    "Can be combined with SBA certifications like 8(a), SDVOSB, and HUBZone for additional federal contracting advantages",
    "Tribal membership in certain groups provides presumptive social disadvantage for SDB and 8(a) eligibility",
  ],
  howToApply: [
    "Confirm enrollment or membership in a federally recognized Indian tribe or status as an Alaska Native",
    "Register your business in SAM.gov and self-certify as an Indian-owned business under the appropriate representations and certifications",
    "Obtain a tribal enrollment card or Certificate of Indian Blood (CIB) from the Bureau of Indian Affairs",
    "If owned by a tribal entity, provide documentation of the tribe's federal recognition and the business's organizational structure",
    "Contact the Bureau of Indian Affairs Office of Indian Economic Development for guidance on Buy Indian Act procurement opportunities",
    "Register with the IHS Office of Direct Service and Contracting Tribes if pursuing IHS contracts",
    "Consider applying for SBA certifications such as 8(a) or SDB to expand procurement opportunities beyond BIA and IHS",
  ],
  renewalPeriod:
    "Indian-owned business status is maintained through annual representations and certifications in SAM.gov. There is no separate certification expiration, but the business must continue to meet ownership and control requirements. BIA and IHS may verify Indian ownership at any time during contract performance.",
  managingAgency:
    "Department of the Interior, Bureau of Indian Affairs (BIA) and Department of Health and Human Services, Indian Health Service (IHS)",
  relatedSetAsides: [
    "Buy Indian Act Set-Aside",
    "Buy Indian Act Sole Source",
    "Indian Economic Enterprise preference",
    "Indian Small Business Economic Enterprise preference",
  ],
  tips: [
    "The Buy Indian Act provides some of the strongest procurement preferences in federal contracting -- pursue BIA and IHS contracts aggressively",
    "Ensure tribal enrollment documentation is current and readily available for contracting officer verification",
    "Build relationships with BIA and IHS contracting officers who regularly use Buy Indian Act authority",
    "Consider 8(a) certification in addition to Indian-owned status, as Native Americans are presumptively socially disadvantaged for 8(a) purposes",
    "Attend Bureau of Indian Affairs industry days and tribal procurement conferences to learn about upcoming opportunities",
    "If the business is tribally owned, explore whether it qualifies for the Indian Incentive Program, which provides subcontracting credits to prime contractors",
  ],
};

const nho: Certification = {
  slug: "native-hawaiian-organization",
  name: "Native Hawaiian Organization",
  abbreviation: "NHO",
  title: "Native Hawaiian Organization (NHO) | RFPScribe Guide",
  metaDescription:
    "Understand NHO-owned firm benefits in federal contracting. RFPScribe covers how Native Hawaiian Organizations access 8(a) sole-source contracts and SBA programs.",
  description:
    "Native Hawaiian Organizations (NHOs) are community-based organizations that serve the interests of Native Hawaiians, defined as descendants of the aboriginal people who occupied and exercised sovereignty in the Hawaiian Islands prior to 1778. NHO-owned firms receive special treatment in the SBA's 8(a) Business Development Program, including the ability to own multiple 8(a) firms and receive sole-source 8(a) contracts without the competitive thresholds that apply to individually owned 8(a) firms. This provides NHO-owned firms with significant advantages in federal procurement.",
  eligibility: [
    "The organization must meet the SBA definition of a Native Hawaiian Organization -- a community-based organization serving Native Hawaiians",
    "The NHO must have a primary mission of serving and benefiting Native Hawaiians and their communities",
    "The NHO must be controlled by Native Hawaiians, defined as descendants of the aboriginal people of Hawaii prior to 1778",
    "The business subsidiary seeking 8(a) status must be at least 51% owned by the NHO",
    "The NHO-owned firm must meet SBA small business size standards for its primary NAICS code",
    "The NHO must demonstrate that profits and benefits flow back to the Native Hawaiian community",
  ],
  benefits: [
    "NHO-owned firms can receive 8(a) sole-source contracts without the dollar thresholds that apply to other 8(a) firms",
    "An NHO can own multiple 8(a) firms in different NAICS codes simultaneously",
    "NHO-owned 8(a) firms receive the same benefits as individually owned 8(a) firms including mentoring, training, and procurement assistance",
    "No personal net worth or income requirements for the NHO entity itself",
    "Strong support from the SBA for NHO-owned 8(a) program participation",
    "Revenue from contracts flows back to benefit Native Hawaiian communities",
    "NHO-owned firms can form joint ventures and participate in the SBA Mentor-Protege Program",
  ],
  howToApply: [
    "Establish or verify the organization's status as a qualifying Native Hawaiian Organization with a mission of serving Native Hawaiians",
    "Create a for-profit subsidiary owned at least 51% by the NHO",
    "Apply for the 8(a) Business Development Program through certify.sba.gov for the subsidiary",
    "Provide documentation of the NHO's charter, bylaws, and mission demonstrating its community service purpose",
    "Submit evidence that the NHO is controlled by Native Hawaiians including board composition and governance documents",
    "Demonstrate that the subsidiary meets SBA small business size standards and can successfully perform contracts",
    "Work with the SBA's Office of Native American Affairs for guidance through the application process",
  ],
  renewalPeriod:
    "NHO-owned 8(a) firms participate in the standard nine-year 8(a) program with annual reviews. The NHO's qualifying status must be maintained throughout the program period. There is no separate NHO certification renewal, but ongoing compliance with 8(a) program requirements applies.",
  managingAgency:
    "U.S. Small Business Administration (SBA), Office of Native American Affairs",
  relatedSetAsides: [
    "8(a) Sole Source (NHO-owned)",
    "8(a) Competitive",
    "8(a) Joint Venture",
    "Small Business Set-Aside",
  ],
  tips: [
    "NHO-owned firms have a unique advantage in that sole-source 8(a) contracts are not subject to the standard dollar thresholds -- leverage this for large sole-source awards",
    "Establishing multiple 8(a) subsidiaries in different NAICS codes allows the NHO to pursue a broader range of contract opportunities",
    "Clearly document and demonstrate how contract revenue benefits the Native Hawaiian community, as the SBA scrutinizes this element",
    "Build relationships with SBA's Office of Native American Affairs for guidance and advocacy",
    "Partner with experienced government contractors through the Mentor-Protege Program to build capability in new contract areas",
    "Maintain detailed governance records showing Native Hawaiian control of the NHO and its subsidiaries",
  ],
};

const anc: Certification = {
  slug: "alaska-native-corporation",
  name: "Alaska Native Corporation",
  abbreviation: "ANC",
  title: "Alaska Native Corporation (ANC) | RFPScribe Guide",
  metaDescription:
    "Discover how ANC-owned firms access 8(a) sole-source contracts. RFPScribe details Alaska Native Corporation eligibility, benefits, and contracting strategies.",
  description:
    "Alaska Native Corporations (ANCs) are for-profit corporations established under the Alaska Native Claims Settlement Act (ANCSA) of 1971 to benefit Alaska Natives. ANC-owned subsidiaries receive special treatment in the SBA's 8(a) Business Development Program, including the ability to receive sole-source 8(a) contracts without competitive dollar thresholds and the ability for the parent ANC to own multiple 8(a) firms. ANCs have become significant participants in federal contracting, with ANC-owned 8(a) firms performing billions of dollars in federal contracts annually.",
  eligibility: [
    "The parent corporation must be an Alaska Native Corporation established under the Alaska Native Claims Settlement Act (ANCSA)",
    "The ANC must be recognized as a village corporation, regional corporation, or urban corporation under ANCSA",
    "The business subsidiary applying for 8(a) status must be at least 51% owned by the ANC",
    "The subsidiary must meet SBA small business size standards for its primary NAICS code",
    "The subsidiary must demonstrate potential for success and have a viable business plan",
    "The ANC must demonstrate that profits and dividends benefit Alaska Native shareholders and communities",
  ],
  benefits: [
    "ANC-owned 8(a) firms can receive sole-source contracts without the standard competitive dollar thresholds",
    "The parent ANC can own multiple 8(a) subsidiaries across different NAICS codes",
    "ANC-owned firms benefit from the same 8(a) program resources including mentoring, training, and SBA support",
    "No personal net worth or income limits apply to the ANC entity",
    "ANC-owned firms have performed some of the largest 8(a) sole-source contracts in federal history",
    "Revenue supports Alaska Native communities and shareholders through dividends, scholarships, and social programs",
    "Strong established track record of ANC firms in defense, IT, facilities management, and professional services",
  ],
  howToApply: [
    "Verify the parent organization's status as an ANCSA-established Alaska Native Corporation",
    "Create a for-profit subsidiary owned at least 51% by the ANC",
    "Apply for the 8(a) Business Development Program through certify.sba.gov for the subsidiary",
    "Provide ANCSA documentation, articles of incorporation, and evidence of ANC shareholder structure",
    "Submit a business plan demonstrating the subsidiary's potential for successful contract performance",
    "Provide evidence that the ANC distributes benefits to Alaska Native shareholders and communities",
    "Work with the SBA's Office of Native American Affairs for assistance throughout the application",
  ],
  renewalPeriod:
    "ANC-owned 8(a) subsidiaries participate in the nine-year 8(a) program with annual reviews. The ANC's ANCSA status does not expire. Ongoing compliance with 8(a) program requirements is monitored by the SBA. New subsidiaries can enter the 8(a) program independently.",
  managingAgency:
    "U.S. Small Business Administration (SBA), Office of Native American Affairs",
  relatedSetAsides: [
    "8(a) Sole Source (ANC-owned)",
    "8(a) Competitive",
    "8(a) Joint Venture",
    "Small Business Set-Aside",
  ],
  tips: [
    "ANC-owned 8(a) firms have received some of the largest sole-source contracts in federal procurement -- understand and leverage this unique authority",
    "Establish subsidiaries in high-demand NAICS codes such as IT services, facilities management, engineering, and professional services",
    "Build strong management teams with experienced government contract professionals to handle large contract awards",
    "Develop robust compliance and quality management systems to sustain contract performance and win recompete opportunities",
    "Document how profits benefit Alaska Native shareholders and communities -- this is both a requirement and a powerful part of your corporate narrative",
    "Use the Mentor-Protege Program to bring in experienced partners and build capability for complex contract requirements",
  ],
};

const gsaSchedule: Certification = {
  slug: "gsa-schedule",
  name: "GSA Schedule",
  abbreviation: "GSA MAS",
  title: "GSA Schedule (Multiple Award Schedule) | RFPScribe Guide",
  metaDescription:
    "Win a GSA Schedule contract with RFPScribe's complete guide. Learn about the Multiple Award Schedule, pricing strategies, and how to sell to federal agencies.",
  description:
    "The GSA Multiple Award Schedule (MAS), commonly known as a GSA Schedule, is a long-term governmentwide contract between a commercial supplier and the General Services Administration. GSA Schedules provide federal agencies with a simplified process for purchasing commercial products and services at pre-negotiated prices, terms, and conditions. Having a GSA Schedule allows businesses to sell directly to federal, state, and local government agencies through the GSA Advantage online marketplace. It is one of the most widely used federal procurement vehicles, with over $40 billion in annual sales.",
  eligibility: [
    "The business must have been in operation for at least two years (the 2-in-2 rule requires two years of corporate experience providing the offered products or services)",
    "The business must demonstrate adequate financial resources and a satisfactory record of performance",
    "The business must be registered in SAM.gov with an active Unique Entity ID (UEI)",
    "Products and services must be commercial items available in the commercial marketplace",
    "Pricing must be based on the company's Most Favored Customer pricing or established commercial pricing",
    "The business must have a satisfactory record of integrity and business ethics",
    "The business must have adequate accounting and financial management systems",
    "The business must carry required insurance and comply with applicable trade agreements",
  ],
  benefits: [
    "Direct access to over $40 billion annually in federal purchasing through a pre-approved contract vehicle",
    "Listing on GSA Advantage, the government's online shopping platform used by thousands of contracting officers",
    "Pre-negotiated pricing and terms eliminate the need for individual contract negotiations on each sale",
    "Federal agencies can make purchases up to the micro-purchase and simplified acquisition thresholds directly from GSA Schedule holders",
    "State and local governments can also purchase through GSA Schedules via cooperative purchasing programs",
    "GSA Schedule contracts can last up to 20 years with option periods, providing long-term market access",
    "Enhanced credibility -- holding a GSA Schedule signals to agencies that your pricing and terms have been vetted by GSA",
    "Access to GSA eBuy, where agencies post requirements and request quotes from Schedule holders",
  ],
  howToApply: [
    "Review the GSA MAS solicitation and identify the Large Category and Subcategory (SIN -- Special Item Number) that matches your products or services",
    "Register in SAM.gov and obtain a Unique Entity ID if you have not already",
    "Prepare your GSA offer package including commercial price lists, pricing narrative, past performance references, and financial statements",
    "Develop your pricing strategy by analyzing your commercial sales practices and establishing your Most Favored Customer pricing",
    "Complete the required representations and certifications, including the Standard Form 1449",
    "Submit your offer electronically through GSA's eOffer/eMod system",
    "Respond to GSA contracting officer questions and negotiate pricing during the evaluation period, which can take 6 to 12 months",
    "Once awarded, upload your approved products and pricing to GSA Advantage and begin marketing to federal buyers",
  ],
  renewalPeriod:
    "GSA Schedule contracts have a base period of 20 years under the current MAS consolidation. Contractors must submit annual price adjustments through eMod. The Industrial Funding Fee (IFF) of 0.75% on all GSA Schedule sales must be reported and paid quarterly. GSA may exercise options to extend the contract.",
  managingAgency: "General Services Administration (GSA)",
  relatedSetAsides: [
    "GSA Schedule Set-Aside (for small business, SDVOSB, WOSB, HUBZone, 8(a) under BPAs and task orders)",
    "GSA eBuy Task Orders",
    "Blanket Purchase Agreements (BPAs) under GSA Schedule",
    "GSA Reverse Auctions",
  ],
  tips: [
    "GSA Schedule negotiation focuses heavily on pricing -- ensure your Most Favored Customer pricing is well-documented and defensible",
    "The application process typically takes 6 to 12 months, so plan accordingly and respond to GSA requests promptly",
    "Once awarded, actively market your GSA Schedule to federal buyers -- simply having a Schedule does not guarantee sales",
    "Monitor GSA eBuy daily for requests for quotes (RFQs) in your SIN categories",
    "Keep your GSA Advantage listings current with accurate product descriptions, pricing, and images",
    "File contract modifications (eMods) promptly when adding products, updating pricing, or changing company information",
    "Consider hiring a GSA Schedule consultant for your first application to avoid common pitfalls and delays",
    "Track and report your GSA sales quarterly and pay the Industrial Funding Fee on time to maintain your contract in good standing",
  ],
};

const fedramp: Certification = {
  slug: "fedramp",
  name: "Federal Risk and Authorization Management Program",
  abbreviation: "FedRAMP",
  title: "FedRAMP Authorization | RFPScribe Guide",
  metaDescription:
    "Navigate FedRAMP authorization for cloud services with RFPScribe. Understand security levels, the authorization process, and how to sell cloud solutions to government.",
  description:
    "The Federal Risk and Authorization Management Program (FedRAMP) is a government-wide program that provides a standardized approach to security assessment, authorization, and continuous monitoring for cloud products and services. Federal agencies are required to use FedRAMP-authorized cloud services, making FedRAMP authorization essential for any cloud service provider (CSP) seeking to sell to the federal government. FedRAMP aligns with NIST SP 800-53 security controls and offers three authorization levels: Low, Moderate, and High, based on the sensitivity of the data processed.",
  eligibility: [
    "The organization must be a cloud service provider (CSP) offering cloud-based products or services (IaaS, PaaS, or SaaS)",
    "The cloud service offering (CSO) must be a functioning, fully operational system ready for assessment",
    "The CSP must engage a FedRAMP-recognized Third Party Assessment Organization (3PAO) for independent security assessment",
    "The CSO must implement NIST SP 800-53 security controls appropriate to the target impact level (Low, Moderate, or High)",
    "The CSP must have adequate resources and commitment to maintain continuous monitoring after authorization",
    "For the agency authorization path, the CSP must have a federal agency sponsor willing to issue an Authority to Operate (ATO)",
    "For the JAB (Joint Authorization Board) path, the CSP must be selected through the FedRAMP Connect prioritization process",
  ],
  benefits: [
    "Access to the federal cloud services market, which exceeds $10 billion annually and is growing rapidly",
    "FedRAMP authorization is a do-once, use-many-times framework -- one authorization can be reused by multiple agencies",
    "Listing on the FedRAMP Marketplace provides visibility to all federal agencies seeking authorized cloud solutions",
    "Competitive differentiation from non-authorized cloud providers in the federal market",
    "Demonstrates a strong security posture that also appeals to state, local, and commercial customers",
    "Reduces the time and cost of individual agency security reviews through the reciprocity framework",
    "Aligns with evolving federal cybersecurity mandates including the Cloud Smart strategy and Zero Trust architecture requirements",
  ],
  howToApply: [
    "Determine the appropriate FedRAMP impact level (Low, Moderate, or High) based on the data types your system will process",
    "Choose an authorization path: Agency Authorization (sponsored by a specific federal agency) or JAB Authorization (prioritized through FedRAMP Connect)",
    "Engage a FedRAMP-recognized Third Party Assessment Organization (3PAO) to conduct an independent security assessment",
    "Develop a System Security Plan (SSP) documenting all implemented security controls per NIST SP 800-53",
    "Implement all required security controls for your target impact level (125+ controls for Low, 325+ for Moderate, 421+ for High)",
    "Complete the 3PAO assessment, which results in a Security Assessment Report (SAR)",
    "Develop a Plan of Actions and Milestones (POA&M) addressing any identified weaknesses",
    "Submit the authorization package to the FedRAMP Program Management Office (PMO) for review",
    "Obtain an Authority to Operate (ATO) from the sponsoring agency or JAB",
    "Maintain authorization through continuous monitoring, monthly vulnerability scans, and annual security assessments",
  ],
  renewalPeriod:
    "FedRAMP authorization requires continuous monitoring including monthly vulnerability scanning, annual security assessments by a 3PAO, and ongoing POA&M management. There is no fixed renewal period, but failure to maintain continuous monitoring can result in revocation of authorization. Significant system changes require a reassessment.",
  managingAgency:
    "FedRAMP Program Management Office (PMO), housed within the General Services Administration (GSA)",
  relatedSetAsides: [
    "FedRAMP Authorized (required for federal cloud procurements)",
    "Cloud-specific BPAs and contract vehicles (e.g., GSA Cloud SIN)",
    "Agency-specific cloud procurement programs",
  ],
  tips: [
    "FedRAMP authorization is a significant investment -- budget $500K to $3M+ depending on complexity and impact level",
    "Start with the Agency Authorization path if you already have a federal agency customer willing to sponsor you",
    "Consider FedRAMP Tailored (Li-SaaS) for low-impact SaaS solutions, which has a streamlined process with fewer controls",
    "Engage a FedRAMP-experienced consultant early to assess readiness and identify gaps before engaging a 3PAO",
    "Build security into your system architecture from the start rather than bolting it on later -- this saves time and money",
    "Maintain your continuous monitoring program rigorously, as lapses can result in revocation and loss of federal customers",
    "Join the FedRAMP community and attend monthly webinars and working groups to stay current on program changes",
  ],
};

const cmmcLevel1: Certification = {
  slug: "cmmc-level-1",
  name: "Cybersecurity Maturity Model Certification Level 1",
  abbreviation: "CMMC Level 1",
  title: "CMMC Level 1 Certification | RFPScribe Guide",
  metaDescription:
    "Prepare for CMMC Level 1 certification with RFPScribe. Learn the 17 security practices, self-assessment process, and how to meet DoD cybersecurity requirements.",
  description:
    "Cybersecurity Maturity Model Certification (CMMC) Level 1, also known as the Foundational level, establishes basic cyber hygiene practices for protecting Federal Contract Information (FCI) in Department of Defense (DoD) contractor systems. CMMC Level 1 requires implementation of 17 security practices derived from FAR 52.204-21, covering basic access control, identification and authentication, media protection, physical protection, system and communications protection, and system and information integrity. Level 1 allows for annual self-assessment and affirmation by a senior company official.",
  eligibility: [
    "The business must be a DoD contractor or subcontractor that processes, stores, or transmits Federal Contract Information (FCI)",
    "The business must implement all 17 CMMC Level 1 security practices based on FAR 52.204-21",
    "A senior company official must affirm compliance through self-assessment in the Supplier Performance Risk System (SPRS)",
    "The business must have a Unique Entity ID (UEI) and active SAM.gov registration",
    "The business must have the DFARS 252.204-7012 and DFARS 252.204-7021 clauses in applicable contracts",
    "The business must maintain documentation of its security practices and be prepared for potential government verification",
  ],
  benefits: [
    "Eligibility to bid on and perform DoD contracts that require CMMC Level 1 certification",
    "Self-assessment pathway means lower cost and faster certification compared to higher CMMC levels",
    "Demonstrates basic cybersecurity hygiene to DoD customers and prime contractors",
    "Foundation for advancing to CMMC Level 2 if your business pursues contracts involving Controlled Unclassified Information (CUI)",
    "Competitive advantage over contractors who have not achieved CMMC compliance",
    "Reduced cybersecurity risk for your business through implementation of fundamental security practices",
    "Alignment with existing FAR 52.204-21 requirements that are already mandatory for most federal contractors",
  ],
  howToApply: [
    "Review the 17 CMMC Level 1 practices and assess your current cybersecurity posture against each requirement",
    "Implement all 17 practices covering access control, identification and authentication, media protection, physical protection, system and communications protection, and system and information integrity",
    "Document your implementation of each practice with policies, procedures, and evidence of enforcement",
    "Conduct a self-assessment using the DoD CMMC Assessment Guide for Level 1",
    "Calculate your SPRS score based on the self-assessment results",
    "Submit your self-assessment results and affirmation to the Supplier Performance Risk System (SPRS)",
    "Have a senior company official affirm the accuracy and completeness of the self-assessment annually",
    "Maintain ongoing compliance and update your self-assessment when security practices change",
  ],
  renewalPeriod:
    "CMMC Level 1 self-assessments must be renewed annually. A senior company official must affirm compliance each year through SPRS. The business must continuously maintain all 17 security practices and update its self-assessment whenever there are significant changes to its security posture.",
  managingAgency:
    "Department of Defense (DoD), Office of the Under Secretary of Defense for Acquisition and Sustainment (OUSD(A&S)), with oversight by the Cyber AB (formerly CMMC Accreditation Body)",
  relatedSetAsides: [
    "DoD contracts requiring CMMC Level 1",
    "DoD subcontracts requiring CMMC Level 1 flow-down",
    "DFARS 252.204-7021 compliance",
  ],
  tips: [
    "CMMC Level 1 aligns closely with FAR 52.204-21, which most federal contractors are already required to follow -- conduct a gap analysis to see how close you already are",
    "The 17 practices are straightforward but must be genuinely implemented, not just documented -- expect potential government spot-checks",
    "Use the DoD CMMC Assessment Guide to understand exactly what evidence is needed for each practice",
    "Invest in employee cybersecurity training, as many Level 1 practices depend on user behavior such as password management and physical security",
    "If you anticipate needing CMMC Level 2 in the future, start planning for CUI protection now rather than retrofitting later",
    "Keep your SPRS score current and ensure senior leadership understands the legal implications of the annual affirmation",
  ],
};

const cmmcLevel2: Certification = {
  slug: "cmmc-level-2",
  name: "Cybersecurity Maturity Model Certification Level 2",
  abbreviation: "CMMC Level 2",
  title: "CMMC Level 2 Certification | RFPScribe Guide",
  metaDescription:
    "Get ready for CMMC Level 2 certification with RFPScribe. Understand all 110 NIST SP 800-171 controls, C3PAO assessments, and how to protect CUI for DoD contracts.",
  description:
    "Cybersecurity Maturity Model Certification (CMMC) Level 2, also known as the Advanced level, requires implementation of 110 security controls from NIST SP 800-171 to protect Controlled Unclassified Information (CUI) in DoD contractor systems. Level 2 is required for contractors who process, store, or transmit CUI on non-federal systems. Depending on the criticality of the CUI, Level 2 may require either a self-assessment or a third-party assessment by a CMMC Third Party Assessment Organization (C3PAO). The C3PAO assessment provides a three-year certification.",
  eligibility: [
    "The business must be a DoD contractor or subcontractor that processes, stores, or transmits Controlled Unclassified Information (CUI)",
    "The business must implement all 110 security controls from NIST SP 800-171 Revision 2",
    "For prioritized acquisitions, the business must undergo assessment by a CMMC Third Party Assessment Organization (C3PAO)",
    "For non-prioritized acquisitions, self-assessment with senior official affirmation may be sufficient",
    "The business must have a System Security Plan (SSP) documenting its CUI environment and security control implementation",
    "The business must have a Plan of Action and Milestones (POA&M) for any controls not yet fully implemented, with completion required within 180 days of assessment",
    "The business must be registered in SAM.gov and have applicable DFARS clauses in its contracts",
  ],
  benefits: [
    "Eligibility to bid on and perform DoD contracts involving Controlled Unclassified Information (CUI)",
    "Three-year certification period from a C3PAO assessment provides sustained market access",
    "Demonstrates advanced cybersecurity maturity to DoD customers, prime contractors, and commercial clients",
    "Aligns with NIST SP 800-171, a widely recognized cybersecurity framework that strengthens overall business security",
    "Competitive advantage in the defense industrial base where CMMC Level 2 is increasingly required",
    "Positions your business for subcontracting opportunities with large defense primes who require CMMC-certified supply chain partners",
    "Reduces organizational cybersecurity risk through implementation of comprehensive security controls",
  ],
  howToApply: [
    "Conduct a thorough gap assessment of your current cybersecurity posture against all 110 NIST SP 800-171 controls",
    "Define the scope of your CUI environment, including systems, networks, and data flows that process, store, or transmit CUI",
    "Develop or update your System Security Plan (SSP) documenting how each of the 110 controls is implemented",
    "Implement all required controls, addressing gaps identified in the assessment -- common areas requiring investment include multi-factor authentication, encryption, audit logging, and incident response",
    "Create a Plan of Action and Milestones (POA&M) for any controls that cannot be fully implemented before the assessment, ensuring all can be closed within 180 days",
    "Submit your SPRS score based on the NIST SP 800-171 DoD Assessment Methodology",
    "For C3PAO assessments, engage a certified CMMC Third Party Assessment Organization from the Cyber AB marketplace",
    "Complete the C3PAO assessment and remediate any findings within the allowed timeframe",
    "Receive your CMMC Level 2 certification and maintain continuous compliance",
  ],
  renewalPeriod:
    "C3PAO-assessed CMMC Level 2 certification is valid for three years. Self-assessed Level 2 must be affirmed annually. Businesses must maintain all 110 controls continuously and conduct annual self-assessments between C3PAO assessments. Significant system changes may trigger a reassessment requirement.",
  managingAgency:
    "Department of Defense (DoD), Office of the Under Secretary of Defense for Acquisition and Sustainment (OUSD(A&S)), with assessments conducted by CMMC Third Party Assessment Organizations (C3PAOs) accredited by the Cyber AB",
  relatedSetAsides: [
    "DoD contracts requiring CMMC Level 2",
    "DoD subcontracts with CUI flow-down requirements",
    "DFARS 252.204-7012 and DFARS 252.204-7021 compliance",
    "NIST SP 800-171 compliance requirements",
  ],
  tips: [
    "Start preparing at least 12 to 18 months before you need certification -- implementing 110 controls takes significant time and resources",
    "Minimize your CUI boundary to reduce the scope and cost of compliance -- only include systems that truly need to process CUI",
    "Consider using a managed security service provider (MSSP) or enclave solution to handle complex controls like SIEM, vulnerability scanning, and encryption",
    "The POA&M allows for up to 180 days to close gaps, but you cannot have more than a limited number of open POA&M items at the time of assessment",
    "Invest in a readiness assessment from a Registered Practitioner Organization (RPO) before engaging a C3PAO for the formal assessment",
    "Budget appropriately -- CMMC Level 2 compliance costs typically range from $50K to $500K+ depending on your environment size and complexity",
    "Train all employees on CUI handling procedures and cybersecurity responsibilities, as human factors are a major area of assessment focus",
    "Maintain your SSP as a living document and update it whenever security controls or system configurations change",
  ],
};

export const certifications: Certification[] = [
  eightA,
  sdvosb,
  vosb,
  hubzone,
  wosb,
  edwosb,
  mentorProtege,
  sdb,
  abilityOne,
  indianOwned,
  nho,
  anc,
  gsaSchedule,
  fedramp,
  cmmcLevel1,
  cmmcLevel2,
];

export function getCertification(slug: string): Certification | undefined {
  return certifications.find((c) => c.slug === slug);
}

export function getAllCertificationSlugs(): string[] {
  return certifications.map((c) => c.slug);
}
