# Section 9 Compliance Audit — Hosting Terms, Free-Tier Quotas & Commercial-Use Rules

- **Audit Date:** `28 December 2026`
- **Project:** `Webnova Aura Enterprises` (Agency Demonstration Platform & Owner Control Panel)
- **Financial Mandate:** `PKR 0 / USD $0` Total Spend — **Zero Credit or Debit Card Permitted**
- **Audit Purpose:** Document the exact official pricing, resource quotas, inactivity/pause behaviors, backup limitations, and Terms of Service (commercial vs. non-commercial) restrictions of every cloud platform used in this architecture prior to owner handover.

---

## 1. Executive Compliance Summary Table (As of 28 December 2026)

| Platform & Plan | Monthly Cost | Credit Card Required? | Commercial Agency Use Permitted? | Evaluation Demo Permitted? | Primary Hard Quota / Pause Behavior | Built-In Architectural Mitigation |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Netlify Free Plan** (`*.netlify.app`) | `USD $0 / PKR 0` | **No** | **Yes** (permitted within Free quota) | **Yes** | **300 credits/month** (~15 GB bandwidth or ~20 prod deploys); **hard pause** until next monthly reset if exhausted (zero overage charges) | Optimized SVG/font bundle, minimal rebuilds needed because `/admin` CMS edits update live via SSR without redeploying |
| **Vercel Hobby Plan** (`*.vercel.app`) | `USD $0 / PKR 0` | **No** | **NO — Restricted to personal, non-commercial use** (Commercial requires Pro `$20/mo`) | **Yes** (non-commercial technical evaluation demo only) | 100 GB Fast Data Transfer, 1M Edge Requests, 1M Function Invocations; fair-use suspension if used for commercial business promotion | Explicitly flagged below: Owner must confirm non-commercial evaluation status on Vercel or run commercial launch on **Netlify Free** |
| **Supabase Free Plan** (`*.supabase.co`) | `USD $0 / PKR 0` | **No** | **Yes** | **Yes** | 500 MB Postgres DB, 1 GB Storage, 50k MAU, 5 GB egress; **pauses after 7 consecutive days of complete inactivity**; no automated cloud backups | 1-click dashboard unpause + safe SSR default-seed fallback + `/admin` **1-Click Full JSON Backup & CSV Enquiry Exporter** |
| **GitHub Free** (`github.com`) | `USD $0 / PKR 0` | **No** | **Yes** | **Yes** | Unlimited public & private repositories; 2,000 GitHub Actions mins/mo (not consumed because Netlify/Vercel run their own build pipelines) | Full source repository owned directly by Owner's GitHub account |

---

## 2. Platform-by-Platform Audit Details

### 2.1 Netlify — Free Plan (`*.netlify.app`)

- **Verified Cost & Card Policy:** `USD $0.00 / PKR 0` per month. Sign-up via GitHub or email requires **no credit card**. Because no payment method is attached, accidental overage billing is impossible.
- **Included Monthly Quotas (Credit-Based Free Tier):**
  - **300 credits / month** included automatically every billing cycle.
  - Approximate credit consumption equivalents:
    - **Production Deploys:** `15 credits` per production build/deploy (~20 full production code deploys/month if zero bandwidth used; **Deploy Previews cost 0 credits / unlimited**).
    - **Bandwidth / Egress:** `10 credits` per GB (~30 GB max if zero deploys, or ~15 GB bandwidth alongside regular monthly code deploys).
    - **Web Requests & Compute:** `3 credits` per 10,000 web requests; `5 credits` per GB-hour of serverless SSR compute.
  - Free automatic **Let's Encrypt HTTPS / TLS** certificate on `*.netlify.app` (and free custom domain DNS/SSL support if the owner later purchases a domain independently).
- **Exhaustion / Pause Behavior:**
  - If a site consumes all 300 monthly credits before the monthly reset date, Netlify places the project into a **temporary hard pause** until the next monthly cycle resets (or until an owner voluntarily upgrades). It **never** auto-bills or demands a card on the Free tier.
- **Acceptable Use & Commercial Terms:**
  - Netlify's Free plan **permits both demonstration websites and commercial small-business/agency websites**, provided they comply with Netlify's general Acceptable Use Policy (no phishing, malware, illegal content, or abusive compute mining).
- **Recommendation for Webnova Aura Enterprises:**
  - **Primary recommended `PKR 0` production host** whenever the owner transitions from technical evaluation to real commercial agency promotion without a hosting budget.

---

### 2.2 Vercel — Hobby Plan (`*.vercel.app`)

- **Verified Cost & Card Policy:** `USD $0.00 / PKR 0` per month. Sign-up via GitHub or email requires **no credit card**.
- **Included Monthly Quotas:**
  - **Fast Data Transfer:** `100 GB / month`
  - **Edge Requests:** `1,000,000 / month`
  - **Serverless / Fluid Compute Invocations:** `1,000,000 invocations / month` (up to `100 GB-hours` execution)
  - **Builds:** Up to `6,000 build execution minutes / month`, `100 deployments / day`
  - Automatic HTTPS on `*.vercel.app`.
