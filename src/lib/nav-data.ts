/**
 * Compact navigation data.
 *
 * The header is a client component, so anything it imports ships to the
 * browser. Keep this file to labels and slugs only — importing the full
 * service catalogue here pulled ~70 KB of page copy into the global bundle.
 */
export type NavItem = { slug: string; label: string };

export const navServices: NavItem[] = [
  { slug: "seo-services", label: "SEO services" },
  { slug: "ai-search-optimisation", label: "AI search & GEO" },
  { slug: "local-seo", label: "Local SEO" },
  { slug: "ppc-services", label: "Paid media & PPC" },
  { slug: "social-media-marketing", label: "Social media" },
  { slug: "content-marketing", label: "Content & editorial" },
  { slug: "link-building", label: "Digital PR & links" },
  { slug: "web-design-development", label: "Web design & engineering" },
  { slug: "ecommerce-seo", label: "Ecommerce SEO" },
  { slug: "enterprise-seo", label: "Enterprise SEO" },
  { slug: "conversion-optimisation", label: "Conversion optimisation" },
  { slug: "analytics-and-ga4", label: "Analytics & GA4" },
  { slug: "email-marketing", label: "Email marketing" },
  { slug: "mobile-marketing", label: "Mobile marketing" },
  { slug: "digital-marketing", label: "Digital marketing" },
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
