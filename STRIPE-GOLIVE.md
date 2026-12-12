# RFPScribe — Stripe & production go-live

Everything in the app is wired and builds green. Going live is **owner-gated**: it needs live Stripe keys, the Stripe catalog created, and one upstream dependency in the shared wallet. The app degrades cleanly until then (no keys → checkout returns `stripe_unconfigured`; the UI still renders).

## 1. Environment (RFPScribe Vercel project → Settings → Environment Variables)

| Var | Purpose |
| --- | --- |
| `STRIPE_SECRET_KEY` | Live secret key (`sk_live_…`). |
| `STRIPE_WEBHOOK_SECRET` | Signing secret for the webhook endpoint below (`whsec_…`). |
| `NEXT_PUBLIC_APP_ID` | `rfp` (product-id namespace). |
| `DATABASE_URL` | Shared Supabase — entitlements, purchases, and `rfp.token_grants`. |
| `ANTHROPIC_API_KEY` | Metered AI (via cb-core). |
| `CB_TOKEN_WALLET_URL` / `CB_WALLET_SERVICE_TOKEN` | Shared wallet service (`cb-wallet-six.vercel.app`) + service token. |
| `CLERK_SECRET_KEY` / `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` | Auth. |
| `SAM_GOV_API_KEY` | Optional — live SAM.gov radar (else sample data). |

Secrets live only in the Vercel env — never in chat or committed files.

## 2. Stripe catalog (create in the Stripe dashboard or via the Stripe MCP)

Product ids follow `{appId}_{family}_{slug}` (helpers in `src/lib/stripe.ts`):

- **6 subscription tiers** — Free / Starter $29 / Pro $79 / Team $199 / Agency $399 / Enterprise, each with **monthly + yearly (−20%)** prices.
- **Token packs** (`TOKEN_PACKS`): Starter $9 / 50k · Pro $39 / 250k · Capture $129 / 1M.
- **Bundles** (`BUNDLES`): premium single $19 · category $49 · all-access $99.
- **DFY packages** (`DFY_PACKAGES`): $500 / $1,500 / $2,500.
- **Funder-Match plans** (`MATCH_PLANS`): $19 / $49 monthly.

## 3. Webhook

- Endpoint: `https://<domain>/api/webhooks/stripe`
- Events: `checkout.session.completed`, `customer.subscription.deleted`
- The handler verifies the signature off the raw body, then: plans → `public.entitlements`; token packs → an **idempotent** `rfp.token_grants` ledger row (unique on the Stripe session id, so retries never double-grant), recording the exact token amount as `pending`.

## 4. The one upstream gate — wallet credit

Token packs are **recorded** (ledger, exact amounts, idempotent) but **not yet credited** to the spendable balance, because cb-core's `WalletClient` exposes only `balance / debit / settle / refund` — **no `credit()`**.

**To finish the Stripe→wallet loop:**
1. Add a `credit()` method to cb-core's `WalletClient` (and a credit endpoint on the wallet service at `cb-wallet-six.vercel.app`).
2. Add a reconciliation that, for each `rfp.token_grants` row where `status = 'pending'`, calls `wallet.credit(userId, tokens)` and flips it to `status = 'credited'` with `credited_at = now()`.

`pendingTokenTotal(userId)` in `src/lib/entitlements.ts` already sums the awaiting-credit balance for display or reconciliation. No RFPScribe code change is needed once `credit()` lands — only the reconciliation call.

## 5. Deploy

Build is green (`next build`). Create the Vercel project `rfpscribe`, set the env above, point the domain, create the Stripe catalog, register the webhook, then deploy. Do **not** merge the lane PRs to `main` until the owner approves the release.