- **CRITICAL SECTION 9 TERMS OF SERVICE & FAIR USE DISCLOSURE (Commercial Restriction):**
  - Under **Vercel's Terms of Service & Fair Use Guidelines**, the **Hobby Plan (`$0`) is strictly restricted to personal, non-commercial use** (including personal portfolios, learning projects, open-source previews, and **non-commercial technical evaluation / assignment demonstrations**).
  - Using a Vercel Hobby deployment to actively market a for-profit commercial agency, sell paid services, or run commercial client campaigns violates Vercel's Hobby Fair Use Policy and requires **Vercel Pro (`USD $20 / user / month`)**, which requires a payment card.
- **Required Owner Decision & Action Gate:**
  1. **During Assignment Evaluation & Technical Demo Testing:** Deploying `Webnova Aura Enterprises` (with explicit demo disclaimers, fictional portfolio badges, and placeholder contact info) on Vercel Hobby for non-commercial technical evaluation aligns with evaluation testing.
  2. **Before Real Commercial Launch:** If the owner converts the site into an active commercial storefront/agency lead-generation site and wishes to remain at **`PKR 0` with no credit card**, the owner **must serve commercial traffic from the Netlify Free deployment** (and delete or unpublish the Vercel Hobby deployment, or upgrade Vercel to Pro once budget permits).

---

### 2.3 Supabase — Free Plan (`*.supabase.co`)

- **Verified Cost & Card Policy:** `USD $0.00 / PKR 0` per month (up to 2 active Free projects per organization). Sign-up requires **no credit card**.
- **Included Monthly Quotas:**
  - **PostgreSQL Database Size:** `500 MB` (sufficient for tens of thousands of CMS revisions and `> 250,000` text enquiry records).
  - **File Storage:** `1 GB` (`50 MB` max single file upload).
  - **Database & Storage Egress:** `5 GB` uncached egress + `5 GB` cached egress per month.
  - **Authentication:** `50,000 Monthly Active Users (MAUs)` (our Owner Control Panel typically uses `1–3` admin users).
  - **Edge Functions / Realtime:** Not required by our lean SSR + RLS architecture.
- **CRITICAL OPERATIONAL LIMITS & ARCHITECTURAL MITIGATIONS:**
  1. **7-Day Complete Inactivity Pause:**
     - *Rule:* Supabase automatically pauses Free-tier projects that receive **zero database queries for 7 consecutive days**.
     - *Impact:* While paused, live database writes (`/api/enquiry` and `/admin` saves) will pause until restored; after 90 days paused, storage objects may be archived for manual download.
     - *Mitigation Built Into Our Code & Handover:*
       - The public Next.js frontend includes graceful fallback rendering to `DEFAULT_SITE_BUNDLE` so pages never crash with HTTP 500 if a free database is mid-pause.
       - Waking a paused project takes **1 click** (`Restore project`, ~60 seconds, `PKR 0`) inside the Owner's Supabase Dashboard, documented step-by-step in [`docs/OWNER_MANUAL_STEP_BY_STEP.md`](OWNER_MANUAL_STEP_BY_STEP.md#83-waking-a-paused-free-tier-database-supabase-7-day-inactivity-rule).
  2. **No Automated Cloud Backups on Free Tier:**
     - *Rule:* Point-in-Time Recovery (PITR) and automated daily cloud snapshots are paid Pro features (`$25/mo`).
     - *Mitigation Built Into `/admin`:*
       - We engineered a **1-Click Full Site JSON Backup & Restore** utility plus a **1-Click Enquiries CSV Exporter** directly inside `/admin` so the owner can archive full site + lead backups to local disk or Google Drive at `PKR 0`.
  3. **Built-In Auth Email Rate Limit (2–4 emails/hour without custom SMTP):**
     - *Rule:* Supabase's default built-in auth mailer limits password-reset/invite emails per hour unless custom SMTP is attached.
     - *Mitigation:* Owner admin accounts are created directly in Supabase Auth with `Auto Confirm User` enabled, and visitor contact submissions are persisted directly to `public.enquiries` with transparent UI confirmation that outbound email notifications are not configured in zero-budget demo mode.

---

## 3. Compliance Sign-Off Checklist (Section 9)

- [x] Total setup and monthly recurring cost verified at **`PKR 0 / USD $0.00`**.
- [x] Zero credit cards, debit cards, virtual cards, or time-bombed paid trials required on any platform.
- [x] Netlify Free 300-credit monthly quota and hard-pause behavior documented transparently.
- [x] Vercel Hobby **non-commercial Fair Use restriction** explicitly flagged so the owner never unknowingly violates Vercel ToS during future commercial launch.
- [x] Supabase Free **7-day inactivity pause** and **lack of automated cloud backups** documented alongside working in-app JSON/CSV backup tools.
