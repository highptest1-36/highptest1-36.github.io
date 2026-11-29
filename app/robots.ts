import type { MetadataRoute } from "next";
import { site } from "@/lib/seo";

export const dynamic = "force-static";

// Allow every crawler, including AI search assistants (GPTBot, ClaudeBot, PerplexityBot, Google-Extended…).
export default function robots(): MetadataRoute.Robots {
  return { rules: [{ userAgent: "*", allow: "/" }], sitemap: `${site}/sitemap.xml` };
}
