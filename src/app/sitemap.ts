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

  const publicRoutes: Array<{
    path: string;
    changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
    priority: number;
  }> = [
    { path: "", changeFrequency: "weekly", priority: 1.0 },
    { path: "/about", changeFrequency: "monthly", priority: 0.8 },
    { path: "/services", changeFrequency: "weekly", priority: 0.9 },
    { path: "/portfolio", changeFrequency: "weekly", priority: 0.9 },
    { path: "/process", changeFrequency: "monthly", priority: 0.8 },
    { path: "/contact", changeFrequency: "monthly", priority: 0.8 },
    { path: "/privacy", changeFrequency: "yearly", priority: 0.4 },
  ];

  return publicRoutes.map((route) => ({
    url: `${baseUrl}${route.path}`,
    lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
