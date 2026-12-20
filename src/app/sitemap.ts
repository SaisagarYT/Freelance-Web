import type { MetadataRoute } from "next";
import { ALL_TOOLKITS } from "@/data/toolkits";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://sagarsolves.pages.dev";
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${base}/`, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${base}/ui-kit`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/links`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/license`, lastModified: now, changeFrequency: "yearly", priority: 0.4 },
    { url: `${base}/refund`, lastModified: now, changeFrequency: "yearly", priority: 0.4 },
  ];

  const toolkitRoutes: MetadataRoute.Sitemap = ALL_TOOLKITS.map((kit) => ({
    url: `${base}/ui-kit/${kit.slug}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.85,
  }));

  return [...staticRoutes, ...toolkitRoutes];
}
