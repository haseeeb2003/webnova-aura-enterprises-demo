import type { Metadata } from "next";
import { getSiteContent } from "@/lib/cms/repository";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { KringleNavbar } from "@/components/layout/KringleNavbar";
import { AboutSection } from "@/components/sections/AboutSection";
import { StudioVisualCollage } from "@/components/sections/StudioVisualCollage";
import { TestimonialsCarouselSection } from "@/components/sections/TestimonialsCarouselSection";
import { FeaturedBlogsStrip } from "@/components/blog/FeaturedBlogsStrip";
import { CoralMarqueeCta } from "@/components/sections/CoralMarqueeCta";
import { BuzzyFooter } from "@/components/layout/BuzzyFooter";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const bundle = await getSiteContent();
  return buildPageMetadata(bundle, "about", "/about");
}

export default async function AboutPage() {
  const bundle = await getSiteContent();

  return (
    <>
      <KringleNavbar brand={bundle.brand} currentPath="/about" />
      <main id="main-content" className="pt-24">
        <AboutSection brand={bundle.brand} pages={bundle.pages} standalone />
        <StudioVisualCollage pages={bundle.pages} />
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
