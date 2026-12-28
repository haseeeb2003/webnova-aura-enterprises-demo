import type { Metadata } from "next";
import { getSiteContent } from "@/lib/cms/repository";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { KringleNavbar } from "@/components/layout/KringleNavbar";
import { ContactEnquirySection } from "@/components/sections/ContactEnquirySection";
import { FaqAccordionSection } from "@/components/sections/FaqAccordionSection";
import { FeaturedBlogsStrip } from "@/components/blog/FeaturedBlogsStrip";
import { BuzzyFooter } from "@/components/layout/BuzzyFooter";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const bundle = await getSiteContent();
  return buildPageMetadata(bundle, "contact", "/contact");
}

export default async function ContactPage() {
  const bundle = await getSiteContent();

  return (
    <>
      <KringleNavbar brand={bundle.brand} currentPath="/contact" />
      <main id="main-content" className="pt-24">
        <ContactEnquirySection
          brand={bundle.brand}
          pages={bundle.pages}
          contact={bundle.contact}
          services={bundle.services}
          standalone
        />
        <FaqAccordionSection pages={bundle.pages} faqs={bundle.faqs} />
        <FeaturedBlogsStrip pages={bundle.pages} posts={bundle.blogPosts} limit={3} />
      </main>
      <BuzzyFooter
        brand={bundle.brand}
        pages={bundle.pages}
        contact={bundle.contact}
      />
    </>
  );
}
