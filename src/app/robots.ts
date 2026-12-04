import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { PREVIEW_MODE } from "@/lib/preview";

export default function robots(): MetadataRoute.Robots {
  if (PREVIEW_MODE) {
    return {
      rules: [{ userAgent: "*", disallow: "/" }],
      sitemap: `${site.url}/sitemap.xml`,
      host: site.url,
    };
  }

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/"],
      },
      // Explicitly allow the AI crawlers we optimise for.
      { userAgent: "GPTBot", allow: "/" },
      { userAgent: "OAI-SearchBot", allow: "/" },
      { userAgent: "ClaudeBot", allow: "/" },
      { userAgent: "PerplexityBot", allow: "/" },
      { userAgent: "Google-Extended", allow: "/" },
    ],
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  };
}
