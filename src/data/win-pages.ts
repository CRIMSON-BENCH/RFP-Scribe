import { agencies, type Agency } from "./agencies";
import { states, type State } from "./states";

export interface WinPage {
  slug: string;
  agency: Agency;
  state: State;
  title: string;
  metaDescription: string;
}

export function generateWinPage(agencyCode: string, stateSlug: string): WinPage | undefined {
  const agency = agencies.find((a) => a.code === agencyCode);
  const state = states.find((s) => s.slug === stateSlug);
  if (!agency || !state) return undefined;

  const slug = `${agency.code}-contracts-${state.slug}`;
  return {
    slug,
    agency,
    state,
    title: `${agency.shortName} Contracts in ${state.name} — Find & Win Federal RFPs`,
    metaDescription: `Search live ${agency.shortName} contract opportunities in ${state.name}. Score RFP fit and generate winning proposals with RFP Scribe.`,
  };
}

export function getAllWinSlugs(): string[] {
  const slugs: string[] = [];
  for (const agency of agencies) {
    for (const state of states) {
      slugs.push(`${agency.code}-contracts-${state.slug}`);
    }
  }
  return slugs;
}

export function parseWinSlug(slug: string): { agencyCode: string; stateSlug: string } | undefined {
  const match = slug.match(/^([a-z]+)-contracts-(.+)$/);
  if (!match) return undefined;
  return { agencyCode: match[1], stateSlug: match[2] };
}

export function getWinPage(slug: string): WinPage | undefined {
  const parsed = parseWinSlug(slug);
  if (!parsed) return undefined;
  return generateWinPage(parsed.agencyCode, parsed.stateSlug);
}
