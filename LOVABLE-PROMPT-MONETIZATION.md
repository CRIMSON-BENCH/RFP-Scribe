# Lovable Prompt — Full Monetization: Services, Stripe Products, Dashboard Tabs, Database

Copy everything below the line and paste it into Lovable.

---

Pull the latest from GitHub. The repo has new service pages and data files. Your job is:

1. Register service routes
2. Create all Stripe products and prices
3. Add new dashboard tabs
4. Create new database tables
5. Update the pricing page with an Add-Ons section
6. Update the footer

---

## PART 1: REGISTER SERVICE ROUTES

Register TanStack routes for the new services section:

**Hub page:**
- `/services` — static route that lists all services grouped by category (AI Document Services, Intelligence Subscriptions, Training & Certification, Enterprise Solutions, Marketplace). Each service card shows name, short description, price, and links to `/services/${service.slug}`.

**Detail pages:**
- `/services/$slug` — dynamic route using `getAllServiceSlugs()` from `src/data/services.ts` to resolve the slug. Each detail page shows the full service description, pricing, features list, and a "Buy Now" or "Subscribe" button wired to Stripe. If slug doesn't match, show a "Service not found" fallback with a link back to `/services`.

**IMPORTANT:** Use `service.slug` directly from the data file. Never generate slugs by transforming the service name.

---

## PART 2: CREATE STRIPE PRODUCTS AND PRICES

Create ALL of the following Stripe products and prices. Group them exactly as shown.

### One-Time / Per-Use Products

| Product | Price | Type |
|---------|-------|------|
| Past Performance Narrative Writer | $5 | one-time |
| Capability Statement Generator | $10 | one-time |
| RFP Plain-English Summary | $3 | one-time |
| Pricing Volume Builder | $10 | one-time |
| Oral Presentation Script | $25 | one-time |
| Q&A Response Generator | $2 | one-time |
| Contract Modification Writer | $10 | one-time |
| Key Personnel Resume Formatter | $3 | one-time |
| Cost Volume Calculator | $15 | one-time |
| Technical Volume Outline Generator | $5 | one-time |
| Competitive Intelligence Report | $20 | one-time |
| Win/Loss Analysis Report | $15 | one-time |
| Source Selection Simulator | $8 | one-time |
| Compliance & Readability Scan | $2 | one-time |
| Price-to-Win Estimator | $12 | one-time |
| Priority Processing (per use) | $5 | one-time |
| GovCon Masterclass — Basics | $99 | one-time |
| GovCon Masterclass — Advanced | $199 | one-time |
| GovCon Masterclass — Expert | $299 | one-time |
| Proposal Writing Certification | $199 | one-time |
| Bulk Credit Pack — 50 drafts | $75 | one-time |
| Bulk Credit Pack — 100 drafts | $125 | one-time |
| Bulk Credit Pack — 250 drafts | $250 | one-time |

For each one-time product: create a Stripe product with the name above and a single one-time price in USD. Wire each to a checkout flow triggered by the "Buy Now" button on its service detail page.

### Subscription Products

| Product | Price | Billing |
|---------|-------|---------|
| Incumbent Tracker | $29/mo | monthly |
| Solicitation Monitor | $12/mo | monthly |
| Annual Procurement Calendar | $29/year | yearly |
| Team Seat (per seat) | $15/seat/mo | monthly, metered per seat |
| Priority Processing (unlimited) | $29/mo | monthly |
| Live Webinar Series | $19/mo | monthly |
| Proposal Boilerplate Library | $9/mo | monthly |
| Evaluation Criteria Database | $19/mo | monthly |
| Wage Determination Auto-Lookup | $7/mo | monthly |
| White-Label Platform | $499/mo | monthly |
| PTAC/SBDC Partnership | $99/mo | monthly |

For each subscription product: create a Stripe product with the name above and a recurring price at the interval shown. Wire each to a Stripe Checkout subscription flow triggered by the "Subscribe" button on its service detail page. After successful subscription, record the active subscription in the user's profile.

