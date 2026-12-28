# Webnova Aura Enterprises — Agency Website & Sovereign Owner Control Panel (Zero-Budget Demo)

> **Official Brand Name:** `Webnova Aura Enterprises`  
> **Financial Constraint:** `PKR 0 / USD $0` — 100% Free-Tier Stack, **Zero Credit Card Required**  
> **Compliance Baseline:** Demonstration Build — All portfolio items are explicitly labelled `"Demo Concept — Not a Client Project"` and all default contact endpoints use transparent sample placeholders (`demo@example.com`, `+92 300 0000000 (DEMO)`).

---

## 1. Architecture Overview

**Webnova Aura Enterprises** is a full-stack, server-rendered Next.js 15 App Router web agency platform paired with an authenticated **Owner Control Panel (`/admin`)** and a **Supabase Free-Tier PostgreSQL + Row Level Security (RLS)** persistence engine.

Every public page is dynamically server-rendered (`export const dynamic = "force-dynamic"`), meaning edits made by the agency owner inside `/admin`—including brand identity, page copy, service cards, fictional portfolio concepts, FAQs, contact placeholders, `robots.txt` indexing controls, and `<title>` / `<meta>` / Open Graph SEO tags—appear **immediately in the live server-rendered HTML page source** without requiring source-code edits or manual rebuilds.

### Dual-Mode Persistence Engine

1. **Production Cloud Mode (Supabase Free Tier — PKR 0, No Card):**
   - Activated automatically whenever `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` are configured.
   - Uses Supabase Auth (`@supabase/ssr`) with HTTP-only session cookies and PostgreSQL Row Level Security (`supabase/migrations/001_webnova_schema_and_rls.sql`) so only allowlisted owner/admin accounts can mutate CMS content or read/triage private enquiries.
2. **Local Zero-Config Evaluation Sandbox Mode:**
   - Activated automatically during local evaluation when Supabase environment variables are left blank.
   - Persists CMS edits and test enquiries to a gitignored local JSON store (`.local-data/`) and generates one-time local bootstrap owner credentials in `.local-data/LOCAL_OWNER_CREDENTIALS.txt` (never committed to Git) so an evaluator can run `npm install && npm run dev` and test every public and `/admin` workflow offline in seconds.

### Directory Map

```text
webnova-aura-demo/
├── docs/
│   ├── OWNER_MANUAL_STEP_BY_STEP.md               # Non-technical owner guide for /admin, GSC & backups
│   ├── ZERO_CARD_DEPLOYMENT_GUIDE.md              # Click-by-click PKR 0 GitHub, Supabase, Netlify & Vercel setup
│   ├── HOSTING_TERMS_AND_FREE_LIMITS_2026-12-28.md# Formal Section 9 free-tier compliance & ToS audit
│   ├── ASSET_LICENSES.md                          # Complete open-source & original SVG asset provenance register
│   └── ACCEPTANCE_TESTS_AND_TIME_LOG.md           # Sections 12–15 QA matrix, handover checklist & honest time log
├── public/
│   ├── favicon.svg                                # Original in-house Webnova SVG favicon
│   └── og-webnova-demo.svg                        # Original 1200x630 Open Graph social preview card
├── scripts/
│   └── verify-acceptance.mjs                      # Automated 13-point SSR, SEO, validation & security verifier
├── supabase/
│   └── migrations/
│       └── 001_webnova_schema_and_rls.sql         # Idempotent PostgreSQL schema, RLS policies & seed data
├── src/
│   ├── app/                                       # Next.js 15 App Router pages, API routes, sitemap.ts & robots.ts
│   ├── components/                                # Public UI sections, SEO JSON-LD component & /admin dashboard UI
│   ├── lib/                                       # CMS repository, Supabase SSR clients, auth guards & SEO metadata
│   └── types/
│       └── cms.ts                                 # Strict TypeScript contracts for CMS bundle, enquiries & backups
├── .env.example                                   # Safe environment template (contains zero secrets)
├── netlify.toml                                   # Netlify Free-Tier SSR build & security header configuration
└── vercel.json                                    # Vercel Hobby/Free SSR build & security header configuration
```

---

## 2. Assignment Compliance Matrix (Sections 1–15)

