# Asset, Typography, Iconography & Open-Source Software License Register

- **Project:** `Webnova Aura Enterprises` (Zero-Budget Agency Demonstration Platform)
- **Last Verified:** `28 December 2026`
- **Compliance Guarantee:** **100% of visual assets, fonts, icons, illustrations, and software packages** included in this repository are either **100% original in-house code/SVG artwork** authored specifically for this build or **permissively licensed open-source assets** (`SIL OFL 1.1`, `ISC`, `MIT`, `Apache-2.0`) free for both demonstration and commercial use at `PKR 0`.
- **Prohibited Assets Audit:** Zero paid stock photos, zero watermarked media, zero unlicensed agency showcase rips, zero pirated themes/templates, and zero third-party client logos or trademarks appear anywhere in this project.

---

## 1. Typography Register (`SIL Open Font License 1.1`)

All typefaces are loaded at build time via `next/font/google` (`src/app/layout.tsx`) and self-hosted automatically by Next.js as optimized WOFF2 subsets—requiring zero paid font licenses and zero external runtime tracking requests.

| Typeface Family | Role in Design System | CSS Variable | Foundry / Designer Attribution | License | Commercial & Demo Use Allowed? |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Bricolage Grotesque** (`600, 700, 800`) | Display headings, hero wordmark, section titles | `--font-bricolage` | Mathieu Triay ([Google Fonts](https://fonts.google.com/specimen/Bricolage+Grotesque)) | **SIL Open Font License 1.1 (OFL-1.1)** | Yes (`PKR 0`) |
| **DM Sans** (`400, 500, 600, 700`) | Primary UI body copy, forms, cards, navigation | `--font-dm-sans` | Colophon Foundry ([Google Fonts](https://fonts.google.com/specimen/DM+Sans)) | **SIL Open Font License 1.1 (OFL-1.1)** | Yes (`PKR 0`) |
| **Geist** (`400, 500, 600`) | Technical badges, metadata pills, admin metrics | `--font-geist` | Vercel ([Google Fonts](https://fonts.google.com/specimen/Geist)) | **SIL Open Font License 1.1 (OFL-1.1)** | Yes (`PKR 0`) |
| **Newsreader** (`400, 500, 600`, normal & italic) | Editorial accents & subtle pull-quote contrast | `--font-newsreader` | Production Type ([Google Fonts](https://fonts.google.com/specimen/Newsreader)) | **SIL Open Font License 1.1 (OFL-1.1)** | Yes (`PKR 0`) |

---

## 2. Iconography Register (`ISC License`)

| Asset Library | Package & Version | Usage Locations | Author / Source | License | Commercial & Demo Use Allowed? |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Lucide Icons** | `lucide-react` (`^0.475.0`) | Navigation controls, mobile drawer, service & process cards, FAQ accordions, contact validation alerts, and `/admin` dashboard actions | Lucide Contributors ([https://lucide.dev/license](https://lucide.dev/license)) | **ISC License** *(with Feather Icons portions under MIT License)* | Yes (`PKR 0`) |

---

## 3. Original In-House Visual Artwork & Concept Illustrations (`100% Original Code / SVG`)

Every graphic, social preview card, favicon, and portfolio/service visual frame was written in-house as clean, lightweight SVG or JSX/CSS vector composition specifically for **Webnova Aura Enterprises**:

| File / Component Path | Description | Provenance | Third-Party Marks Used? | Rights Held by Owner |
| :--- | :--- | :--- | :--- | :--- |
| `public/favicon.svg` | `64×64` rounded charcoal emblem (`#141414`) with geometric `"W"` monogram (`#FAF8F4`) and warm coral accent dot (`#FF5A36`) | **100% Original In-House SVG** | None | Full unrestricted ownership & modification rights |
| `public/og-webnova-demo.svg` | `1200×630` Open Graph / Twitter social preview banner featuring `WEBNOVA AURA ENTERPRISES · DEMO` wordmark and four pastel capability pills | **100% Original In-House SVG** | None | Full unrestricted ownership & modification rights |
| Hero Ribbon & Bento Visuals (`src/components/hero/**`, `src/components/sections/**`) | Code-rendered vector wireframes, interactive ribbon cards, and pastel architectural mockups for Services, Process stages, and the 4 fictional concepts (*AuraClinic*, *VelvetCart*, *MetricFlow*, *CivicGrid*) | **100% Original In-House JSX / CSS / SVG** | None (all 4 concept brands are wholly fictional demo names labelled `"Demo Concept — Not a Client Project"`) | Full unrestricted ownership & modification rights |

---

## 4. Open-Source Software & Framework License Register (`package.json`)

### 4.1 Production Dependencies

| Package | Version | License | Upstream Repository / Maintainer |
| :--- | :--- | :--- | :--- |
| `next` | `^15.5.9` | **MIT License** | Vercel, Inc. (`github.com/vercel/next.js`) |
| `react` | `19.0.0` | **MIT License** | Meta Platforms, Inc. (`github.com/facebook/react`) |
| `react-dom` | `19.0.0` | **MIT License** | Meta Platforms, Inc. (`github.com/facebook/react`) |
| `@supabase/supabase-js` | `^2.49.1` | **MIT License** | Supabase, Inc. (`github.com/supabase/supabase-js`) |
| `@supabase/ssr` | `^0.5.2` | **MIT License** | Supabase, Inc. (`github.com/supabase/ssr`) |
| `framer-motion` | `^11.18.2` | **MIT License** | Motion Division / Framer (`github.com/motiondivision/motion`) |
| `lucide-react` | `^0.475.0` | **ISC License** | Lucide Contributors (`github.com/lucide-icons/lucide`) |
| `zod` | `^3.24.2` | **MIT License** | Colin McDonnell (`github.com/colinhacks/zod`) |
| `clsx` | `^2.1.1` | **MIT License** | Luke Edwards (`github.com/lukeed/clsx`) |
| `tailwind-merge` | `^2.6.0` | **MIT License** | Dany Castillo (`github.com/dcastil/tailwind-merge`) |

### 4.2 Build & Development Tooling

| Package | Version | License | Upstream Repository / Maintainer |
| :--- | :--- | :--- | :--- |
| `tailwindcss` | `^3.4.17` | **MIT License** | Tailwind Labs, Inc. (`github.com/tailwindlabs/tailwindcss`) |
| `postcss` | `^8.5.2` | **MIT License** | Evil Martians / Andrey Sitnik (`github.com/postcss/postcss`) |
| `autoprefixer` | `^10.4.20` | **MIT License** | Evil Martians / Andrey Sitnik (`github.com/postcss/autoprefixer`) |
| `typescript` | `^5.7.3` | **Apache License 2.0** | Microsoft Corporation (`github.com/microsoft/TypeScript`) |
| `@types/node` | `^22.13.4` | **MIT License** | DefinitelyTyped Contributors (`github.com/DefinitelyTyped/DefinitelyTyped`) |
| `@types/react` | `19.0.8` | **MIT License** | DefinitelyTyped Contributors (`github.com/DefinitelyTyped/DefinitelyTyped`) |
| `@types/react-dom` | `19.0.3` | **MIT License** | DefinitelyTyped Contributors (`github.com/DefinitelyTyped/DefinitelyTyped`) |

---

## 5. Owner Asset Upload Guidance (Maintaining License Compliance After Handover)

Whenever you upload custom images, logos, or case study screenshots through `/admin` in the future:

1. **Use only assets you own or have clear commercial rights to publish** (e.g., original photography, custom vector artwork, or permissive CC0 / Unsplash / Pexels assets whose terms you verify).
2. **Client Work Permission:** Only replace `"Demo Concept — Not a Client Project"` cards with real client work after completing the engagement and obtaining the client's written consent to display their brand name or screenshots.
3. **File Size Best Practice:** Prefer compressed `.svg`, `.webp`, or `.avif` assets under `300 KB` each to preserve fast mobile page loads and protect your free-tier Netlify/Supabase bandwidth quotas.
