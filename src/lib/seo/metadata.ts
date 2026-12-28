import type { Metadata } from "next";
import type { SiteContentBundle } from "@/types/cms";

export type SeoPageKey =
  | "home"
  | "about"
  | "services"
  | "portfolio"
  | "blog"
  | "process"
  | "contact"
  | "privacy";

const DEFAULT_FALLBACK_ORIGIN = "http://localhost:3000";

const PAGE_FALLBACK_TITLES: Record<Exclude<SeoPageKey, "home">, string> = {
  about: "About",
  services: "Services",
  portfolio: "Demo Concept Portfolio",
  blog: "Studio Insights & Web Engineering Blog",
  process: "Process & FAQ",
  contact: "Contact & Enquiry Form (Demo)",
  privacy: "Demo Privacy Notice",
};

function normalizeOrigin(candidate?: string | null): string | null {
  if (!candidate) return null;
  const trimmed = candidate.trim();
  if (!trimmed) return null;

  const withProtocol = /^https?:\/\//i.test(trimmed)
    ? trimmed
    : /^(localhost|127\.0\.0\.1)(:\d+)?(\/|$)/i.test(trimmed)
      ? `http://${trimmed}`
      : `https://${trimmed}`;

  try {
    const parsed = new URL(withProtocol);
    const cleanPathname =
      parsed.pathname === "/" ? "" : parsed.pathname.replace(/\/+$/, "");
    return `${parsed.origin}${cleanPathname}`;
  } catch {
    return null;
  }
}

/**
 * Resolves the canonical base URL without a trailing slash.
 * Priority:
 *   1. Custom non-localhost owner canonicalBase saved in CMS (`bundle.seo.canonicalBase`)
 *   2. Explicit `process.env.NEXT_PUBLIC_SITE_URL`
 *   3. Netlify automatic deployment URLs (`process.env.URL` / `process.env.DEPLOY_PRIME_URL`)
 *   4. Vercel automatic deployment URLs (`process.env.VERCEL_PROJECT_PRODUCTION_URL` / `process.env.VERCEL_URL`)
 *   5. Fallback `bundle.seo.canonicalBase` or `"http://localhost:3000"`
 */
export function resolveBaseUrl(bundle: SiteContentBundle): string {
  const cmsCanonical = normalizeOrigin(bundle?.seo?.canonicalBase);
  const isCustomCmsOrigin =
    cmsCanonical &&
    !cmsCanonical.includes("localhost") &&
    !cmsCanonical.includes("127.0.0.1");

  return (
    (isCustomCmsOrigin ? cmsCanonical : null) ??
    normalizeOrigin(process.env.NEXT_PUBLIC_SITE_URL) ??
    normalizeOrigin(process.env.URL) ??
    normalizeOrigin(process.env.DEPLOY_PRIME_URL) ??
    normalizeOrigin(process.env.VERCEL_PROJECT_PRODUCTION_URL) ??
    normalizeOrigin(process.env.VERCEL_URL) ??
    cmsCanonical ??
    DEFAULT_FALLBACK_ORIGIN
  );
}

function toAbsoluteAssetUrl(baseUrl: string, assetPathOrUrl: string): string {
  const trimmed = assetPathOrUrl.trim();
  if (/^https?:\/\//i.test(trimmed)) {
    return trimmed;
  }
  const normalizedPath = trimmed.startsWith("/") ? trimmed : `/${trimmed}`;
  return `${baseUrl}${normalizedPath}`;
}

/**
 * Builds complete, server-rendered Next.js Metadata directly from the live
 * CMS bundle so any owner edits in `/admin` immediately update HTML page source.
 */
export function buildPageMetadata(
  bundle: SiteContentBundle,
  pageKey: SeoPageKey = "home",
  pathname = "/"
): Metadata {
  const baseUrl = resolveBaseUrl(bundle);
  const cleanPathname =
    !pathname || pathname === "/"
      ? "/"
      : `/${pathname.replace(/^\/+/, "").replace(/\/+$/, "")}`;
  const canonicalUrl =
    cleanPathname === "/" ? baseUrl : `${baseUrl}${cleanPathname}`;

  const officialName =
    bundle.brand.officialName?.trim() || "Webnova Aura Enterprises";
  const defaultTitle =
    bundle.seo.siteTitle?.trim() ||
    `${officialName} — Web Development & Digital Systems Agency (Demo)`;
  const defaultDescription =
    bundle.seo.metaDescription?.trim() || bundle.brand.tagline?.trim() || "";

  let title = defaultTitle;
  let description = defaultDescription;

  if (pageKey !== "home") {
    const override = bundle.seo.pageOverrides?.[pageKey];
    title =
      override?.title?.trim() ||
      `${PAGE_FALLBACK_TITLES[pageKey]} | ${officialName}`;
    description = override?.description?.trim() || defaultDescription;
  }

  const ogTitle =
    pageKey === "home"
      ? bundle.seo.ogTitle?.trim() || title
      : bundle.seo.pageOverrides?.[pageKey]?.title?.trim() ||
        bundle.seo.ogTitle?.trim() ||
        title;

  const ogDescription =
    pageKey === "home"
      ? bundle.seo.ogDescription?.trim() || description
      : bundle.seo.pageOverrides?.[pageKey]?.description?.trim() ||
        bundle.seo.ogDescription?.trim() ||
        description;

  const rawOgImage = bundle.seo.ogImageUrl?.trim() || "/og-webnova-demo.svg";
  const ogImageUrl = toAbsoluteAssetUrl(baseUrl, rawOgImage);
  const faviconHref = bundle.brand.faviconUrl?.trim() || "/favicon.svg";
  const allowIndexing = Boolean(bundle.seo.allowIndexing);

  return {
    metadataBase: new URL(baseUrl),
    applicationName: officialName,
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    icons: {
      icon: faviconHref,
      shortcut: faviconHref,
      apple: faviconHref,
    },
    openGraph: {
      type: "website",
      locale: "en_US",
      url: canonicalUrl,
      siteName: officialName,
      title: ogTitle,
      description: ogDescription,
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: `${officialName} — Social Preview`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description: ogDescription,
      images: [ogImageUrl],
    },
    robots: allowIndexing
      ? {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
            "max-video-preview": -1,
          },
        }
      : {
          index: false,
          follow: false,
          nocache: true,
          googleBot: {
            index: false,
            follow: false,
          },
        },
  };
}
