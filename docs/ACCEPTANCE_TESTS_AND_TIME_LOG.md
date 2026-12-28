# Functional Acceptance Tests, Sovereign Handover Checklist, Honest Time Log & Completion Declaration (V2)

- **Project:** `Webnova Aura Enterprises` — V2 Zero-Budget Agency Platform, Blog Publishing Studio & Sovereign Owner Control Panel
- **Document Scope:** Sections **12, 13, 14, and 15** of the Practical Engineering Assignment (Updated for Full V2 Feature Set)
- **Date Prepared:** `28 December 2026`

---

## Section 12 — Expanded V2 Functional, Blog Publishing, Responsive, SEO & Security Acceptance Tests

> **Automated Verification Command:**  
> Run `VERIFY_BASE_URL=http://localhost:3000 npm run verify` (or pass your live `https://*.netlify.app` / `https://*.vercel.app` URL) to execute automated HTTP, inner-service blueprint, blog hub/article SSR, `HTTP 404` draft-privacy, dynamic `/sitemap.xml`, mandatory disclaimer badge, form validation, authentication barrier, enquiry persistence, and live SSR `seo` + `blogPosts` mutation checks via [`scripts/verify-acceptance.mjs`](../scripts/verify-acceptance.mjs).

| # | Acceptance Requirement | Exact Step-by-Step Verification Procedure | Expected Pass Criteria | Automated Coverage (`npm run verify`) | Local Build Status | Netlify HTTPS Status | Vercel HTTPS Status |
| :---: | :--- | :--- | :--- | :---: | :---: | :---: | :---: |
| **01** | **All Core, Inner Service & Published Blog Routes Load Cleanly** | Open `/`, `/about`, `/services`, `/services/business-websites` (plus all visible `/services/[slug]`), `/portfolio`, `/blog`, `/blog/modular-web-architecture-without-developer-lock-in`, `/process`, `/contact`, and `/privacy` in an incognito browser. | Every route returns `HTTP 200`, valid TLS padlock on live hosts, clean complete HTML (`<!DOCTYPE html>...</html>`), all 17 `.webp` visuals render crisply, and zero JS console errors occur. | Yes | `[x] PASS` | `[ ] Verify on Live URL` | `[ ] Verify on Live URL` |
| **02** | **Exact Brand Name & Honest Demo / Sample Testimonial Disclaimers** | Inspect homepage hero, navbar, footer, sample testimonials module, `/about`, `/portfolio`, `/contact`, and `/privacy`. | Exact official name **`Webnova Aura Enterprises`** used consistently; sample testimonial cards explicitly carry **`Sample Layout Preview — Fictional Demo Placeholder`** with fictional persona names (`Sample Persona 01–03 (Fictional)`); zero fake real-client claims, star ratings, awards, or ranking guarantees. | Yes | `[x] PASS` | `[ ] Verify on Live URL` | `[ ] Verify on Live URL` |
| **03** | **Portfolio Demo Concept Labelling (`"Demo Concept — Not a Client Project"`)** | Open `/` and `/portfolio`, test category filters, and inspect all 4 fictional concepts (*AuraClinic*, *VelvetCart*, *MetricFlow*, *CivicGrid*). | Every single showcase item visibly displays **`Demo Concept — Not a Client Project`** and clearly states its fictional architecture study context. | Yes | `[x] PASS` | `[ ] Verify on Live URL` | `[ ] Verify on Live URL` |
| **04** | **Placeholder Contact Info Clearly Disclosed** | Inspect `/contact` and the global footer across pages. | Sample placeholders (`demo@example.com`, `+92 300 0000000 (DEMO)`, `Sample location — Pakistan (DEMO)`, and placeholder social links) are explicitly marked as demo placeholders. | Yes | `[x] PASS` | `[ ] Verify on Live URL` | `[ ] Verify on Live URL` |
| **05** | **Responsive Layout & Accessibility (`390px`, `810px`, `1440px`)** | Resize browser / DevTools Device Toolbar to `390×844` (Mobile), `810×1080` (Tablet), and `1440×900` (Desktop) across `/`, `/services/business-websites`, `/blog`, `/blog/[slug]`, and `/admin`; navigate via `Tab` key. | Zero horizontal overflow (`scrollWidth === innerWidth`), readable WCAG contrast, functional mobile drawer, interactive before/after slider, visible keyboard focus rings, single `H1` per page, and working `Skip to main content` link. | Manual Viewport Check | `[x] PASS` | `[ ] Verify on Live URL` | `[ ] Verify on Live URL` |
| **06** | **Contact Form Rejects Empty & Invalid Input** | Submit `/contact` form with blank fields, invalid email (`not-an-email`), short message, or unchecked privacy consent; repeat via raw `POST /api/enquiry`. | Clear field-level validation feedback displayed in UI; server returns `HTTP 400` and does **not** insert malformed records. | Yes | `[x] PASS` | `[ ] Verify on Live URL` | `[ ] Verify on Live URL` |
| **07** | **Valid Enquiry Persists & Shows Honest Email Status** | Submit a valid test enquiry on `/contact` with consent checked. | Server returns `HTTP 201` (`emailNotificationSent: false`), UI confirms database storage and honestly states outbound email notifications are not configured in zero-budget demo mode. | Yes | `[x] PASS` | `[ ] Verify on Live URL` | `[ ] Verify on Live URL` |
| **08** | **Unauthenticated Visitors Blocked from `/admin`, Private APIs & Draft Blog Posts** | In an incognito session (signed out), visit `/admin`, `GET /api/admin/enquiries`, `PUT /api/admin/cms`, and the seeded draft blog URL `/blog/fifteen-minute-weekly-website-owner-routine`. | `/admin` redirects (`302/307`) to `/admin/login`; admin API endpoints reject unauthenticated requests with `HTTP 401/403`; unpublished `draft` blog slug returns **`HTTP 404`** and is absent from `/blog` and `/sitemap.xml`. | Yes | `[x] PASS` | `[ ] Verify on Live URL` | `[ ] Verify on Live URL` |
| **09** | **Focused Modal/Wizard `/admin` CRUD & Live Blog `Draft` → `Published` Workflow** | Sign in at `/admin/login` (verifying runtime `ENABLE_EVALUATOR_LOGIN_CARD` behavior when enabled), open slide-over/3-step wizard editors to update copy/services/portfolio/testimonials, and promote the seeded draft blog post to `Published` (then revert to `Draft`). | Visual cards, Studio Media Gallery pickers, slide-over drawers, and 3-step wizards save cleanly; promoting a draft post immediately renders `HTTP 200` on `/blog/[slug]` and adds it to `/sitemap.xml`; reverting to `Draft` restores `HTTP 404` privacy. | Yes (`blogPosts` API + SSR + Sitemap) | `[x] PASS` | `[ ] Verify on Live URL` | `[ ] Verify on Live URL` |
| **10** | **Owner Enquiries Triage, `.csv` Export & Deletion** | Inside `/admin` → **Enquiries**, locate the test enquiry from Test #07, change status `New` → `In Progress` → `Closed`, click **Export CSV**, then delete the test enquiry. | Status updates persist across page reloads; downloaded `.csv` opens cleanly in Excel/Sheets with accurate columns; deleted enquiry is permanently removed. | Yes (API + Delete) / Manual CSV Check | `[x] PASS` | `[ ] Verify on Live URL` | `[ ] Verify on Live URL` |
| **11** | **Global & Per-Page (`/blog` Included) SEO Edits Update Live SSR HTML Source** | In `/admin` → **SEO & Indexing**, update `Site Title` and the `/blog` per-page SEO override title, click **Save**, then fetch `/` and `/blog` (`Ctrl+U` / `curl`) and inspect raw HTML source. | Updated `<title>`, `<meta name="description">`, `<link rel="canonical">`, and Open Graph tags appear directly in raw server HTML on both `/` and `/blog` (not injected solely by client JS). | Yes | `[x] PASS` | `[ ] Verify on Live URL` | `[ ] Verify on Live URL` |
| **12** | **Dynamic V2 `/sitemap.xml`, Indexing-Aware `/robots.txt` & Honest JSON-LD** | Open `/sitemap.xml`, `/robots.txt`, and inspect `<script type="application/ld+json">` in `/` HTML source; toggle `allowIndexing` off/on in `/admin`. | `/sitemap.xml` dynamically lists all 8 core public pages, all visible `/services/[slug]` routes (`0.85`), and all `published` `/blog/[slug]` routes (`0.80`) while **strictly excluding `draft` posts**; `/robots.txt` blocks `/admin` & `/api/`; JSON-LD outputs `Organization` + `WebSite` with zero fake ratings/addresses. | Yes | `[x] PASS` | `[ ] Verify on Live URL` | `[ ] Verify on Live URL` |
| **13** | **Full Site V2 `.json` Backup Export (`v2.0.0`), Restore & Clean Sign-Out** | In `/admin` → **Backup & Restore**, download a `.json` backup, make a temporary edit, restore the `.json` file, verify restoration, then click **Sign Out**. | Backup downloads valid `FullSiteBackup` JSON (`schemaVersion: "2.0.0"`, including `blogPosts`, `testimonials`, and inner service blueprints); restore reverts site state accurately; Sign Out clears `HttpOnly` session cookie and locks `/admin`. | Manual + Logout API Check | `[x] PASS` | `[ ] Verify on Live URL` | `[ ] Verify on Live URL` |

