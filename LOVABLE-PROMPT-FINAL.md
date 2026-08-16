# Lovable Prompt — Backend + Dashboard Only

Copy everything below the line and paste it into Lovable.

Everything else (SEO pages, data files, page components, comparisons, FAR references, etc.) is already built in the GitHub repo. You only need to handle auth, payments, dashboard, and route registration.

---

Pull the latest from the GitHub repo (CRIMSON-BENCH/RFP-Scribe). The repo has many new data files and page components. Your job is:

1. Register all routes
2. Wire up auth, Stripe, and the dashboard
3. Fix the 2 remaining bugs

## PART 1: FIX REMAINING BUGS

### Bug 1: NAICS Detail Pages Crash
The /naics hub generates URLs using the full name, but the detail page can't find the data. Fix: use `page.slug` from `src/data/naics-pages.ts` for both the hub links AND the detail page lookup. Never generate slugs from names.

### Bug 2: Win Pages 404
Register a TanStack route for `/win/$slug` using `getWinPage(slug)` from `src/data/win-pages.ts`. Also register `/win` as a hub page listing all win pages grouped by state.

## PART 2: REGISTER NEW ROUTES

The repo now has new page components and data files. Register TanStack routes for ALL of these:

**New static routes (hub pages):**
- /agencies
- /certifications
- /contract-vehicles
- /set-asides
- /far
- /compare
- /tools
- /api-access

**New dynamic routes (detail pages):**
- /agencies/$slug — uses `getAllAgencySlugs()` from `src/data/agencies.ts`
- /certifications/$slug — uses `getAllCertificationSlugs()` from `src/data/certifications.ts`
- /contract-vehicles/$slug — uses `getAllContractVehicleSlugs()` from `src/data/contract-vehicles.ts`
- /set-asides/$slug — uses `getAllSetAsideSlugs()` from `src/data/set-asides.ts`
- /far/$clause — uses `getAllFarClauseSlugs()` from `src/data/far-clauses.ts`
- /compare/$slug — uses `getAllComparisonSlugs()` from `src/data/comparisons.ts`
- /tools/$slug — uses `getAllToolPageSlugs()` from `src/data/tools-pages.ts`

**IMPORTANT:** For each route, use the slug directly from the data file. Do not generate or transform slugs.

## PART 3: SUPABASE DATABASE

Create these tables:

### profiles (update existing)
- user_id (references auth.users)
- full_name, company_name, email
- plan (text, default "free") — "free", "solo", "pro", "agency"
- stripe_customer_id (text, nullable)
- draft_credits (integer, default 1)
- score_credits (integer, default 0)
- matrix_credits (integer, default 0)
- created_at, updated_at

### company_brains
- id (uuid, primary key)
- user_id (references auth.users)
- name (text)
- company_name (text)
- cage_code (text, nullable)
- uei_number (text, nullable)
- naics_codes (text[])
- certifications (text[])
- past_performance (jsonb)
- key_personnel (jsonb)
- company_description (text)
- differentiators (text)
- created_at, updated_at

### proposals
- id (uuid, primary key)
- user_id (references auth.users)
- brain_id (uuid, nullable, references company_brains)
- title (text)
- status (text) — "draft", "complete", "reviewed"
- rfp_source_url (text, nullable)
- content (jsonb, nullable)
- created_at, updated_at

### bid_reports
- id (uuid, primary key)
- user_id (references auth.users)
- brain_id (uuid, nullable, references company_brains)
- opportunity_title (text)
- naics_code (text)
- agency (text)
- overall_score (integer, 0-100)
- scores (jsonb)
- recommendation (text) — "GO", "CONDITIONAL GO", "NO-GO"
- analysis (text)
- created_at

### saved_alerts
- id (uuid, primary key)
- user_id (references auth.users)
- name (text)
- search_query (text)
- filters (jsonb)
- frequency (text) — "daily", "weekly"
- is_active (boolean, default true)
- last_sent_at (timestamp, nullable)
- match_count (integer, default 0)
- created_at

### compliance_matrices
- id (uuid, primary key)
- user_id (references auth.users)
- rfp_title (text)
- file_name (text)
- requirement_count (integer, default 0)
- status (text) — "processing", "complete", "failed"
- matrix_data (jsonb)
- created_at

### review_requests
- id (uuid, primary key)
- user_id (references auth.users)
- proposal_id (uuid, references proposals)
- status (text) — "pending", "in_review", "completed"
- reviewer_notes (text, nullable)
- price_paid (integer)
- created_at, completed_at (nullable)

