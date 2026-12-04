import type { NextConfig } from "next";
import { areaPages } from "./src/lib/areas";
import { hireFlat, pricingFlat, serviceFlat, whiteLabelFlat } from "./src/lib/paths";

const serviceRewrites = Object.entries(serviceFlat)
  .filter(([slug]) => slug !== "ai-search-optimisation")
  .map(([slug, path]) => ({ source: path, destination: `/services/${slug}` }));

const whiteLabelRewrites = Object.entries(whiteLabelFlat).map(([slug, path]) => ({
  source: path,
  destination: `/white-label/${slug}`,
}));

const pricingRewrites = Object.entries(pricingFlat).map(([slug, path]) => ({
  source: path,
  destination: `/pricing/${slug}`,
}));

const hireRewrites = Object.entries(hireFlat).map(([slug, path]) => ({
  source: path,
  destination: `/hire/${slug}`,
}));

const cityRedirects = areaPages.map((a) => ({
  source: `/${a.slug}-seo-company`,
  destination: `/${a.slug}-digital-marketing-agency`,
  permanent: true,
}));

const cityRewrites = areaPages.map((a) => ({
  source: `/${a.slug}-digital-marketing-agency`,
  destination: `/locations/${a.slug}`,
}));

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 2678400,
  },
  turbopack: {
    root: process.cwd(),
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async rewrites() {
    return [
      ...cityRewrites,
      ...serviceRewrites,
      ...whiteLabelRewrites,
      ...pricingRewrites,
      ...hireRewrites,
    ];
  },
  async redirects() {
    return [
      { source: "/about", destination: "/about-us", permanent: true },
      { source: "/awards", destination: "/about-us", permanent: true },
      { source: "/news", destination: "/blog", permanent: true },
      { source: "/faq", destination: "/contact", permanent: true },
      { source: "/faq/:slug", destination: "/contact", permanent: true },
      { source: "/editorial-policy", destination: "/content-status", permanent: true },
      { source: "/locations/:city", destination: "/:city-digital-marketing-agency", permanent: true },
      { source: "/areas/:city", destination: "/:city-digital-marketing-agency", permanent: true },
      { source: "/industries/:slug/:service", destination: "/industries/:slug", permanent: true },
      ...cityRedirects,
      ...Object.entries(serviceFlat).map(([slug, path]) => ({
        source: `/services/${slug}`,
        destination: path,
        permanent: true,
      })),
      ...Object.entries(whiteLabelFlat).map(([slug, path]) => ({
        source: `/white-label/${slug}`,
        destination: path,
        permanent: true,
      })),
      ...Object.entries(pricingFlat).map(([slug, path]) => ({
        source: `/pricing/${slug}`,
        destination: path,
        permanent: true,
      })),
      ...Object.entries(hireFlat).map(([slug, path]) => ({
        source: `/hire/${slug}`,
        destination: path,
        permanent: true,
      })),
    ];
  },
};

export default nextConfig;
