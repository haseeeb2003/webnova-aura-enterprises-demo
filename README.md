# Webnova Aura Enterprises — V2 Agency Platform, Blog Publishing Studio & Sovereign Owner Control Panel (Zero-Budget Demo)

> **Official Brand Name:** `Webnova Aura Enterprises`  
> **Financial Constraint:** `PKR 0 / USD $0` — 100% Free-Tier Stack, **Zero Credit Card Required**  
> **Compliance Baseline:** Demonstration Build — Every portfolio concept is explicitly badged `"Demo Concept — Not a Client Project"`, every sample testimonial layout card is explicitly badged `"Sample Layout Preview — Fictional Demo Placeholder"`, and all default contact endpoints use transparent sample placeholders (`demo@example.com`, `+92 300 0000000 (DEMO)`).

---

## 1. V2 Architecture Overview

**Webnova Aura Enterprises (V2)** is a full-stack, server-rendered Next.js 15 App Router web agency platform paired with a focused **Modal / Slide-Over / 3-Step Wizard Owner Control Panel (`/admin`)**, an **Editorial Blog Publishing Studio (`Published` vs. `Draft`)**, deep-dive **Inner Service Architecture Blueprints (`/services/[slug]`)**, and a **Supabase Free-Tier PostgreSQL + Row Level Security (RLS)** persistence engine.

Every public route is dynamically server-rendered (`export const dynamic = "force-dynamic"`), meaning edits made by the agency owner inside `/admin`—including brand tokens, page copy, inner service 4-layer blueprints, fictional portfolio concepts, blog drafts/publications, sample testimonial layout cards, FAQs, contact placeholders, `robots.txt` indexing controls, dynamic `/sitemap.xml` entries, and `<title>` / `<meta>` / Open Graph SEO tags—appear **immediately in the live server-rendered HTML page source** without requiring source-code edits or manual rebuilds.

### Key V2 Capabilities

- **17 Bundled Featherweight `.webp` Visuals (`691.4 KB / 0.68 MB` Total):** Self-hosted inside `public/images/` across 3 custom in-house AI-generated studio 3D renders and 14 Unsplash Free License editorial photographs (zero attribution required, zero external runtime CDN tracking, full provenance register in [`docs/ASSET_LICENSES.md`](docs/ASSET_LICENSES.md)).
- **Inner Service Architecture Pages (`/services/[slug]`):** Dedicated engineering blueprint routes for every visible service (`/services/business-websites`, `/services/landing-pages-and-funnels`, `/services/ecommerce-setup`, `/services/website-redesign-and-maintenance`) presenting problem framing, a 4-layer technical model (`LAYER 01`–`LAYER 04`), ideal-fit profiles, 3-phase rollout timelines, and capability-specific FAQs.
- **Editorial Blog Publishing Studio (`/blog`, `/blog/[slug]` & `/admin`):** Multi-section long-form editorial reader with cover visuals, author metadata, reading time, key takeaways, callout boxes, and per-article SEO metadata. Enforces strict **`Published` vs. `Draft` privacy**—unpublished drafts (such as the seeded `/blog/fifteen-minute-weekly-website-owner-routine`) return `HTTP 404` to unauthenticated visitors and are excluded from `/blog` and `/sitemap.xml` until published in 1 click inside `/admin`.
- **Buzzy-Style Sample Testimonials Layout Module:** Interactive editorial feedback carousel (`Newsreader` serif quotes + pastel cards + visibility toggle `showTestimonialsSection`) strictly badged `"Sample Layout Preview — Fictional Demo Placeholder"` on every card so evaluators preview layout craft with zero fabricated client claims.
- **Focused Modal / Slide-Over / 3-Step Wizard Dashboard UX (`/admin`):** Replaces overwhelming raw form walls with clean visual card grids, status badges, Studio Media Gallery pickers, slide-over edit drawers, and guided 3-step creation wizards.
- **Runtime `ENABLE_EVALUATOR_LOGIN_CARD` Quick-Access Helper (`/admin/login`):** Environment-controlled server runtime toggle (`ENABLE_EVALUATOR_LOGIN_CARD=true|false`) allowing instant 1-click evaluator credential access during technical review while disabling cleanly via env config on commercial handover.

### Dual-Mode Persistence Engine

1. **Production Cloud Mode (Supabase Free Tier — `PKR 0`, No Card):**
   - Activated automatically whenever `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` are configured.
   - Uses Supabase Auth (`@supabase/ssr`) with HTTP-only session cookies and PostgreSQL Row Level Security (`supabase/migrations/001_webnova_schema_and_rls.sql`) so only allowlisted owner/admin accounts can mutate CMS content or read/triage private enquiries.
