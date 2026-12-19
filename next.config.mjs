/** @type {import('next').NextConfig} */

const serviceFlat = {
  "seo-services": "/search-engine-optimization-services",
  "ai-search-optimisation": "/geo-aeo-services",
  "local-seo": "/local-seo-services",
  "ecommerce-seo": "/ecommerce-seo-services",
  "enterprise-seo": "/enterprise-seo-services",
  "ppc-services": "/ppc-services",
  "social-media-marketing": "/social-media-marketing-services",
  "content-marketing": "/content-marketing-services",
  "link-building": "/link-building-services",
  "conversion-optimisation": "/conversion-optimization-services",
  "web-design-development": "/web-development-services",
  "analytics-and-ga4": "/analytics-services",
  "email-marketing": "/email-marketing-services",
  "mobile-marketing": "/mobile-marketing-services",
  "digital-marketing": "/digital-marketing-services",
};

const whiteLabelFlat = {
  seo: "/white-label-seo-services",
  ppc: "/white-label-ppc-services",
  "social-media": "/white-label-social-media",
  "digital-marketing": "/white-label-digital-marketing",
  "link-building": "/white-label-link-building",
  "guest-posts": "/white-label-guest-post-services",
  "web-development": "/white-label-website-development",
  "virtual-assistant": "/white-label-virtual-assistant",
  "ai-services": "/white-label-ai-services",
};

const pricingFlat = {
  seo: "/seo-pricing",
  ppc: "/ppc-pricing",
  "social-media": "/social-media-pricing",
  "web-development": "/web-development-pricing",
  "mobile-app": "/mobile-app-pricing",
};

const hireFlat = {
  "seo-expert": "/hire-seo-expert",
  "ppc-expert": "/hire-ppc-expert",
};

const citySlugs = [
  "austin",
  "boston",
  "charlotte",
  "chicago",
  "columbus",
  "dallas",
  "denver",
  "houston",
  "indianapolis",
  "jacksonville",
  "los-angeles",
  "miami",
  "new-york",
  "philadelphia",
  "phoenix",
  "san-antonio",
  "san-diego",
  "san-francisco",
  "seattle",
  "toronto",
];

const serviceRewrites = Object.entries(serviceFlat)
  .filter(([slug]) => slug !== "ai-search-optimisation")
  .map(([slug, path]) => ({ source: path, destination: `/services/${slug}` }));

const whiteLabelRewrites = Object.entries(whiteLabelFlat).map(([slug, path]) => ({
  source: path,
  destination: `/white-label/${slug}`,
}));

const hireRewrites = Object.entries(hireFlat).map(([slug, path]) => ({
  source: path,
  destination: `/hire/${slug}`,
}));

const pricingRewrites = Object.entries(pricingFlat).map(([slug, path]) => ({
  source: path,
  destination: `/pricing/${slug}`,
}));

const cityRedirects = citySlugs.map((slug) => ({
  source: `/${slug}-seo-company`,
  destination: `/${slug}-digital-marketing-agency`,
  permanent: true,
}));

const cityRewrites = citySlugs.map((slug) => ({
  source: `/${slug}-digital-marketing-agency`,
  destination: `/locations/${slug}`,
}));

/** @type {import('next').NextConfig} */
const nextConfig = {
  trailingSlash: true,
  poweredByHeader: false,
  cacheComponents: true,
  partialPrefetching: true,

  images: {
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 2678400,
    deviceSizes: [640, 828, 1080, 1920],
    imageSizes: [64, 128, 256, 384],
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
    const redirects = [
      { source: "/about", destination: "/about-us", permanent: true },
      { source: "/awards", destination: "/about-us", permanent: true },
      { source: "/news", destination: "/blog", permanent: true },
      { source: "/faq", destination: "/contact", permanent: true },
      { source: "/faq/:slug", destination: "/contact", permanent: true },
      { source: "/editorial-policy", destination: "/content-status", permanent: true },
      { source: "/areas", destination: "/locations", permanent: true },
      { source: "/case-studies", destination: "/about-us", permanent: true },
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

    return [
      { source: "/llm.txt", destination: "/llms.txt", permanent: true },
      ...redirects.map((rule) => ({
        ...rule,
        destination: rule.destination.endsWith("/") ? rule.destination : `${rule.destination}/`,
      })),
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          {
            key: "Link",
            value:
              '</llms.txt>; rel="llms"; type="text/plain", </api/markdown>; rel="alternate"; type="text/markdown"',
          },
          {
            key: "Strict-Transport-Security",
            value: "max-age=31536000; includeSubDomains",
          },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=(), payment=()",
          },
          { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
        ],
      },
    ];
  },
};

export default nextConfig;