---

## Section 13 — Sovereign Owner Handover Checklist

Complete every item below during handover so the agency owner holds **100% sovereign control** with zero developer lock-in:

- [ ] **1. GitHub Source & Media Ownership:** Repository (including all 17 self-hosted `public/images/*.webp` visuals totaling `691.4 KB / 0.68 MB`) created under (or transferred to) the Owner's GitHub account; `.gitignore` confirmed preventing `.env*` and `.local-data/` commits; zero hardcoded secrets in commit history.
- [ ] **2. Supabase Free-Tier Project Ownership:** Supabase organization & project owned by Owner's account (`PKR 0`, no card); `001_webnova_schema_and_rls.sql` applied; Owner's email verified in `Authentication → Users` and `public.admin_users`.
- [ ] **3. Environment Variable & Evaluator Card Hygiene:** Only `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, and `ENABLE_EVALUATOR_LOGIN_CARD=false` configured in private production deployments—confirmed **zero** `service_role` key deployed anywhere and confirmed the evaluator quick-access login helper card is disabled once evaluation concludes.
- [ ] **4. Live Netlify Free Deployment Verified:** `https://<site>.netlify.app` live over HTTPS, connected to Owner's GitHub `main` branch, passing `VERIFY_BASE_URL=https://<site>.netlify.app npm run verify` across all core, `/services/[slug]`, and `/blog/[slug]` routes.
- [ ] **5. Live Vercel Hobby Evaluation Deployment & Section 9 Sign-Off:** `https://<site>.vercel.app` live over HTTPS for non-commercial assignment evaluation; Owner briefed on Vercel Hobby's **non-commercial Fair Use rule** vs. Netlify Free's commercial allowance (`docs/HOSTING_TERMS_AND_FREE_LIMITS_2026-12-28.md`).
- [ ] **6. Credential Rotation & Collaborator Cleanup:** Owner has rotated GitHub, Supabase, Netlify, Vercel, and `/admin` passwords out-of-band, enabled 2FA on GitHub, and removed any temporary developer collaborator permissions.
- [ ] **7. Baseline V2 Backup Archived:** Owner has exported and saved an initial `FullSiteBackup` `.json` file (`schemaVersion: "2.0.0"`) from `/admin` and knows how to unpause Supabase Free if idle for `> 7 days`.
- [ ] **8. Complete V2 Documentation Package Delivered:** Owner confirmed receipt of `README.md`, `OWNER_MANUAL_STEP_BY_STEP.md`, `ZERO_CARD_DEPLOYMENT_GUIDE.md`, `HOSTING_TERMS_AND_FREE_LIMITS_2026-12-28.md`, `ASSET_LICENSES.md`, and `ACCEPTANCE_TESTS_AND_TIME_LOG.md`.