2. **Local Zero-Config Evaluation Sandbox Mode:**
   - Activated automatically during local evaluation when Supabase environment variables are left blank.
   - Persists CMS edits, blog publications, and test enquiries to a gitignored local JSON store (`.local-data/`) and generates local bootstrap owner credentials in `.local-data/LOCAL_OWNER_CREDENTIALS.txt` (never committed to Git) so an evaluator can run `npm install && npm run dev` and test every public and `/admin` workflow offline in seconds.

### Directory Map

```text
webnova-aura-demo/
├── docs/
│   ├── OWNER_MANUAL_STEP_BY_STEP.md                # Non-technical V2 owner guide (/admin wizards, Blog Studio, GSC & backups)
│   ├── ZERO_CARD_DEPLOYMENT_GUIDE.md               # Click-by-click PKR 0 GitHub, Supabase, Netlify, Vercel & env flag setup
│   ├── HOSTING_TERMS_AND_FREE_LIMITS_2026-12-28.md # Formal Section 9 free-tier compliance, quotas & ToS audit
│   ├── ASSET_LICENSES.md                           # Full register of 17 WebP visuals (691.4 KB), SVGs, fonts & OSS packages
│   └── ACCEPTANCE_TESTS_AND_TIME_LOG.md            # Expanded V2 QA matrix, sovereign handover checklist & honest time log
├── public/
│   ├── images/                                     # 17 featherweight self-hosted .webp visuals (691.4 KB / 0.68 MB total)
│   │   ├── avatars/                                # 3 editorial persona avatars (persona-01..03.webp, 400x400)
│   │   ├── blog/                                   # 4 editorial blog cover visuals (1200x800)
│   │   ├── portfolio/                              # 4 fictional concept showcase visuals (1200x800)
│   │   ├── services/                               # 4 core service capability visuals (1200x800)
│   │   └── studio/                                 # 2 studio craft & workspace collage visuals (1200x800)
│   ├── favicon.svg                                 # Original in-house Webnova SVG favicon
│   └── og-webnova-demo.svg                         # Original 1200x630 Open Graph social preview card
├── scripts/
│   └── verify-acceptance.mjs                       # Automated V2 SSR, inner-route, draft-privacy, sitemap & security verifier
├── supabase/
│   └── migrations/
│       └── 001_webnova_schema_and_rls.sql          # Idempotent PostgreSQL schema, RLS policies & seed data
├── src/
│   ├── app/                                        # Next.js 15 App Router pages (/services/[slug], /blog/[slug], /admin, APIs)
│   ├── components/                                 # Public UI sections, sample testimonials, JSON-LD & modal/wizard /admin UI
│   ├── lib/                                        # CMS repository, V2 seed bundle, Supabase SSR clients, auth & SEO metadata
│   └── types/
│       └── cms.ts                                  # Strict V2 TypeScript contracts (services, blogPosts, testimonials, backups)
├── .env.example                                    # Safe environment template (contains zero secrets)
├── netlify.toml                                    # Netlify Free-Tier SSR build & security header configuration
└── vercel.json                                     # Vercel Hobby/Free SSR build & security header configuration
```

---

## 2. Assignment Compliance Matrix (Sections 1–15 + V2 Enhancements)

