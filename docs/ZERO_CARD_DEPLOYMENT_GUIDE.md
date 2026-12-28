# Zero-Budget (`PKR 0` / No Credit Card) Deployment & Sovereign Owner Handover Guide (V2)

This guide gives exact, click-by-click instructions to deploy **Webnova Aura Enterprises (V2)**—including all 17 self-hosted `.webp` visuals (`691.4 KB / 0.68 MB`), Inner Service Architecture pages (`/services/[slug]`), the Editorial Blog Publishing Studio (`/blog` & `/blog/[slug]`), and the focused Modal/Wizard Owner Control Panel (`/admin`)—on owner-controlled free cloud accounts with **`PKR 0 / USD $0` spend** and **zero credit/debit card details entered anywhere**.

> **Golden Rule of Owner Sovereignty:**  
> Every account below (**GitHub**, **Supabase**, **Netlify**, and **Vercel**) must be registered under the **Owner's own email address** (or transferred directly to the Owner's account upon acceptance) so the agency never depends on an external developer's billing or login credentials.

---

## Before You Start: Review Section 9 Hosting Terms

Before deploying to cloud hosts, review [`docs/HOSTING_TERMS_AND_FREE_LIMITS_2026-12-28.md`](HOSTING_TERMS_AND_FREE_LIMITS_2026-12-28.md):

- **Netlify Free Plan (`*.netlify.app`):** `$0`, no credit card required; permits **both demonstration builds and commercial business websites** within its 300-credit monthly free allowance.
- **Vercel Hobby Plan (`*.vercel.app`):** `$0`, no credit card required; strictly restricted by Vercel's Fair Use Policy to **personal, non-commercial use and technical evaluation demos**. Use Vercel Hobby **only** for non-commercial assignment evaluation; if launching commercially later without paying `$20/month` for Vercel Pro, serve production commercial traffic on **Netlify Free** (or upgrade appropriately).

---

## Step 1: Owner-Controlled GitHub Repository Setup (`PKR 0` / No Card)

### Option A — Creating the Repository Directly Inside the Owner's GitHub Account (Recommended)