### Marketplace (Commission-Based)

| Product | Commission |
|---------|-----------|
| Proposal Review Marketplace | 20% per review |

This is handled via Stripe Connect or manual commission tracking. When a review is completed and payment is collected, 20% goes to RFP Scribe and 80% goes to the reviewer. Track commission amounts in the `review_orders` table.

---

## PART 3: NEW DASHBOARD TABS

Add these new tabs to the dashboard sidebar navigation (below the existing tabs):

### Services Tab
- Shows all purchased one-time services with purchase date and status
- Shows all active subscriptions with next billing date and cancel option
- Usage counters for per-use services (e.g., "Priority Processing: 3 uses this month")
- "Browse All Services" link to `/services`

### Intelligence Tab
- **Incumbent Tracker** section:
  - "Track New Contract" button opens a form (contract number, incumbent name, agency, NAICS, end date, recompete date, notes)
  - List tracked contracts as cards with key dates highlighted
  - Visual timeline showing upcoming recompete dates
  - Only visible if user has active Incumbent Tracker subscription; otherwise show subscribe CTA
- **Solicitation Monitor** section:
  - "Watch a Solicitation" button opens a form (solicitation number, title, agency)
  - List watched solicitations with status badge (Active / Amended / Closed), amendment count, last checked timestamp
  - Only visible if user has active Solicitation Monitor subscription; otherwise show subscribe CTA
- **Procurement Calendar** section:
  - Calendar view showing tracked contract end dates and recompete dates
  - Only visible if user has active Annual Procurement Calendar subscription; otherwise show subscribe CTA
- **Competitive Intelligence** section:
  - "Generate Report" button for on-demand competitive intelligence reports ($20 each)
  - List past reports with download option

### Training Tab
- **Course Library** section:
  - Cards for each course: GovCon Masterclass Basics ($99), Advanced ($199), Expert ($299)
  - Show "Enrolled" badge and progress bar if purchased
  - "Enroll Now" button triggers Stripe one-time checkout
- **Webinar Schedule** section:
  - Upcoming webinar list (placeholder schedule)
  - Only visible if user has active Live Webinar Series subscription; otherwise show subscribe CTA
- **Certification Progress** section:
  - Proposal Writing Certification ($199) with progress tracker
  - Show completion percentage and "Get Certified" or "Continue" button
  - Certificate download button when completed

### Team Tab
- **Manage Team** section:
  - "Invite Member" button opens a form (email, role: admin/writer/reviewer)
  - List team members with name, email, role badge, active/inactive toggle, remove button
  - Seat count vs. plan (show number of active seats and per-seat cost of $15/mo)
  - Only visible if user has at least one Team Seat subscription; otherwise show subscribe CTA
- **Role Permissions** info panel explaining what each role can do:
  - Admin: Full access, manage team, billing
  - Writer: Create and edit proposals, use AI tools
  - Reviewer: Review proposals, leave comments

### Marketplace Tab
- **Submit for Review** section:
  - Select a proposal from the user's proposal list
  - Choose a reviewer from the marketplace (browse by specialty, rate, rating)
  - "Request Review" button creates a review order and charges the requester
- **Browse Reviewers** section:
  - Grid of reviewer profile cards showing: name, specialties, hourly rate, rating (stars), review count, bio excerpt
  - Filter by specialty, sort by rating or price
  - "View Profile" opens full reviewer details
- **My Reviews** section (for users who are also reviewers):
  - "Create Reviewer Profile" button if not yet a reviewer
  - List incoming review requests with accept/decline buttons
  - Active reviews with status and deadline

---

## PART 4: DATABASE TABLES

Create all of the following tables in Supabase. Enable RLS on every table. Users can only read/write their own rows unless noted otherwise.

