export type PastelSurface = "#FFE27A" | "#CFE3FF" | "#FFD0E4" | "#CDEFD9";

export type EnquiryStatus = "new" | "in_progress" | "closed";

export type BlogPostStatus = "published" | "draft";

export interface BrandSettings {
  officialName: string; // Default: "Webnova Aura Enterprises"
  heroWordmark: string; // Default: "webnova"
  tagline: string;
  accentColor: string; // Default: "#FF5A36"
  secondaryAccent: string; // Default: "#FF4D1A"
  logoUrl: string;
  faviconUrl: string;
  navCtaLabel: string;
  copyrightText: string;
}

export interface PageContent {
  heroEyebrow: string;
  heroIntro: string;
  heroPrimaryCtaLabel: string;
  heroSecondaryCtaLabel: string;
  heroDragHint: string;
  heroScrollLabel: string;
  studioCollageBadge: string;
  studioCollageHeading: string;
  studioCollageSubtitle: string;
  beforeAfterBadge: string;
  beforeAfterHeading: string;
  beforeAfterSubtitle: string;
  aboutBadge: string;
  aboutHeading: string;
  aboutLead: string;
  aboutParagraph1: string;
  aboutParagraph2: string;
  aboutPrinciples: { title: string; description: string; pastelBg: PastelSurface }[];
  aboutDemoDisclaimer: string;
  servicesBadge: string;
  servicesHeading: string;
  servicesSubtitle: string;
  portfolioBadge: string;
  portfolioHeading: string;
  portfolioSubtitle: string;
  portfolioDisclaimer: string;
  showTestimonialsSection: boolean;
  testimonialsBadge: string;
  testimonialsHeading: string;
  testimonialsSubtitle: string;
  testimonialsDisclaimer: string;
  blogBadge: string;
  blogHeading: string;
  blogSubtitle: string;
  processBadge: string;
  processHeading: string;
  processSubtitle: string;
  faqBadge: string;
  faqHeading: string;
  faqSubtitle: string;
  contactBadge: string;
  contactHeading: string;
  contactSubtitle: string;
  contactDemoNotice: string;
  privacyNoticeTitle: string;
  privacyNoticeBody: string;
  ctaBadge: string;
  ctaHeading: string;
  ctaSubtitle: string;
  ctaButtonLabel: string;
  footerTagline: string;
}

export interface ServiceArchitectureLayer {
  layerCode: string;
  title: string;
  description: string;
  deliverables: string[];
  accentBg: PastelSurface;
}

export interface ServiceTimelinePhase {
  phase: string;
  title: string;
  outcome: string;
}

export interface ServiceFaqEntry {
  question: string;
  answer: string;
}

export interface ServiceItem {
  id: string;
  slug: string;
  orderIndex: number;
  isVisible: boolean;
  title: string;
  shortSummary: string;
  fullDescription: string;
  pastelBg: PastelSurface;
  stickerText: string;
  deliverables: string[];
  tags: string[];
  imageUrl: string;
  visualTheme: "websites" | "funnels" | "ecommerce" | "redesign" | "custom";
  heroTagline?: string;
  problemStatement?: string;
  architectureLayers?: ServiceArchitectureLayer[];
  idealFor?: string[];
  timelinePhases?: ServiceTimelinePhase[];
  serviceFaqs?: ServiceFaqEntry[];
}

export interface PortfolioItem {
  id: string;
  slug: string;
  orderIndex: number;
  isVisible: boolean;
  title: string;
  category: "Business Website" | "Landing Page & Funnel" | "E-Commerce Concept" | "Redesign & UX";
  demoBadge: string; // Mandatory: "Demo Concept — Not a Client Project"
  pastelBg: PastelSurface;
  summary: string;
  challenge: string;
  solution: string;
  deliverables: string[];
  architectureNote: string;
  imageUrl: string;
}

export interface BlogArticleSection {
  id: string;
  heading: string;
  body: string;
  callout?: string;
  image?: string;
}

export interface BlogPostItem {
  id: string;
  slug: string;
  orderIndex: number;
  status: BlogPostStatus; // "published" | "draft"
  isFeatured: boolean;
  title: string;
  excerpt: string;
  category: string;
  pastelBg: PastelSurface;
  coverImage: string;
  authorName: string;
  authorRole: string;
  authorAvatar: string;
  readingTime: string;
  publishedAt: string;
  updatedAt: string;
  tags: string[];
  keyTakeaways: string[];
  sections: BlogArticleSection[];
  seoTitle: string;
  seoDescription: string;
}

export interface TestimonialItem {
  id: string;
  orderIndex: number;
  isVisible: boolean;
  quote: string;
  authorName: string;
  authorRole: string;
  conceptContext: string;
  avatarUrl: string;
  pastelBg: PastelSurface;
  sampleBadge: string; // Mandatory: "Sample Layout Preview — Fictional Demo Placeholder"
}

export interface ProcessStep {
  id: string;
  stepNumber: string;
  phasePill: string;
  pastelBg: PastelSurface;
  orderIndex: number;
  isVisible: boolean;
  title: string;
  description: string;
  checklist: string[];
  stageHeadline: string;
  stageMetricLabel: string;
  stageHighlights: string[];
}

export interface FaqItem {
  id: string;
  orderIndex: number;
  isVisible: boolean;
  category: string;
  question: string;
  answer: string;
}

export interface SocialLinkItem {
  id: string;
  platform: string;
  label: string;
  url: string;
  isPlaceholder: boolean;
}

export interface ContactSettings {
  publicEmail: string;
  publicPhone: string;
  whatsappDisplay: string;
  whatsappUrl: string;
  locationText: string;
  workingHoursNote: string;
  isDemoPlaceholderMode: boolean;
  emailNotificationsConfigured: boolean;
  emailStatusExplanation: string;
  socialLinks: SocialLinkItem[];
}

export interface PageSeoOverride {
  title: string;
  description: string;
}

export interface SeoSettings {
  siteTitle: string;
  metaDescription: string;
  ogTitle: string;
  ogDescription: string;
  ogImageUrl: string;
  canonicalBase: string;
  allowIndexing: boolean;
  pageOverrides: {
    about?: PageSeoOverride;
    services?: PageSeoOverride;
    portfolio?: PageSeoOverride;
    blog?: PageSeoOverride;
    process?: PageSeoOverride;
    contact?: PageSeoOverride;
    privacy?: PageSeoOverride;
  };
}

export interface EnquiryItem {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  serviceInterest: string;
  timeline: string;
  message: string;
  consentAccepted: boolean;
  status: EnquiryStatus;
  createdAt: string;
}

export interface AdminUserRecord {
  id: string;
  email: string;
  role: "owner" | "admin";
  addedAt: string;
}

export interface SiteContentBundle {
  brand: BrandSettings;
  pages: PageContent;
  services: ServiceItem[];
  portfolio: PortfolioItem[];
  blogPosts: BlogPostItem[];
  testimonials: TestimonialItem[];
  processSteps: ProcessStep[];
  faqs: FaqItem[];
  contact: ContactSettings;
  seo: SeoSettings;
  updatedAt: string;
}

export interface FullSiteBackup extends SiteContentBundle {
  enquiries: EnquiryItem[];
  exportedAt: string;
  schemaVersion: "2.0.0" | "1.0.0";
}
