import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { services } from "@/lib/services";
import { posts } from "@/lib/content";
import { whiteLabelPages } from "@/lib/whiteLabel";

import { channelPricing } from "@/lib/channelPricing";
import { hirePages } from "@/lib/hire";
import { industryPages } from "@/lib/industryPages";
import { areaPages } from "@/lib/areas";
import { hirePath, locationPath, pricingPath, servicePath, whiteLabelPath } from "@/lib/paths";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = site.url;
  const now = new Date("2026-11-01");

  const pages: {
    path: string;
    priority: number;
    changeFrequency: "weekly" | "monthly" | "yearly";
  }[] = [
    { path: "", priority: 1, changeFrequency: "weekly" },
    { path: "/services", priority: 0.9, changeFrequency: "monthly" },
    { path: "/pricing", priority: 0.9, changeFrequency: "monthly" },
    { path: "/ai-audit", priority: 0.9, changeFrequency: "monthly" },
    { path: "/ai-marketing", priority: 0.9, changeFrequency: "monthly" },
    { path: "/ai-receptionist", priority: 0.9, changeFrequency: "monthly" },
    { path: "/geo-aeo-services", priority: 0.9, changeFrequency: "monthly" },
    { path: "/signal-ai-system", priority: 0.8, changeFrequency: "monthly" },
    { path: "/white-label", priority: 0.8, changeFrequency: "monthly" },
    { path: "/about-us", priority: 0.8, changeFrequency: "monthly" },
    { path: "/case-studies", priority: 0.8, changeFrequency: "monthly" },
    { path: "/industries", priority: 0.7, changeFrequency: "monthly" },
    { path: "/locations", priority: 0.8, changeFrequency: "monthly" },
    { path: "/areas", priority: 0.8, changeFrequency: "monthly" },
    { path: "/tools/schema-generator", priority: 0.7, changeFrequency: "monthly" },
    { path: "/blog", priority: 0.7, changeFrequency: "weekly" },
    { path: "/contact", priority: 0.8, changeFrequency: "yearly" },
    { path: "/careers", priority: 0.6, changeFrequency: "monthly" },
    { path: "/privacy-policy", priority: 0.2, changeFrequency: "yearly" },
    { path: "/terms-of-service", priority: 0.2, changeFrequency: "yearly" },
  ];

  const seen = new Set<string>();
  const unique = (urls: MetadataRoute.Sitemap): MetadataRoute.Sitemap =>
    urls.filter((u) => {
      if (seen.has(u.url)) return false;
      seen.add(u.url);
      return true;
    });

  const entries = unique([
    ...pages.map((p) => ({
      url: `${base}${p.path}`,
      lastModified: now,
      changeFrequency: p.changeFrequency,
      priority: p.priority,
    })),
    ...services.map((s) => ({
      url: `${base}${servicePath(s.slug)}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...whiteLabelPages.map((p) => ({
      url: `${base}${whiteLabelPath(p.slug)}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    ...channelPricing.map((p) => ({
      url: `${base}${pricingPath(p.slug)}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...hirePages.map((p) => ({
      url: `${base}${hirePath(p.slug)}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    ...industryPages.map((p) => ({
      url: `${base}/industries/${p.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...areaPages.map((p) => ({
      url: `${base}${locationPath(p.slug)}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    ...posts.map((p) => ({
      url: `${base}/blog/${p.slug}`,
      lastModified: new Date(p.date),
      changeFrequency: "yearly" as const,
      priority: 0.6,
    })),
  ]);

  return entries.map((entry) => ({
    ...entry,
    url: entry.url.endsWith("/") ? entry.url : `${entry.url}/`,
  }));
}