### api_waitlist
- id (uuid, primary key)
- name (text)
- email (text)
- company (text)
- use_case (text)
- created_at

Enable RLS on all tables. Users can only read/write their own rows.

## PART 4: AUTH

Set up Supabase auth on `/signup` with:
- Google OAuth
- Email + password
- After sign-up: create a profile row with plan="free", draft_credits=1
- Redirect to /dashboard

Set up `/login` with same auth options, redirect to /dashboard.

## PART 5: STRIPE PRODUCTS

**One-time charges:**
| Product | Price |
|---------|-------|
| Bid/No-Bid Score | $1 |
| Pay-Per-Draft | $2 |
| Score + Draft Bundle | $2.50 |
| Compliance Matrix | $5 |
| Expert Review | $49 |

**Subscriptions:**
| Plan | Price | Drafts | Brains | Scores | Matrices | Alerts |
|------|-------|--------|--------|--------|----------|--------|
| Solo | $19/mo | 10/mo | 1 | 5/mo | 1/mo | 3 |
| Pro | $49/mo | Unlimited | 2 | 10/mo | 3/mo | 10 |
| Agency | $149/mo | Unlimited | 5 | Unlimited | Unlimited | Unlimited |

**Add-ons:**
- Extra Company Brain: $9/mo each
- Extra Alert: $7/mo each

After successful payment, update the user's profile: set plan, reset credits for the billing period.
Add a "Manage Billing" link in the dashboard that opens Stripe Customer Portal.

## PART 6: DASHBOARD

Protected route (must be logged in). Sidebar nav with:

**Overview tab:**
- Welcome message with plan badge
- Quick stats cards: Drafts This Month, Scores This Month, Active Alerts
- Usage meters showing used/limit for drafts, scores, brains
- Quick action buttons: "New Proposal", "Score Opportunity", "Create Brain"
- If free plan: upgrade banner

**Proposals tab:**
- "New Proposal" button → form to paste SAM.gov URL or upload RFP (PDF/DOCX)
- List of past proposals with status badge, date, title
- After generating a draft, show upsell: "Get Expert Review — $49"

**Bid Scores tab:**
- "Score an Opportunity" button → form with opportunity details
- Select Company Brain for personalized scoring
- Results: circular gauge (0-100), 5 dimension bars, GO/NO-GO badge, narrative
- "Draft this proposal — $2" CTA on results

**Company Brains tab:**
- "Create Company Brain" button → multi-step wizard:
  - Step 1: Company basics (name, CAGE, UEI, NAICS, certs)
  - Step 2: Past performance (add contracts)
  - Step 3: Key personnel
  - Step 4: Differentiators & description
- List existing Brains as cards with edit/delete
- Brain count vs plan limit
- "Add Brain — $9/mo" if at limit

**Alerts tab:**
- "Create Alert" button → form with keywords, NAICS filter, agency filter, state, frequency
- List saved alerts with toggle, match count, delete
- Alert count vs plan limit

**Compliance tab:**
- "Generate Matrix" button → upload RFP (PDF/DOCX)
- List past matrices with download button
- Matrix count vs plan limit

**Billing tab:**
- Current plan display
- "Manage Billing" → Stripe Customer Portal
- "Upgrade" buttons for each plan

## PART 7: API ACCESS PAGE

Create `/api-access` with:
- H1: "Embed RFP Scribe in Your Workflow"
- 3 use case cards (Consultancies, BD Platforms, PTAC Offices)
- Pricing: Starter $299/mo, Growth $599/mo, Enterprise $999/mo
- "Join Waitlist" form → saves to api_waitlist table
- Add footer link

## PART 8: PRICING PAGE UPDATE

Update /pricing to show the new features included in each plan. Add rows for:
- Company Brains (0 / 1 / 2 / 5)
- Bid Scores (0 / 5 / 10 / Unlimited)
- Compliance Matrices (0 / 1 / 3 / Unlimited)
- Saved Alerts (1 / 3 / 10 / Unlimited)
- Expert Reviews (0 / 0 / 0 / 2/mo)

## PART 9: FOOTER UPDATE

Add new columns/links:
- Resources: Templates, Guides, Glossary, FAR Reference
- Discover: Industries, NAICS Codes, Agencies, Contract Vehicles
- Tools: SAM.gov Search, Bid Scorer, Compliance Matrix, Compare Tools
- Company: Pricing, API Access, Privacy, Terms

## DO NOT MODIFY

- Do not change any page content, styling, or data files
- Do not rename slugs
- Do not modify existing working routes
- Only add routes, auth, Stripe, dashboard, and the API access page