---

## Section 14 — Honest Active-Time & Calendar-Elapsed Tracking Log

> **Transparency Principle (Per Assignment Section 14):**  
> Record actual active working time in **hours and minutes (`Xh Ym`)**—excluding breaks, waiting for approvals, or unattended build/deploy queues (record waiting time separately). Note transparently that AI-assisted agentic development workflows (Antigravity + human architectural review and live verification) were used as permitted by Section 1.

### 14.1 Official 11-Row Assignment Effort Table (Including V2 Upgrades)

| Task (Exact Assignment Section 14 Row) | Benchmark Range (Manual Solo Baseline) | Actual Active Time (`Xh Ym`) | Notes / AI-Accelerated Engineering Method |
| :--- | :---: | :---: | :--- |
| **1. Clarify requirements and plan structure** | `1–3 hours` | `____h ____m` | Audited 15-section spec, V2 inner-service & blog studio architecture, & provider ToS |
| **2. Visual design / page layout** | `2–6 hours` | `____h ____m` | Kringle frosted/3D hero + Buzzy warm-cream/pastel bento + 17 curated `.webp` visuals (`691.4 KB`) |
| **3. Build responsive public pages** | `5–15 hours` | `____h ____m` | Built core pages + `/services/[slug]` 4-layer blueprints + `/blog` & `/blog/[slug]` editorial reader + sample testimonials & before/after slider |
| **4. Create and connect owner dashboard / authentication** | `4–10 hours` | `____h ____m` | Built `/admin/login` (with runtime `ENABLE_EVALUATOR_LOGIN_CARD`), focused modal/slide-over/3-step wizard `/admin` UX & `HttpOnly` SSR auth |
| **5. Build editable content and enquiry management** | `3–12 hours` | `____h ____m` | Full visual CRUD for Brand, Copy, Inner Services, Portfolio, Blog Studio (`Published`/`Draft`), Sample Testimonials, Process/FAQ, Contact & Enquiries CSV |
| **6. Database/security rules and form storage** | `2–6 hours` | `____h ____m` | Authored `001_webnova_schema_and_rls.sql` (Postgres RLS), server-side draft blog `404` privacy, Zod validation & honeypot |
| **7. SEO basics, metadata, sitemap, structured data** | `1–2 hours` | `____h ____m` | Dynamic SSR `generateMetadata()` (including `blog` override & article SEO), dynamic `/sitemap.xml` (services + published blogs), `/robots.txt` & truthful JSON-LD |
| **8. Deploy and configure Netlify** | `0.5–2.5 hours` | `____h ____m` | `netlify.toml` + owner-account `*.netlify.app` HTTPS deploy & env setup |
| **9. Deploy and configure Vercel** | `0.5–1.5 hours` | `____h ____m` | `vercel.json` + Section 9 Hobby ToS verification + `*.vercel.app` HTTPS deploy |
| **10. Testing, fixes, responsive checks** | `3–8 hours` | `____h ____m` | Expanded V2 automated verifier (`scripts/verify-acceptance.mjs`) covering inner routes, draft `404` privacy, sitemap, badges, live SSR mutations & `390px`/`810px`/`1440px` QA |
| **11. Handover notes, owner walkthrough, cleanup** | `1–7 hours` | `____h ____m` | Updated all 6 V2 owner/deployment/hosting/asset-license/acceptance manuals + walkthrough |
| **TOTAL ACTIVE WORK** | `23–45 hours` | **`____h ____m`** | *(Sum of active rows 1–11 above; waiting/build queues logged separately below)* |

