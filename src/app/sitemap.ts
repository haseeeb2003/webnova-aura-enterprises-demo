import type { MetadataRoute } from "next";
import { getSiteContent } from "@/lib/cms/repository";
import { resolveBaseUrl } from "@/lib/seo/metadata";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const bundle = await getSiteContent();
  const baseUrl = resolveBaseUrl(bundle);

  const parsedUpdated = Date.parse(bundle.updatedAt);
  const lastModified = Number.isNaN(parsedUpdated)
    ? new Date()
    : new Date(parsedUpdated);

  const coreRoutes: MetadataRoute.Sitemap = [
    { url: `${baseUrl}`, lastModified, changeFrequency: "weekly", priority: 1.0 },
    { url: `${baseUrl}/about`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/services`, lastModified, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/portfolio`, lastModified, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/blog`, lastModified, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/process`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/contact`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/privacy`, lastModified, changeFrequency: "yearly", priority: 0.4 },
  ];

  const serviceRoutes: MetadataRoute.Sitemap = (bundle.services ?? [])
    .filter((srv) => srv.isVisible && Boolean(srv.slug?.trim()))
    .sort((a, b) => a.orderIndex - b.orderIndex)
    .map((srv) => ({
      url: `${baseUrl}/services/${srv.slug.trim().replace(/^\/+|\/+$/g, "")}`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.85,
    }));

  const publishedBlogRoutes: MetadataRoute.Sitemap = (bundle.blogPosts ?? [])
    .filter((post) => post.status === "published" && Boolean(post.slug?.trim()))
    .sort((a, b) => a.orderIndex - b.orderIndex)
    .map((post) => {
      const parsedPostDate = Date.parse(post.updatedAt || post.publishedAt);
      const postLastModified = Number.isNaN(parsedPostDate)
        ? lastModified
        : new Date(parsedPostDate);

      return {
        url: `${baseUrl}/blog/${post.slug.trim().replace(/^\/+|\/+$/g, "")}`,
        lastModified: postLastModified,
        changeFrequency: "weekly",
        priority: 0.8,
      };
    });

  const seenUrls = new Set<string>();
  const combined: MetadataRoute.Sitemap = [];

  for (const entry of [...coreRoutes, ...serviceRoutes, ...publishedBlogRoutes]) {
    if (!seenUrls.has(entry.url)) {
      seenUrls.add(entry.url);
      combined.push(entry);
    }
  }

  return combined;
}