| Section | Requirement Area | Implementation Summary | Primary Code & Doc Locations |
| :--- | :--- | :--- | :--- |
| **Section 1** | Brand Identity & Naming | Exact official brand name `Webnova Aura Enterprises` across navbar, hero, footer, metadata, JSON-LD, blog studio, privacy notice, and `/admin`; editable brand tokens (`officialName`, `heroWordmark`, `tagline`, `accentColor`). | `src/lib/cms/default-seed.ts`, `src/app/layout.tsx` |
| **Section 2** | Zero-Budget (`PKR 0`) & Zero-Card Rule | Zero paid SaaS, zero paid stock subscriptions, zero paid themes/plugins, zero credit-card-gated services. Runs entirely on GitHub Free, Supabase Free, Netlify Free, and Vercel Hobby (subject to Section 9 non-commercial disclosure). | `docs/ZERO_CARD_DEPLOYMENT_GUIDE.md`, `docs/HOSTING_TERMS_AND_FREE_LIMITS_2026-12-28.md` |
| **Section 3** | Honesty, Demo Disclaimers & No Fake Claims | Zero fabricated client logos, real-customer claims, star ratings, awards, street addresses, or ranking guarantees. Every portfolio card carries `"Demo Concept — Not a Client Project"`; every sample testimonial layout card carries `"Sample Layout Preview — Fictional Demo Placeholder"`; contacts explicitly marked `(DEMO)`. | `src/lib/cms/default-seed.ts`, `src/components/seo/JsonLdScript.tsx` |
| **Section 4** | Multi-Page & Deep-Dive Information Architecture | Responsive SSR routes: Home (`/`), About (`/about`), Services Hub (`/services`), Inner Service Blueprints (`/services/[slug]`), Demo Portfolio (`/portfolio`), Blog Hub (`/blog`), Blog Article Reader (`/blog/[slug]`), Process & FAQ (`/process`), Contact (`/contact`), and Privacy Notice (`/privacy`). | `src/app/**/page.tsx` |
| **Section 5** | Core Services & 4-Layer Architecture Pages | Four core capabilities (*Business Websites*, *Sales Funnels & Landing Pages*, *E-Commerce Storefront Setup*, *Website Redesign/SEO/Maintenance*) with `.webp` visuals, deliverables, ordering/visibility toggles, and dedicated `/services/[slug]` 4-layer architecture pages. | `src/components/sections/ServicesBentoSection.tsx`, `src/app/services/**` |
| **Section 6** | Demo Portfolio & Sample Testimonials Preview | Four fictional concepts (*AuraClinic*, *VelvetCart*, *MetricFlow*, *CivicGrid*) with mandatory demo badges, interactive redesign comparison, studio collage, and an optional/hideable Buzzy-style Sample Testimonials carousel strictly badged as fictional layout placeholders. | `src/components/sections/PortfolioShowcaseSection.tsx`, `src/lib/cms/default-seed.ts` |
| **Section 7** | Working Validated Contact & Enquiry Flow | Client + server validation (Zod), privacy consent checkbox, spam honeypot field, genuine database persistence, and explicit UI disclosure that outbound email notifications are not configured in zero-budget demo mode. | `src/components/sections/ContactEnquirySection.tsx`, `src/app/api/enquiry/route.ts` |
| **Section 8** | Focused Modal/Wizard Owner Control Panel (`/admin`) | Password-authenticated visual studio featuring card grids, slide-over drawers, 3-step creation wizards, Studio Media Gallery pickers, Blog `Published` vs `Draft` controls, Enquiries triage/CSV export, JSON v2.0 backup/restore, and runtime `ENABLE_EVALUATOR_LOGIN_CARD` support on `/admin/login`. | `src/app/admin/**`, `src/components/admin/**`, `src/app/api/admin/**` |
| **Section 9** | Hosting Terms, Quotas & Commercial-Use Audit | Formal audit dated **28 December 2026** covering Netlify Free (300 credits/mo, commercial allowed, protected by `0.68 MB` total WebP media), Vercel Hobby (non-commercial evaluation only per ToS), and Supabase Free (7-day inactivity pause + JSON backup mitigation). | `docs/HOSTING_TERMS_AND_FREE_LIMITS_2026-12-28.md` |
| **Section 10** | Technical SEO, Dynamic Sitemap & GSC Readiness | Dynamic SSR `<title>` / `<meta>` / Open Graph across all pages (including `blog` override key and per-article SEO fields), truthful JSON-LD, indexing-aware `/robots.txt`, and dynamic `/sitemap.xml` indexing core pages, visible `/services/[slug]`, and `published`-only `/blog/[slug]` articles. | `src/lib/seo/metadata.ts`, `src/app/sitemap.ts`, `src/app/robots.ts` |
| **Section 11** | Responsive UX, Accessibility & 17-WebP Asset Audit | Mobile (`390px`), tablet (`810px`), and desktop (`1440px`) fluid grids, skip-to-content link, single-`H1` semantic landmarks, keyboard focus states, reduced-motion support, and 17 audited `.webp` assets (`691.4 KB / 0.68 MB` total) + original SVGs. | `src/app/globals.css`, `docs/ASSET_LICENSES.md` |
| **Section 12** | Expanded V2 Automated & Manual Acceptance Suite | Automated script (`scripts/verify-acceptance.mjs`) verifying all core/inner/blog routes, `HTTP 404` draft privacy, dynamic `/sitemap.xml` exclusion of drafts, mandatory homepage disclaimer badges, auth barriers (`401`), enquiry persistence, and live SSR `seo` + `blogPosts` mutations with clean state restoration. | `scripts/verify-acceptance.mjs`, `docs/ACCEPTANCE_TESTS_AND_TIME_LOG.md` |
| **Section 13** | Sovereign Account Handover Protocol | Step-by-step owner account creation, GitHub repo transfer, Supabase admin allowlist setup, disabling `ENABLE_EVALUATOR_LOGIN_CARD` for commercial production, out-of-band credential rotation, and zero developer lock-in checklist. | `docs/ZERO_CARD_DEPLOYMENT_GUIDE.md`, `docs/ACCEPTANCE_TESTS_AND_TIME_LOG.md` |
| **Section 14** | Honest Active-Time & Calendar Tracking | Transparent active engineering log separated by workstream plus calendar-elapsed start/finish timestamps with zero inflated or compressed claims. | `docs/ACCEPTANCE_TESTS_AND_TIME_LOG.md` |
| **Section 15** | Completion Declaration & Sign-Off | Signed engineering declaration confirming zero cost, zero credit card usage, licensed/original assets, honest demo & sample testimonial labelling, and full owner sovereignty. | `docs/ACCEPTANCE_TESTS_AND_TIME_LOG.md` |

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
- **Inner Service Blueprint Example:** `http://localhost:3000/services/business-websites`
- **Editorial Blog Hub & Article Example:** `http://localhost:3000/blog` and `http://localhost:3000/blog/modular-web-architecture-without-developer-lock-in`
- **Owner Control Panel:** `http://localhost:3000/admin`
  - *Evaluator Quick-Access Card (`/admin/login`):* Controlled at runtime via `ENABLE_EVALUATOR_LOGIN_CARD` (`true` during evaluation demos for friction-free credential autofill; set `ENABLE_EVALUATOR_LOGIN_CARD=false` in production cloud environments to hide the helper card completely).
  - *In Local Sandbox Mode:* Open `.local-data/LOCAL_OWNER_CREDENTIALS.txt` (generated automatically on first visit to `/admin/login`) or set `WEBNOVA_LOCAL_ADMIN_EMAIL` and `WEBNOVA_LOCAL_ADMIN_PASSWORD` in `.env.local`.
  - *In Supabase Cloud Mode:* Sign in using the Owner email and password created in your Supabase project's **Authentication → Users** dashboard and listed in `public.admin_users`.