- **Start Time (Pakistan Time `PKT`):** `28/12/2026 — 16:24 PKT`
- **Finish Time (Pakistan Time `PKT`):** `____/____/2026 — ____:____ PKT`
- **Separate Waiting / Build Queue / Account Approval Time:** `____h ____m`
- **Total Calendar Elapsed Time (First Start to Final Handover):** `____ days / ____ hours ____ minutes`

---

## Section 15 — Engineering Completion & Honesty Declaration

I hereby declare and confirm that the **Webnova Aura Enterprises (V2)** demonstration platform, editorial blog publishing studio, and owner handover package meet every technical, ethical, and financial constraint of the assignment:

1. **Zero Cost & Zero Payment Card (`PKR 0 / USD $0`):** No paid hosting, paid database tiers, paid stock photo subscriptions, paid themes, paid UI kits, paid plugins, or credit/debit-card-gated cloud trials were used at any stage of development or deployment configuration.
2. **100% Honest Representation:**
   - The official brand name **`Webnova Aura Enterprises`** is applied accurately throughout the platform.
   - All showcase portfolio projects are fictional studio demonstrations explicitly badged **`"Demo Concept — Not a Client Project"`**.
   - All sample testimonial layout cards use fictional persona placeholders (`Sample Persona 01–03 (Fictional)`) and explicitly display **`"Sample Layout Preview — Fictional Demo Placeholder"`** (with a 1-click dashboard switch to hide the module entirely).
   - All default public contact details (`demo@example.com`, `+92 300 0000000 (DEMO)`, sample location, and placeholder social links) are clearly marked as demonstration placeholders.
   - Outbound email notification status is disclosed truthfully (`not configured in zero-budget demo mode`), while database persistence inside `/admin` is 100% real and verified.
   - Zero fabricated client logos, real-customer claims, star ratings, review counts, street addresses, awards, or search-ranking guarantees appear in visible copy or hidden JSON-LD metadata.
