const deploymentUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : undefined) ??
  (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : undefined) ??
  "https://www.digimarktechnologies.com";

const postalAddress = {
  line1: "30 N Gould St",
  city: "Sheridan",
  region: "WY",
  postalCode: "82801",
  country: "US",
};

export const site = {
  name: "Digimark Technologies",
  legalName: "Digimark Technologies",
  shortName: "Digimark",
  tagline: "Search-first growth for the AI era",
  description:
    "Digimark is a digital marketing agency in the USA delivering SEO, PPC, web design and AI search visibility (GEO & AEO) for brands that need qualified pipeline.",
  url: deploymentUrl,

  // Contact details supplied by the business.
  email: "info@digimarktechnologies.com",
  phoneIN: "+91 9220235718",
  phoneUS: "+1 (202) 101 2930",
  phoneUK: "",
  whatsapp: "",
  address: postalAddress,
  addressLine: `${postalAddress.line1}, ${postalAddress.city}, ${postalAddress.region} ${postalAddress.postalCode}`,
  mapsUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${postalAddress.line1}, ${postalAddress.city}, ${postalAddress.region} ${postalAddress.postalCode}`,
  )}`,
  hours: "",
  founded: 0,

  /**
   * Public profiles for the same entity (LinkedIn, Instagram, Clutch, Google
   * Business Profile, etc). Only add URLs that actually resolve.
   */
  profiles: [] as string[],
};

export const nav = [
  { label: "Services", href: "/services", mega: true },
  { label: "Industries", href: "/industries" },
  { label: "Locations", href: "/locations" },
  { label: "Pricing", href: "/pricing" },
  { label: "About", href: "/about-us" },
  { label: "Insights", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

/**
 * Public proof is intentionally empty. Add verified values only.
 * Each item must be backed by a source the business can show on request.
 */
export const stats: { value: number; suffix: string; label: string }[] = [];
export const clients: string[] = [];
export const testimonials: {
  quote: string;
  name: string;
  role: string;
  company: string;
  tag: string;
  metric: string;
}[] = [];
export const certifications: { label: string; note: string; image?: string }[] = [];
export const awards: { year: string; title: string; org: string }[] = [];
export const news: { date: string; tag: string; title: string; summary: string; source: string }[] = [];
export const leadership: {
  name: string;
  role: string;
  initials: string;
  focus: string;
  since: string;
}[] = [];

/** Role-based delivery model — not named people. */
export const pods = [
  {
    role: "Growth strategist",
    detail:
      "Owns the commercial target, the roadmap and the monthly review. One accountable person, not a rotating account manager.",
    icon: "compass" as const,
  },
  {
    role: "SEO & GEO lead",
    detail:
      "Technical audits, information architecture, entity work and AI-answer tracking across your priority prompts.",
    icon: "search" as const,
  },
  {
    role: "Content editor",
    detail:
      "Briefs, interviews and edits. Every page is written by a specialist and reviewed by an editor before it ships.",
    icon: "pen" as const,
  },
  {
    role: "Web engineer",
    detail:
      "Core Web Vitals, structured data, CMS templates and analytics — the plumbing that makes the strategy stick.",
    icon: "code" as const,
  },
];

export const values = [
  {
    title: "Evidence over opinion",
    body: "Every recommendation traces back to a query, a crawl, a competitor gap or a revenue number. If we cannot source it, we do not ship it.",
  },
  {
    title: "Fewer, better pages",
    body: "We would rather publish twelve pages that earn links and answer intent than two hundred that cannibalise each other.",
  },
  {
    title: "Revenue is the metric",
    body: "Traffic is a leading indicator, not the outcome. Dashboards report pipeline, revenue and cost per acquisition next to rankings.",
  },
  {
    title: "No black boxes",
    body: "Shared workspace, live dashboards, named owners. You can see what we did, why we did it and what it changed.",
  },
];

export const timeline: { year: string; title: string; body: string }[] = [];