### service_purchases
```
id              uuid, primary key, default gen_random_uuid()
user_id         uuid, references auth.users, not null
service_slug    text, not null
stripe_payment_id text, not null
status          text, not null, default 'completed'
                — allowed values: 'completed', 'pending', 'refunded'
created_at      timestamptz, default now()
```
RLS: Users can SELECT and INSERT their own rows (user_id = auth.uid()).

### team_members
```
id              uuid, primary key, default gen_random_uuid()
team_owner_id   uuid, references auth.users, not null
member_user_id  uuid, references auth.users, not null
role            text, not null, default 'writer'
                — allowed values: 'admin', 'writer', 'reviewer'
is_active       boolean, default true
created_at      timestamptz, default now()
```
RLS: Team owners can SELECT, INSERT, UPDATE, DELETE their own rows (team_owner_id = auth.uid()). Members can SELECT rows where member_user_id = auth.uid().

### incumbent_tracks
```
id              uuid, primary key, default gen_random_uuid()
user_id         uuid, references auth.users, not null
contract_number text, not null
incumbent_name  text, not null
agency          text, not null
naics_code      text, not null
end_date        date, not null
recompete_date  date, nullable
notes           text, nullable
created_at      timestamptz, default now()
```
RLS: Users can SELECT, INSERT, UPDATE, DELETE their own rows (user_id = auth.uid()).

### solicitation_watches
```
id                uuid, primary key, default gen_random_uuid()
user_id           uuid, references auth.users, not null
solicitation_number text, not null
title             text, not null
agency            text, not null
status            text, not null, default 'active'
                  — allowed values: 'active', 'amended', 'closed'
last_checked_at   timestamptz, default now()
amendments_count  integer, default 0
created_at        timestamptz, default now()
```
RLS: Users can SELECT, INSERT, UPDATE, DELETE their own rows (user_id = auth.uid()).

### course_enrollments
```
id              uuid, primary key, default gen_random_uuid()
user_id         uuid, references auth.users, not null
course_slug     text, not null
progress        integer, default 0
completed_at    timestamptz, nullable
stripe_payment_id text, not null
created_at      timestamptz, default now()
```
RLS: Users can SELECT and INSERT their own rows (user_id = auth.uid()). Users can UPDATE their own rows (for progress tracking).

### review_marketplace_listings
```
id              uuid, primary key, default gen_random_uuid()
reviewer_id     uuid, references auth.users, not null
specialties     text[], not null
hourly_rate     integer, not null
bio             text, not null
credentials     text, not null
rating          decimal, nullable
review_count    integer, default 0
is_active       boolean, default true
created_at      timestamptz, default now()
```
RLS: Reviewers can INSERT, UPDATE, DELETE their own rows (reviewer_id = auth.uid()). **All authenticated users can SELECT all active listings** (is_active = true) — this table is publicly readable for browsing the marketplace.

### review_orders
```
id              uuid, primary key, default gen_random_uuid()
requester_id    uuid, references auth.users, not null
reviewer_id     uuid, references auth.users, not null
proposal_id     uuid, nullable
status          text, not null, default 'requested'
                — allowed values: 'requested', 'accepted', 'in_review', 'completed', 'cancelled'
price_paid      integer, not null
commission_amount integer, not null
reviewer_notes  text, nullable
created_at      timestamptz, default now()
completed_at    timestamptz, nullable
```
RLS: Requesters can SELECT their own rows (requester_id = auth.uid()). Reviewers can SELECT and UPDATE rows where reviewer_id = auth.uid(). Requesters can INSERT new orders.

### bulk_credits
```
id                uuid, primary key, default gen_random_uuid()
user_id           uuid, references auth.users, not null
credits_purchased integer, not null
credits_remaining integer, not null
stripe_payment_id text, not null
created_at        timestamptz, default now()
expires_at        timestamptz, nullable
```
RLS: Users can SELECT their own rows (user_id = auth.uid()). INSERT on successful Stripe payment only.

---

## PART 5: UPDATE PRICING PAGE