### Production Build, Static Analysis & V2 Acceptance Verification

```bash
# TypeScript strict type-checking
npm run typecheck

# ESLint verification
npm run lint

# Full Next.js production SSR build
npm run build

# Run the automated V2 functional, draft-privacy, sitemap, security & live-HTML SSR verifier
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
| `framer-motion` | `^11.18.2` | Accessible UI transitions, interactive hero ribbon physics & slide-over drawers | MIT |
| `lucide-react` | `^0.475.0` | Crisp tree-shakable SVG interface icons | ISC |
| `zod` | `^3.24.2` | Strict schema validation for public enquiries and `/admin` CMS payloads | MIT |
| `clsx` | `^2.1.1` | Conditional CSS class composition | MIT |
| `tailwind-merge` | `^2.6.0` | Deterministic Tailwind utility conflict resolution | MIT |

### Development Dependencies (`devDependencies`)

| Package | Version Constraint | Purpose | License |
| :--- | :--- | :--- | :--- |
| `typescript` | `^5.7.3` | Strict static type checking across frontend, API routes, and V2 CMS schemas | Apache-2.0 |
| `tailwindcss` | `^3.4.17` | Utility-first CSS design token compiler | MIT |
| `postcss` | `^8.5.2` | CSS transformation pipeline | MIT |
| `autoprefixer` | `^10.4.20` | Cross-browser vendor prefixing | MIT |
| `@types/node` | `^22.13.4` | Node.js TypeScript definitions | MIT |
| `@types/react` | `19.0.8` | React 19 TypeScript definitions | MIT |
| `@types/react-dom` | `19.0.3` | React DOM TypeScript definitions | MIT |

---

## 5. External Free Services & Media Footprint (`PKR 0` / Zero Credit Card)

| Service / Resource | Tier | Card Required? | Role in Architecture | Key Free-Tier Notes |
| :--- | :--- | :--- | :--- | :--- |
| **GitHub** | Free Personal / Org | No | Git source repository & CI webhook trigger for Netlify/Vercel | Unlimited public/private repos for owner sovereignty |
| **Supabase** | Free Plan ($0) | No | PostgreSQL CMS database, blog & enquiry storage, Auth & Row Level Security | 500 MB DB, 50,000 MAU; pauses after **7 days of complete inactivity** (1-click dashboard restore + `/admin` JSON/CSV backup mitigation) |
| **Netlify** | Free Plan ($0) | No | Primary HTTPS cloud deployment (`*.netlify.app`) with Next.js SSR | 300 credits/mo (~15 GB bandwidth or ~20 prod deploys); commercial & demo projects allowed |
| **Vercel** | Hobby Plan ($0) | No | Secondary HTTPS evaluation deployment (`*.vercel.app`) with Next.js SSR | **Non-commercial personal / evaluation demo use only** per Vercel Fair Use ToS (see `docs/HOSTING_TERMS_AND_FREE_LIMITS_2026-12-28.md`) |
| **Google Fonts (`next/font/google`)** | Open Source ($0) | No | Self-hosted build-time subsets of *Bricolage Grotesque*, *DM Sans*, *Geist*, and *Newsreader* | Zero runtime external requests to Google servers (`SIL Open Font License 1.1`) |
| **Self-Hosted WebP Media Suite** | Bundled Local ($0) | No | 17 compressed `.webp` visuals (`691.4 KB / 0.68 MB` total) across services, concepts, blog, studio & avatars | 3 custom AI studio renders + 14 Unsplash Free License photos; zero attribution required & minimal bandwidth footprint |

---

## 6. Security & Privacy Architecture Summary

1. **Zero Secret Leakage & Anon-Key-Only Client Design:**
   - Only `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, and optional runtime UI flag `ENABLE_EVALUATOR_LOGIN_CARD` (`false` in commercial production) are used in cloud deployments.
   - The privileged Supabase `service_role` secret key is **never** stored in environment variables, client bundles, or Git history.
