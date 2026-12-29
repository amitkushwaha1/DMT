/**
 * Compact navigation data.
 *
 * The header is a client component, so anything it imports ships to the
 * browser. Keep this file to labels and slugs only — importing the full
 * service catalogue here pulled ~70 KB of page copy into the global bundle.
 */
export type NavItem = { slug: string; label: string };

export const navServices: NavItem[] = [
  { slug: "seo-services", label: "SEO Services" },
  { slug: "ai-search-optimisation", label: "AI Search & GEO" },
  { slug: "ppc-services", label: "PPC Advertising" },
  { slug: "social-media-marketing", label: "Social Media Marketing" },
  { slug: "web-design-development", label: "Web Development" },
  { slug: "mobile-marketing", label: "Mobile Marketing Services" },
  { slug: "digital-marketing", label: "Digital Marketing Agency" },
  { slug: "local-seo", label: "Local SEO" },
  { slug: "content-marketing", label: "Content & Editorial" },
  { slug: "link-building", label: "Digital PR & Links" },
  { slug: "ecommerce-seo", label: "Ecommerce SEO" },
  { slug: "enterprise-seo", label: "Enterprise SEO" },
  { slug: "conversion-optimisation", label: "Conversion Optimisation" },
  { slug: "analytics-and-ga4", label: "Analytics & GA4" },
  { slug: "email-marketing", label: "Email Marketing" },
];

export const navWhiteLabel: NavItem[] = [
  { slug: "seo", label: "White label SEO" },
  { slug: "ppc", label: "White label PPC" },
  { slug: "social-media", label: "White label social" },
  { slug: "digital-marketing", label: "White label digital marketing" },
  { slug: "link-building", label: "White label link building" },
  { slug: "guest-posts", label: "White label guest posts" },
  { slug: "web-development", label: "White label web development" },
  { slug: "virtual-assistant", label: "White label virtual assistant" },
  { slug: "ai-services", label: "White label AI services" },
];
