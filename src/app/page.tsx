import type { Metadata } from "next";
import { getSiteContent } from "@/lib/cms/repository";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { KringleNavbar } from "@/components/layout/KringleNavbar";
import { KringleRibbonHero } from "@/components/hero/KringleRibbonHero";
import { StudioVisualCollage } from "@/components/sections/StudioVisualCollage";
import { AboutSection } from "@/components/sections/AboutSection";
import { ServicesBentoSection } from "@/components/sections/ServicesBentoSection";
import { ColorfulSplitCta } from "@/components/sections/ColorfulSplitCta";
import { BeforeAfterRedesignSlider } from "@/components/sections/BeforeAfterRedesignSlider";
import { PortfolioShowcaseSection } from "@/components/sections/PortfolioShowcaseSection";
import { TestimonialsCarouselSection } from "@/components/sections/TestimonialsCarouselSection";
import { StickyProcessSection } from "@/components/sections/StickyProcessSection";
import { FeaturedBlogsStrip } from "@/components/blog/FeaturedBlogsStrip";
import { FaqAccordionSection } from "@/components/sections/FaqAccordionSection";
import { ContactEnquirySection } from "@/components/sections/ContactEnquirySection";
import { CoralMarqueeCta } from "@/components/sections/CoralMarqueeCta";
import { BuzzyFooter } from "@/components/layout/BuzzyFooter";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const bundle = await getSiteContent();
  return buildPageMetadata(bundle, "home", "/");
}

export default async function HomePage() {
  const bundle = await getSiteContent();

  return (
    <>
      <KringleNavbar brand={bundle.brand} currentPath="/" />
      <main id="main-content">
        <KringleRibbonHero
          brand={bundle.brand}
          pages={bundle.pages}
          portfolio={bundle.portfolio}
        />
        <StudioVisualCollage pages={bundle.pages} />
        <ServicesBentoSection pages={bundle.pages} services={bundle.services} />
        <ColorfulSplitCta
          badge="Deep Service Architecture"
          heading="Inspect the 4-layer engineering blueprint behind every service we ship."
          subtitle="Explore our dedicated inner service pages covering interface hierarchy, focused owner CMS workflows, database Row Level Security, and server-rendered search readiness."
          primaryLabel="Explore Business Websites"
          primaryHref="/services/business-websites"
          secondaryLabel="Read Engineering Insights"
          secondaryHref="/blog"
          imageUrl="/images/studio/craft-desk.webp"
          imageAlt="Webnova Aura Enterprises digital design and web architecture desk showcase"
          pastelBg="#FFE27A"
        />
        <AboutSection brand={bundle.brand} pages={bundle.pages} />
        <BeforeAfterRedesignSlider pages={bundle.pages} />
        <PortfolioShowcaseSection pages={bundle.pages} portfolio={bundle.portfolio} />
        <TestimonialsCarouselSection
          pages={bundle.pages}
          testimonials={bundle.testimonials}
        />
        <StickyProcessSection pages={bundle.pages} steps={bundle.processSteps} />
        <ColorfulSplitCta
          badge="Owner Control Studio"
          heading="Update pages, publish blog articles, and manage enquiries without touching code."
          subtitle="Test the brand-matched Owner Control Panel featuring focused 3-step visual drawers, an editorial blog publisher, live SEO controls, and 1-click JSON backups."
          primaryLabel="Open Owner Portal Demo"
          primaryHref="/admin/login"
          secondaryLabel="Scope Your Project"
          secondaryHref="/contact"
          imageUrl="/images/blog/cms-seo-architecture.webp"
          imageAlt="Owner CMS control panel and server-rendered SEO architecture preview"
          pastelBg="#CFE3FF"
        />
        <FeaturedBlogsStrip pages={bundle.pages} posts={bundle.blogPosts} limit={3} />
        <FaqAccordionSection pages={bundle.pages} faqs={bundle.faqs} />
        <ContactEnquirySection
          brand={bundle.brand}
          pages={bundle.pages}
          contact={bundle.contact}
          services={bundle.services}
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