| Section | Requirement Area | Implementation Summary | Primary Code & Doc Locations |
| :--- | :--- | :--- | :--- |
| **Section 1** | Brand Identity & Naming | Exact official brand name `Webnova Aura Enterprises` across navbar, hero, footer, metadata, JSON-LD, privacy notice, and `/admin`; editable brand tokens (`officialName`, `heroWordmark`, `tagline`, `accentColor`). | `src/lib/cms/default-seed.ts`, `src/app/layout.tsx` |
| **Section 2** | Zero-Budget (`PKR 0`) & Zero-Card Rule | Zero paid SaaS, zero paid themes/plugins, zero credit-card-gated services. Runs entirely on GitHub Free, Supabase Free, Netlify Free, and Vercel Hobby (subject to Section 9 non-commercial disclosure). | `docs/ZERO_CARD_DEPLOYMENT_GUIDE.md`, `docs/HOSTING_TERMS_AND_FREE_LIMITS_2026-12-28.md` |
| **Section 3** | Honesty, Demo Disclaimers & No Fake Claims | Zero fabricated client logos, testimonials, ratings, awards, street addresses, or ranking guarantees. Every portfolio card carries `"Demo Concept — Not a Client Project"`; sample contacts explicitly marked `(DEMO)`. | `src/lib/cms/default-seed.ts`, `src/components/seo/JsonLdScript.tsx` |
| **Section 4** | Multi-Page Agency Information Architecture | Complete responsive routes: Home (`/`), About (`/about`), Services (`/services`), Demo Portfolio (`/portfolio`), Process & FAQ (`/process`), Contact & Enquiry (`/contact`), and Demo Privacy Notice (`/privacy`). | `src/app/**/page.tsx` |
| **Section 5** | Core Service Offerings | Four structured web capabilities (Business Websites, Sales Funnels & Landing Pages, E-Commerce Storefront Setup, Website Redesign/SEO/Maintenance) with deliverables, tags, ordering, and visibility toggles. | `src/components/sections/ServicesBentoSection.tsx` |
| **Section 6** | Demo Portfolio Showcase | Four original fictional concepts (*AuraClinic*, *VelvetCart*, *MetricFlow*, *CivicGrid*) with challenge/solution breakdowns, architecture notes, category filter, and mandatory demo badge enforcement. | `src/components/sections/PortfolioShowcaseSection.tsx` |
| **Section 7** | Working Validated Contact & Enquiry Flow | Client + server validation (Zod), privacy consent checkbox, spam honeypot field, genuine database persistence, and explicit UI disclosure that outbound email notifications are not configured in zero-budget demo mode. | `src/components/sections/ContactEnquirySection.tsx`, `src/app/api/enquiry/route.ts` |
| **Section 8** | Sovereign Owner Control Panel (`/admin`) | Password-authenticated dashboard to edit brand settings, page copy, services, portfolio concepts, process steps, FAQs, contact details, SEO metadata, triage/export/delete enquiries, and export/restore JSON backups. | `src/app/admin/**`, `src/app/api/admin/**` |
| **Section 9** | Hosting Terms, Quotas & Commercial-Use Audit | Formal audit dated **28 December 2026** covering Netlify Free (300 credits/mo, commercial allowed), Vercel Hobby (non-commercial evaluation only per ToS), and Supabase Free (7-day inactivity pause + JSON backup mitigation). | `docs/HOSTING_TERMS_AND_FREE_LIMITS_2026-12-28.md` |
| **Section 10** | Technical SEO & Google Search Console Readiness | Dynamic SSR `<title>`, `<meta name="description">`, canonical URLs, Open Graph/Twitter cards, honest `Organization` + `WebSite` JSON-LD, dynamic `/sitemap.xml`, indexing-aware `/robots.txt`, and GSC setup walkthrough. | `src/lib/seo/metadata.ts`, `src/components/seo/JsonLdScript.tsx`, `src/app/sitemap.ts`, `src/app/robots.ts` |
| **Section 11** | Responsive UX, Accessibility & Asset Licensing | Mobile (`390px`), tablet (`810px`), and desktop (`1440px`) fluid grids, skip-to-content link, semantic `H1–H3` landmarks, keyboard focus states, reduced-motion support, and 100% open-source/in-house SVG assets. | `src/app/globals.css`, `docs/ASSET_LICENSES.md` |
| **Section 12** | 13-Point Functional Acceptance Testing | Automated verification script (`scripts/verify-acceptance.mjs`) + manual 13-row QA verification table covering routes, mobile layout, enquiry persistence, auth barriers, CMS CRUD, and live HTML source SEO updates. | `scripts/verify-acceptance.mjs`, `docs/ACCEPTANCE_TESTS_AND_TIME_LOG.md` |
| **Section 13** | Sovereign Account Handover Protocol | Step-by-step owner account creation, GitHub repository ownership transfer, Supabase admin setup, out-of-band credential rotation, and zero developer lock-in checklist. | `docs/ZERO_CARD_DEPLOYMENT_GUIDE.md`, `docs/ACCEPTANCE_TESTS_AND_TIME_LOG.md` |
| **Section 14** | Honest Active-Time & Calendar Tracking | Transparent active engineering log separated by workstream plus calendar-elapsed start/finish timestamps with zero inflated or compressed claims. | `docs/ACCEPTANCE_TESTS_AND_TIME_LOG.md` |
| **Section 15** | Completion Declaration & Sign-Off | Signed engineering declaration confirming zero cost, zero credit card usage, original/licensed assets, honest demo labelling, and owner control readiness. | `docs/ACCEPTANCE_TESTS_AND_TIME_LOG.md` |

