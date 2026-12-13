/**
 * Grant programs for the grants-first SEO section (BUILD-SPEC §6.4 flagship).
 * Powers programmatic pages for "how to win [program]" and "[agency] grant
 * proposal template" intents. Pages render through the §3.7 ProductPageTemplate.
 */
export interface GrantProgram {
  slug: string;
  name: string;
  agency: string;
  aln?: string;
  focus: string;
  whoFor: string;
  funds: string[];
  reviewers: string[];
}

export const grantPrograms: GrantProgram[] = [
  { slug: "nih-r01", name: "NIH R01 Research Project Grant", agency: "National Institutes of Health", aln: "93.xxx", focus: "Health and biomedical research", whoFor: "Investigators and research institutions", funds: ["Hypothesis-driven research projects", "Up to 5 years of support", "Personnel, equipment, and indirect costs"], reviewers: ["Significance", "Innovation", "Approach", "Investigators", "Environment"] },
  { slug: "nsf-career", name: "NSF CAREER Award", agency: "National Science Foundation", aln: "47.xxx", focus: "Early-career faculty research + education", whoFor: "Pre-tenure faculty", funds: ["5-year integrated research and education plan", "Student support", "Outreach activities"], reviewers: ["Intellectual Merit", "Broader Impacts"] },
  { slug: "sbir-phase-i", name: "SBIR Phase I", agency: "Multiple (SBA-coordinated)", focus: "Early-stage R&D with commercial potential", whoFor: "Small businesses", funds: ["Feasibility-stage R&D", "6–12 months", "Proof of concept"], reviewers: ["Innovation", "Technical feasibility", "Commercial potential", "Team"] },
  { slug: "sttr-phase-i", name: "STTR Phase I", agency: "Multiple (SBA-coordinated)", focus: "Small-business + research-institution R&D", whoFor: "Small businesses partnering with research institutions", funds: ["Collaborative feasibility R&D", "Required research-institution partner"], reviewers: ["Innovation", "Feasibility", "Partnership", "Commercialization"] },
  { slug: "usda-rbdg", name: "USDA Rural Business Development Grant", agency: "U.S. Department of Agriculture", aln: "10.351", focus: "Rural economic development", whoFor: "Rural public bodies, nonprofits, and tribes", funds: ["Technical assistance", "Training", "Small/emerging business support"], reviewers: ["Need", "Readiness", "Economic impact", "Budget"] },
  { slug: "doe-funding", name: "DOE Funding Opportunity (FOA)", agency: "Department of Energy", focus: "Energy research and demonstration", whoFor: "Businesses, labs, universities", funds: ["Applied energy R&D", "Demonstration projects", "Cost-share often required"], reviewers: ["Technical merit", "Team", "Impact", "Workplan"] },
  { slug: "ed-title-iv", name: "Dept. of Education Discretionary Grant", agency: "Department of Education", focus: "Education access and quality", whoFor: "LEAs, IHEs, and nonprofits", funds: ["Program design and delivery", "Evaluation", "Capacity building"], reviewers: ["Need", "Project design", "Management plan", "Evaluation"] },
  { slug: "hrsa-community-health", name: "HRSA Community Health Grant", agency: "HHS — HRSA", aln: "93.224", focus: "Access to primary and community health care", whoFor: "FQHCs, nonprofits, health systems", funds: ["Service delivery", "Workforce", "Infrastructure"], reviewers: ["Need", "Response", "Collaboration", "Evaluation", "Budget"] },
  { slug: "samhsa-grant", name: "SAMHSA Services Grant", agency: "HHS — SAMHSA", focus: "Mental health and substance-use services", whoFor: "Community organizations and agencies", funds: ["Prevention and treatment services", "Workforce", "Data and evaluation"], reviewers: ["Need", "Approach", "Staffing", "Data collection"] },
  { slug: "nea-grants-for-arts", name: "NEA Grants for Arts Projects", agency: "National Endowment for the Arts", focus: "Arts programming and access", whoFor: "Nonprofit arts organizations", funds: ["Project-based arts activities", "Public engagement"], reviewers: ["Artistic merit", "Artistic excellence"] },
  { slug: "neh-grant", name: "NEH Public Humanities Grant", agency: "National Endowment for the Humanities", focus: "Humanities programming and research", whoFor: "Cultural institutions and scholars", funds: ["Public programs", "Preservation", "Research"], reviewers: ["Significance", "Quality", "Feasibility"] },
  { slug: "epa-environmental-justice", name: "EPA Environmental Justice Grant", agency: "Environmental Protection Agency", focus: "Community environmental and health projects", whoFor: "Community-based nonprofits and tribes", funds: ["Community projects", "Capacity building", "Collaboration"], reviewers: ["Need", "Approach", "Community engagement", "Outputs"] },
  { slug: "dot-raise", name: "DOT RAISE Grant", agency: "Department of Transportation", focus: "Surface transportation infrastructure", whoFor: "State, local, and tribal governments", funds: ["Capital infrastructure", "Planning"], reviewers: ["Safety", "Equity", "Climate", "Mobility", "Economic competitiveness"] },
  { slug: "hud-cdbg", name: "HUD Community Development Block Grant", agency: "Department of Housing and Urban Development", aln: "14.218", focus: "Community development for low/moderate income", whoFor: "Local governments and entitlement communities", funds: ["Housing", "Public facilities", "Economic development"], reviewers: ["National objective", "Need", "Capacity", "Budget"] },
  { slug: "nsf-sbir", name: "NSF SBIR (America's Seed Fund)", agency: "National Science Foundation", focus: "Deep-tech startup R&D", whoFor: "Startups and small businesses", funds: ["De-risking R&D", "Commercialization support"], reviewers: ["Intellectual merit", "Commercial impact", "Team"] },
  { slug: "cdc-grant", name: "CDC Public Health Grant", agency: "HHS — CDC", focus: "Public health programs and surveillance", whoFor: "Health departments and nonprofits", funds: ["Program implementation", "Surveillance", "Evaluation"], reviewers: ["Need", "Approach", "Capacity", "Evaluation"] },
  { slug: "dol-workforce", name: "DOL Workforce Grant", agency: "Department of Labor", focus: "Workforce development and training", whoFor: "Workforce boards, nonprofits, community colleges", funds: ["Training programs", "Apprenticeships", "Employer partnerships"], reviewers: ["Need", "Design", "Partnerships", "Outcomes"] },
  { slug: "nasa-research", name: "NASA Research Announcement (NRA)", agency: "National Aeronautics and Space Administration", focus: "Space and aeronautics research", whoFor: "Universities, labs, and businesses", funds: ["Basic and applied research", "Technology development"], reviewers: ["Scientific/technical merit", "Relevance", "Cost"] },
];

export function getAllGrantProgramSlugs(): string[] {
  return grantPrograms.map((p) => p.slug);
}

export function getGrantProgram(slug: string): GrantProgram | undefined {
  return grantPrograms.find((p) => p.slug === slug);
}
