import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { PortfolioItem, ServiceItem } from "@/types/cms";
import { getSiteContent } from "@/lib/cms/repository";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { KringleNavbar } from "@/components/layout/KringleNavbar";
import { BuzzyFooter } from "@/components/layout/BuzzyFooter";
import { InnerServiceDetailView } from "@/components/services/InnerServiceDetailView";
import { BeforeAfterRedesignSlider } from "@/components/sections/BeforeAfterRedesignSlider";
import { FeaturedBlogsStrip } from "@/components/blog/FeaturedBlogsStrip";
import { CoralMarqueeCta } from "@/components/sections/CoralMarqueeCta";

export const dynamic = "force-dynamic";

interface ServiceDetailPageProps {
  params: Promise<{ slug: string }>;
}

function selectRelatedPortfolio(
  service: ServiceItem,
  portfolio: PortfolioItem[]
): PortfolioItem[] {
  const visiblePortfolio = [...(portfolio ?? [])]
    .filter((item) => item.isVisible !== false)
    .sort((a, b) => (a.orderIndex ?? 0) - (b.orderIndex ?? 0));

  const preferredCategory: PortfolioItem["category"] | null =
    service.visualTheme === "websites" || service.slug.includes("business")
      ? "Business Website"
      : service.visualTheme === "funnels" ||
          service.slug.includes("landing") ||
          service.slug.includes("funnel")
        ? "Landing Page & Funnel"
        : service.visualTheme === "ecommerce" ||
            service.slug.includes("ecommerce")
          ? "E-Commerce Concept"
          : service.visualTheme === "redesign" ||
              service.slug.includes("redesign")
            ? "Redesign & UX"
            : null;

  if (!preferredCategory) {
    return visiblePortfolio.slice(0, 2);
  }

  const primaryMatches = visiblePortfolio.filter(
    (item) => item.category === preferredCategory
  );
  const secondaryItems = visiblePortfolio.filter(
    (item) => item.category !== preferredCategory
  );

  return [...primaryMatches, ...secondaryItems].slice(0, 2);
}

export async function generateMetadata({
  params,
}: ServiceDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const bundle = await getSiteContent();

  const service = (bundle.services ?? []).find(
    (s) => s.isVisible !== false && s.slug === slug
  );

  const baseMetadata = buildPageMetadata(
    bundle,
    "services",
    `/services/${slug}`
  );

  if (!service) {
    return {
      ...baseMetadata,
      title: `Service Not Found | ${bundle.brand.officialName}`,
    };
  }

  const serviceTitle = `${service.title} — Architecture & Deliverables | ${bundle.brand.officialName}`;
  const serviceDescription = service.shortSummary;

  return {
    ...baseMetadata,
    title: serviceTitle,
    description: serviceDescription,
    openGraph: baseMetadata.openGraph
      ? {
          ...baseMetadata.openGraph,
          title: serviceTitle,
          description: serviceDescription,
        }
      : undefined,
    twitter: baseMetadata.twitter
      ? {
          ...baseMetadata.twitter,
          title: serviceTitle,
          description: serviceDescription,
        }
      : undefined,
  };
}

export default async function ServiceDetailPage({
  params,
}: ServiceDetailPageProps) {
  const { slug } = await params;
  const bundle = await getSiteContent();

  const visibleServices = [...(bundle.services ?? [])]
    .filter((s) => s.isVisible !== false)
    .sort((a, b) => (a.orderIndex ?? 0) - (b.orderIndex ?? 0));

  const service = visibleServices.find((s) => s.slug === slug);

  if (!service) {
    notFound();
  }

  const relatedPortfolio = selectRelatedPortfolio(service, bundle.portfolio);

  return (
    <>
      <KringleNavbar brand={bundle.brand} currentPath="/services" />
      <main id="main-content" className="pt-24">
        <InnerServiceDetailView
          service={service}
          allServices={visibleServices}
          relatedPortfolio={relatedPortfolio}
          brandName={bundle.brand.officialName}
        />

        {service.slug.includes("redesign") && (
          <BeforeAfterRedesignSlider pages={bundle.pages} />
        )}

        <FeaturedBlogsStrip
          pages={bundle.pages}
          posts={bundle.blogPosts}
          limit={3}
        />

        <CoralMarqueeCta
          pages={bundle.pages}
          contact={bundle.contact}
          portfolio={bundle.portfolio}
        />
      </main>
      <BuzzyFooter
        brand={bundle.brand}
        pages={bundle.pages}
        contact={bundle.contact}
      />
    </>
  );
}
