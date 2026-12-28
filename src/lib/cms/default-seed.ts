import { SiteContentBundle } from "@/types/cms";

export const MANDATORY_DEMO_BADGE = "Demo Concept — Not a Client Project";
export const MANDATORY_SAMPLE_TESTIMONIAL_BADGE =
  "Sample Layout Preview — Fictional Demo Placeholder";

export const STUDIO_MEDIA_GALLERY = [
  { label: "Business Websites Studio", url: "/images/services/business-websites.webp" },
  { label: "Sales Funnels & Flows", url: "/images/services/landing-funnels.webp" },
  { label: "E-Commerce Storefront", url: "/images/services/ecommerce-storefront.webp" },
  { label: "Redesign & Technical SEO", url: "/images/services/redesign-seo.webp" },
  { label: "AuraClinic Concept", url: "/images/portfolio/auraclinic.webp" },
  { label: "VelvetCart Concept", url: "/images/portfolio/velvetcart.webp" },
  { label: "MetricFlow Concept", url: "/images/portfolio/metricflow.webp" },
  { label: "CivicGrid Concept", url: "/images/portfolio/civicgrid.webp" },
  { label: "Studio Workspace Collage", url: "/images/studio/workspace-collage.webp" },
  { label: "Design Craft Desk", url: "/images/studio/craft-desk.webp" },
  { label: "Modular Design Systems", url: "/images/blog/design-systems.webp" },
  { label: "CMS & SEO Architecture", url: "/images/blog/cms-seo-architecture.webp" },
  { label: "Conversion Funnel UX", url: "/images/blog/conversion-funnels.webp" },
  { label: "Mobile Commerce UX", url: "/images/blog/ecommerce-ux.webp" },
];

