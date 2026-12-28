import type { Metadata } from "next";
import { getSiteContent } from "@/lib/cms/repository";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { KringleNavbar } from "@/components/layout/KringleNavbar";
import { KringleRibbonHero } from "@/components/hero/KringleRibbonHero";
import { AboutSection } from "@/components/sections/AboutSection";
import { ServicesBentoSection } from "@/components/sections/ServicesBentoSection";
import { PortfolioShowcaseSection } from "@/components/sections/PortfolioShowcaseSection";
import { StickyProcessSection } from "@/components/sections/StickyProcessSection";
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
        <ServicesBentoSection pages={bundle.pages} services={bundle.services} />
        <AboutSection brand={bundle.brand} pages={bundle.pages} />
        <PortfolioShowcaseSection pages={bundle.pages} portfolio={bundle.portfolio} />
        <StickyProcessSection pages={bundle.pages} steps={bundle.processSteps} />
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
