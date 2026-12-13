/**
 * SAM.gov Opportunities feed (BUILD-SPEC §6.4). This is a FREE tool — it calls
 * the official government API, never paid AI (guardrail #3). The AI "fit score"
 * is a separate, metered action (feature "opportunities"). When SAM_GOV_API_KEY
 * is unset we return a small, clearly-flagged sample so the UI still works.
 */
export interface Opportunity {
  id: string;
  title: string;
  agency: string;
  type: string;
  naics: string;
  setAside: string;
  posted: string;
  deadline: string;
  url: string;
  description?: string;
}

export interface SamSearchParams {
  q?: string;
  naics?: string;
  setAside?: string;
  ptype?: string;
  limit?: number;
}

export interface SamSearchResult {
  opportunities: Opportunity[];
  total: number;
  sample: boolean;
}

export function isSamConfigured(): boolean {
  return Boolean(process.env.SAM_GOV_API_KEY);
}

function mmddyyyy(d: Date): string {
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  return `${mm}/${dd}/${d.getFullYear()}`;
}

const SAMPLE: Opportunity[] = [
  {
    id: "SAMPLE-0001",
    title: "IT Modernization and Cloud Migration Services",
    agency: "Department of Homeland Security",
    type: "Solicitation",
    naics: "541512",
    setAside: "Total Small Business Set-Aside",
    posted: "2026-12-01",
    deadline: "2027-01-15",
    url: "https://sam.gov/",
    description:
      "Sample opportunity — set SAM_GOV_API_KEY to pull live results. Cloud migration, zero-trust, and O&M for a civilian agency.",
  },
  {
    id: "SAMPLE-0002",
    title: "Cybersecurity Assessment and Continuous Monitoring",
    agency: "Department of Defense",
    type: "Combined Synopsis/Solicitation",
    naics: "541519",
    setAside: "8(a) Set-Aside",
    posted: "2026-11-28",
    deadline: "2027-01-08",
    url: "https://sam.gov/",
    description:
      "Sample opportunity — RMF ATO support, vulnerability scanning, and SOC services.",
  },
  {
    id: "SAMPLE-0003",
    title: "Professional Engineering and Technical Support",
    agency: "National Aeronautics and Space Administration",
    type: "Presolicitation",
    naics: "541330",
    setAside: "None",
    posted: "2026-11-20",
    deadline: "2026-12-30",
    url: "https://sam.gov/",
    description: "Sample opportunity — systems engineering and mission assurance support.",
  },
];

interface SamRecord {
  noticeId?: string;
  title?: string;
  fullParentPathName?: string;
  department?: string;
  type?: string;
  naicsCode?: string;
  typeOfSetAside?: string;
  typeOfSetAsideDescription?: string;
  postedDate?: string;
  responseDeadLine?: string;
  uiLink?: string;
  description?: string;
}

function normalize(r: SamRecord): Opportunity {
  return {
    id: r.noticeId ?? crypto.randomUUID(),
    title: r.title ?? "Untitled opportunity",
    agency: r.fullParentPathName ?? r.department ?? "—",
    type: r.type ?? "—",
    naics: r.naicsCode ?? "—",
    setAside: r.typeOfSetAsideDescription ?? r.typeOfSetAside ?? "None",
    posted: (r.postedDate ?? "").slice(0, 10),
    deadline: (r.responseDeadLine ?? "").slice(0, 10),
    url: r.uiLink ?? "https://sam.gov/",
    description: r.description,
  };
}

export async function searchOpportunities(
  params: SamSearchParams,
): Promise<SamSearchResult> {
  if (!isSamConfigured()) {
    const q = params.q?.toLowerCase();
    const filtered = q
      ? SAMPLE.filter(
          (o) =>
            o.title.toLowerCase().includes(q) ||
            o.description?.toLowerCase().includes(q),
        )
      : SAMPLE;
    return { opportunities: filtered, total: filtered.length, sample: true };
  }

  const now = new Date();
  const from = new Date(now.getTime() - 1000 * 60 * 60 * 24 * 30);
  const url = new URL("https://api.sam.gov/opportunities/v2/search");
  url.searchParams.set("api_key", process.env.SAM_GOV_API_KEY as string);
  url.searchParams.set("postedFrom", mmddyyyy(from));
  url.searchParams.set("postedTo", mmddyyyy(now));
  url.searchParams.set("limit", String(Math.min(params.limit ?? 20, 100)));
  if (params.q) url.searchParams.set("title", params.q);
  if (params.naics) url.searchParams.set("ncode", params.naics);
  if (params.setAside) url.searchParams.set("typeOfSetAside", params.setAside);
  if (params.ptype) url.searchParams.set("ptype", params.ptype);

  const res = await fetch(url, {
    headers: { accept: "application/json" },
    next: { revalidate: 300 },
  });
  if (!res.ok) {
    throw new Error(`SAM.gov search failed (${res.status})`);
  }
  const data = (await res.json()) as {
    opportunitiesData?: SamRecord[];
    totalRecords?: number;
  };
  const opportunities = (data.opportunitiesData ?? []).map(normalize);
  return {
    opportunities,
    total: data.totalRecords ?? opportunities.length,
    sample: false,
  };
}

/** Deterministic keyword-overlap score (0–100). Free — no paid AI. */
export function keywordScore(opp: Opportunity, profile: string): number {
  const terms = profile
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter((t) => t.length > 3);
  if (!terms.length) return 0;
  const hay = `${opp.title} ${opp.description ?? ""} ${opp.naics} ${opp.setAside}`.toLowerCase();
  const hits = new Set(terms.filter((t) => hay.includes(t)));
  return Math.min(100, Math.round((hits.size / new Set(terms).size) * 100));
}
