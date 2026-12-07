import type { MetadataRoute } from "next";
import { content } from "@/content";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: `${content.siteUrl}/`, lastModified: now },
    { url: `${content.siteUrl}/proyek/`, lastModified: now },
    ...content.projects.map((p) => ({ url: `${content.siteUrl}/proyek/${p.slug}/`, lastModified: now })),
  ];
}
