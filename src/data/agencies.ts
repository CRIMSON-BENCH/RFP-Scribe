export interface Agency {
  code: string;
  name: string;
  shortName: string;
  description: string;
  keyVehicles: string[];
  topNaics: string[];
  focus: string;
}

export const agencies: Agency[] = [
  { code: "dhs", name: "Department of Homeland Security", shortName: "DHS", description: "cybersecurity, border security, emergency management, and critical infrastructure protection", keyVehicles: ["EAGLE II", "FirstSource III", "HSSEDI"], topNaics: ["541512", "561612", "541519"], focus: "homeland security and cybersecurity" },
  { code: "dod", name: "Department of Defense", shortName: "DOD", description: "military operations, defense logistics, weapons systems, and national security", keyVehicles: ["OASIS", "SEWP V", "CIO-SP3"], topNaics: ["541330", "336411", "541711"], focus: "defense and military operations" },
  { code: "doe", name: "Department of Energy", shortName: "DOE", description: "energy research, nuclear security, environmental cleanup, and renewable energy", keyVehicles: ["ESPC", "IDIQ Energy Services", "MESA"], topNaics: ["541712", "237130", "562910"], focus: "energy and environmental science" },
  { code: "doi", name: "Department of the Interior", shortName: "DOI", description: "natural resource management, land conservation, and tribal affairs", keyVehicles: ["BPA Indefinite Delivery", "IDIQ Environmental", "GSA Schedule 03FAC"], topNaics: ["115310", "541620", "237110"], focus: "natural resources and land management" },
  { code: "doj", name: "Department of Justice", shortName: "DOJ", description: "law enforcement, legal services, corrections, and federal litigation", keyVehicles: ["ITES-3S", "Alliant 2", "CIO-SP3"], topNaics: ["541611", "561621", "541511"], focus: "law enforcement and legal services" },
  { code: "dol", name: "Department of Labor", shortName: "DOL", description: "workforce development, occupational safety, employment services, and labor statistics", keyVehicles: ["GSA Schedule 874", "BPA Training", "OASIS SB"], topNaics: ["611430", "541612", "541611"], focus: "workforce and labor programs" },
  { code: "dot", name: "Department of Transportation", shortName: "DOT", description: "highway systems, aviation safety, transit, and transportation infrastructure", keyVehicles: ["FHWA IDIQ", "FAA eFAST", "GSA Schedule 871"], topNaics: ["237310", "541330", "488510"], focus: "transportation infrastructure" },
  { code: "epa", name: "Environmental Protection Agency", shortName: "EPA", description: "environmental protection, pollution control, and environmental remediation", keyVehicles: ["EPA BPA", "Superfund IDIQ", "OASIS"], topNaics: ["562910", "541620", "562211"], focus: "environmental protection and remediation" },
  { code: "gsa", name: "General Services Administration", shortName: "GSA", description: "federal procurement, real estate, technology solutions, and government-wide contracts", keyVehicles: ["GSA Schedule (MAS)", "Alliant 2", "OASIS+"], topNaics: ["541512", "236220", "561210"], focus: "government procurement and IT" },
  { code: "hhs", name: "Health and Human Services", shortName: "HHS", description: "public health, healthcare policy, biomedical research, and social services", keyVehicles: ["CIO-SP3", "NIH IDIQ", "PSC Schedule"], topNaics: ["541711", "621999", "541612"], focus: "healthcare and public health" },
  { code: "hud", name: "Housing and Urban Development", shortName: "HUD", description: "affordable housing, community development, and fair housing enforcement", keyVehicles: ["HUD IDIQ", "GSA Schedule 520", "BPA Housing"], topNaics: ["236220", "541611", "531390"], focus: "housing and urban development" },
  { code: "nasa", name: "National Aeronautics and Space Administration", shortName: "NASA", description: "space exploration, aeronautics research, and scientific discovery", keyVehicles: ["SEWP V", "HITS", "CIO-SP3"], topNaics: ["541712", "336414", "541330"], focus: "aerospace and space technology" },
  { code: "sba", name: "Small Business Administration", shortName: "SBA", description: "small business support, lending programs, and contracting assistance", keyVehicles: ["8(a) STARS III", "GSA Schedule", "OASIS SB"], topNaics: ["541611", "522390", "541512"], focus: "small business programs" },
  { code: "usda", name: "U.S. Department of Agriculture", shortName: "USDA", description: "agriculture, food safety, rural development, and natural resource conservation", keyVehicles: ["USDA IDIQ", "ACES BPA", "GSA Schedule 03FAC"], topNaics: ["115310", "541690", "111998"], focus: "agriculture and rural development" },
  { code: "va", name: "Department of Veterans Affairs", shortName: "VA", description: "veteran healthcare, benefits administration, and memorial services", keyVehicles: ["T4NG", "VECTOR", "VA IDIQ"], topNaics: ["621111", "541511", "524114"], focus: "veteran services and healthcare" },
  { code: "darpa", name: "Defense Advanced Research Projects Agency", shortName: "DARPA", description: "breakthrough defense technologies, advanced research, and innovation", keyVehicles: ["BAA", "OT Agreements", "SBIR/STTR"], topNaics: ["541712", "541715", "334511"], focus: "advanced defense research" },
  { code: "nsf", name: "National Science Foundation", shortName: "NSF", description: "scientific research funding, education, and STEM workforce development", keyVehicles: ["NSF Grants", "SBIR/STTR", "Cooperative Agreements"], topNaics: ["541712", "611310", "541711"], focus: "scientific research and education" },
  { code: "fema", name: "Federal Emergency Management Agency", shortName: "FEMA", description: "disaster response, emergency preparedness, and hazard mitigation", keyVehicles: ["FEMA IDIQ", "Pre-Positioned Contracts", "HSFEHQ"], topNaics: ["561210", "236220", "562910"], focus: "emergency management and disaster response" },
  { code: "faa", name: "Federal Aviation Administration", shortName: "FAA", description: "aviation safety, air traffic management, and airport infrastructure", keyVehicles: ["eFAST", "FAA IDIQ", "NextGen"], topNaics: ["541330", "334511", "488119"], focus: "aviation and air traffic systems" },
  { code: "noaa", name: "National Oceanic and Atmospheric Administration", shortName: "NOAA", description: "weather forecasting, ocean research, fisheries management, and climate science", keyVehicles: ["NOAA IDIQ", "ProTech", "GSA Schedule"], topNaics: ["541712", "541690", "114111"], focus: "oceanic and atmospheric research" },
  { code: "ssa", name: "Social Security Administration", shortName: "SSA", description: "social security benefits, disability programs, and citizen services", keyVehicles: ["SSA IDIQ", "CIO-SP3", "Alliant 2"], topNaics: ["541512", "541611", "524114"], focus: "social security and benefits administration" },
  { code: "nrc", name: "Nuclear Regulatory Commission", shortName: "NRC", description: "nuclear safety regulation, reactor licensing, and radioactive materials oversight", keyVehicles: ["NRC IDIQ", "GSA Schedule", "BPA Technical"], topNaics: ["541690", "541330", "562211"], focus: "nuclear safety and regulation" },
  { code: "usaid", name: "U.S. Agency for International Development", shortName: "USAID", description: "international development, humanitarian assistance, and global health programs", keyVehicles: ["USAID IQC", "RFTOP", "APS"], topNaics: ["541611", "541720", "813211"], focus: "international development" },
  { code: "cbp", name: "Customs and Border Protection", shortName: "CBP", description: "border security, customs enforcement, trade compliance, and immigration screening", keyVehicles: ["CBP IDIQ", "EAGLE II", "FirstSource III"], topNaics: ["561612", "541512", "334511"], focus: "border security and customs" },
  { code: "ice", name: "Immigration and Customs Enforcement", shortName: "ICE", description: "immigration enforcement, homeland security investigations, and customs operations", keyVehicles: ["ICE IDIQ", "EAGLE II", "DHS BPA"], topNaics: ["561612", "541611", "561210"], focus: "immigration enforcement" },
];

export function getAgency(code: string): Agency | undefined {
  return agencies.find((a) => a.code === code);
}
