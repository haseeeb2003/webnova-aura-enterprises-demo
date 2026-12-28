import type { SiteContentBundle } from "@/types/cms";
import { resolveBaseUrl } from "@/lib/seo/metadata";

export interface JsonLdScriptProps {
  bundle: SiteContentBundle;
}

/**
 * Server-rendered Organization & WebSite JSON-LD structured data.
 *
 * STRICT HONESTY & COMPLIANCE GUARDRAILS:
 * - Never outputs fabricated physical street addresses, star ratings,
 *   aggregate review counts, awards, certifications, or client claims.
 * - When `bundle.contact.isDemoPlaceholderMode` is true, omits placeholder
 *   phone numbers, sample email addresses, and placeholder social URLs so
 *   search engines never ingest fictional demo contact endpoints as real ones.
 */
export function JsonLdScript({ bundle }: JsonLdScriptProps) {
  const baseUrl = resolveBaseUrl(bundle);
  const officialName =
    bundle.brand.officialName?.trim() || "Webnova Aura Enterprises";
  const tagline = bundle.brand.tagline?.trim() || "";
  const siteDescription =
    bundle.seo.metaDescription?.trim() || tagline;

  const organizationNode: Record<string, unknown> = {
    "@type": "Organization",
    "@id": `${baseUrl}/#organization`,
    name: officialName,
    url: baseUrl,
    description: tagline,
  };

  if (bundle.brand.logoUrl?.trim()) {
    const rawLogo = bundle.brand.logoUrl.trim();
    organizationNode.logo = /^https?:\/\//i.test(rawLogo)
      ? rawLogo
      : `${baseUrl}${rawLogo.startsWith("/") ? "" : "/"}${rawLogo}`;
  }

  // Only include verified public email / social profile URLs once the owner
  // explicitly turns off Demo Placeholder Mode and enters real business details.
  if (!bundle.contact.isDemoPlaceholderMode) {
    const cleanEmail = bundle.contact.publicEmail?.trim();
    if (
      cleanEmail &&
      cleanEmail.toLowerCase() !== "demo@example.com" &&
      !cleanEmail.toLowerCase().includes("demo")
    ) {
      organizationNode.email = cleanEmail;
    }

    const verifiedSocialUrls = (bundle.contact.socialLinks ?? [])
      .filter(
        (item) =>
          !item.isPlaceholder &&
          typeof item.url === "string" &&
          /^https?:\/\//i.test(item.url.trim())
      )
      .map((item) => item.url.trim());

    if (verifiedSocialUrls.length > 0) {
      organizationNode.sameAs = verifiedSocialUrls;
    }
  }

  const websiteNode: Record<string, unknown> = {
    "@type": "WebSite",
    "@id": `${baseUrl}/#website`,
    name: officialName,
    url: baseUrl,
    description: siteDescription,
    inLanguage: "en",
    publisher: {
      "@id": `${baseUrl}/#organization`,
    },
  };

  const jsonLdPayload = {
    "@context": "https://schema.org",
    "@graph": [organizationNode, websiteNode],
  };

  // Escape `<` to `\u003c` to prevent script tag breakout in server HTML output.
  const serializedJsonLd = JSON.stringify(jsonLdPayload).replace(
    /</g,
    "\\u003c"
  );

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serializedJsonLd }}
    />
  );
}

export default JsonLdScript;
