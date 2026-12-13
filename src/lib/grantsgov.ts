/**
 * Grants.gov Search2 feed (BUILD-SPEC §6.4, flagship grants-first wedge). FREE —
 * the public Grants.gov Search2 API needs no key and never calls paid AI. Falls
 * back to a flagged sample if the API is unreachable. Normalizes to the same
 * Opportunity shape as SAM.gov so the radar can merge both sources.
 */
import type { Opportunity } from "./samgov";

const ENDPOINT = "https://api.grants.gov/v1/api/search2";

const SAMPLE_GRANTS: Opportunity[] = [
  {
    id: "GG-SAMPLE-1",
    title: "Community Health Innovation Grants",
    agency: "HHS — HRSA",
    type: "Grant (Posted)",
    naics: "ALN 93.224",
    setAside: "Grant · Nonprofit eligible",
    posted: "2026-11-15",
    deadline: "2027-02-01",
    url: "https://www.grants.gov/",
    description:
      "Sample grant — forecasted/posted opportunities appear here live once reachable. Funds community health innovation projects for nonprofits and FQHCs.",
  },
  {
    id: "GG-SAMPLE-2",
    title: "STEM Education Capacity Building Program",
    agency: "Department of Education",
    type: "Grant (Forecasted)",
    naics: "ALN 84.215",
    setAside: "Grant · Education agencies & nonprofits",
    posted: "2026-11-01",
    deadline: "2027-01-20",
    url: "https://www.grants.gov/",
    description: "Sample grant — capacity-building for STEM programs in underserved districts.",
  },
  {
    id: "GG-SAMPLE-3",
    title: "Rural Energy Resilience Research",
    agency: "Department of Energy",
    type: "Grant (Posted)",
    naics: "ALN 81.087",
    setAside: "Grant · Small business & research orgs",
    posted: "2026-10-22",
    deadline: "2026-12-30",
    url: "https://www.grants.gov/",
    description: "Sample grant — applied research into rural grid resilience and microgrids.",
  },
];

interface GrantHit {
  id?: string | number;
  number?: string;
  title?: string;
  agency?: string;
  agencyName?: string;
  agencyCode?: string;
  openDate?: string;
  closeDate?: string;
  oppStatus?: string;
  docType?: string;
  alnist?: string[];
  cfdaList?: string[];
}

function normalize(h: GrantHit): Opportunity {
  const id = String(h.id ?? h.number ?? crypto.randomUUID());
  const aln = (h.alnist ?? h.cfdaList ?? [])[0];
  return {
    id,
    title: h.title ?? "Untitled grant",
    agency: h.agencyName ?? h.agency ?? h.agencyCode ?? "—",
    type: `Grant${h.oppStatus ? ` (${h.oppStatus})` : ""}`,
    naics: aln ? `ALN ${aln}` : "—",
    setAside: "Grant",
    posted: (h.openDate ?? "").slice(0, 10),
    deadline: (h.closeDate ?? "").slice(0, 10),
    url: h.number
      ? `https://www.grants.gov/search-results-detail/${h.id ?? ""}`
      : "https://www.grants.gov/",
    description: undefined,
  };
}

export async function searchGrants(params: {
  q?: string;
  rows?: number;
}): Promise<{ opportunities: Opportunity[]; total: number; sample: boolean }> {
  try {
    const res = await fetch(ENDPOINT, {
      method: "POST",
      headers: { "content-type": "application/json", accept: "application/json" },
      body: JSON.stringify({
        keyword: params.q ?? "",
        oppStatuses: "posted|forecasted",
        rows: Math.min(params.rows ?? 20, 100),
      }),
      next: { revalidate: 300 },
    });
    if (!res.ok) throw new Error(`Grants.gov ${res.status}`);
    const data = (await res.json()) as { data?: { oppHits?: GrantHit[]; hitCount?: number } };
    const hits = data.data?.oppHits ?? [];
    if (!hits.length) throw new Error("no hits");
    const opportunities = hits.map(normalize);
    return { opportunities, total: data.data?.hitCount ?? opportunities.length, sample: false };
  } catch {
    const q = params.q?.toLowerCase();
    const filtered = q
      ? SAMPLE_GRANTS.filter((g) => g.title.toLowerCase().includes(q) || g.description?.toLowerCase().includes(q))
      : SAMPLE_GRANTS;
    return { opportunities: filtered, total: filtered.length, sample: true };
  }
}
