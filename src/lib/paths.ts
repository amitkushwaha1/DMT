/**
 * Flat, Wildrank-style URL structure.
 * Internal routes stay nested; these are the public paths (mapped in next.config.ts).
 */

export const serviceFlat: Record<string, string> = {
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

export const whiteLabelFlat: Record<string, string> = {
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

export const pricingFlat: Record<string, string> = {
  seo: "/seo-pricing",
  ppc: "/ppc-pricing",
  "social-media": "/social-media-pricing",
  "web-development": "/web-development-pricing",
  "mobile-app": "/mobile-app-pricing",
};

export const hireFlat: Record<string, string> = {
  "seo-expert": "/hire-seo-expert",
  "ppc-expert": "/hire-ppc-expert",
};

export function servicePath(slug: string): string {
  return serviceFlat[slug] ?? `/services/${slug}`;
}

export function whiteLabelPath(slug: string): string {
  return whiteLabelFlat[slug] ?? `/white-label/${slug}`;
}

export function pricingPath(slug: string): string {
  return pricingFlat[slug] ?? `/pricing/${slug}`;
}

export function locationPath(slug: string): string {
  return `/${slug}-digital-marketing-agency/`;
}

export function hirePath(slug: string): string {
  return hireFlat[slug] ?? `/hire/${slug}`;
}

export function citySeoPath(citySlug: string): string {
  return `/${citySlug}-seo-company`;
}
