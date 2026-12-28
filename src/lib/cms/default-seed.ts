import { SiteContentBundle } from "@/types/cms";

export const MANDATORY_DEMO_BADGE = "Demo Concept — Not a Client Project";

export const DEFAULT_SITE_BUNDLE: SiteContentBundle = {
  brand: {
    officialName: "Webnova Aura Enterprises",
    heroWordmark: "webnova",
    tagline:
      "Structured web engineering, conversion-ready funnels, and maintainable content systems built around clear business outcomes.",
    accentColor: "#FF5A36",
    secondaryAccent: "#FF4D1A",
    logoUrl: "",
    faviconUrl: "",
    navCtaLabel: "Start a Project",
    copyrightText: "© 2026 Webnova Aura Enterprises. Demonstration Website — Sample Content Only.",
  },
  pages: {
    heroEyebrow: "Webnova Aura Enterprises · Demonstration Agency Platform",
    heroIntro:
      "Modern business websites, conversion-focused landing pages, e-commerce setups, and owner-editable web platforms engineered for clarity and speed.",
    heroPrimaryCtaLabel: "Explore Services",
    heroSecondaryCtaLabel: "View Demo Concepts",
    heroDragHint: "Drag to pull the concept ribbon",
    heroScrollLabel: "Scroll to explore",
    aboutBadge: "About the Studio",
    aboutHeading: "Practical web engineering built around real operational needs.",
    aboutLead:
      "Webnova Aura Enterprises focuses on designing and building responsive, maintainable web platforms that business owners can actually understand, operate, and update without developer lock-in.",
    aboutParagraph1:
      "Rather than pushing bloated templates or exaggerated marketing claims, our working approach begins by mapping what a visitor needs to understand in their first ten seconds: what your business offers, how your process works, and how to take the next step comfortably on mobile or desktop.",
    aboutParagraph2:
      "Every build prioritizes clean semantic structure, fast page loads, accessible contrast and keyboard navigation, search-engine readiness, and a straightforward owner dashboard so routine copy, service, portfolio, and contact updates take minutes instead of code tickets.",
    aboutPrinciples: [
      {
        title: "Scope Before Pixels",
        description:
          "We define page goals, visitor flows, and content ownership clearly before writing layout or backend logic.",
        pastelBg: "#FFE27A",
      },
      {
        title: "Fast & Accessible by Default",
        description:
          "Semantic HTML, responsive typography, compressed assets, and WCAG-conscious contrast across mobile, tablet, and desktop.",
        pastelBg: "#CFE3FF",
      },
      {
        title: "Owner Sovereignty",
        description:
          "Your team receives repository ownership, hosting access, and an intuitive control panel for everyday updates.",
        pastelBg: "#FFD0E4",
      },
      {
        title: "Transparent Guardrails",
        description:
          "Clear deliverables, documented technical limits, and zero fabricated promises or hidden paid subscriptions.",
        pastelBg: "#CDEFD9",
      },
    ],
    aboutDemoDisclaimer:
      "Demonstration Notice: This website is an evaluation demonstration built for Webnova Aura Enterprises. All contact information and portfolio items shown across this site are sample placeholders and fictional design concepts.",
    servicesBadge: "Core Services",
    servicesHeading: "Four focused web capabilities for growing businesses.",
    servicesSubtitle:
      "Select a standalone build or combine strategy, responsive design, and ongoing technical care—scoped transparently with practical deliverables.",
    portfolioBadge: "Concept Showcase",
    portfolioHeading: "Fictional demonstration builds & system concepts.",
    portfolioSubtitle:
      "Explore sample interface architectures created strictly to illustrate layout structure, booking funnels, storefront UX, and performance redesign patterns.",
    portfolioDisclaimer:
      "Every showcase item below is a fictional studio concept labelled 'Demo Concept — Not a Client Project' and does not represent commercial work performed for an external customer.",
    processBadge: "How We Work",
    processHeading: "A calm, four-stage path from brief to handover.",
    processSubtitle:
      "Structured milestones keep scope predictable, feedback focused, and launch handover effortless for non-technical owners.",
    faqBadge: "Common Questions",
    faqHeading: "Clear answers on timelines, revisions, content & handover.",
    faqSubtitle:
      "Everything you need to know before scoping a website, landing page, storefront, or redesign engagement.",
    contactBadge: "Project Enquiry (Demo)",
    contactHeading: "Test the live enquiry workflow.",
    contactSubtitle:
      "Submit a sample project enquiry below to verify real-time field validation and secure persistence inside the Webnova Aura Enterprises Owner Control Panel.",
    contactDemoNotice:
      "IMPORTANT DEMO PLACEHOLDER NOTICE: The email address (demo@example.com), phone number (+92 300 0000000 DEMO), social links, and location shown on this page are fictional sample placeholders. Submissions are saved directly to the demo database for owner dashboard review; outbound email notifications are not configured in zero-budget demo mode.",
    privacyNoticeTitle: "Demonstration Data & Privacy Notice",
    privacyNoticeBody:
      "This website is a non-commercial technical demonstration for Webnova Aura Enterprises. Information submitted through the contact form (name, email, service interest, and message) is collected solely to demonstrate database persistence and enquiry management inside the authenticated Owner Control Panel. Do not submit sensitive personal, financial, or confidential data. Saved test enquiries are protected by database authentication rules and may be exported or deleted at any time by the site owner.",
    ctaBadge: "Ready to scope a build?",
    ctaHeading: "Turn scattered pages into a clear, editable web platform.",
    ctaSubtitle:
      "Share your goals through our working demo enquiry form and inspect how every section, card, and metadata tag stays under your control.",
    ctaButtonLabel: "Send a Demo Enquiry",
    footerTagline:
      "Webnova Aura Enterprises — Responsive business websites, landing page systems, e-commerce setups, and owner-manageable digital platforms (Demonstration Build).",
  },
  services: [
    {
      id: "srv-business-websites",
      slug: "business-websites",
      orderIndex: 1,
      isVisible: true,
      title: "Conversion-Focused Business Websites",
      shortSummary:
        "Multi-page responsive company websites structured to explain your services clearly, build visitor confidence, and capture qualified enquiries.",
      fullDescription:
        "Designed for service companies, consultancies, and local or remote organizations needing a dependable digital home. Includes custom information architecture, mobile-first layouts, accessible typography, working enquiry capture, and an owner control panel for routine text and image edits.",
      pastelBg: "#FFE27A",
      stickerText: "Multi-Page + CMS",
      deliverables: [
        "Custom responsive Home, About, Services, FAQ & Contact templates",
        "Owner-editable headings, copy, imagery, and navigation CTAs",
        "Validated database-backed enquiry form with spam honeypot",
        "Clean URL hierarchy, XML sitemap, robots.txt, and JSON-LD schema",
      ],
      tags: ["Responsive UI", "Editable CMS", "Technical SEO"],
      imageUrl: "",
      visualTheme: "websites",
    },
    {
      id: "srv-landing-funnels",
      slug: "landing-pages-and-funnels",
      orderIndex: 2,
      isVisible: true,
      title: "Sales Funnels & Landing Pages",
      shortSummary:
        "Focused single-goal campaign and product launch pages engineered around scannable messaging, fast mobile rendering, and friction-free lead forms.",
      fullDescription:
        "Ideal for specific service offers, consultations, or product launches where sending visitors to a cluttered general homepage causes drop-off. We structure clear value hierarchy, proof blocks, objection-handling FAQs, and clean form capture without unsupported conversion guarantees.",
      pastelBg: "#CFE3FF",
      stickerText: "Focused Lead Flow",
      deliverables: [
        "Message-matched hero, benefit breakdown & structured process flow",
        "Fast-loading asset pipeline optimized for mobile cellular connections",
        "Interactive FAQ & multi-field enquiry qualification form",
        "Open Graph social preview cards and search metadata controls",
      ],
      tags: ["Campaign Pages", "Lead Capture", "Mobile Speed"],
      imageUrl: "",
      visualTheme: "funnels",
    },
    {
      id: "srv-ecommerce-setup",
      slug: "ecommerce-setup",
      orderIndex: 3,
      isVisible: true,
      title: "E-Commerce Storefront Setup",
      shortSummary:
        "Clean product catalog architectures, collection filtering, clear product specification templates, and practical checkout workflow preparation.",
      fullDescription:
        "Structured digital storefronts built to make browsing collections, comparing options, and understanding delivery or return policies straightforward on every screen size. Configured around transparent third-party payment or order-enquiry workflows owned directly by the merchant.",
      pastelBg: "#FFD0E4",
      stickerText: "Catalog + Checkout UX",
      deliverables: [
        "Structured product & category showcase templates with clear filtering",
        "Mobile-friendly product detail layouts, sizing/spec tables & policy blocks",
        "Owner dashboard controls for updating featured items and descriptions",
        "Integration readiness for owner-controlled checkout or order enquiry flows",
      ],
      tags: ["Product Catalogs", "Storefront UX", "Mobile Cart Flow"],
      imageUrl: "",
      visualTheme: "ecommerce",
    },
    {
      id: "srv-redesign-maintenance",
      slug: "website-redesign-and-maintenance",
      orderIndex: 4,
      isVisible: true,
      title: "Website Redesign, SEO & Maintenance",
      shortSummary:
        "Modernizing outdated, slow, or broken websites with clean responsive layouts, semantic heading repairs, and straightforward ongoing upkeep.",
      fullDescription:
        "For organizations frustrated by broken mobile menus, slow page loads, confusing heading hierarchies, or hard-to-edit legacy templates. We audit structural bottlenecks, rebuild layouts cleanly, repair on-page metadata, and hand over documented backup and update procedures.",
      pastelBg: "#CDEFD9",
      stickerText: "UX + Speed Overhaul",
      deliverables: [
        "Responsive layout & mobile overflow remediation across modern devices",
        "Semantic H1–H3 repair, alt-text audit, sitemap.xml & Search Console guide",
        "Content backup/export utilities and clear owner maintenance documentation",
        "Optional scheduled content updates, health checks & dependency care",
      ],
      tags: ["Site Overhaul", "On-Page SEO", "Handover & Care"],
      imageUrl: "",
      visualTheme: "redesign",
    },
  ],
  portfolio: [
    {
      id: "port-auraclinic",
      slug: "auraclinic-patient-booking-concept",
      orderIndex: 1,
      isVisible: true,
      title: "AuraClinic — Outpatient Care & Appointment Concept",
      category: "Business Website",
      demoBadge: MANDATORY_DEMO_BADGE,
      pastelBg: "#CFE3FF",
      summary:
        "A fictional healthcare clinic web concept illustrating calm typography, department directories, accessible contrast, and structured appointment enquiry intake.",
      challenge:
        "Conceptual study addressing how outpatient clinics often bury service hours, doctor specialties, and booking instructions behind cluttered PDF menus.",
      solution:
        "Designed a mobile-first service finder, transparent preparation FAQs, and a 4-field appointment request flow routed into an organized staff inbox.",
      deliverables: ["Department Directory UI", "Accessible Intake Form", "Mobile Schedule Cards"],
      architectureNote: "Fictional healthcare UX demonstration — no real clinic affiliation.",
      imageUrl: "",
    },
    {
      id: "port-velvetcart",
      slug: "velvetcart-artisan-homeware-concept",
      orderIndex: 2,
      isVisible: true,
      title: "VelvetCart — Modular Homeware Storefront Concept",
      category: "E-Commerce Concept",
      demoBadge: MANDATORY_DEMO_BADGE,
      pastelBg: "#FFD0E4",
      summary:
        "A fictional direct-to-consumer ceramic and homeware catalog concept showcasing clean collection filtering, material care tabs, and lightweight visual merchandising.",
      challenge:
        "Conceptual study exploring how boutique catalog sites can maintain rich editorial warmth without oversized media slowing down mobile browsing.",
      solution:
        "Combined pastel bento merchandising frames, instant category filtering, clear shipping/return disclosures, and structured product schema patterns.",
      deliverables: ["Collection Filter Grid", "Product Detail Drawer", "Policy & Care Accordion"],
      architectureNote: "Fictional retail storefront concept — sample pricing and items only.",
      imageUrl: "",
    },
    {
      id: "port-metricflow",
      slug: "metricflow-b2b-consultation-funnel-concept",
      orderIndex: 3,
      isVisible: true,
      title: "MetricFlow — B2B Operations Funnel Concept",
      category: "Landing Page & Funnel",
      demoBadge: MANDATORY_DEMO_BADGE,
      pastelBg: "#FFE27A",
      summary:
        "A fictional B2B workflow consultancy landing page concept demonstrating outcome-first messaging, a 4-step rollout visual stage, and scope-qualification intake.",
      challenge:
        "Conceptual study focused on replacing vague corporate jargon with concrete deliverable breakdowns and scannable decision-maker FAQs.",
      solution:
        "Built a high-contrast above-the-fold value proposition, sticky milestone preview cards, and a validated discovery brief form.",
      deliverables: ["Outcome Hero Layout", "Sticky Milestone Preview", "Qualification Form"],
      architectureNote: "Fictional B2B landing page concept created for portfolio demonstration.",
      imageUrl: "",
    },
    {
      id: "port-civicgrid",
      slug: "civicgrid-architecture-redesign-concept",
      orderIndex: 4,
      isVisible: true,
      title: "CivicGrid — Engineering Studio Redesign Concept",
      category: "Redesign & UX",
      demoBadge: MANDATORY_DEMO_BADGE,
      pastelBg: "#CDEFD9",
      summary:
        "A fictional before-and-after redesign study transforming a desktop-only legacy brochure layout into a responsive, keyboard-accessible, SEO-structured web presence.",
      challenge:
        "Conceptual study demonstrating fixes for horizontal mobile overflow, missing heading hierarchy, and unlabelled contact fields.",
      solution:
        "Re-architected semantic H1–H3 landmarks, fluid CSS Grid cards, dynamic metadata generation, and owner-editable project archives.",
      deliverables: ["Responsive Grid Refactor", "Semantic SEO Repair", "Owner CMS Wiring"],
      architectureNote: "Fictional redesign study — all brand names and metrics are illustrative.",
      imageUrl: "",
    },
  ],
  processSteps: [
    {
      id: "proc-01",
      stepNumber: "01",
      phasePill: "Stage 1 · Scope & Audit",
      pastelBg: "#FFE27A",
      orderIndex: 1,
      isVisible: true,
      title: "Clarify Goals, Pages & Content Scope",
      description:
        "We review your services, audience questions, existing assets, and hosting preferences to lock a realistic sitemap and clear acceptance checklist before design starts.",
      checklist: [
        "Page-by-page content inventory & visitor action mapping",
        "Zero-lock-in hosting and account ownership verification",
      ],
      stageHeadline: "Structured Sitemap & Deliverable Matrix",
      stageMetricLabel: "100% Scope Clarity",
      stageHighlights: ["Home · About · Services", "Portfolio · Process/FAQ · Contact", "Owner CMS Field Mapping"],
    },
    {
      id: "proc-02",
      stepNumber: "02",
      phasePill: "Stage 2 · Visual System",
      pastelBg: "#CFE3FF",
      orderIndex: 2,
      isVisible: true,
      title: "Design Responsive Layouts & Typography",
      description:
        "We craft a cohesive visual identity—pairing expressive display typography, accessible contrast, and clean mobile-to-desktop grids without unnecessary visual clutter.",
      checklist: [
        "Mobile (390px), tablet (810px) & desktop (1440px) breakpoint architecture",
        "Interactive motion choreography honoring reduced-motion preferences",
      ],
      stageHeadline: "Unified Design Tokens & Component Kit",
      stageMetricLabel: "WCAG AA Contrast",
      stageHighlights: ["Bricolage + DM Sans Scale", "Warm Cream & Coral Tokens", "Keyboard Focus States"],
    },
    {
      id: "proc-03",
      stepNumber: "03",
      phasePill: "Stage 3 · Engineering & CMS",
      pastelBg: "#FFD0E4",
      orderIndex: 3,
      isVisible: true,
      title: "Build Pages, Secure Dashboard & SEO",
      description:
        "We implement fast server-rendered pages, connect your authenticated Owner Control Panel, enforce database Row Level Security, and wire live metadata and sitemaps.",
      checklist: [
        "Authenticated /admin panel for brand, copy, cards, FAQs & SEO",
        "Validated enquiry storage protected from unauthenticated access",
      ],
      stageHeadline: "Full-Stack SSR + Row Level Security",
      stageMetricLabel: "RLS Protected",
      stageHighlights: ["Live Source Metadata", "Enquiries Status Workflow", "1-Click JSON/CSV Backup"],
    },
    {
      id: "proc-04",
      stepNumber: "04",
      phasePill: "Stage 4 · QA & Handover",
      pastelBg: "#CDEFD9",
      orderIndex: 4,
      isVisible: true,
      title: "Test Live Deployments & Transfer Control",
      description:
        "Every acceptance test is verified across live HTTPS deployments, followed by repository transfer, written owner manuals, and a walkthrough of routine content updates.",
      checklist: [
        "13-point functional, responsive, SEO & security acceptance check",
        "Complete step-by-step owner manual, backup guide & account handover",
      ],
      stageHeadline: "Sovereign Owner Handover Ready",
      stageMetricLabel: "Dual HTTPS Live",
      stageHighlights: ["Netlify + Vercel Verified", "Search Console Guide", "Full Source Ownership"],
    },
  ],
  faqs: [
    {
      id: "faq-timelines",
      orderIndex: 1,
      isVisible: true,
      category: "Timelines",
      question: "How long does a typical agency website or landing page project take?",
      answer:
        "Timelines depend on page count, custom functionality, and how quickly final text or imagery is supplied. A focused landing page typically takes 3 to 5 working days, while a multi-page business website with an editable owner dashboard generally spans 1 to 3 weeks of active engineering and review.",
    },
    {
      id: "faq-revisions",
      orderIndex: 2,
      isVisible: true,
      category: "Revisions",
      question: "How do design and content revisions work during a build?",
      answer:
        "Each project includes structured review checkpoints—first on the visual layout and messaging structure, and again on the live staging URL across mobile and desktop—so adjustments are consolidated cleanly before final handover.",
    },
    {
      id: "faq-content",
      orderIndex: 3,
      isVisible: true,
      category: "Content & Editing",
      question: "Can I update headings, services, portfolio items, and contact info myself later?",
      answer:
        "Yes. Every site includes a secure Owner Control Panel (/admin) where you can edit brand settings, page paragraphs, services, portfolio cards, FAQs, contact details, and SEO titles/descriptions—and reorder or hide items—without editing source code.",
    },
    {
      id: "faq-maintenance",
      orderIndex: 4,
      isVisible: true,
      category: "Maintenance & Backups",
      question: "What happens after launch regarding hosting, backups, and maintenance?",
      answer:
        "You retain full ownership of your GitHub repository, hosting accounts, and database project so you are never locked into a developer subscription. The Owner Control Panel also includes a 1-click JSON content backup & restore tool and CSV enquiry export.",
    },
    {
      id: "faq-seo",
      orderIndex: 5,
      isVisible: true,
      category: "SEO & Google",
      question: "Will my website be ready for Google Search Console, and do you guarantee rankings?",
      answer:
        "Your website ships with server-rendered page titles, meta descriptions, Open Graph tags, clean URLs, Organization/WebSite JSON-LD structured data, robots.txt, and an automatic sitemap.xml ready for Google Search Console submission. Because search rankings depend on Google's algorithms, competition, and domain history, no honest developer can guarantee a #1 ranking or fixed indexing date.",
    },
    {
      id: "faq-quote",
      orderIndex: 6,
      isVisible: true,
      category: "Getting a Quote",
      question: "What details help you prepare an accurate project scope and quote?",
      answer:
        "Sharing the pages or features you need, examples of styles you like, whether your brand logo and written copy are ready, and your target launch window allows us to provide a clear, itemized scope without hidden add-ons.",
    },
  ],
  contact: {
    publicEmail: "demo@example.com",
    publicPhone: "+92 300 0000000 (DEMO)",
    whatsappDisplay: "+92 300 0000000 (DEMO — Sample Placeholder)",
    whatsappUrl: "#contact",
    locationText: "Sample location — Pakistan (DEMO)",
    workingHoursNote: "Mon – Fri · 09:00 – 18:00 PKT (Demonstration Schedule)",
    isDemoPlaceholderMode: true,
    emailNotificationsConfigured: false,
    emailStatusExplanation:
      "Outbound email notifications are NOT configured (Zero-Budget PKR 0 Demo Mode). Every submitted enquiry is genuinely validated and stored directly in your secured database and is immediately visible inside Owner Control Panel → Enquiries.",
    socialLinks: [
      { id: "soc-li", platform: "LinkedIn", label: "LinkedIn (Demo Placeholder)", url: "#demo-social-placeholder", isPlaceholder: true },
      { id: "soc-gh", platform: "GitHub", label: "GitHub (Demo Placeholder)", url: "#demo-social-placeholder", isPlaceholder: true },
      { id: "soc-ig", platform: "Instagram", label: "Instagram (Demo Placeholder)", url: "#demo-social-placeholder", isPlaceholder: true },
      { id: "soc-x", platform: "X", label: "X / Twitter (Demo Placeholder)", url: "#demo-social-placeholder", isPlaceholder: true },
    ],
  },
  seo: {
    siteTitle: "Webnova Aura Enterprises — Web Development & Digital Systems Agency (Demo)",
    metaDescription:
      "Demonstration agency website for Webnova Aura Enterprises featuring responsive business website engineering, landing pages, e-commerce setup, redesign services, and an owner-editable CMS.",
    ogTitle: "Webnova Aura Enterprises — Responsive Web Engineering & Editable Agency Demo",
    ogDescription:
      "Explore Webnova Aura Enterprises' demonstration agency platform: services, fictional concept showcase, structured 4-stage delivery process, and secure Owner Control Panel.",
    ogImageUrl: "/og-webnova-demo.svg",
    canonicalBase: "http://localhost:3000",
    allowIndexing: true,
    pageOverrides: {
      about: {
        title: "About | Webnova Aura Enterprises (Demo)",
        description:
          "Learn about Webnova Aura Enterprises' practical approach to building fast, accessible, and owner-maintainable business websites and digital systems.",
      },
      services: {
        title: "Services | Webnova Aura Enterprises (Demo)",
        description:
          "Explore our four core web development capabilities: Business Websites, Sales Funnels & Landing Pages, E-Commerce Setup, and Website Redesign & Maintenance.",
      },
      portfolio: {
        title: "Demo Concept Portfolio | Webnova Aura Enterprises",
        description:
          "Browse clearly labelled fictional web design and engineering concepts ('Demo Concept — Not a Client Project') created by Webnova Aura Enterprises.",
      },
      process: {
        title: "Process & FAQ | Webnova Aura Enterprises (Demo)",
        description:
          "See our 4-stage web delivery workflow and answers to common questions on timelines, revisions, content editing, SEO readiness, and handover.",
      },
      contact: {
        title: "Contact & Enquiry Form (Demo) | Webnova Aura Enterprises",
        description:
          "Submit a test enquiry using our validated database-backed contact form and review sample placeholder contact information for Webnova Aura Enterprises.",
      },
      privacy: {
        title: "Demo Privacy Notice | Webnova Aura Enterprises",
        description:
          "Read how demonstration enquiry submissions are stored, protected, and managed during evaluation testing of Webnova Aura Enterprises.",
      },
    },
  },
  updatedAt: "2026-12-28T12:00:00.000Z",
};
