/**
 * Search snippet overrides for priority service pages. Longer, benefit-led
 * descriptions than the short card copy used on the homepage grid.
 */
export const serviceSeo: Record<string, { title: string; description: string }> = {
  "seo-services": {
    title: "SEO Services",
    description:
      "SEO services from Digimark Technologies: technical audits, keyword and intent mapping, content and editorial links that grow qualified organic pipeline.",
  },
  "digital-marketing": {
    title: "Digital Marketing Agency",
    description:
      "Digimark Technologies is a full-service digital marketing agency: SEO, PPC, social media, content, AI marketing and web development under one senior team.",
  },
  "social-media-marketing": {
    title: "Social Media Marketing Services",
    description:
      "Social media marketing services from Digimark Technologies: organic strategy, content production, community management and creator partnerships.",
  },
  "web-design-development": {
    title: "Web Development Services",
    description:
      "Web development services from Digimark Technologies: fast, accessible, SEO-ready websites designed and built to turn visitors into enquiries.",
  },
  "ppc-services": {
    title: "PPC Advertising Services",
    description:
      "PPC advertising and Google Ads management from Digimark Technologies: Google, Meta and LinkedIn campaigns built and measured on qualified pipeline.",
  },
  "mobile-marketing": {
    title: "Mobile Marketing Services",
    description:
      "Mobile marketing services from Digimark Technologies: app store visibility, push notifications and SMS programmes that earn attention and drive retention.",
  },
  "ai-search-optimisation": {
    title: "AI Search Visibility (GEO & AEO)",
    description:
      "GEO and AEO services from Digimark Technologies: get cited in ChatGPT, Gemini, Perplexity and Google AI Overviews with entity work and answer-ready content.",
  },
  "local-seo": {
    title: "Local SEO Services",
    description:
      "Local SEO services from Digimark Technologies: Google Business Profile, location pages and local search signals that earn map-pack visibility.",
  },
};

export function serviceSnippet(slug: string, name: string, short: string) {
  const seo = serviceSeo[slug];
  if (seo) return seo;
  return {
    title: name,
    description:
      short.length < 120 ? `${short} Delivered by Digimark Technologies.` : short,
  };
}