---

## 3. Local Development & Verification Setup

### Prerequisites

- **Node.js:** `v20.x` LTS (or `>= 18.18.0`)
- **npm:** `v10.x` (bundled with Node.js 20)

### Quick Start (Zero External Accounts Needed for Local Sandbox)

```bash
# 1. Navigate into the project directory
cd webnova-aura-demo

# 2. Install dependencies
npm install

# 3. (Optional) Copy environment template if connecting to Supabase Cloud
# Leave NEXT_PUBLIC_SUPABASE_URL empty to test immediately with the local .local-data/ sandbox.
cp .env.example .env.local

# 4. Start the local development server on http://localhost:3000
npm run dev
```

- **Public Website:** `http://localhost:3000`
- **Owner Control Panel:** `http://localhost:3000/admin`
  - *In Local Sandbox Mode:* Open `.local-data/LOCAL_OWNER_CREDENTIALS.txt` (generated automatically on first visit to `/admin/login`) or set `WEBNOVA_LOCAL_ADMIN_EMAIL` and `WEBNOVA_LOCAL_ADMIN_PASSWORD` in `.env.local`.
  - *In Supabase Cloud Mode:* Sign in using the Owner email and password created in your Supabase project's **Authentication → Users** dashboard and listed in `public.admin_users`.

### Production Build, Static Analysis & 13-Point Acceptance Verification

```bash
# TypeScript strict type-checking
npm run typecheck

# ESLint verification
npm run lint

# Full Next.js production SSR build
npm run build

# Run the automated 13-point functional, security & live-HTML SEO verifier
# (With the server running on port 3005, or override via VERIFY_BASE_URL=http://localhost:3000)
VERIFY_BASE_URL=http://localhost:3000 npm run verify
```

---

## 4. Complete Dependency Register (`package.json`)

### Runtime Dependencies (`dependencies`)

| Package | Version Constraint | Purpose | License |
| :--- | :--- | :--- | :--- |
| `next` | `^15.5.9` | React SSR framework, App Router, Metadata API, dynamic `sitemap.xml` & `robots.txt` | MIT |
| `react` | `19.0.0` | Server & Client UI component runtime | MIT |
| `react-dom` | `19.0.0` | DOM & server HTML streaming renderer | MIT |
| `@supabase/supabase-js` | `^2.49.1` | Isomorphic PostgreSQL, Auth, and RLS client | MIT |
| `@supabase/ssr` | `^0.5.2` | Cookie-based Server Component & Route Handler auth integration for Next.js | MIT |
| `framer-motion` | `^11.18.2` | Accessible UI transitions & interactive hero ribbon physics | MIT |
| `lucide-react` | `^0.475.0` | Crisp tree-shakable SVG interface icons | ISC |
| `zod` | `^3.24.2` | Strict schema validation for public enquiries and `/admin` CMS payloads | MIT |
| `clsx` | `^2.1.1` | Conditional CSS class composition | MIT |
| `tailwind-merge` | `^2.6.0` | Deterministic Tailwind utility conflict resolution | MIT |

### Development Dependencies (`devDependencies`)

| Package | Version Constraint | Purpose | License |
| :--- | :--- | :--- | :--- |
| `typescript` | `^5.7.3` | Strict static type checking across frontend, API routes, and CMS schemas | Apache-2.0 |
| `tailwindcss` | `^3.4.17` | Utility-first CSS design token compiler | MIT |
| `postcss` | `^8.5.2` | CSS transformation pipeline | MIT |
| `autoprefixer` | `^10.4.20` | Cross-browser vendor prefixing | MIT |
| `@types/node` | `^22.13.4` | Node.js TypeScript definitions | MIT |
| `@types/react` | `19.0.8` | React 19 TypeScript definitions | MIT |
| `@types/react-dom` | `19.0.3` | React DOM TypeScript definitions | MIT |

---

## 5. External Free Services Used (`PKR 0` / Zero Credit Card)

