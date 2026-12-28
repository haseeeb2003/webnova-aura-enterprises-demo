# Webnova Aura Enterprises — Step-by-Step Owner Manual

Welcome to your **Webnova Aura Enterprises** website and **Owner Control Panel**!  
This manual is written in plain, non-technical language so you (or an authorized member of your team) can confidently update text, branding, services, portfolio concepts, FAQs, contact details, enquiries, SEO settings, and backups **without ever touching code**.

---

## Quick Reference Card

| Task | Where to Go |
| :--- | :--- |
| **View your live public website** | `https://<your-site-domain>/` |
| **Sign in to the Owner Control Panel** | `https://<your-site-domain>/admin/login` (or `/admin`) |
| **Check your XML Sitemap (for Google)** | `https://<your-site-domain>/sitemap.xml` |
| **Check your Search Crawler Rules** | `https://<your-site-domain>/robots.txt` |
| **Manage Admin Passwords & Database** | [https://supabase.com/dashboard](https://supabase.com/dashboard) (Your Owner Account) |

---

## 1. Signing In, Signing Out & Changing Your Admin Password

### 1.1 How to Sign In Safely

1. Open your browser and go to `https://<your-site-domain>/admin`.
   - If you are not signed in yet, the website will automatically redirect you to `/admin/login`.
2. Enter your **Owner Email Address** and **Password**.
   - You can click the **eye icon** inside the password box to double-check your typing.
3. Click **Sign In to Owner Control Panel**.
4. Once verified, your dashboard opens immediately. Your login session is protected by a secure, encrypted browser cookie (`HttpOnly`) that public visitors cannot access.

> **Local Evaluation Note:** If you are testing offline on your computer without Supabase connected, your local test email and password are saved automatically inside `.local-data/LOCAL_OWNER_CREDENTIALS.txt` in the project folder.

### 1.2 How to Sign Out

1. Look at the top-right bar (or sidebar footer on mobile) of the **Owner Control Panel (`/admin`)**.
2. Click the **Sign Out** button.
3. Always sign out when you finish editing—especially if you are using a shared office laptop.

### 1.3 How to Change Your Admin Password

Because your production account is owned directly by you in **Supabase Authentication** (so no outside developer ever holds a backdoor password):

1. Log in to [https://supabase.com/dashboard](https://supabase.com/dashboard) using your owner account.
2. Open your **Webnova Aura Enterprises** project.
3. In the left sidebar, click **Authentication** → **Users**.
4. Locate your owner email address in the list, click the **three-dots menu (`⋯`)** or open the user detail drawer, and choose **Send password recovery** (to reset via your email inbox) — *or* update the user password directly in the user detail menu.
5. Follow the link or save your new password (use **at least 14 characters** combining letters, numbers, and symbols).
6. Next time you open `/admin/login`, sign in with your new password.

---

## 2. Editing Brand Identity (Name, Wordmark, Tagline, Logo, Favicon & Colors)

Open `/admin` and select the **Brand Identity** tab:

1. **Official Brand Name (`officialName`):**
   - Controls the official business name displayed in the navigation bar, footer, legal/privacy page, structured data for search engines, and default browser titles (default: `Webnova Aura Enterprises`).
2. **Hero Wordmark (`heroWordmark`):**
   - Controls the oversized display wordmark at the top of the homepage (default: `webnova`).
3. **Brand Tagline (`tagline`):**
   - A concise 1–2 sentence summary of what your agency builds, used in brand intros and search metadata fallbacks.
4. **Navigation CTA Button Label (`navCtaLabel`):**
   - Updates the action button in the top navigation bar (e.g., `Start a Project` or `Request a Quote`).
5. **Primary & Secondary Accent Colors (`accentColor`, `secondaryAccent`):**
   - Enter a 6-digit hex color code (for example `#FF5A36` for warm coral) or pick a shade.
   - Because the site wires your selection straight into live CSS variables (`--brand-accent`), buttons, highlights, and interactive badges update across every page as soon as you click **Save**.
6. **Logo URL & Favicon URL (`logoUrl`, `faviconUrl`):**
   - Leave blank to use the crisp built-in Webnova wordmark badge and `/favicon.svg`.
   - To use a custom SVG or PNG logo/favicon, upload the file to your Supabase public `media` bucket (or place it inside `/public`) and paste the URL (e.g., `/my-logo.svg` or `https://<project>.supabase.co/storage/v1/object/public/...`).
7. **Copyright Line (`copyrightText`):**
   - Updates the bottom legal copyright text across every page footer.
8. Click **Save Changes** and open your homepage in a new tab to verify the result immediately!

---

## 3. Editing Page Headings, Paragraphs, CTAs & Privacy Notice

Open `/admin` and select the **Pages & Copy** tab:

1. **Homepage Hero Section:**
   - Edit the **Hero Eyebrow Badge**, **Hero Introduction Paragraph**, **Primary & Secondary Button Labels**, and **Ribbon Drag / Scroll Hints**.
2. **About Section & Core Principles:**
   - Edit the **About Badge**, **Main Heading**, **Lead Summary**, **Body Paragraphs 1 & 2**, the **4 Guiding Principle Cards** (title, description, and pastel card background), and the **About Demonstration Disclaimer**.
3. **Section Headers (Services, Portfolio, Process, FAQ, Contact, Bottom CTA Banner):**
   - Each major section has an editable **Speech Badge**, **Heading**, and **Subtitle** so you can refine messaging anytime without changing page layout structure.
4. **Privacy & Data Notice (`/privacy`):**
   - Scroll to **Privacy Notice Title** and **Privacy Notice Body** to update your data-handling disclosure.
   - *Tip:* When transitioning from a demonstration build to commercial client intake later, update this notice to reflect your live business contact email and data retention policy.
5. Click **Save Changes**. Every page (`/`, `/about`, `/services`, `/portfolio`, `/process`, `/contact`, `/privacy`) updates immediately.

---

## 4. Managing Services & Portfolio Cards (Add, Edit, Reorder, Hide & Delete)

### 4.1 Editing Services (`Services` Tab in `/admin`)

Your website ships with four core capability cards (*Business Websites*, *Sales Funnels & Landing Pages*, *E-Commerce Storefront Setup*, and *Website Redesign, SEO & Maintenance*).

- **Add a New Service:** Click **+ Add Service**, fill in the **Title**, **URL Slug**, **Sticker Pill Text**, **Short Summary**, **Full Description**, **Deliverables list** (one item per line), **Tags**, **Pastel Card Color** (`#FFE27A` yellow, `#CFE3FF` sky blue, `#FFD0E4` rose pink, or `#CDEFD9` mint green), and optional **Image URL**, then click **Save**.
- **Edit an Existing Service:** Click into any field on the service card and click **Save Changes**.
- **Reorder Services:** Use the **Move Up (`↑`) / Move Down (`↓`)** controls (or `Order Index` number) to change which service appears first on the homepage and `/services` page.
- **Temporarily Hide a Service:** Toggle **Visible on Public Site** (`isVisible`) **OFF** and save. Hidden services stay safely stored in your dashboard so you can turn them back on later without re-typing anything.
- **Delete a Service:** Click **Delete** on the card and confirm, then save.

### 4.2 Editing Portfolio Concepts (`Portfolio` Tab in `/admin`)

- **Important Honesty Rule for Demo Concepts:**
  - Every fictional concept or studio prototype **must** carry the clear label:  
    `Demo Concept — Not a Client Project`
  - Never upload logos, screenshots, or case studies claiming work for real companies unless you have completed that real project and hold written client permission to showcase it.
- **Add, Edit, Filter Category, Reorder, Hide, or Delete:**
  - Works identically to Services! You can choose the **Category** (`Business Website`, `Landing Page & Funnel`, `E-Commerce Concept`, or `Redesign & UX`), edit the **Summary**, **Challenge**, **Solution**, **Deliverables**, **Architecture Note**, and **Pastel Color**, reorder with `↑` / `↓`, hide via the **Visible** toggle, or delete cards cleanly.

---

## 5. Editing Process Steps, FAQs & Contact Details (Plus Going Live Later)

### 5.1 Process Steps (`Process` Tab in `/admin`)

- Edit each stage's **Step Number** (`01`, `02`, …), **Phase Pill**, **Title**, **Description**, **Checklist Bullets**, and **Interactive Visual Stage Card** (`Stage Headline`, `Metric Pill`, and `Highlights`).
- You can add new stages, reorder them, or toggle visibility on/off.

### 5.2 Frequently Asked Questions (`FAQs` Tab in `/admin`)

- Click **+ Add FAQ** to add new customer questions (e.g., pricing structures, payment milestones, hosting questions).
- Edit **Category**, **Question**, and **Answer**, reorder items so your most important questions appear at the top, or toggle **Visible** off to archive seasonal questions.

### 5.3 Contact Details & Transitioning from Demo Placeholders to Real Business Info (`Contact` Tab in `/admin`)

By default, your site runs in **Demo Placeholder Mode** (`isDemoPlaceholderMode = ON`) so visitors and evaluators clearly see that `demo@example.com` and `+92 300 0000000 (DEMO)` are sample placeholders.

**When you are ready to launch commercially with real business contact details:**

1. Open `/admin` → **Contact Settings**.
2. Replace `demo@example.com` with your real business email address (for example `hello@yourdomain.com`).
3. Replace `+92 300 0000000 (DEMO)` with your verified business phone and WhatsApp number, and set **WhatsApp URL** to `https://wa.me/923XXXXXXXXX`.
4. Replace `Sample location — Pakistan (DEMO)` and **Working Hours** with your real city/office policy and operating hours.
5. Under **Social Links**, paste your real `https://linkedin.com/...`, `https://github.com/...`, or `https://instagram.com/...` profile URLs and uncheck **Placeholder** on each active social profile (delete or hide any platforms you do not use).
6. Turn **Demo Placeholder Mode** **OFF**.
   - Once turned off, your structured data (`JSON-LD`) will automatically include your verified public business email and real social profile links while still never inventing fake ratings or street addresses.
7. Update the **Contact Demo Notice** and **Privacy Notice** under **Pages & Copy** to remove the evaluation-only placeholder banner, then click **Save Changes**.

---

## 6. Viewing, Triaging, Exporting (`.csv`) & Deleting Enquiries

Every message submitted through your website's **Contact & Enquiry Form** is validated and saved directly inside your protected database—even without any paid email notification plugin.

1. Sign in to `/admin` and open the **Enquiries Inbox** tab.
2. **Review Submission Details:**
   - Each row/card displays the sender's **Full Name**, **Email Address**, **Phone Number**, **Selected Service Interest**, **Target Timeline**, **Full Message**, **Privacy Consent confirmation**, and **Submission Date/Time**.
3. **Triage Status (`New` → `In Progress` → `Closed`):**
   - New submissions arrive marked **`New`**.
   - When you reply to the lead from your email client or phone, switch its status dropdown to **`In Progress`**.
   - Once the enquiry is resolved or scoped, mark it **`Closed`**. You can filter your inbox by status at any time.
4. **Export Enquiries to Spreadsheet (`.csv`):**
   - Click **Export CSV** at the top of the Enquiries tab.
   - Your browser immediately downloads a clean `.csv` file compatible with **Microsoft Excel**, **Google Sheets**, and **LibreOffice Calc** for offline record-keeping or CRM import.
5. **Delete Test or Spam Enquiries:**
   - Click **Delete** next to any test or unwanted submission and confirm removal to keep your inbox tidy.

---

## 7. Editing SEO Metadata, Indexing Controls & Connecting Google Search Console

### 7.1 Updating Page Titles, Descriptions & Social Preview Cards (`SEO` Tab in `/admin`)

1. Open `/admin` → **SEO & Indexing**.
2. **Global / Homepage SEO:**
   - **Site Title (`siteTitle`):** Appears in browser tabs and Google search headlines (aim for **50–60 characters**).
   - **Meta Description (`metaDescription`):** Summary snippet shown beneath your link in search results (aim for **140–160 characters**).
   - **Open Graph Title, Description & Image (`ogTitle`, `ogDescription`, `ogImageUrl`):** Controls the rich preview card shown when someone shares your link on WhatsApp, LinkedIn, Facebook, Slack, or X/Twitter (default artwork: `/og-webnova-demo.svg`, `1200 × 630 px`).
   - **Canonical Base URL (`canonicalBase`):** Set this to your primary live HTTPS URL (for example `https://webnova-aura-demo.netlify.app` or your custom domain) with no trailing slash.
3. **Per-Page SEO Overrides:**
   - Customize individual `<title>` and `<meta name="description">` tags for `/about`, `/services`, `/portfolio`, `/process`, `/contact`, and `/privacy`.
4. **Search Engine Indexing Switch (`allowIndexing`):**
   - **ON (`true`):** Outputs `<meta name="robots" content="index, follow">` on public pages and allows search crawlers in `/robots.txt` (while always blocking `/admin` and `/api/`).
   - **OFF (`false`):** Outputs `noindex, nofollow` across every page and sets `Disallow: /` in `/robots.txt`—handy if you want a private staging copy hidden from search engines!
5. **How to Verify Your SEO Edits in Live HTML Source:**
   - After clicking **Save**, open your homepage (`/`), right-click anywhere on the page, and choose **View Page Source** (`Ctrl+U` on Windows / `Cmd+Option+U` on Mac).
   - Press `Ctrl+F` and search for your new title—you will see it rendered directly inside `<title>...</title>` and `<meta property="og:title" ...>` in the raw server HTML!

### 7.2 Connecting Google Search Console & Submitting `/sitemap.xml` (Free / No Card)

1. Make sure **Allow Search Engine Indexing** is turned **ON** in `/admin` → **SEO & Indexing**.
2. Open [https://search.google.com/search-console](https://search.google.com/search-console) and sign in with your owner Google account (`PKR 0`, free forever).
3. Click **Add Property** and choose **URL prefix** (e.g., `https://your-live-site.netlify.app`).
   - *(If you later attach a custom domain like `example.com`, you can alternatively choose the **Domain** property option and verify via DNS TXT record.)*
4. **Verify Ownership:**
   - Select the **HTML tag** verification method (or DNS TXT if using your own domain).
   - If you use DNS TXT on a custom domain, paste the TXT record into your domain registrar's DNS settings and click **Verify**.
   - *(Note: Subdomains on `*.netlify.app` or `*.vercel.app` can also be verified using Google Analytics / HTML file placed in `/public` followed by a quick Git push.)*
5. **Submit Your Dynamic Sitemap:**
   - Once verified in Google Search Console, click **Sitemaps** in the left menu.
   - Under **Add a new sitemap**, type:
     ```text
     sitemap.xml
     ```
   - Click **Submit**. Google Search Console will read `https://<your-site>/sitemap.xml` containing all 7 canonical public routes (`/`, `/about`, `/services`, `/portfolio`, `/process`, `/contact`, `/privacy`).

> **Honest SEO & Ranking Expectation Notice:**  
> Your website implements technical SEO best practices—fast server-rendered HTML, clean URLs, mobile responsiveness, semantic headings, valid `Organization` and `WebSite` JSON-LD structured data, `robots.txt`, and `sitemap.xml`. However, **whether, when, and where pages appear in Google search results depends entirely on Google's automated crawling systems, domain authority, content relevance, and market competition.** No developer or agency can truthfully guarantee instant indexing or a specific `#1` search ranking.

---

## 8. Backing Up Your Entire Website (`.json`), Restoring & Redeploying

Because free-tier cloud databases (such as Supabase Free) **do not include automated daily cloud backups** and **pause after 7 days of complete zero-traffic inactivity**, your Owner Control Panel includes a built-in **1-Click Full Backup & Restore** tool.

### 8.1 Exporting a Full Site Backup (`.json`)

1. Sign in to `/admin` and open the **Backup & Restore** tab.
2. Click **Download Full JSON Backup**.
3. Save the downloaded file (named e.g. `webnova-backup-2026-12-28.json`) in a safe folder on your computer or Google Drive.
   - **Recommended Habit:** Download a fresh `.json` backup whenever you finish a major batch of content updates, and export an **Enquiries `.csv`** weekly.

### 8.2 Restoring from a Backup File

1. Open `/admin` → **Backup & Restore**.
2. Click **Choose Backup JSON File** and select a previously exported `webnova-backup-*.json` file.
3. Review the preview summary and click **Restore Site Content**.
4. Your brand settings, page copy, services, portfolio concepts, process stages, FAQs, contact settings, and SEO metadata are restored immediately.

### 8.3 Waking a Paused Free-Tier Database (Supabase 7-Day Inactivity Rule)

- If nobody visits your demo website for **7 consecutive days**, Supabase Free Tier automatically pauses the database to save free cloud resources.
- **How to wake it up in 1 minute (`PKR 0`):**
  1. Log in to [https://supabase.com/dashboard](https://supabase.com/dashboard).
  2. Click on your paused project and click **Restore project** (or **Unpause**).
  3. Within ~60–90 seconds, your database and all saved content/enquiries come right back online with zero data loss!
  4. *(Bonus resilience)* Even while a cloud database is temporarily unreachable, the public website gracefully falls back to safe default content rather than crashing with an ugly error screen.

### 8.4 Triggering a Redeploy on Netlify or Vercel (Only Needed After Code or Env Var Changes)

Everyday content, service, portfolio, FAQ, contact, and SEO edits in `/admin` **do NOT require a redeploy**—they go live immediately!  
You only need to trigger a redeploy if you change an **Environment Variable** (such as `NEXT_PUBLIC_SITE_URL`) or push new code to GitHub:

- **On Netlify:** Log in to [https://app.netlify.com](https://app.netlify.com) → select your site → **Deploys** → **Trigger deploy** → **Deploy site**.
- **On Vercel:** Log in to [https://vercel.com/dashboard](https://vercel.com/dashboard) → select your project → **Deployments** → click `⋯` on the latest deployment → **Redeploy**.
