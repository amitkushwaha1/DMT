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
    title: "Digital Marketing Services",
    description:
      "Full-service digital marketing from Digimark Technologies: SEO, PPC, social media, content and web development delivered as one integrated growth programme.",
  },
  "social-media-marketing": {
    title: "Social Media Marketing",
    description:
      "Social media marketing from Digimark Technologies: organic social strategy, content production, community management and creator partnerships.",
  },
  "web-design-development": {
    title: "Website Development",
    description:
      "Website design and development from Digimark Technologies: fast, accessible, SEO-ready Next.js websites built to turn visitors into enquiries.",
  },
  "ppc-services": {
    title: "PPC & Google Ads Management",
    description:
      "PPC and Google Ads management from Digimark Technologies: Google, Meta and LinkedIn campaigns built and measured on qualified pipeline.",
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
