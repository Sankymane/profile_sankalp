import type { MetadataRoute } from "next";
import { getSiteBaseUrl } from "@/data/siteUrl";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: getSiteBaseUrl(),
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
  ];
}