2. **Database-Enforced Row Level Security (RLS) & Draft Privacy:**
   - `site_content`: `SELECT` permitted for SSR rendering; `INSERT / UPDATE / DELETE` restricted strictly to authenticated users present in `public.admin_users`.
   - Unpublished blog posts (`status: "draft"`) are filtered server-side before public rendering—returning `HTTP 404` on `/blog/[slug]` and staying excluded from `/blog` and `/sitemap.xml`.
   - `enquiries`: Anonymous visitors have `INSERT`-only permission (validated payload); `SELECT`, `UPDATE`, and `DELETE` are strictly blocked for unauthenticated users (`401/403` at API layer + `RLS` denial at Postgres layer).
3. **HTTP-Only Server Session Verification:**
   - Admin sessions use `HttpOnly`, `SameSite=Lax`, `Secure` (in production HTTPS) cookies validated on the server before rendering `/admin` or executing any `/api/admin/*` route handler.
4. **Input Validation, Honeypot & XSS Hardening:**
   - Every `/api/enquiry` and `/api/admin/*` mutation validates types, section contracts (`brand`, `pages`, `services`, `portfolio`, `blogPosts`, `testimonials`, `processSteps`, `faqs`, `contact`, `seo`), and mandatory consent via **Zod**.
   - Hidden honeypot field (`websiteHoneypot`) silently traps automated form-fill bots without hostile CAPTCHAs.
   - Server-rendered JSON-LD escapes `<` as `\u003c` to prevent `<script>` breakout injection.
5. **Hardened HTTP Response Headers:**
   - Configured uniformly across `next.config.mjs`, `netlify.toml`, and `vercel.json` (`X-Content-Type-Options: nosniff`, `X-Frame-Options: SAMEORIGIN`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy: camera=(), microphone=(), geolocation=()`).

---

## 7. Complete Handover Documentation Index

- **Owner Manual (Non-Technical V2 Studio & Blog Guide):** [`docs/OWNER_MANUAL_STEP_BY_STEP.md`](docs/OWNER_MANUAL_STEP_BY_STEP.md)
- **Zero-Card Deployment & Account Handover Guide:** [`docs/ZERO_CARD_DEPLOYMENT_GUIDE.md`](docs/ZERO_CARD_DEPLOYMENT_GUIDE.md)
- **Section 9 Hosting Terms & Free Limits Audit (2026-12-28):** [`docs/HOSTING_TERMS_AND_FREE_LIMITS_2026-12-28.md`](docs/HOSTING_TERMS_AND_FREE_LIMITS_2026-12-28.md)
- **17-WebP Visuals, Font, Icon, Software & SVG License Register:** [`docs/ASSET_LICENSES.md`](docs/ASSET_LICENSES.md)
- **V2 Acceptance Tests, Handover Checklist & Honest Time Log:** [`docs/ACCEPTANCE_TESTS_AND_TIME_LOG.md`](docs/ACCEPTANCE_TESTS_AND_TIME_LOG.md)