3. **Intellectual Property & Open-Source Cleanliness:** Every one of the **17 bundled `.webp` visuals (`691.4 KB / 0.68 MB` total across 3 custom AI-generated studio renders and 14 Unsplash Free License editorial photographs — zero attribution required)**, every font (`SIL OFL 1.1`), every icon (`ISC`), every software dependency (`MIT` / `Apache-2.0`), and every custom SVG (`100% original in-house code`) is properly licensed and documented in [`docs/ASSET_LICENSES.md`](ASSET_LICENSES.md).
4. **Security, Draft Privacy & Sovereign Owner Control:** Unauthenticated access to private enquiries, CMS mutations, and unpublished `draft` blog articles is blocked server-side and via PostgreSQL Row Level Security (`RLS`); the optional `ENABLE_EVALUATOR_LOGIN_CARD` helper on `/admin/login` is strictly runtime env-controlled; zero private keys or credentials are committed to Git; and complete non-technical V2 operation, backup, and account-ownership transfer instructions are delivered in `/docs`.

| Field | Details |
| :--- | :--- |
| **Project Title** | `Webnova Aura Enterprises — V2 Agency Platform, Blog Studio & Sovereign Owner Control Panel (Demo)` |
| **Total Financial Expenditure** | `PKR 0 / USD $0.00` (Zero Credit Card Used) |
| **Bundled Self-Hosted Visual Footprint** | `17 .webp visuals (691.4 KB / 0.68 MB total) + 2 original SVGs — 100% Licensed, Zero Attribution Required` |
| **Primary Live URL (Netlify Free)** | `https://____________________________________.netlify.app` |
| **Evaluation Live URL (Vercel Hobby — Non-Commercial Demo)** | `https://____________________________________.vercel.app` |
| **GitHub Repository URL (Owner Account)** | `https://github.com/__________________________/webnova-aura-demo` |
| **Prepared & Verified By** | `Engineering Team — Webnova Aura Enterprises Build` |
| **Completion Date** | `28 December 2026` |
| **Owner Acceptance Sign-Off** | `Name / Signature: ___________________________   Date: _______________` |