Below the existing plan comparison cards on `/pricing`, add a new section titled **"Add-Ons & Services"** with four grouped subsections. Each item shows the name, price, and an "Add to plan" button that triggers the appropriate Stripe checkout.

### AI Document Services
| Service | Price | Button |
|---------|-------|--------|
| Past Performance Narrative Writer | $5 | Add to plan |
| Capability Statement Generator | $10 | Add to plan |
| RFP Plain-English Summary | $3 | Add to plan |
| Pricing Volume Builder | $10 | Add to plan |
| Oral Presentation Script | $25 | Add to plan |
| Q&A Response Generator | $2 | Add to plan |
| Contract Modification Writer | $10 | Add to plan |
| Key Personnel Resume Formatter | $3 | Add to plan |
| Cost Volume Calculator | $15 | Add to plan |
| Technical Volume Outline Generator | $5 | Add to plan |
| Compliance & Readability Scan | $2 | Add to plan |

### Intelligence Subscriptions
| Service | Price | Button |
|---------|-------|--------|
| Incumbent Tracker | $29/mo | Subscribe |
| Solicitation Monitor | $12/mo | Subscribe |
| Annual Procurement Calendar | $29/year | Subscribe |
| Competitive Intelligence Report | $20 each | Add to plan |
| Win/Loss Analysis Report | $15 each | Add to plan |
| Source Selection Simulator | $8 each | Add to plan |
| Price-to-Win Estimator | $12 each | Add to plan |
| Wage Determination Auto-Lookup | $7/mo | Subscribe |

### Training & Certification
| Service | Price | Button |
|---------|-------|--------|
| GovCon Masterclass — Basics | $99 | Enroll |
| GovCon Masterclass — Advanced | $199 | Enroll |
| GovCon Masterclass — Expert | $299 | Enroll |
| Proposal Writing Certification | $199 | Get Certified |
| Live Webinar Series | $19/mo | Subscribe |
| Bulk Credit Pack — 50 drafts | $75 | Buy |
| Bulk Credit Pack — 100 drafts | $125 | Buy |
| Bulk Credit Pack — 250 drafts | $250 | Buy |

### Enterprise Solutions
| Service | Price | Button |
|---------|-------|--------|
| Team Seat (per seat) | $15/seat/mo | Subscribe |
| Priority Processing (per use) | $5 | Add to plan |
| Priority Processing (unlimited) | $29/mo | Subscribe |
| Proposal Boilerplate Library | $9/mo | Subscribe |
| Evaluation Criteria Database | $19/mo | Subscribe |
| White-Label Platform | $499/mo | Contact Sales |
| PTAC/SBDC Partnership | $99/mo | Contact Sales |
| Proposal Review Marketplace | 20% commission | Browse Reviewers |

Style each group with a heading, a brief one-line description, and a grid of service cards matching the existing site styling (navy text, rounded corners, clean borders, subtle shadows). Keep the layout consistent with the plan cards above.

---

## PART 6: FOOTER UPDATE

In the site footer, add a **"Services"** link under the **Product** column. The link should point to `/services`. Place it after "Pricing" and before "How It Works" (or at the end of the Product column if those items don't exist). Do not change any other footer content or links.

---

## DO NOT MODIFY

Do not change any of the following existing content, styling, or files:

- Homepage layout and content
- Existing pricing plan cards (Solo, Pro, Agency) — only ADD the new Add-Ons section below them
- /glossary, /guides, /industries, /templates, /agencies, /certifications pages
- /privacy, /terms pages
- Header navigation structure
- Footer content (except adding the "Services" link as described above)
- Any data files in `src/data/` — use existing slugs and exports as-is
- Existing dashboard tabs (Overview, Proposals, Bid Scores, Company Brains, Alerts, Compliance, Billing) — only ADD new tabs alongside them
- Existing database tables and RLS policies — only ADD new tables
- Existing Stripe products and prices — only ADD new ones
- Any page component styling, colors, typography, or layout