| Service | Tier | Card Required? | Role in Architecture | Key Free-Tier Notes |
| :--- | :--- | :--- | :--- | :--- |
| **GitHub** | Free Personal / Org | No | Git source repository & CI webhook trigger for Netlify/Vercel | Unlimited public/private repos for owner sovereignty |
| **Supabase** | Free Plan ($0) | No | PostgreSQL CMS database, enquiry inbox storage, Auth & Row Level Security | 500 MB DB, 50,000 MAU; pauses after **7 days of complete inactivity** (1-click dashboard restore + `/admin` JSON/CSV backup mitigation) |
| **Netlify** | Free Plan ($0) | No | Primary HTTPS cloud deployment (`*.netlify.app`) with Next.js SSR | 300 credits/mo (~15 GB bandwidth or ~20 prod deploys); commercial & demo projects allowed |
| **Vercel** | Hobby Plan ($0) | No | Secondary HTTPS evaluation deployment (`*.vercel.app`) with Next.js SSR | **Non-commercial personal / evaluation demo use only** per Vercel Fair Use ToS (see `docs/HOSTING_TERMS_AND_FREE_LIMITS_2026-12-28.md`) |
| **Google Fonts (`next/font/google`)** | Open Source ($0) | No | Self-hosted build-time subsets of *Bricolage Grotesque*, *DM Sans*, *Geist*, and *Newsreader* | Zero runtime external requests to Google servers (`SIL Open Font License 1.1`) |

---

## 6. Security Architecture Summary

1. **Zero Secret Leakage & Anon-Key-Only Client Design:**
   - Only `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_SUPABASE_URL`, and `NEXT_PUBLIC_SUPABASE_ANON_KEY` are used in cloud deployments.
   - The privileged Supabase `service_role` secret key is **never** stored in environment variables, client bundles, or Git history.
2. **Database-Enforced Row Level Security (RLS):**
   - `site_content` (and collection tables/JSON bundle): `SELECT` permitted publicly for SSR rendering; `INSERT / UPDATE / DELETE` restricted strictly to authenticated users present in `public.admin_users`.
   - `enquiries`: Anonymous visitors have `INSERT`-only permission (validated payload); `SELECT`, `UPDATE`, and `DELETE` are strictly blocked for unauthenticated users (`401/403` at API layer + `RLS` denial at Postgres layer).
3. **HTTP-Only Server Session Verification:**
   - Admin sessions use `HttpOnly`, `SameSite=Lax`, `Secure` (in production HTTPS) cookies validated on the server before rendering `/admin` or executing any `/api/admin/*` route handler.
4. **Input Validation, Honeypot & XSS Hardening:**
   - Every `/api/enquiry` and `/api/admin/*` mutation validates types, field lengths, email syntax, and mandatory consent via **Zod**.
   - Hidden honeypot field (`websiteHoneypot`) silently traps automated form-fill bots without degrading accessibility (no hostile CAPTCHAs).
   - Server-rendered JSON-LD escapes `<` as `\u003c` to prevent `<script>` breakout injection.
5. **Hardened HTTP Response Headers:**
   - Configured uniformly across `next.config.mjs`, `netlify.toml`, and `vercel.json`:
     - `X-Content-Type-Options: nosniff`
     - `X-Frame-Options: SAMEORIGIN`
     - `Referrer-Policy: strict-origin-when-cross-origin`
     - `Permissions-Policy: camera=(), microphone=(), geolocation=()`

---

## 7. Complete Handover Documentation Index

- **Owner Manual (Non-Technical):** [`docs/OWNER_MANUAL_STEP_BY_STEP.md`](docs/OWNER_MANUAL_STEP_BY_STEP.md)
- **Zero-Card Deployment & Account Handover Guide:** [`docs/ZERO_CARD_DEPLOYMENT_GUIDE.md`](docs/ZERO_CARD_DEPLOYMENT_GUIDE.md)
- **Section 9 Hosting Terms & Free Limits Audit (2026-12-28):** [`docs/HOSTING_TERMS_AND_FREE_LIMITS_2026-12-28.md`](docs/HOSTING_TERMS_AND_FREE_LIMITS_2026-12-28.md)
- **Font, Icon, Software & SVG License Register:** [`docs/ASSET_LICENSES.md`](docs/ASSET_LICENSES.md)
- **13-Point Acceptance Tests, Handover Checklist & Honest Time Log:** [`docs/ACCEPTANCE_TESTS_AND_TIME_LOG.md`](docs/ACCEPTANCE_TESTS_AND_TIME_LOG.md)