export const DEFAULT_SITE_BUNDLE: SiteContentBundle = {
  brand: {
    officialName: "Webnova Aura Enterprises",
    heroWordmark: "webnova",
    tagline:
      "Structured web engineering, conversion-ready funnels, editorial publishing systems, and maintainable owner dashboards built around clear business outcomes.",
    accentColor: "#FF5A36",
    secondaryAccent: "#FF4D1A",
    logoUrl: "",
    faviconUrl: "",
    navCtaLabel: "Start a Project",
    copyrightText:
      "© 2026 Webnova Aura Enterprises. Demonstration Website — Sample Content Only.",
  },
  pages: {
    heroEyebrow: "Webnova Aura Enterprises · Demonstration Agency Platform",
    heroIntro:
      "Modern business websites, conversion-focused landing pages, e-commerce setups, and owner-editable web platforms engineered with visual warmth and structural speed.",
    heroPrimaryCtaLabel: "Explore Services",
    heroSecondaryCtaLabel: "View Demo Concepts",
    heroDragHint: "Drag to pull the concept ribbon",
    heroScrollLabel: "Scroll to explore",
    studioCollageBadge: "Inside the Craft",
    studioCollageHeading: "Editorial warmth paired with disciplined web architecture.",
    studioCollageSubtitle:
      "Every engagement blends expressive visual storytelling, tactile photography, responsive grid precision, and an intuitive owner workspace.",
    beforeAfterBadge: "Interactive Redesign Comparison",
    beforeAfterHeading: "Drag to compare a cluttered brochure page against an engineered platform.",
    beforeAfterSubtitle:
      "Slide the handle across the frame to inspect how clear visual hierarchy, accessible contrast, semantic landmarks, and focused calls-to-action transform visitor comprehension.",
    aboutBadge: "About the Studio",
    aboutHeading: "Practical web engineering built around real operational needs.",
    aboutLead:
      "Webnova Aura Enterprises focuses on designing and building responsive, maintainable web platforms that business owners can actually understand, operate, and update without developer lock-in.",
    aboutParagraph1:
      "Rather than pushing bloated templates or exaggerated marketing claims, our working approach begins by mapping what a visitor needs to understand in their first ten seconds: what your business offers, how your process works, and how to take the next step comfortably on mobile or desktop.",
    aboutParagraph2:
      "Every build prioritizes clean semantic structure, fast page loads, accessible contrast and keyboard navigation, search-engine readiness, and a straightforward owner dashboard so routine copy, service, portfolio, blog, and contact updates take minutes instead of code tickets.",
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
          "Semantic HTML, responsive typography, compressed WebP assets, and WCAG-conscious contrast across mobile, tablet, and desktop.",
        pastelBg: "#CFE3FF",
      },
      {
        title: "Owner Sovereignty",
        description:
          "Your team receives repository ownership, hosting access, and an intuitive visual control panel for everyday updates.",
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
      "Demonstration Notice: This website is an evaluation demonstration built for Webnova Aura Enterprises. All contact information, sample testimonial layouts, and portfolio items shown across this site are sample placeholders and fictional design concepts.",
    servicesBadge: "Core Services",
    servicesHeading: "Four focused web capabilities—each with its own structural blueprint.",
    servicesSubtitle:
      "Click into any service architecture below to inspect its 4-layer engineering model, concrete deliverables, and rollout phases.",
    portfolioBadge: "Concept Showcase",
    portfolioHeading: "Fictional demonstration builds & system concepts.",
    portfolioSubtitle:
      "Explore sample interface architectures created strictly to illustrate layout structure, booking funnels, storefront UX, and performance redesign patterns.",
    portfolioDisclaimer:
      "Every showcase item below is a fictional studio concept labelled 'Demo Concept — Not a Client Project' and does not represent commercial work performed for an external customer.",
    showTestimonialsSection: true,
    testimonialsBadge: "Feedback Module Preview",
    testimonialsHeading: "How your future client stories will shine on launch day.",
    testimonialsSubtitle:
      "An interactive editorial carousel demonstrating how verified client quotes and portraits render once live projects are added via the Owner Dashboard.",
    testimonialsDisclaimer:
      "Honesty Notice: Every quote card below is a clearly badged fictional layout sample ('Sample Layout Preview — Fictional Demo Placeholder') and does not represent a real client endorsement.",
    blogBadge: "Studio Insights & Journal",
    blogHeading: "Practical writing on web architecture, conversion UX & content ownership.",
    blogSubtitle:
      "Published directly through the built-in Webnova Owner Publishing Studio—covering clean engineering, SEO readiness, and maintainable systems.",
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
      "Share your goals through our working demo enquiry form and inspect how every section, blog post, card, and metadata tag stays under your control.",
    ctaButtonLabel: "Send a Demo Enquiry",
    footerTagline:
      "Webnova Aura Enterprises — Responsive business websites, landing page systems, editorial publishing, e-commerce setups, and owner-manageable digital platforms (Demonstration Build).",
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
        "Designed for service companies, consultancies, and local or remote organizations needing a dependable digital home. Includes custom information architecture, mobile-first layouts, accessible typography, working enquiry capture, an editorial blog hub, and a focused owner control panel for routine text and image edits.",
      pastelBg: "#FFE27A",
      stickerText: "Multi-Page + CMS",
      deliverables: [
        "Custom responsive Home, About, Services, Blog, FAQ & Contact templates",
        "Owner-editable headings, copy, imagery, articles, and navigation CTAs",
        "Validated database-backed enquiry form with spam honeypot",
        "Clean URL hierarchy, XML sitemap, robots.txt, and JSON-LD schema",
      ],
      tags: ["Responsive UI", "Editable CMS", "Technical SEO"],
      imageUrl: "/images/services/business-websites.webp",
      visualTheme: "websites",
      heroTagline: "A structured, fast-loading digital flagship your team owns outright.",
      problemStatement:
        "Many growing service businesses outgrow rigid DIY builders or inherit fragile templates where editing a headline breaks mobile spacing and visitors struggle to understand core capabilities.",
      architectureLayers: [
        {
          layerCode: "LAYER 01",
          title: "Responsive Editorial Interface",
          description:
            "Fluid mobile-to-desktop grids (390px to 1440px+), expressive display typography, accessible contrast, and purposeful motion honoring reduced-motion settings.",
          deliverables: ["Semantic H1–H3 Landmarks", "Zero Horizontal Overflow", "Keyboard Focus Rings"],
          accentBg: "#FFE27A",
        },
        {
          layerCode: "LAYER 02",
          title: "Owner Content & Publishing Studio",
          description:
            "Visual card-based dashboard with guided modal drawers allowing non-technical owners to update pages, services, portfolio concepts, and blog posts in minutes.",
          deliverables: ["Visual Card Grids", "3-Step Content Steppers", "1-Click JSON Backup"],
          accentBg: "#CFE3FF",
        },
        {
          layerCode: "LAYER 03",
          title: "Validated Intake & Row Level Security",
          description:
            "Database-persisted enquiry forms guarded by client/server schema validation, anti-bot honeypots, and strict PostgreSQL Row Level Security.",
          deliverables: ["Zod Server Validation", "Private Enquiries Inbox", "CSV Export"],
          accentBg: "#FFD0E4",
        },
        {
          layerCode: "LAYER 04",
          title: "Server-Rendered SEO & Edge Delivery",
          description:
            "Dynamic SSR HTML metadata, Open Graph cards, automatic XML sitemaps, and zero-lock-in deployment compatibility across Netlify and Vercel.",
          deliverables: ["Live Source Metadata", "Dynamic /sitemap.xml", "Truthful JSON-LD"],
          accentBg: "#CDEFD9",
        },
      ],
      idealFor: [
        "Service firms & consultancies needing crystal-clear positioning",
        "Teams tired of paying developer tickets for simple copy or blog edits",
        "Organizations prioritizing fast mobile load speeds and clean ownership",
      ],
      timelinePhases: [
        { phase: "Phase 1", title: "Information Architecture & Wireframes", outcome: "Approved page map, visitor action flows, and content checklist." },
        { phase: "Phase 2", title: "Visual System & Responsive Build", outcome: "Custom styled pages built and tested across mobile, tablet, and desktop." },
        { phase: "Phase 3", title: "Owner CMS, SEO & Sovereign Handover", outcome: "Connected dashboard, verified acceptance suite, and step-by-step owner manual." },
      ],
      serviceFaqs: [
        {
          question: "Can we add new service cards or blog articles later without touching code?",
          answer: "Yes. Both Services and Blog Posts have dedicated visual managers inside `/admin` with guided creation modals and instant publishing.",
        },
        {
          question: "Will the site remain fast if we upload multiple photos?",
          answer: "Bundled visuals use compressed WebP formats, responsive aspect containers, and lazy loading below the fold to keep initial payloads lightweight.",
        },
      ],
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
        "Fast-loading WebP asset pipeline optimized for mobile cellular connections",
        "Interactive FAQ & multi-field enquiry qualification form",
        "Open Graph social preview cards and search metadata controls",
      ],
      tags: ["Campaign Pages", "Lead Capture", "Mobile Speed"],
      imageUrl: "/images/services/landing-funnels.webp",
      visualTheme: "funnels",
      heroTagline: "Focused single-objective pages designed to turn curiosity into qualified enquiries.",
      problemStatement:
        "Campaign traffic often bounces within seconds when directed to unfocused pages buried under competing navigation links, vague headlines, or slow scripts.",
      architectureLayers: [
        {
          layerCode: "LAYER 01",
          title: "Above-the-Fold Message Match",
          description:
            "Immediate alignment between visitor intent, clear headline promise, visual system preview, and primary call-to-action.",
          deliverables: ["Focused Hero Architecture", "Scannable Outcome Pills", "Rolling Pill CTAs"],
          accentBg: "#CFE3FF",
        },
        {
          layerCode: "LAYER 02",
          title: "Visual Proof & Process Clarity",
          description:
            "Structured deliverable breakdowns, interactive milestone previews, and transparent objection-handling FAQs.",
          deliverables: ["Sticky Milestone Stage", "Deliverables Bento", "Accordion FAQs"],
          accentBg: "#FFE27A",
        },
        {
          layerCode: "LAYER 03",
          title: "Qualified Enquiry Capture",
          description:
            "Multi-field qualification (service interest, timeline, scope brief) with instant validation and protected dashboard storage.",
          deliverables: ["Accessible Form Labels", "Honeypot Anti-Spam", "Status Triage Inbox"],
          accentBg: "#FFD0E4",
        },
        {
          layerCode: "LAYER 04",
          title: "Rapid Copy Iteration in CMS",
          description:
            "Update headlines, offer framing, FAQs, and social share previews directly from `/admin` without waiting on a developer sprint.",
          deliverables: ["Editable Headlines & CTAs", "Custom OG Previews", "Instant Revalidation"],
          accentBg: "#CDEFD9",
        },
      ],
      idealFor: [
        "Targeted service promotions & seasonal consultation campaigns",
        "New product or practice-area launches needing dedicated messaging",
        "B2B teams qualifying project scope and timeline before sales calls",
      ],
      timelinePhases: [
        { phase: "Phase 1", title: "Offer & Objection Mapping", outcome: "Clear narrative arc from visitor question to enquiry submission." },
        { phase: "Phase 2", title: "Interactive Funnel Build", outcome: "Responsive high-contrast layout with accessible form validation." },
        { phase: "Phase 3", title: "Metadata & Intake Verification", outcome: "End-to-end test of enquiry storage, OG social cards, and mobile UX." },
      ],
      serviceFaqs: [
        {
          question: "Do you promise fixed conversion percentages on landing pages?",
          answer: "No honest engineer can guarantee fixed conversion numbers because traffic quality, pricing, and market demand vary—we focus on removing technical, speed, and clarity friction.",
        },
      ],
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
      imageUrl: "/images/services/ecommerce-storefront.webp",
      visualTheme: "ecommerce",
      heroTagline: "Tactile, fast-browsing product catalogs structured for mobile and desktop shoppers.",
      problemStatement:
        "Independent brands frequently struggle with heavy storefront themes that lag on mobile networks, hide shipping policies, and make routine catalog updates painful.",
      architectureLayers: [
        {
          layerCode: "LAYER 01",
          title: "Collection & Filter Merchandising",
          description:
            "Instant category filtering, consistent aspect-ratio imagery, and clear visual hierarchy across product grids.",
          deliverables: ["Category Filter Pills", "Editorial Product Cards", "Mobile Thumb-Zone Nav"],
          accentBg: "#FFD0E4",
        },
        {
          layerCode: "LAYER 02",
          title: "Product Specification & Policy Clarity",
          description:
            "Dedicated sections for dimensions, materials, care instructions, delivery windows, and transparent return rules.",
          deliverables: ["Structured Spec Blocks", "Care & Shipping Tabs", "Accessible Contrast"],
          accentBg: "#FFE27A",
        },
        {
          layerCode: "LAYER 03",
          title: "Merchant-Owned Order & Enquiry Flow",
          description:
            "Clean handoff into merchant-controlled payment gateways or wholesale/custom order enquiry capture with zero developer lock-in.",
          deliverables: ["Sovereign Account Setup", "Validated Order Enquiries", "CSV Export"],
          accentBg: "#CFE3FF",
        },
        {
          layerCode: "LAYER 04",
          title: "Lightweight Media & Search Readiness",
          description:
            "Compressed WebP visuals, descriptive image alt text, clean collection URLs, and crawlable sitemap architecture.",
          deliverables: ["<120KB WebP Assets", "Clean Collection Slugs", "Open Graph Cards"],
          accentBg: "#CDEFD9",
        },
      ],
      idealFor: [
        "Boutique retail & artisan brands launching a curated catalog",
        "B2B wholesalers capturing structured quote or sample requests",
        "Store owners migrating away from cluttered, slow legacy themes",
      ],
      timelinePhases: [
        { phase: "Phase 1", title: "Catalog Taxonomy & Policy Structure", outcome: "Organized categories, product attributes, and fulfilment disclosures." },
        { phase: "Phase 2", title: "Storefront UI & Responsive Merchandising", outcome: "Mobile-first catalog grids, detail views, and compressed product media." },
        { phase: "Phase 3", title: "Owner Catalog Training & Launch", outcome: "Live HTTPS deployment with documented item-update workflows." },
      ],
      serviceFaqs: [
        {
          question: "Who controls the merchant and hosting accounts?",
          answer: "The business owner always creates and controls their own hosting, database, and payment accounts directly—never locked under a developer account.",
        },
      ],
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
      imageUrl: "/images/services/redesign-seo.webp",
      visualTheme: "redesign",
      heroTagline: "Transform brittle legacy pages into a clean, accessible, search-ready platform.",
      problemStatement:
        "Older websites often accumulate broken 4-column desktop layouts, misplaced H1/H2 headings, off-topic content clutter, and uncompressed assets that frustrate mobile visitors.",
      architectureLayers: [
        {
          layerCode: "LAYER 01",
          title: "Technical & UX Diagnostic Audit",
          description:
            "Pinpointing broken mobile viewports, heading hierarchy defects, dead links, console errors, and trust leaks before rebuilding.",
          deliverables: ["Viewport Overflow Audit", "Heading & Landmark Map", "Link & Console Check"],
          accentBg: "#CDEFD9",
        },
        {
          layerCode: "LAYER 02",
          title: "Responsive Grid & Typography Rebuild",
          description:
            "Replacing cramped legacy columns with balanced responsive cards, readable type scales, and tactile interactive polish.",
          deliverables: ["390px–1440px Fluid Grids", "WCAG Focus & Contrast", "Compressed WebP Media"],
          accentBg: "#FFE27A",
        },
        {
          layerCode: "LAYER 03",
          title: "On-Page SEO & Structured Data Repair",
          description:
            "Implementing server-rendered titles, meta descriptions, canonical URLs, accurate Organization/WebSite JSON-LD, and automatic XML sitemaps.",
          deliverables: ["SSR Metadata in HTML Source", "Clean /sitemap.xml", "Search Console Guide"],
          accentBg: "#CFE3FF",
        },
        {
          layerCode: "LAYER 04",
          title: "Backups, Documentation & Ongoing Care",
          description:
            "Equipping your team with 1-click JSON/CSV backups, restore tools, and clear written procedures for sustainable long-term operation.",
          deliverables: ["1-Click JSON Backup/Restore", "Step-by-Step Owner Manual", "Zero Vendor Lock-In"],
          accentBg: "#FFD0E4",
        },
      ],
      idealFor: [
        "Businesses with outdated desktop-only sites breaking on smartphones",
        "Teams cleaning up broken SEO headings, slow media, or messy navigation",
        "Owners wanting a reliable backup workflow and modern editing dashboard",
      ],
      timelinePhases: [
        { phase: "Phase 1", title: "Baseline Audit & Content Preservation", outcome: "Full inventory of existing URLs, copy worth keeping, and defects to eliminate." },
        { phase: "Phase 2", title: "Clean Architecture Rebuild", outcome: "Modernized responsive pages, repaired metadata, and connected Owner CMS." },
        { phase: "Phase 3", title: "13-Point QA & Search Console Handover", outcome: "Verified HTTPS deployments, backup archive, and sitemap submission guide." },
      ],
      serviceFaqs: [
        {
          question: "How do backups work after our redesigned site launches?",
          answer: "You can export a complete JSON snapshot of all site copy, services, portfolio items, blog posts, and enquiries (plus CSV enquiry exports) in one click inside `/admin`.",
        },
      ],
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
      imageUrl: "/images/portfolio/auraclinic.webp",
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
      imageUrl: "/images/portfolio/velvetcart.webp",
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
      imageUrl: "/images/portfolio/metricflow.webp",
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
      imageUrl: "/images/portfolio/civicgrid.webp",
    },
  ],
  blogPosts: [
    {
      id: "blog-modular-web-architecture",
      slug: "modular-web-architecture-without-developer-lock-in",
      orderIndex: 1,
      status: "published",
      isFeatured: true,
      title: "How Modular Web Architecture Eliminates Developer Lock-In for Growing Businesses",
      excerpt:
        "Why pairing clean component design systems with an owner-controlled content panel keeps your website fast, adaptable, and genuinely yours.",
      category: "Web Architecture",
      pastelBg: "#FFE27A",
      coverImage: "/images/blog/design-systems.webp",
      authorName: "Webnova Editorial Studio",
      authorRole: "Demonstration Architecture Note",
      authorAvatar: "/images/avatars/persona-02.webp",
      readingTime: "4 min read",
      publishedAt: "2026-12-20T10:00:00.000Z",
      updatedAt: "2026-12-28T10:00:00.000Z",
      tags: ["Design Systems", "Owner Sovereignty", "Next.js SSR"],
      keyTakeaways: [
        "Separate visual layout code from routine business copy so owners can edit headlines, services, and articles safely.",
        "Keep hosting, Git repositories, and database accounts registered directly under the business owner's credentials.",
        "Exportable JSON backups ensure content remains portable across environments.",
      ],
      sections: [
        {
          id: "sec-1",
          heading: "The Hidden Cost of Hardcoded Agency Websites",
          body: "Too many business websites look polished on launch day yet become operational bottlenecks weeks later. When service descriptions, FAQ answers, or blog announcements are buried inside developer-only source files, every minor update turns into a support ticket and a delay.\n\nA modular architecture solves this cleanly: layout components enforce consistent typography, spacing, and mobile responsiveness while pulling structured text and imagery from an authenticated owner control panel.",
          callout:
            "Design Rule: Lock the structural grid and accessibility guardrails in code; unlock routine copy, articles, and metadata in the owner dashboard.",
          image: "/images/studio/workspace-collage.webp",
        },
        {
          id: "sec-2",
          heading: "Three Pillars of Sovereign Website Ownership",
          body: "True ownership means three things are in the client's hands before project sign-off: the source-code repository, the cloud hosting and database accounts, and a human-friendly backup mechanism.\n\nBy combining open-source frameworks with standard PostgreSQL Row Level Security and 1-click JSON exports, an organization can evolve its digital presence freely without proprietary vendor lock-in.",
        },
      ],
      seoTitle: "Modular Web Architecture Without Developer Lock-In | Webnova Aura Enterprises",
      seoDescription:
        "Learn how modular web design systems and owner-controlled dashboards keep business websites fast, maintainable, and free from vendor lock-in.",
    },
    {
      id: "blog-clarity-first-service-funnels",
      slug: "designing-clarity-first-service-landing-pages",
      orderIndex: 2,
      status: "published",
      isFeatured: true,
      title: "Designing Clarity-First Service Landing Pages That Respect Visitor Attention",
      excerpt:
        "A practical framework for structuring hero messaging, deliverable bento cards, process stages, and validated enquiry forms on mobile and desktop.",
      category: "Conversion UX",
      pastelBg: "#CFE3FF",
      coverImage: "/images/blog/conversion-funnels.webp",
      authorName: "Webnova Editorial Studio",
      authorRole: "UX & Funnel Systems Guide",
      authorAvatar: "/images/avatars/persona-01.webp",
      readingTime: "5 min read",
      publishedAt: "2026-12-22T10:00:00.000Z",
      updatedAt: "2026-12-28T10:00:00.000Z",
      tags: ["Landing Pages", "Conversion UX", "Accessibility"],
      keyTakeaways: [
        "Answer three questions in the first ten seconds: what you build, who it helps, and what happens after submitting an enquiry.",
        "Replace exaggerated marketing hype with concrete deliverable lists and transparent process timelines.",
        "Validate form inputs clearly with accessible labels and honest confirmation states.",
      ],
      sections: [
        {
          id: "sec-1",
          heading: "Why Visitors Bounce From Generic Agency Pages",
          body: "Decision-makers rarely leave a service website because it lacks flashy slogans—they leave because they cannot quickly tell what is actually included in an engagement or how the delivery process works.\n\nStructuring services into distinct, scannable cards with explicit deliverables and dedicated architectural inner pages gives both quick scanners and detail-oriented evaluators the exact depth they need.",
          callout:
            "Clarity beats hype: concrete deliverables and transparent timelines build stronger buyer confidence than unsupported promises.",
        },
        {
          id: "sec-2",
          heading: "Friction-Free Mobile Enquiry Flows",
          body: "More than half of initial service research happens on mobile viewports around 390px wide. Properly associated form labels, generous touch targets, clear validation feedback, and minimal required fields ensure interested prospects can reach out comfortably from any device.",
          image: "/images/services/landing-funnels.webp",
        },
      ],
      seoTitle: "Designing Clarity-First Service Landing Pages | Webnova Aura Enterprises",
      seoDescription:
        "Explore a practical UX framework for high-clarity service landing pages, deliverable breakdowns, and accessible mobile enquiry forms.",
    },
    {
      id: "blog-ssr-technical-seo-foundations",
      slug: "server-rendered-metadata-and-technical-seo-foundations",
      orderIndex: 3,
      status: "published",
      isFeatured: true,
      title: "Technical SEO Foundations: Why Server-Rendered Metadata and Clean Landmarks Matter",
      excerpt:
        "How single-H1 hierarchy, server-rendered title and Open Graph tags, dynamic XML sitemaps, and truthful JSON-LD prepare a site for search discovery.",
      category: "Technical SEO",
      pastelBg: "#CDEFD9",
      coverImage: "/images/blog/cms-seo-architecture.webp",
      authorName: "Webnova Editorial Studio",
      authorRole: "Search Readiness Brief",
      authorAvatar: "/images/avatars/persona-03.webp",
      readingTime: "4 min read",
      publishedAt: "2026-12-25T10:00:00.000Z",
      updatedAt: "2026-12-28T10:00:00.000Z",
      tags: ["Technical SEO", "SSR Metadata", "JSON-LD Schema"],
      keyTakeaways: [
        "Metadata edits made in an admin panel must render directly inside the raw server HTML response—not only via client-side JavaScript.",
        "Every page needs exactly one descriptive H1 followed by logical H2 and H3 subheadings.",
        "Structured data (Organization, WebSite, BlogPosting) must remain strictly factual without fabricated ratings.",
      ],
      sections: [
        {
          id: "sec-1",
          heading: "The Client-Side Metadata Trap",
          body: "Many single-page JavaScript websites update the browser tab title after hydration while serving an empty or generic HTML shell in View Page Source. Social link unfurlers (WhatsApp, LinkedIn, Slack) and lightweight crawlers read raw server HTML—meaning server-side metadata generation is essential.",
          callout:
            "Verification Test: Update your SEO Title in `/admin`, open View Page Source (`Ctrl+U`), and confirm the `<title>` and `<meta name=\"description\">` tags updated directly in raw HTML.",
        },
        {
          id: "sec-2",
          heading: "Clean Heading Landmarks & Honest Schema",
          body: "Wrapping long body paragraphs inside H2 tags or placing the primary H1 at the bottom of a page confuses both screen readers and search crawlers. Pairing clean semantic HTML landmarks with truthful Organization and WebSite JSON-LD plus an up-to-date `/sitemap.xml` establishes a rock-solid technical baseline ready for Google Search Console.",
        },
      ],
      seoTitle: "Server-Rendered Metadata & Technical SEO Foundations | Webnova Aura Enterprises",
      seoDescription:
        "Understand why server-rendered HTML metadata, clean H1-H3 heading landmarks, dynamic sitemaps, and truthful JSON-LD matter for modern web platforms.",
    },
    {
      id: "blog-lightweight-mobile-ecommerce-ux",
      slug: "structuring-fast-accessible-mobile-ecommerce-catalogs",
      orderIndex: 4,
      status: "published",
      isFeatured: false,
      title: "Structuring Fast, Accessible Product Catalogs for Mobile-First Browsing",
      excerpt:
        "Practical patterns for compressing storefront imagery to WebP, organizing collection filters, and presenting shipping and return policies transparently.",
      category: "Storefront UX",
      pastelBg: "#FFD0E4",
      coverImage: "/images/blog/ecommerce-ux.webp",
      authorName: "Webnova Editorial Studio",
      authorRole: "Commerce Architecture Note",
      authorAvatar: "/images/avatars/persona-01.webp",
      readingTime: "3 min read",
      publishedAt: "2026-12-27T10:00:00.000Z",
      updatedAt: "2026-12-28T10:00:00.000Z",
      tags: ["E-Commerce", "WebP Performance", "Mobile UX"],
      keyTakeaways: [
        "Compress product and editorial visuals to modern WebP (`50–120 KB`) to keep pages snappy on cellular connections.",
        "Surface material specs, sizing, and delivery expectations right alongside product cards.",
        "Ensure filter controls work via keyboard and screen readers without full-page reloads.",
      ],
      sections: [
        {
          id: "sec-1",
          heading: "Speed Is Part of Visual Luxury",
          body: "High-craft visual storytelling does not require multi-megabyte uncompressed PNGs. Modern WebP compression at sensible viewport dimensions preserves crisp editorial texture while keeping total page transfer lightweight—protecting both visitor patience and free-tier hosting bandwidth budgets.",
          image: "/images/portfolio/velvetcart.webp",
        },
      ],
      seoTitle: "Fast, Accessible Mobile E-Commerce Catalog UX | Webnova Aura Enterprises",
      seoDescription:
        "How WebP media optimization, instant collection filtering, and transparent policy blocks improve mobile e-commerce browsing.",
    },
    {
      id: "blog-draft-weekly-owner-routine",
      slug: "fifteen-minute-weekly-website-owner-routine",
      orderIndex: 5,
      status: "draft",
      isFeatured: false,
      title: "A 15-Minute Weekly Routine for Managing Enquiries, Blog Posts & JSON Backups",
      excerpt:
        "Sample draft article inside the Owner Publishing Studio—click 'Publish Now' in `/admin` to test instant live blog publishing across the website!",
      category: "Owner Operations",
      pastelBg: "#FFE27A",
      coverImage: "/images/studio/craft-desk.webp",
      authorName: "Webnova Editorial Studio",
      authorRole: "Owner Operations Guide (Draft Sample)",
      authorAvatar: "/images/avatars/persona-02.webp",
      readingTime: "3 min read",
      publishedAt: "2026-12-28T12:00:00.000Z",
      updatedAt: "2026-12-28T12:00:00.000Z",
      tags: ["Owner CMS", "Backups", "Workflow"],
      keyTakeaways: [
        "Review and update enquiry statuses (`New` -> `In Progress` -> `Closed`) so no prospect falls through the cracks.",
        "Publish one helpful insight article answering a real question prospects ask.",
        "Download a 1-click JSON content backup after major site updates.",
      ],
      sections: [
        {
          id: "sec-1",
          heading: "Testing Live Draft-to-Published Workflow",
          body: "This article is intentionally seeded in `Draft` status so evaluators and site owners can observe how unpublished drafts remain completely hidden from public visitors while staying ready for 1-click preview, editing, and instant live publishing inside `/admin` -> Blog Studio.",
          callout:
            "Try it live: Click 'Publish Now' on this card inside the Owner Dashboard and refresh `/blog` to watch it go live immediately!",
        },
      ],
      seoTitle: "15-Minute Weekly Website Owner Routine | Webnova Aura Enterprises",
      seoDescription:
        "A simple weekly checklist for triaging enquiries, publishing helpful studio articles, and archiving 1-click JSON backups.",
    },
  ],
  testimonials: [
    {
      id: "test-sample-01",
      orderIndex: 1,
      isVisible: true,
      quote:
        "This card demonstrates how a concise client quote highlighting mobile speed, clear scope communication, and effortless post-launch copy editing will display once live project feedback is collected.",
      authorName: "Sample Persona 01 (Fictional)",
      authorRole: "Operations Lead — Demo Concept Layout",
      conceptContext: "Illustrating Business Website Handover Feedback",
      avatarUrl: "/images/avatars/persona-01.webp",
      pastelBg: "#FFE27A",
      sampleBadge: MANDATORY_SAMPLE_TESTIMONIAL_BADGE,
    },
    {
      id: "test-sample-02",
      orderIndex: 2,
      isVisible: true,
      quote:
        "This placeholder slide previews how B2B funnel or redesign feedback renders in editorial serif typography—keeping layout rhythm warm and human without inventing real customer endorsements.",
      authorName: "Sample Persona 02 (Fictional)",
      authorRole: "Product Strategist — Demo Concept Layout",
      conceptContext: "Illustrating Landing Funnel & CMS Feedback",
      avatarUrl: "/images/avatars/persona-02.webp",
      pastelBg: "#CFE3FF",
      sampleBadge: MANDATORY_SAMPLE_TESTIMONIAL_BADGE,
    },
    {
      id: "test-sample-03",
      orderIndex: 3,
      isVisible: true,
      quote:
        "Every quote, portrait, role label, and visibility switch in this carousel is 100% editable or hideable inside the Owner Control Panel whenever real approved client testimonials are ready.",
      authorName: "Sample Persona 03 (Fictional)",
      authorRole: "Merchandising Director — Demo Concept Layout",
      conceptContext: "Illustrating Storefront & SEO Redesign Feedback",
      avatarUrl: "/images/avatars/persona-03.webp",
      pastelBg: "#CDEFD9",
      sampleBadge: MANDATORY_SAMPLE_TESTIMONIAL_BADGE,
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
      stageHighlights: [
        "Home · About · Inner Services",
        "Portfolio · Blog Studio · Contact",
        "Owner CMS Field Mapping",
      ],
    },
    {
      id: "proc-02",
      stepNumber: "02",
      phasePill: "Stage 2 · Visual System",
      pastelBg: "#CFE3FF",
      orderIndex: 2,
      isVisible: true,
      title: "Design Responsive Layouts & Editorial Media",
      description:
        "We craft a cohesive visual identity—pairing expressive display typography, bespoke WebP imagery, accessible contrast, and clean mobile-to-desktop grids.",
      checklist: [
        "Mobile (390px), tablet (810px) & desktop (1440px) breakpoint architecture",
        "Interactive motion choreography honoring reduced-motion preferences",
      ],
      stageHeadline: "Unified Design Tokens & Component Kit",
      stageMetricLabel: "WCAG AA Contrast",
      stageHighlights: [
        "Bricolage + DM Sans + Newsreader",
        "Warm Cream, Coral & Pastel Tokens",
        "Featherweight <120KB WebP Visuals",
      ],
    },
    {
      id: "proc-03",
      stepNumber: "03",
      phasePill: "Stage 3 · Engineering & CMS",
      pastelBg: "#FFD0E4",
      orderIndex: 3,
      isVisible: true,
      title: "Build Pages, Publishing Studio & RLS Security",
      description:
        "We implement fast server-rendered pages, connect your modal/stepper Owner Control Panel and Blog Publisher, enforce Row Level Security, and wire live metadata.",
      checklist: [
        "Focused visual /admin studio for brand, services, blogs, FAQs & SEO",
        "Validated enquiry storage protected from unauthenticated access",
      ],
      stageHeadline: "Full-Stack SSR + Row Level Security",
      stageMetricLabel: "RLS Protected",
      stageHighlights: [
        "Live HTML Source Metadata",
        "Draft & Live Blog Publisher",
        "1-Click JSON/CSV Backup",
      ],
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
        "Functional, responsive, blog publishing, SEO & security acceptance check",
        "Complete step-by-step owner manual, backup guide & account handover",
      ],
      stageHeadline: "Sovereign Owner Handover Ready",
      stageMetricLabel: "Dual HTTPS Live",
      stageHighlights: [
        "Netlify + Vercel Verified",
        "Search Console Guide",
        "Full Source Ownership",
      ],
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
        "Timelines depend on page count, custom functionality, and how quickly final text or imagery is supplied. A focused landing page typically takes 3 to 5 working days, while a multi-page business website with inner service pages, blog publishing, and an editable owner dashboard generally spans 1 to 3 weeks of active engineering and review.",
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
      category: "Content & Blog Publishing",
      question: "Can I publish new blog posts and update services, portfolio cards, and contact info myself?",
      answer:
        "Yes. Every site includes a focused visual Owner Control Panel (/admin) with guided slide-over editors where you can draft and publish blog posts, edit inner service architectures, manage portfolio cards and FAQs, update contact details, and adjust SEO titles/descriptions without touching code.",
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
      question: "Will my website and blog articles be ready for Google Search Console?",
      answer:
        "Your website ships with server-rendered page and article titles, meta descriptions, Open Graph tags, clean URLs, Organization/WebSite/BlogPosting JSON-LD structured data, robots.txt, and an automatic sitemap.xml indexing all public pages, inner services, and published blog posts. Because search rankings depend on Google's algorithms, competition, and domain history, no honest developer can guarantee a #1 ranking or fixed indexing date.",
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
      {
        id: "soc-li",
        platform: "LinkedIn",
        label: "LinkedIn (Demo Placeholder)",
        url: "#demo-social-placeholder",
        isPlaceholder: true,
      },
      {
        id: "soc-gh",
        platform: "GitHub",
        label: "GitHub (Demo Placeholder)",
        url: "#demo-social-placeholder",
        isPlaceholder: true,
      },
      {
        id: "soc-ig",
        platform: "Instagram",
        label: "Instagram (Demo Placeholder)",
        url: "#demo-social-placeholder",
        isPlaceholder: true,
      },
      {
        id: "soc-x",
        platform: "X",
        label: "X / Twitter (Demo Placeholder)",
        url: "#demo-social-placeholder",
        isPlaceholder: true,
      },
    ],
  },
  seo: {
    siteTitle:
      "Webnova Aura Enterprises — Web Development, Funnels & Editable CMS Agency (Demo)",
    metaDescription:
      "Demonstration agency website for Webnova Aura Enterprises featuring responsive business website engineering, inner service architectures, blog publishing studio, and secure Owner Control Panel.",
    ogTitle:
      "Webnova Aura Enterprises — Responsive Web Engineering & Editable Agency Platform",
    ogDescription:
      "Explore Webnova Aura Enterprises' demonstration agency platform: inner service blueprints, fictional concept showcase, editorial blog hub, and focused Owner Control Panel.",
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
        title: "Services & System Architectures | Webnova Aura Enterprises (Demo)",
        description:
          "Explore our four core web development capabilities and inspect their 4-layer engineering blueprints: Business Websites, Sales Funnels, E-Commerce, and Redesign/SEO.",
      },
      portfolio: {
        title: "Demo Concept Portfolio | Webnova Aura Enterprises",
        description:
          "Browse clearly labelled fictional web design and engineering concepts ('Demo Concept — Not a Client Project') created by Webnova Aura Enterprises.",
      },
      blog: {
        title: "Studio Insights & Web Engineering Blog | Webnova Aura Enterprises",
        description:
          "Practical articles on modular web architecture, conversion UX, server-rendered technical SEO, and owner-controlled publishing workflows.",
      },
      process: {
        title: "Process & FAQ | Webnova Aura Enterprises (Demo)",
        description:
          "See our 4-stage web delivery workflow and answers to common questions on timelines, revisions, blog publishing, SEO readiness, and handover.",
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
  updatedAt: "2026-12-28T18:00:00.000Z",
};
