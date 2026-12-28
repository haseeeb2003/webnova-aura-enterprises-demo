import type { Metadata } from "next";
import { getSiteContent } from "@/lib/cms/repository";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { KringleNavbar } from "@/components/layout/KringleNavbar";
import { StickyProcessSection } from "@/components/sections/StickyProcessSection";
import { BeforeAfterRedesignSlider } from "@/components/sections/BeforeAfterRedesignSlider";
import { FaqAccordionSection } from "@/components/sections/FaqAccordionSection";
import { FeaturedBlogsStrip } from "@/components/blog/FeaturedBlogsStrip";
import { CoralMarqueeCta } from "@/components/sections/CoralMarqueeCta";
import { BuzzyFooter } from "@/components/layout/BuzzyFooter";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const bundle = await getSiteContent();
  return buildPageMetadata(bundle, "process", "/process");
}

export default async function ProcessFaqPage() {
  const bundle = await getSiteContent();

  return (
    <>
      <KringleNavbar brand={bundle.brand} currentPath="/process" />
      <main id="main-content" className="pt-24">
        <StickyProcessSection
          pages={bundle.pages}
          steps={bundle.processSteps}
          standalone
        />
        <BeforeAfterRedesignSlider pages={bundle.pages} />
        <FaqAccordionSection pages={bundle.pages} faqs={bundle.faqs} standalone />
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
