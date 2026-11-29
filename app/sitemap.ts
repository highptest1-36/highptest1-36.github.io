import type { MetadataRoute } from "next";
import { site } from "@/lib/seo";
import { profile } from "@/data/profile";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: `${site}/`, lastModified: now, changeFrequency: "monthly", priority: 1 },
    { url: `${site}${profile.cv}`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${site}/llms.txt`, lastModified: now, changeFrequency: "monthly", priority: 0.3 },
  ];
}
