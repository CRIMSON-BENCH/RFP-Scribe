export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string; // ISO
  readTime: string;
  author: string;
  body: string; // markdown
  related: string[];
}

export const blogPosts: BlogPost[] = [
  {
    slug: "how-to-read-section-l-and-section-m",
    title: "How to Read Section L and Section M (and Win Before You Write)",
    excerpt:
      "Section L tells you how to submit; Section M tells you how you're scored. Build your outline from L, cross-check against M, and you win points before writing a word.",
    category: "Proposals",
    date: "2026-11-18",
    readTime: "6 min read",
    author: "RFPScribe Team",
    body: `## The two sections that decide your score

Every federal solicitation hides the answer key in plain sight. **Section L** (Instructions to Offerors) tells you exactly how to format and submit your proposal. **Section M** (Evaluation Factors) tells you exactly how the government will score it. Read them together, before you write anything, and you turn a blank page into a checklist.

## Build the outline from Section L

Extract every "shall" and "must" from Section L and turn each into a heading. Section L dictates volume order, page limits, font, margins, and file naming. Violating any of these can make your proposal non-compliant — rejected before it is even read.

- List every required volume and its page limit
- Note formatting rules (font, spacing, margins)
- Map the required order of sections exactly

## Score the outline against Section M

Now overlay Section M. Each evaluation factor has a weight; your page allocation should track those weights. If "Technical Approach" is the most heavily weighted factor, it deserves the most real estate and your sharpest proof points.

Write a one-line compliance note under each heading: which Section M factor it answers, and the single strongest piece of evidence you will use. If a heading answers no factor, cut it.

## Turn it into a compliance matrix

A compliance matrix lists every requirement beside the section and page where you address it. Attach it as an appendix even when it is not required — it signals discipline and gives your own team a final check before submission.

RFPScribe's compliance-matrix tool builds this for you from the raw solicitation text, maps each requirement to a section, and flags anything you have not yet addressed.`,
    related: ["capability-statement-that-wins", "past-performance-that-scores"],
  },
  {
    slug: "capability-statement-that-wins",
    title: "The One-Page Capability Statement That Actually Wins Meetings",
    excerpt:
      "A capability statement is a sales tool, not a résumé. Lead with differentiators, prove past performance, and make your codes and contacts impossible to miss.",
    category: "Capture",
    date: "2026-11-10",
    readTime: "5 min read",
    author: "RFPScribe Team",
    body: `## It is a sales tool, not a résumé

A capability statement exists to get you a meeting or a sources-sought response. Contracting officers skim dozens of them. Yours has about ten seconds to say who you are, what you do better than anyone, and how to buy from you.

## The five blocks that matter

1. **Core competencies** — three to five capabilities in the buyer's language, not yours.
2. **Differentiators** — why you over the incumbent. Be specific and provable.
3. **Past performance** — three relevant contracts with agency, value, and a one-line outcome.
4. **Company data** — UEI, CAGE, NAICS codes, certifications, set-aside status.
5. **Contact** — a name, a direct line, and an email, above the fold.

## Write to the buyer's codes

Match your NAICS codes and keywords to the opportunities you actually want. A capability statement full of codes you can win against beats one that lists everything you have ever touched.

## Keep it to one page

One page, PDF, named clearly (\`CompanyName_Capability_Statement.pdf\`). Two columns, scannable, with your certifications as recognizable badges. RFPScribe's capability-statement generator produces this from your profile and tailors it per agency.`,
    related: ["sam-gov-registration-checklist", "how-to-read-section-l-and-section-m"],
  },
  {
    slug: "sam-gov-registration-checklist",
    title: "The SAM.gov Registration Checklist for First-Time Contractors",
    excerpt:
      "Registration is free, takes about an hour of prep, and unlocks every federal opportunity. Here is the exact order to do it in.",
    category: "Getting Started",
    date: "2026-11-02",
    readTime: "5 min read",
    author: "RFPScribe Team",
    body: `## Register once, bid everywhere

You cannot be awarded a federal contract without an active SAM.gov registration. It is free — anyone charging you to register is reselling a free government service.

## Do it in this order

1. **Get a UEI** — the Unique Entity ID is assigned inside SAM.gov; it replaced the DUNS number.
2. **Gather your basics** — legal business name, physical address, bank routing/account for EFT, and your TIN exactly as the IRS has it.
3. **Pick your NAICS codes** — the codes that describe what you sell. These drive which opportunities find you.
4. **Choose your size and set-asides** — small business, 8(a), WOSB, SDVOSB, HUBZone as applicable.
5. **Complete the reps and certs** — the annual representations the government relies on.

## Watch the renewal

Registration lapses after one year. An expired registration makes you ineligible for award at the worst possible moment. Calendar the renewal 60 days early.

## Then turn on the feed

Once active, set up an opportunity feed by NAICS and set-aside so new solicitations come to you. RFPScribe's SAM.gov feed scores each one against your profile so you only read the bids worth reading.`,
    related: ["capability-statement-that-wins", "grants-gov-vs-sam-gov"],
  },
  {
    slug: "price-to-win-basics",
    title: "Price-to-Win, Explained Without the Jargon",
    excerpt:
      "Price-to-win is not your cost plus a margin. It is the price that wins given the competition, the budget, and how the agency will evaluate cost.",
    category: "Pricing",
    date: "2026-10-24",
    readTime: "6 min read",
    author: "RFPScribe Team",
    body: `## Cost is what you spend. Price-to-win is what you bid.

New contractors price from the bottom up: cost plus margin. Winners price from the outside in — they estimate the number that beats the field and still delivers, then work backward to see if they can afford it.

## The three inputs

- **The competition** — who else bids, and how aggressively. The incumbent usually knows the real level of effort and prices tight.
- **The budget** — the agency's available funding, visible in prior awards, market research, and sometimes the solicitation itself.
- **The evaluation** — is it lowest-price technically acceptable (LPTA) or best value (trade-off)? LPTA rewards the sharpest compliant price; best value lets a stronger technical story justify a premium.

## Build a defensible number

Triangulate from historical awards (USAspending.gov), the incumbent's likely rates, and your own cost realism. Then sanity-check: can you deliver at that price without a loss? If not, either find efficiencies or no-bid.

## Do not guess alone

RFPScribe's price-to-win tool combines award history and your inputs into a range with stated assumptions and confidence — so you walk into the pricing meeting with a number you can defend, not a hunch.`,
    related: ["how-to-read-section-l-and-section-m", "teaming-agreements-primer"],
  },
  {
    slug: "teaming-agreements-primer",
    title: "Teaming Agreements: When to Prime, When to Sub, and What to Lock Down",
    excerpt:
      "The right teaming structure fills your capability gaps and satisfies the set-aside. Get the workshare and exclusivity in writing before you bid.",
    category: "Capture",
    date: "2026-10-15",
    readTime: "6 min read",
    author: "RFPScribe Team",
    body: `## Team to fill a gap, not to look bigger

Team when you genuinely lack a capability, a clearance, a past-performance record, or the capacity to perform. Teaming to pad a page count adds coordination cost without adding score.

## Prime or sub?

- **Prime** if you hold the set-aside the solicitation requires and can perform the primary work. On most small-business set-asides, the prime must self-perform a minimum percentage — know that limitation on subcontracting before you commit.
- **Sub** if a larger or better-positioned partner leads and you bring a specific, scored capability.

## Lock these down in the teaming agreement

1. **Workshare** — the percentage and the specific scope each party performs.
2. **Exclusivity** — neither party teams with a competitor on this bid.
3. **Proposal roles** — who writes what, by when.
4. **Post-award terms** — the subcontract framework if you win.

## Find the right partner

Search SBA's Dynamic Small Business Search and SAM.gov by NAICS and set-aside, and GSA eLibrary for schedule holders. RFPScribe's teaming-partner finder profiles the ideal partner for your gaps and the structure your set-aside requires.`,
    related: ["price-to-win-basics", "capability-statement-that-wins"],
  },
  {
    slug: "past-performance-that-scores",
    title: "Writing Past Performance That Actually Scores",
    excerpt:
      "Evaluators score relevance, not size. Pick the three contracts closest to this scope, and connect each one to the current requirement in a sentence.",
    category: "Proposals",
    date: "2026-10-04",
    readTime: "5 min read",
    author: "RFPScribe Team",
    body: `## Relevance beats size

Your biggest contract is not automatically your best past-performance reference. Evaluators score how closely a prior effort matches this solicitation in scope, size, and complexity. A $2M job that mirrors the work beats a $50M job that does not.

## The anatomy of a strong reference

- Contract number, agency, and period of performance
- Dollar value and your role (prime or sub)
- A current, reachable point of contact
- A two-to-three sentence narrative connecting that work to *this* requirement

## Make the connection explicit

Do not make the evaluator do the matching. State it: "Like this requirement, that effort demanded a 24×7 SOC under a FedRAMP boundary; we stood it up in 60 days and sustained a 99.95% uptime." Specific, measurable, relevant.

## Keep your references warm

Ask your points of contact before you list them, and keep a short, current write-up of each major contract on hand. RFPScribe's past-performance writer turns your project facts into relevance-matched narratives for each new bid.`,
    related: ["how-to-read-section-l-and-section-m", "capability-statement-that-wins"],
  },
  {
    slug: "sbir-phase-1-proposal-guide",
    title: "The SBIR Phase I Proposal, Start to Finish",
    excerpt:
      "SBIR funds R&D with commercial potential. Phase I proves feasibility. Nail the innovation, the technical objectives, and the commercialization story.",
    category: "Grants",
    date: "2026-09-22",
    readTime: "7 min read",
    author: "RFPScribe Team",
    body: `## What SBIR rewards

The Small Business Innovation Research program funds high-risk, high-reward R&D with a path to commercialization. Phase I (typically six to twelve months) proves technical feasibility; Phase II develops the prototype; Phase III commercializes.

## The Phase I proposal, section by section

1. **Identification and significance of the problem** — the need, in the agency's terms.
2. **Phase I technical objectives** — specific, measurable feasibility questions you will answer.
3. **Work plan** — tasks, methods, and milestones mapped to those objectives.
4. **Related work** — your team's relevant expertise and prior results.
5. **Commercialization** — who buys this, how big the market is, and your path to revenue.

## Where proposals lose points

- Objectives that are activities ("we will research") rather than testable outcomes
- A commercialization section written as an afterthought
- Innovation claims with no comparison to the state of the art

## Make the innovation unmistakable

Say plainly what is new and why it matters, and compare it to what exists today. RFPScribe drafts and red-teams SBIR narratives against the solicitation's review criteria so your feasibility and commercialization stories both land.`,
    related: ["grants-gov-vs-sam-gov", "price-to-win-basics"],
  },
  {
    slug: "grants-gov-vs-sam-gov",
    title: "Grants.gov vs SAM.gov: Which One Do You Actually Need?",
    excerpt:
      "They look similar and overlap, but they serve different money. Contracts flow through SAM.gov; federal grants flow through Grants.gov. Most contractors need both.",
    category: "Getting Started",
    date: "2026-09-10",
    readTime: "4 min read",
    author: "RFPScribe Team",
    body: `## Two systems, two kinds of money

**SAM.gov** is where you register to do business with the government and where federal *contract* opportunities are posted. **Grants.gov** is where federal *grant* opportunities are posted and where you apply for them.

A contract buys a specific deliverable for the government's direct benefit. A grant funds a project for a public purpose — research, services, community programs — where the government is the sponsor, not the customer.

## You probably need both

- Register in **SAM.gov** first — it issues your UEI, which Grants.gov requires.
- Use **SAM.gov** to find and bid contracts.
- Use **Grants.gov** to find and apply for grants, with your SAM.gov UEI linked.

## The writing is different

A proposal persuades an evaluator you are the best value for a defined scope. A grant narrative persuades a sponsor your project is worth funding against a public mission — significance, approach, and outcomes matter more than price.

RFPScribe handles both: opportunity search across SAM.gov, compliant proposal drafting for contracts, and grant-narrative drafting for Grants.gov programs — metered, so you only pay for the AI you run.`,
    related: ["sam-gov-registration-checklist", "sbir-phase-1-proposal-guide"],
  },
];

export function getAllBlogSlugs(): string[] {
  return blogPosts.map((p) => p.slug);
}

export function getBlogPost(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug);
}
