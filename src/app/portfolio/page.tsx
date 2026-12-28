import type { Metadata } from "next";
import { getSiteContent } from "@/lib/cms/repository";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { KringleNavbar } from "@/components/layout/KringleNavbar";
import { PortfolioShowcaseSection } from "@/components/sections/PortfolioShowcaseSection";
import { ColorfulSplitCta } from "@/components/sections/ColorfulSplitCta";
import { TestimonialsCarouselSection } from "@/components/sections/TestimonialsCarouselSection";
import { FeaturedBlogsStrip } from "@/components/blog/FeaturedBlogsStrip";
import { CoralMarqueeCta } from "@/components/sections/CoralMarqueeCta";
import { BuzzyFooter } from "@/components/layout/BuzzyFooter";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const bundle = await getSiteContent();
  return buildPageMetadata(bundle, "portfolio", "/portfolio");
}

export default async function PortfolioPage() {
  const bundle = await getSiteContent();

  return (
    <>
      <KringleNavbar brand={bundle.brand} currentPath="/portfolio" />
      <main id="main-content" className="pt-24">
        <PortfolioShowcaseSection
          pages={bundle.pages}
          portfolio={bundle.portfolio}
          standalone
        />
        <ColorfulSplitCta
          badge="Need a Tailored Build?"
          heading="Every demonstration concept above is backed by an owner-managed architecture."
          subtitle="Review our inner service architectures or send a project scope enquiry to see how we structure business websites, funnels, and modular storefronts."
          primaryLabel="Start a Scope Enquiry"
          primaryHref="/contact"
          secondaryLabel="Explore Service Blueprints"
          secondaryHref="/services"
          imageUrl="/images/portfolio/auraclinic.webp"
          imageAlt="AuraClinic outpatient booking portal demonstration concept preview"
          pastelBg="#FFD0E4"
        />
        <TestimonialsCarouselSection
          pages={bundle.pages}
          testimonials={bundle.testimonials}
        />
        <FeaturedBlogsStrip pages={bundle.pages} posts={bundle.blogPosts} limit={3} />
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
