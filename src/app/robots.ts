import type { MetadataRoute } from "next";
import { getSiteContent } from "@/lib/cms/repository";
import { resolveBaseUrl } from "@/lib/seo/metadata";

export const dynamic = "force-dynamic";

export default async function robots(): Promise<MetadataRoute.Robots> {
  const bundle = await getSiteContent();
  const baseUrl = resolveBaseUrl(bundle);

  if (!bundle.seo.allowIndexing) {
    return {
      rules: [
        {
          userAgent: "*",
          disallow: "/",
        },
      ],
      sitemap: `${baseUrl}/sitemap.xml`,
    };
  }

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/admin", "/api/"],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
