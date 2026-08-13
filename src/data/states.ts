export interface State {
  code: string;
  name: string;
  slug: string;
  region: string;
  keyFacts: string;
}

export const states: State[] = [
  { code: "AL", name: "Alabama", slug: "alabama", region: "Southeast", keyFacts: "home to Redstone Arsenal and NASA Marshall Space Flight Center in Huntsville, a major defense and aerospace hub" },
  { code: "AK", name: "Alaska", slug: "alaska", region: "Pacific", keyFacts: "strategically important for military installations including Joint Base Elmendorf-Richardson and Eielson Air Force Base" },
  { code: "AZ", name: "Arizona", slug: "arizona", region: "Southwest", keyFacts: "hosts Luke Air Force Base, Fort Huachuca, and a growing defense technology corridor in the Phoenix metro area" },
  { code: "AR", name: "Arkansas", slug: "arkansas", region: "South", keyFacts: "home to Little Rock Air Force Base and Pine Bluff Arsenal, with growing federal IT needs" },
  { code: "CA", name: "California", slug: "california", region: "Pacific", keyFacts: "the largest state market for federal contracts with major installations at Edwards AFB, Naval Base San Diego, and tech hubs in Silicon Valley" },
  { code: "CO", name: "Colorado", slug: "colorado", region: "Mountain", keyFacts: "home to NORAD, Peterson Space Force Base, and a thriving aerospace and defense corridor in Colorado Springs" },
  { code: "CT", name: "Connecticut", slug: "connecticut", region: "Northeast", keyFacts: "a defense manufacturing hub with Electric Boat (submarine construction) and Pratt & Whitney (jet engines) in the state" },
  { code: "DE", name: "Delaware", slug: "delaware", region: "Mid-Atlantic", keyFacts: "home to Dover Air Force Base and a growing cybersecurity and IT services market" },
  { code: "DC", name: "District of Columbia", slug: "district-of-columbia", region: "Mid-Atlantic", keyFacts: "the epicenter of federal contracting with nearly every agency headquartered here, the largest GovCon market in the nation" },
  { code: "FL", name: "Florida", slug: "florida", region: "Southeast", keyFacts: "home to Kennedy Space Center, MacDill Air Force Base (CENTCOM/SOCOM), and a major defense and space industry presence" },
  { code: "GA", name: "Georgia", slug: "georgia", region: "Southeast", keyFacts: "hosts Fort Eisenhower (Army Cyber Command), Robins Air Force Base, and CDC headquarters in Atlanta" },
  { code: "HI", name: "Hawaii", slug: "hawaii", region: "Pacific", keyFacts: "a critical Pacific military hub with Pearl Harbor, Schofield Barracks, and Indo-Pacific Command headquarters" },
  { code: "ID", name: "Idaho", slug: "idaho", region: "Mountain", keyFacts: "home to Idaho National Laboratory, a key DOE nuclear research facility, and Mountain Home Air Force Base" },
  { code: "IL", name: "Illinois", slug: "illinois", region: "Midwest", keyFacts: "hosts Scott Air Force Base (TRANSCOM), Rock Island Arsenal, and major VA and HHS regional offices in Chicago" },
  { code: "IN", name: "Indiana", slug: "indiana", region: "Midwest", keyFacts: "home to Crane Naval Surface Warfare Center, a major defense electronics and ordnance facility" },
  { code: "IA", name: "Iowa", slug: "iowa", region: "Midwest", keyFacts: "a major agricultural state with significant USDA contracting and growing renewable energy programs" },
  { code: "KS", name: "Kansas", slug: "kansas", region: "Central", keyFacts: "hosts Fort Leavenworth, McConnell Air Force Base, and major aviation manufacturing in Wichita" },
  { code: "KY", name: "Kentucky", slug: "kentucky", region: "Southeast", keyFacts: "home to Fort Campbell, Fort Knox, and the Army's largest maneuver training area at Blue Grass Army Depot" },
  { code: "LA", name: "Louisiana", slug: "louisiana", region: "South", keyFacts: "hosts Barksdale Air Force Base, Fort Johnson, and significant Army Corps of Engineers waterway projects" },
  { code: "ME", name: "Maine", slug: "maine", region: "Northeast", keyFacts: "home to Bath Iron Works (Navy shipbuilding) and Portsmouth Naval Shipyard" },
  { code: "MD", name: "Maryland", slug: "maryland", region: "Mid-Atlantic", keyFacts: "a top GovCon market with NSA at Fort Meade, NIH in Bethesda, FDA in Silver Spring, and Aberdeen Proving Ground" },
  { code: "MA", name: "Massachusetts", slug: "massachusetts", region: "Northeast", keyFacts: "hosts MIT Lincoln Laboratory, Hanscom Air Force Base, and a leading defense R&D and biotech corridor" },
  { code: "MI", name: "Michigan", slug: "michigan", region: "Midwest", keyFacts: "home to the Detroit Arsenal (Army TACOM) and significant defense manufacturing and cybersecurity operations" },
  { code: "MN", name: "Minnesota", slug: "minnesota", region: "Midwest", keyFacts: "hosts significant defense manufacturing and healthcare IT contracting, with a growing federal presence" },
  { code: "MS", name: "Mississippi", slug: "mississippi", region: "South", keyFacts: "home to Keesler Air Force Base, Stennis Space Center (NASA), and Camp Shelby military training site" },
  { code: "MO", name: "Missouri", slug: "missouri", region: "Midwest", keyFacts: "hosts Whiteman Air Force Base, Fort Leonard Wood, and NGA headquarters in St. Louis" },
  { code: "MT", name: "Montana", slug: "montana", region: "Mountain", keyFacts: "home to Malmstrom Air Force Base and significant Bureau of Land Management and Forest Service operations" },
  { code: "NE", name: "Nebraska", slug: "nebraska", region: "Central", keyFacts: "hosts Offutt Air Force Base (STRATCOM) and growing defense IT and cybersecurity operations" },
  { code: "NV", name: "Nevada", slug: "nevada", region: "Mountain", keyFacts: "home to Nellis Air Force Base, Creech AFB (drone operations), and the Nevada National Security Site (DOE)" },
  { code: "NH", name: "New Hampshire", slug: "new-hampshire", region: "Northeast", keyFacts: "hosts a defense technology corridor and proximity to Portsmouth Naval Shipyard" },
  { code: "NJ", name: "New Jersey", slug: "new-jersey", region: "Mid-Atlantic", keyFacts: "home to Joint Base McGuire-Dix-Lakehurst, Picatinny Arsenal, and major pharmaceutical and IT contractors" },
  { code: "NM", name: "New Mexico", slug: "new-mexico", region: "Southwest", keyFacts: "hosts Sandia and Los Alamos National Laboratories, Kirtland Air Force Base, and White Sands Missile Range" },
  { code: "NY", name: "New York", slug: "new-york", region: "Northeast", keyFacts: "home to Fort Drum, West Point, and major federal regional offices for nearly every civilian agency in NYC" },
  { code: "NC", name: "North Carolina", slug: "north-carolina", region: "Southeast", keyFacts: "hosts Fort Liberty (formerly Bragg, home of Special Operations), Camp Lejeune, and a growing defense tech hub in the Research Triangle" },
  { code: "ND", name: "North Dakota", slug: "north-dakota", region: "Central", keyFacts: "home to Minot Air Force Base, Grand Forks Air Force Base, and significant DOE energy research" },
  { code: "OH", name: "Ohio", slug: "ohio", region: "Midwest", keyFacts: "hosts Wright-Patterson Air Force Base (AFRL), NASA Glenn Research Center, and a major defense R&D corridor in Dayton" },
  { code: "OK", name: "Oklahoma", slug: "oklahoma", region: "South", keyFacts: "home to Tinker Air Force Base (sustaining the B-52 and KC-135 fleets), Fort Sill, and FAA operations center" },
  { code: "OR", name: "Oregon", slug: "oregon", region: "Pacific", keyFacts: "hosts significant EPA regional operations, BLM land management, and growing federal technology contracting" },
  { code: "PA", name: "Pennsylvania", slug: "pennsylvania", region: "Mid-Atlantic", keyFacts: "home to the Philadelphia Navy Yard, Tobyhanna Army Depot, and major VA and DHS regional operations" },
  { code: "PR", name: "Puerto Rico", slug: "puerto-rico", region: "Caribbean", keyFacts: "hosts Fort Buchanan, FEMA disaster response operations, and significant HHS and HUD programs" },
  { code: "RI", name: "Rhode Island", slug: "rhode-island", region: "Northeast", keyFacts: "home to Naval Station Newport and the Naval Undersea Warfare Center" },
  { code: "SC", name: "South Carolina", slug: "south-carolina", region: "Southeast", keyFacts: "hosts Joint Base Charleston, Parris Island, Shaw Air Force Base, and the Savannah River Site (DOE)" },
  { code: "SD", name: "South Dakota", slug: "south-dakota", region: "Central", keyFacts: "home to Ellsworth Air Force Base and significant Bureau of Indian Affairs and National Park Service operations" },
  { code: "TN", name: "Tennessee", slug: "tennessee", region: "Southeast", keyFacts: "hosts Oak Ridge National Laboratory (DOE), Arnold Air Force Base, and the Army Corps of Engineers Nashville District" },
  { code: "TX", name: "Texas", slug: "texas", region: "South", keyFacts: "a massive federal market with Fort Cavazos, Joint Base San Antonio (multiple AFBs), NASA Johnson Space Center, and major defense and energy contractors" },
  { code: "UT", name: "Utah", slug: "utah", region: "Mountain", keyFacts: "home to Hill Air Force Base, Dugway Proving Ground, and the NSA Utah Data Center" },
  { code: "VT", name: "Vermont", slug: "vermont", region: "Northeast", keyFacts: "hosts the Vermont Air National Guard and growing federal IT and environmental contracting" },
  { code: "VA", name: "Virginia", slug: "virginia", region: "Mid-Atlantic", keyFacts: "the #1 federal contracting state with the Pentagon, CIA, NRO, and the largest concentration of defense and intelligence contractors in Northern Virginia" },
  { code: "WA", name: "Washington", slug: "washington", region: "Pacific", keyFacts: "home to Joint Base Lewis-McChord, Naval Base Kitsap, Hanford Site (DOE), and a major tech and defense hub in the Seattle area" },
  { code: "WV", name: "West Virginia", slug: "west-virginia", region: "Mid-Atlantic", keyFacts: "hosts the FBI's CJIS Division, IRS facilities, and NIOSH operations with growing federal presence" },
  { code: "WI", name: "Wisconsin", slug: "wisconsin", region: "Midwest", keyFacts: "home to Fort McCoy and significant defense manufacturing and VA healthcare operations" },
  { code: "WY", name: "Wyoming", slug: "wyoming", region: "Mountain", keyFacts: "hosts F.E. Warren Air Force Base and significant DOI land management and natural resource operations" },
];

export function getState(slug: string): State | undefined {
  return states.find((s) => s.slug === slug);
}

export function getAllStateSlugs(): string[] {
  return states.map((s) => s.slug);
}
