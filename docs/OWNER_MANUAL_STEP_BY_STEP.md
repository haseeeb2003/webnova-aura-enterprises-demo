# Webnova Aura Enterprises — Step-by-Step Owner Manual (V2 Edition)

Welcome to your **Webnova Aura Enterprises** website and **V2 Owner Control Panel**!  
This manual is written in plain, non-technical language so you (or an authorized member of your team) can confidently manage branding, page copy, deep-dive service blueprints, portfolio concepts, blog articles (`Draft` vs. `Published`), sample testimonial layouts, FAQs, contact details, enquiries, SEO settings, and 1-click backups **without ever touching code**.

---

## Quick Reference Card

| Task | Where to Go |
| :--- | :--- |
| **View your live public website** | `https://<your-site-domain>/` |
| **Browse Inner Service Architecture pages** | `https://<your-site-domain>/services/<service-slug>` (e.g., `/services/business-websites`) |
| **Browse your Editorial Blog Hub** | `https://<your-site-domain>/blog` |
| **Sign in to the Owner Control Panel** | `https://<your-site-domain>/admin/login` (or `/admin`) |
| **Check your Dynamic XML Sitemap (for Google)** | `https://<your-site-domain>/sitemap.xml` |
| **Check your Search Crawler Rules** | `https://<your-site-domain>/robots.txt` |
| **Manage Admin Passwords & Database** | [https://supabase.com/dashboard](https://supabase.com/dashboard) (Your Owner Account) |

---

## 1. Signing In, Evaluator Quick-Access Mode, Signing Out & Changing Your Password

### 1.1 How to Sign In Safely

1. Open your browser and go to `https://<your-site-domain>/admin`.
   - If you are not signed in yet, the website automatically redirects you to `/admin/login`.
2. Enter your **Owner Email Address** and **Password** (click the **eye icon** to verify your typing if needed).
3. Click **Sign In to Owner Control Panel**.
4. Your visual workspace opens immediately, protected by an encrypted server cookie (`HttpOnly`) that public visitors cannot inspect or forge.

### 1.2 Understanding the `ENABLE_EVALUATOR_LOGIN_CARD` Quick-Access Helper

- During assignment evaluation or local sandbox testing, `/admin/login` can display an **Evaluator Quick-Access Credentials** helper card controlled at server runtime by the `ENABLE_EVALUATOR_LOGIN_CARD` environment variable (alongside `.local-data/LOCAL_OWNER_CREDENTIALS.txt` when testing offline without Supabase).
- This lets a reviewer autofill or view the designated demo credentials in one click without hunting through local files.
- **When transitioning to private commercial operation:** Set `ENABLE_EVALUATOR_LOGIN_CARD=false` (or remove it) inside your Netlify / Vercel **Environment Variables** panel and trigger a redeploy. The quick-access card disappears completely while your normal owner password login remains active.

### 1.3 How to Sign Out & Rotate Your Password

- **Sign Out:** Click **Sign Out** in the top bar (or mobile sidebar footer) of `/admin`. Always sign out on shared computers.
- **Change Your Password (In-App or via Supabase):**
  - You can update your password from the **Security / Access** tab inside `/admin`, *or* directly inside your owner-controlled [Supabase Dashboard](https://supabase.com/dashboard) → **Authentication** → **Users** → select your owner email → **Send password recovery** / update password (use **14+ characters** mixing letters, numbers, and symbols).

---

## 2. Navigating the Focused V2 Workspace (Cards, Slide-Overs & 3-Step Wizards)

Unlike cluttered spreadsheets or endless raw form pages, your V2 Owner Control Panel is organized around **focused visual cards and guided drawers**:

1. **Visual Collection Grids:** Services, Portfolio Concepts, Blog Posts, Testimonials, Process Steps, and FAQs appear as clean summary cards showing thumbnails, pastel accents, order position (`↑` / `↓`), and status badges (`Published` / `Draft` or `Visible` / `Hidden`).
2. **Modal & Slide-Over Drawers:** Clicking **Edit** or **+ New** opens a focused slide-over drawer or modal editor so you only concentrate on one item at a time.
3. **Guided 3-Step Creation Wizards:** Complex items (such as **Inner Service Architectures** and **Blog Articles**) break editing into **3 calm steps**—for example:
   - *Step 1:* Core Headline, URL Slug, Category & Pastel Theme
   - *Step 2:* Visual Media (pick from the **17 built-in featherweight `.webp` Studio Media Gallery visuals** or paste/upload a custom image URL) & Structured Sections / 4-Layer Architecture
   - *Step 3:* Deliverables / Key Takeaways, Per-Item SEO Metadata & Publishing / Visibility Status
4. **Instant Live Updates:** As soon as you click **Save**, Next.js revalidates your public routes so changes appear live across your website and HTML source immediately.

---

## 3. Editing Brand Identity & Page Copy (Including Collage & Before/After Headings)

### 3.1 Brand Identity (`Brand` Tab)

1. **Official Brand Name (`officialName`):** Updates the navbar, footer, legal/privacy page, structured data, and default browser titles (default: `Webnova Aura Enterprises`).
2. **Hero Wordmark (`heroWordmark`) & Tagline (`tagline`):** Controls the oversized homepage hero wordmark (`webnova`) and core agency summary.
3. **Navigation CTA Label (`navCtaLabel`):** Text inside the top-right action button (e.g., `Start a Project`).
4. **Primary & Secondary Accent Colors (`accentColor`, `secondaryAccent`):** Pick a 6-digit hex color (default `#FF5A36` coral) to update interactive highlights site-wide via live CSS custom properties.
5. **Logo URL, Favicon URL & Copyright Text:** Customize branding assets or keep the crisp built-in Webnova monogram and `/favicon.svg`.

### 3.2 Pages & Section Copy (`Pages & Copy` Tab)

- Edit headlines, badges, and subtitles for every homepage and inner-page block:
  - **Homepage Hero** (eyebrow, intro, primary/secondary CTA buttons, ribbon drag hint)
  - **Studio Craft Collage** (`studioCollageBadge`, `studioCollageHeading`, `studioCollageSubtitle`)
  - **Interactive Redesign Before/After Comparison Slider** (`beforeAfterBadge`, `beforeAfterHeading`, `beforeAfterSubtitle`)
  - **About Section & 4 Guiding Principles** (plus `aboutDemoDisclaimer`)
  - **Services, Portfolio, Sample Testimonials, Blog Studio, Process, FAQ, Contact & Bottom Marquee CTA headers**
  - **Privacy & Data Notice (`/privacy`)** (`privacyNoticeTitle` and `privacyNoticeBody`)

---

## 4. Managing Services & Inner Service Architecture Pages (`/services/[slug]`)

Your site ships with four core capabilities (*Conversion-Focused Business Websites*, *Sales Funnels & Landing Pages*, *E-Commerce Storefront Setup*, and *Website Redesign, SEO & Maintenance*). In V2, **every visible service automatically generates its own dedicated Inner Service Architecture page** at `/services/<slug>` (for example, `/services/business-websites`)!

Inside `/admin` → **Services**:

1. **Create or Edit via Wizard / Drawer:**
   - **Card Summary Fields:** Title, clean URL `slug` (controls `/services/<slug>`), Sticker Pill, Short Summary, Full Description, Pastel Color (`#FFE27A`, `#CFE3FF`, `#FFD0E4`, `#CDEFD9`), Tags, Deliverables, and `.webp` Cover Visual.
   - **Inner Blueprint Fields (`/services/[slug]`):**
     - **Hero Tagline & Problem Statement:** Frames the business bottleneck your service solves.
     - **4-Layer Architecture Model (`architectureLayers`):** Edit `LAYER 01` through `LAYER 04` titles, explanations, layer deliverables, and pastel accents.
     - **Ideal For (`idealFor`) & Rollout Phases (`timelinePhases`):** Outline who the service fits best and how Phase 1 → Phase 3 progresses.
     - **Service-Specific FAQs (`serviceFaqs`):** Add targeted Q&As rendered directly at the bottom of that service's blueprint page.
2. **Reorder, Hide, or Delete:**
   - Use **`↑` / `↓`** to reorder cards on `/` and `/services`.
   - Toggle **Visible (`isVisible`) OFF** to temporarily unpublish both the service card and its `/services/[slug]` route (and remove it automatically from `/sitemap.xml`) without losing your written copy!

---

## 5. Publishing Articles with the Editorial Blog Studio (`/blog` & `/blog/[slug]`)

Your built-in **Blog Publishing Studio** (`Blog` tab in `/admin`) lets you publish educational engineering guides, case notes, and studio announcements without external plugins.

### 5.1 How `Draft` vs. `Published` Privacy Works

- **`Published` Status:**
  - Appears immediately on the **`/blog`** hub (and homepage featured insights strip when **Featured** is toggled on).
  - Accessible publicly at **`/blog/<slug>`** with full server-rendered article SEO tags.
  - Automatically added to **`/sitemap.xml`** (priority `0.80`) for search engine discovery.
- **`Draft` Status (Strict Public Privacy):**
  - Completely hidden from `/blog` and the homepage.
  - Excluded from `/sitemap.xml`.
  - Returns **`HTTP 404 (Not Found)`** if an unauthenticated public visitor tries to guess or visit `/blog/<draft-slug>`!
  - *Try it out:* Your site includes a seeded draft sample titled *"A 15-Minute Weekly Routine for Managing Enquiries, Blog Posts & JSON Backups"* (`slug: fifteen-minute-weekly-website-owner-routine`). Click **Publish Now** on its card inside `/admin` → **Blog Studio**, refresh `/blog`, and watch it go live instantly—then click **Revert to Draft** whenever you want it private again!

### 5.2 Creating or Editing an Article in 3 Easy Steps

1. Click **+ New Article** (or **Edit** on an existing post) inside `/admin` → **Blog Studio**:
   - **Step 1 — Article Basics:** Enter the **Title**, **URL Slug**, **Category** (e.g., `Web Architecture`, `Conversion UX`, `Technical SEO`), **Excerpt**, **Reading Time**, **Author Name/Role/Avatar**, and **Pastel Card Surface**.
   - **Step 2 — Cover Visual & Article Sections:** Pick a crisp `.webp` cover image from the Studio Media Gallery (or custom URL), add **Key Takeaways** bullets, and compose as many structured **Article Sections** as you need—each supporting a **Section Heading (`H2`)**, multi-paragraph **Body**, optional **Highlighted Callout Tip**, and optional **Inline Image**.
   - **Step 3 — Tags, Article SEO & Status:** Add topic tags, customize **`seoTitle`** and **`seoDescription`** for Google/social sharing, toggle **Featured**, choose **`Draft`** or **`Published`**, and click **Save Article**.

---

## 6. Managing Portfolio Concepts & the Sample Testimonials Layout Module

### 6.1 Fictional Demo Portfolio Concepts (`Portfolio` Tab)

- **Mandatory Honesty Rule:** Every fictional prototype or studio concept (*AuraClinic*, *VelvetCart*, *MetricFlow*, *CivicGrid*, or new concepts you add) **must** carry the visible badge:  
  `Demo Concept — Not a Client Project`
- Never claim commercial work for real external companies unless you completed the engagement and hold written client permission to showcase it.
- Use the visual card manager and slide-over drawer to edit categories, `.webp` visuals, challenge/solution narratives, deliverables, and architecture notes, or reorder/hide cards anytime.

### 6.2 Sample Testimonials Layout Preview Module (`Testimonials` / `Pages & Copy` Tab)

- Your homepage includes a Buzzy-style editorial quote carousel designed to preview how future verified client feedback will look.
- **Strict Honesty Guardrail:** During demonstration mode, every card uses fictional personas (`Sample Persona 01–03 (Fictional)`) and displays the mandatory disclaimer badge:  
  `Sample Layout Preview — Fictional Demo Placeholder`
- **Owner Controls:**
  - **Hide Entire Section in 1 Click:** Toggle **`showTestimonialsSection` OFF** if you prefer not to show any testimonial module until after your first commercial projects conclude.
  - **Replace Later with Real Approved Quotes:** Once real clients give written permission to publish their authentic quotes, edit the cards in `/admin` and update `testimonialsDisclaimer` accordingly.

---

## 7. Process Steps, FAQs, Contact Details & Enquiries Inbox

### 7.1 Process Steps & FAQs (`Process` and `FAQs` Tabs)

- Add, edit, reorder (`↑` / `↓`), or hide your 4 delivery milestones and customer FAQ accordions via focused slide-over drawers.

### 7.2 Contact Placeholders & Going Live Later (`Contact` Tab)

By default, **Demo Placeholder Mode** (`isDemoPlaceholderMode = ON`) displays `demo@example.com` and `+92 300 0000000 (DEMO)` transparently. When launching commercially later:

1. Replace `demo@example.com`, `+92 300 0000000 (DEMO)`, WhatsApp URL, location, working hours, and social profile URLs with your verified business details.
2. Uncheck **Placeholder** on active social links and switch **Demo Placeholder Mode** **OFF** so `JSON-LD` structured data includes your verified business contact channels.
3. Update the **Contact Demo Notice** and **Privacy Notice** under **Pages & Copy**, then click **Save**.

### 7.3 Triaging, Exporting (`.csv`) & Deleting Enquiries (`Enquiries` Tab)

1. Open `/admin` → **Enquiries Inbox** to inspect every validated form submission (Name, Email, Phone, Service Interest, Timeline, Message, Consent, and Timestamp).
2. Update lead status from **`New`** → **`In Progress`** → **`Closed`** and filter by status pill.
3. Click **Export CSV** anytime to download a clean spreadsheet for Excel or Google Sheets.
4. Click **Delete** to remove test or unwanted entries cleanly.

---

## 8. SEO Metadata, Dynamic `/sitemap.xml` & Google Search Console

### 8.1 Global, Per-Page (`/blog` Included!) & Per-Article SEO (`SEO` Tab)

1. Open `/admin` → **SEO & Indexing** to edit:
   - **Global / Homepage SEO:** `Site Title`, `Meta Description`, `Open Graph Title/Description/Image` (default `/og-webnova-demo.svg`), and `Canonical Base URL` (set to your live `https://...` domain without a trailing slash).
   - **Per-Page SEO Overrides:** Customize individual `<title>` and `<meta name="description">` tags for `/about`, `/services`, `/portfolio`, **`/blog`**, `/process`, `/contact`, and `/privacy`. *(Individual blog posts and inner service pages also generate dedicated SSR titles and descriptions automatically!)*
   - **Search Engine Indexing Switch (`allowIndexing`):** Keep **ON** so public pages output `index, follow` and `/robots.txt` allows crawling (while always blocking `/admin` and `/api/`), or switch **OFF** for private `noindex` staging.
2. **Verify in Raw HTML Source:** After saving an SEO edit, open the page, press `Ctrl+U` (**View Page Source**), and confirm your updated `<title>` and `<meta>` tags appear directly in raw server-rendered HTML!

### 8.2 Submitting Your Dynamic V2 `/sitemap.xml` to Google Search Console (`PKR 0`)

1. Sign in to [https://search.google.com/search-console](https://search.google.com/search-console) (`PKR 0`, no card), add your live HTTPS URL property, and verify ownership.
2. Open **Sitemaps** in the left sidebar, enter `sitemap.xml`, and click **Submit**.
3. Your dynamic `/sitemap.xml` automatically indexes:
   - All **8 core public pages** (`/`, `/about`, `/services`, `/portfolio`, `/blog`, `/process`, `/contact`, `/privacy`),
   - Every **visible inner service blueprint** (`/services/<slug>`, priority `0.85`), and
   - Every **`published` blog article** (`/blog/<slug>`, priority `0.80`)—while strictly excluding `draft` posts!

> **Honest SEO & Ranking Notice:** Technical SEO best practices prepare your pages for clean crawling and social previews, but search indexing timing and ranking positions depend entirely on Google's algorithms, domain history, and market competition—never believe anyone promising instant `#1` rankings.

---

## 9. Full Site V2 Backups (`.json`), Restoring & Waking a Paused Free Database

1. **Download a Full V2 Backup (`.json`):** Open `/admin` → **Backup & Restore** → click **Download Full JSON Backup** (`schemaVersion: "2.0.0"`, archiving all brand tokens, pages, inner service blueprints, portfolio concepts, published & draft blog posts, sample testimonials, process steps, FAQs, contact settings, SEO overrides, and enquiries). Save a copy locally or in Google Drive after major updates!
2. **Restore in 1 Click:** Select any previously exported `webnova-backup-*.json` file (`v2.0.0` or `v1.0.0`) and click **Restore Site Content**.
3. **Waking Supabase Free After 7 Days of Zero Traffic (`PKR 0`):** If your demo sits idle for 7 consecutive days, log in to [https://supabase.com/dashboard](https://supabase.com/dashboard), click **Restore project / Unpause**, and wait ~60 seconds. While paused, the public Next.js frontend safely falls back to default content so visitors never hit a crash screen.
4. **When to Redeploy Netlify / Vercel:** Routine `/admin` edits and blog publications go live **instantly without redeploying**. Only trigger a redeploy in Netlify or Vercel after changing an environment variable (such as `NEXT_PUBLIC_SITE_URL` or `ENABLE_EVALUATOR_LOGIN_CARD`) or pushing new code to GitHub.
