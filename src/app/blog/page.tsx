import type { Metadata } from "next";
import { getSiteContent } from "@/lib/cms/repository";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { KringleNavbar } from "@/components/layout/KringleNavbar";
import { BlogHubClient } from "@/components/blog/BlogHubClient";
import { CoralMarqueeCta } from "@/components/sections/CoralMarqueeCta";
import { BuzzyFooter } from "@/components/layout/BuzzyFooter";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const bundle = await getSiteContent();
  const safeBundle = bundle.seo.pageOverrides?.blog?.title?.trim()
    ? bundle
    : {
        ...bundle,
        seo: {
          ...bundle.seo,
          pageOverrides: {
            ...bundle.seo.pageOverrides,
            blog: {
              title: `Studio Insights & Web Engineering Blog | ${
                bundle.brand.officialName || "Webnova Aura Enterprises"
              }`,
              description:
                bundle.seo.pageOverrides?.blog?.description?.trim() ||
                bundle.pages.blogSubtitle ||
                bundle.seo.metaDescription,
            },
          },
        },
      };

  const blogKey = "blog" as Parameters<typeof buildPageMetadata>[1];
  return buildPageMetadata(safeBundle, blogKey, "/blog");
}

export default async function BlogPage() {
  const bundle = await getSiteContent();

  return (
    <>
      <KringleNavbar brand={bundle.brand} currentPath="/blog" />
      <main id="main-content" className="pt-24">
        <BlogHubClient pages={bundle.pages} posts={bundle.blogPosts} />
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
