import type { Metadata } from "next";
import { getSiteContent } from "@/lib/cms/repository";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { KringleNavbar } from "@/components/layout/KringleNavbar";
import { ServicesBentoSection } from "@/components/sections/ServicesBentoSection";
import { BeforeAfterRedesignSlider } from "@/components/sections/BeforeAfterRedesignSlider";
import { StickyProcessSection } from "@/components/sections/StickyProcessSection";
import { FeaturedBlogsStrip } from "@/components/blog/FeaturedBlogsStrip";
import { CoralMarqueeCta } from "@/components/sections/CoralMarqueeCta";
import { BuzzyFooter } from "@/components/layout/BuzzyFooter";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const bundle = await getSiteContent();
  return buildPageMetadata(bundle, "services", "/services");
}

export default async function ServicesPage() {
  const bundle = await getSiteContent();

  return (
    <>
      <KringleNavbar brand={bundle.brand} currentPath="/services" />
      <main id="main-content" className="pt-24">
        <ServicesBentoSection
          pages={bundle.pages}
          services={bundle.services}
          standalone
        />
        <BeforeAfterRedesignSlider pages={bundle.pages} />
        <StickyProcessSection pages={bundle.pages} steps={bundle.processSteps} />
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
