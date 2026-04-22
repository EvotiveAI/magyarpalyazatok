import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { articleService } from "@/services/articleService";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const slugs = await articleService.getAllSlugs();
  const now = new Date();

  const staticPaths = [
    "",
    "/miert",
    "/hogyan-mukodik",
    "/funkciok",
    "/cikkek",
    "/gyik",
    "/varolista",
    "/adatvedelem",
    "/kapcsolat",
  ];

  return [
    ...staticPaths.map((p) => ({
      url: `${siteConfig.url}${p}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: p === "" ? 1 : 0.7,
    })),
    ...slugs.map((slug) => ({
      url: `${siteConfig.url}/cikkek/${slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.5,
    })),
  ];
}
