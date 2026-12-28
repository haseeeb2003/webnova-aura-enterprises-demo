export type PastelSurface = "#FFE27A" | "#CFE3FF" | "#FFD0E4" | "#CDEFD9";

export type EnquiryStatus = "new" | "in_progress" | "closed";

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
  processSteps: ProcessStep[];
  faqs: FaqItem[];
  contact: ContactSettings;
  seo: SeoSettings;
  updatedAt: string;
}

export interface FullSiteBackup extends SiteContentBundle {
  enquiries: EnquiryItem[];
  exportedAt: string;
  schemaVersion: "1.0.0";
}