1. Go to [https://github.com/signup](https://github.com/signup) and create a **GitHub Free** account using the Owner's email address (no payment card asked). Enable **Two-Factor Authentication (2FA)** under **Settings → Password and authentication**.
2. Click the **`+`** icon in the top-right corner → **New repository**.
3. Set:
   - **Repository name:** `webnova-aura-demo`
   - **Visibility:** `Private` (recommended for commercial source protection) or `Public` (both work identically on Netlify Free and Vercel Hobby at `$0`).
   - Leave *"Initialize this repository with a README"* **unchecked** (the project already includes `README.md`, `public/images/*.webp`, and `.gitignore`).
4. Click **Create repository**.
5. From your local computer inside `webnova-aura-demo/`, push the source code (confirming `.env.local` and `.local-data/` remain ignored by `.gitignore`):

```bash
git init
git branch -M main
git status   # Verify NO .env, .env.local, or .local-data files are staged!
git add .
git commit -m "chore: Webnova Aura Enterprises V2 zero-budget agency platform & blog studio"
git remote add origin https://github.com/<OWNER_GITHUB_USERNAME>/webnova-aura-demo.git
git push -u origin main
```

### Option B — Transferring an Existing Developer Repository to the Owner

If the build was staged in a developer's GitHub repository first:

1. In the developer's repository on GitHub, click **Settings** → scroll to the bottom **Danger Zone** → click **Transfer ownership** → **Transfer**.
2. Type the repository name and the **Owner's GitHub username**, then confirm.
3. The Owner opens the confirmation email from GitHub and clicks **Accept transfer** within 24 hours.
4. Once transferred, the Owner goes to **Settings → Collaborators** and removes temporary developer write access (or downgrades as desired).

---

## Step 2: Owner-Controlled Supabase Free-Tier Database & Auth Setup (`PKR 0` / No Card)

### 2.1 Create the Free Supabase Project

1. Go to [https://supabase.com](https://supabase.com) and click **Start your project**.
2. Sign up / sign in using the **Owner's GitHub account** or **Owner's email address**.
3. Create a **Free Organization** (`$0/month` — **do not** enter any credit card).
4. Click **New project** and fill in:
   - **Name:** `webnova-aura-enterprises-demo`
   - **Database Password:** Generate a strong 24+ character password and save it inside the Owner's password manager (e.g., Bitwarden / 1Password).
   - **Region:** Choose the region closest to your audience (e.g., **Singapore `ap-southeast-1`** or **Mumbai `ap-south-1`** for South Asia, or **Frankfurt `eu-central-1`**).
   - **Pricing Plan:** Confirm **Free Plan ($0 / month)**.
5. Wait ~60–90 seconds for Postgres provisioning to finish.

### 2.2 Run the Database Schema, Row Level Security & Seed Migration

1. Inside your Supabase project dashboard, click **SQL Editor** in the left sidebar → click **+ New query**.
2. On your computer, open:
   ```text
   supabase/migrations/001_webnova_schema_and_rls.sql
   ```
3. Copy the entire SQL file contents, paste them into the Supabase **SQL Editor**, and click **Run** (`Ctrl+Enter`).
4. Confirm the result pane shows **`Success. No rows returned`** (or seed confirmation). This single idempotent migration creates:
   - Public CMS JSONB content storage compatible with the full V2 `SiteContentBundle` (including inner service architecture layers, `blogPosts` with `published`/`draft` status, and sample `testimonials`),
   - The `public.enquiries` table with `INSERT`-only anonymous policy and authenticated-admin-only `SELECT / UPDATE / DELETE` policies,
   - The `public.admin_users` allowlist table and Row Level Security helper functions,
   - Public storage policies for optional owner media uploads (note that all 17 baseline `.webp` visuals are already bundled locally inside `public/images/` at zero database/storage cost!).

### 2.3 Create the First Owner Admin User in Supabase Auth

1. In the Supabase left sidebar, click **Authentication** → **Users**.
2. Click **Add user** → **Create new user**.
3. Enter:
   - **Email:** Owner's admin login email (for example, `owner@yourdomain.com`)
   - **Password:** A strong 16+ character password (save in Owner's password manager)
   - **Auto Confirm User:** Checked (**ON**) so you can sign in immediately without waiting for confirmation email setup.
4. Click **Create user**.
5. **Enroll the Owner Email in the `admin_users` Allowlist:**
   - Open **SQL Editor** → **+ New query**, replace `owner@yourdomain.com` below with the exact email you just created, and click **Run**:
   ```sql
   INSERT INTO public.admin_users (email, role)
   VALUES ('owner@yourdomain.com', 'owner')
   ON CONFLICT (email) DO UPDATE SET role = 'owner';
   ```
   *(You can also view or manage additional admin emails later inside `/admin` → **Access & Security** or **Table Editor → `admin_users`**.)*

### 2.4 Copy ONLY the Public URL & Anon Key (Never `service_role`!)

1. In the Supabase left sidebar, click **Project Settings (gear icon)** → **API** (or **Data API / API Keys**).
2. Copy **ONLY** these two safe public values:
   - **Project URL** → `NEXT_PUBLIC_SUPABASE_URL` (looks like `https://abcdefghijklm.supabase.co`)
   - **Project API Keys → `anon` `public`** → `NEXT_PUBLIC_SUPABASE_ANON_KEY` (starts with `eyJ...` or `sb_publishable_...`)

> **CRITICAL SECURITY RULE:**  
> **NEVER** copy, paste, or expose the `service_role` (`secret`) key in `.env.local`, Netlify, Vercel, or GitHub! The `service_role` key bypasses Row Level Security and is **never needed** by this application.

---

## Step 3: Deploy Live on Netlify Free (`*.netlify.app` — `PKR 0` / No Card)

1. Open [https://app.netlify.com/signup](https://app.netlify.com/signup) and sign up with the **Owner's GitHub account** or email (`Free Plan`, `$0`, **no credit card required**).
2. From the Netlify dashboard, click **Add new site** → **Import an existing project**.
3. Choose **GitHub**, authorize Netlify to read your `webnova-aura-demo` repository, and select `webnova-aura-demo`.
4. Verify build settings (auto-detected from `netlify.toml`):
   - **Branch to deploy:** `main`
   - **Build command:** `npm run build`
   - **Publish directory:** `.next` (managed automatically by Netlify's Next.js runtime)
5. Click **Add environment variables** (before clicking Deploy) and configure:

| Key | Value | Purpose |
| :--- | :--- | :--- |
| `NEXT_PUBLIC_SITE_URL` | `https://<your-chosen-subdomain>.netlify.app` *(no trailing slash)* | Canonical base URL for SSR metadata, Open Graph & `/sitemap.xml` |
| `NEXT_PUBLIC_SUPABASE_URL` | Your Supabase Project URL (`https://<project-ref>.supabase.co`) | Connects SSR pages & `/admin` to your Supabase Free database |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Your Supabase `anon` `public` key | Safe RLS-enforced client/SSR key |
| `ENABLE_EVALUATOR_LOGIN_CARD` | `false` *(for private owner production)* or `true` *(only during assignment evaluation review)* | Runtime toggle controlling whether `/admin/login` displays the Evaluator Quick-Access Credentials helper card |

6. Click **Deploy webnova-aura-demo**.
7. *(Optional Subdomain Rename)* Once the first build finishes (~2 minutes), go to **Site configuration → General → Site details → Change site name** and set a clean name such as `webnova-aura-demo` (`https://webnova-aura-demo.netlify.app`).
   - If you changed the subdomain name, update `NEXT_PUBLIC_SITE_URL` under **Site configuration → Environment variables** to match the exact final URL and click **Deploys → Trigger deploy → Deploy site**.

---

## Step 4: Deploy Live on Vercel Hobby / Free (`*.vercel.app` — `PKR 0` / No Card)

> **Section 9 Compliance Gate:** Confirm that this Vercel Hobby deployment is used **strictly for non-commercial technical evaluation / demonstration** in accordance with Vercel's Hobby Fair Use Policy.

1. Open [https://vercel.com/signup](https://vercel.com/signup), select **Hobby** (`Personal / Non-Commercial`, `$0`, **no credit card required**), and continue with the **Owner's GitHub account**.
2. Click **Add New…** → **Project** → click **Import** next to `webnova-aura-demo`.
3. Confirm Framework Preset is **Next.js** (auto-detected alongside `vercel.json`):
   - **Build Command:** `npm run build`
   - **Install Command:** `npm install`
4. Expand **Environment Variables** and add these variables (for Production, Preview, and Development):

| Name | Value |
| :--- | :--- |
| `NEXT_PUBLIC_SITE_URL` | `https://<your-project-name>.vercel.app` *(update & redeploy once exact `.vercel.app` URL is assigned, no trailing slash)* |
| `NEXT_PUBLIC_SUPABASE_URL` | Your Supabase Project URL (`https://<project-ref>.supabase.co`) |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Your Supabase `anon` `public` key |
| `ENABLE_EVALUATOR_LOGIN_CARD` | `false` *(or `true` strictly during temporary evaluation review; set to `false` upon owner handover)* |

5. Click **Deploy**.
6. Once deployed (~90 seconds), confirm the exact assigned `https://*.vercel.app` URL matches `NEXT_PUBLIC_SITE_URL`. If different, update `NEXT_PUBLIC_SITE_URL` under **Project → Settings → Environment Variables** and click **Deployments → `⋯` → Redeploy**.
7. **Supabase Auth Redirect Check:**
   - In **Supabase Dashboard → Authentication → URL Configuration**, set **Site URL** to your primary deployment URL (e.g., `https://webnova-aura-demo.netlify.app`) and add both `https://<your-site>.netlify.app/**` and `https://<your-site>.vercel.app/**` under **Redirect URLs**.

---

## Step 5: Out-of-Band Secure Credential Handover & Rotation Protocol

Never send passwords inside Git commits, README files, unencrypted email threads, or public chat channels. Follow this 5-step handover protocol:

1. **Direct Owner Registration Preferred:**
   - Whenever possible, the Owner creates their own GitHub, Supabase, Netlify, and Vercel accounts directly during a screen-share session so the developer never sees the Owner's master account passwords.
2. **Disable Temporary Evaluator Helper & Share Secrets Encrypted:**
   - If `ENABLE_EVALUATOR_LOGIN_CARD=true` was enabled during technical grading, set `ENABLE_EVALUATOR_LOGIN_CARD=false` (and remove any temporary demo login env vars) in Netlify and Vercel before final owner sign-off.
   - Share initial `/admin` login details exclusively via an end-to-end encrypted vault share (e.g., **Bitwarden Send** with expiration = `24 hours`, max access count = `1`, password-protected) or an in-person / verified voice call handover.
3. **Mandatory First-Day Password Rotation by Owner:**
   - Immediately upon receiving access, the Owner logs in and rotates:
     1. **GitHub** password & verifies Owner 2FA devices,
     2. **Supabase** account password, database master password (**Project Settings → Database → Reset database password**), and `/admin` user password (**Authentication → Users**),
     3. **Netlify** & **Vercel** account passwords / OAuth session tokens.
4. **Collaborator & Token Audit:**
   - Owner checks **GitHub Collaborators/Deploy keys**, **Supabase Team & `public.admin_users`**, **Netlify Team Members**, and **Vercel Members**, removing any temporary developer emails so the Owner holds **100% exclusive administrative control**.
5. **Post-Handover Live V2 Verification:**
   - Run the expanded V2 automated verifier against both live HTTPS URLs (verifying inner service pages, blog routes, `404` draft privacy, dynamic `/sitemap.xml`, mandatory badges, and auth barriers):
     ```bash
     VERIFY_BASE_URL=https://<your-site>.netlify.app npm run verify
     VERIFY_BASE_URL=https://<your-site>.vercel.app npm run verify
     ```
   - Sign in at `/admin`, download an initial **Full V2 JSON Backup** (`webnova-backup-initial.json`, `schemaVersion: "2.0.0"`), and archive it safely.
