import { servicePath, whiteLabelPath } from "@/lib/paths";

export type MegaLink = { label: string; href: string };

export type MegaCategory = {
  name: string;
  icon: "target" | "search" | "sparkles" | "code" | "chart" | "building" | "users" | "book" | "star" | "compass" | "pen" | "bolt";
  links: MegaLink[];
  accent?: "blue" | "violet" | "teal" | "cyan" | "amber";
};

export type MegaSection = {
  categories: MegaCategory[];
  promo: {
    tag: string;
    icon: "target" | "search" | "sparkles" | "code" | "chart" | "building" | "users" | "book" | "star" | "compass" | "pen" | "bolt";
    accent: "blue" | "violet" | "teal" | "cyan" | "amber";
    title: string;
    body: string;
    facts: string[];
    cta: { label: string; href: string };
  };
};

export const megaSections: Record<string, MegaSection> = {
  services: {
    categories: [
      {
        name: "Digital Marketing",
        icon: "target",
        links: [
          { label: "Digital Marketing", href: servicePath("digital-marketing") },
          { label: "Social Media Marketing", href: servicePath("social-media-marketing") },
          { label: "Content Marketing", href: servicePath("content-marketing") },
          { label: "Email Marketing", href: servicePath("email-marketing") },
        ],
      },
      {
        name: "SEO Services",
        icon: "search",
        links: [
          { label: "SEO Services", href: servicePath("seo-services") },
          { label: "Local SEO", href: servicePath("local-seo") },
          { label: "Ecommerce SEO", href: servicePath("ecommerce-seo") },
          { label: "Enterprise SEO", href: servicePath("enterprise-seo") },
          { label: "Link Building", href: servicePath("link-building") },
        ],
      },
      {
        name: "AI Search Optimization",
        icon: "sparkles",
      accent: "blue",
        links: [
          { label: "AI SEO", href: servicePath("ai-search-optimisation") },
          { label: "AEO Services", href: servicePath("ai-search-optimisation") },
          { label: "GEO Services", href: servicePath("ai-search-optimisation") },
        ],
      },
      {
        name: "Web & Development",
        icon: "code",
        links: [
          { label: "Website Development", href: servicePath("web-design-development") },
          { label: "Ecommerce Development", href: servicePath("web-design-development") },
          { label: "UI/UX Design", href: servicePath("web-design-development") },
        ],
      },
      {
        name: "Performance Marketing",
        icon: "chart",
        links: [
          { label: "Google Ads", href: servicePath("ppc-services") },
          { label: "Conversion Rate Optimization", href: servicePath("conversion-optimisation") },
        ],
      },
    ],
    promo: {
      tag: "Full programme",
      icon: "sparkles",
      accent: "blue",
      title: "Search, AI and paid media under one strategy",
      body: "One senior team, one roadmap, one report - measured on pipeline rather than clicks.",
      facts: ["15 connected services", "One senior pod"],
      cta: { label: "Explore Our Services", href: "/services" },
    },
  },

  company: {
    categories: [
      {
        name: "Company",
        icon: "building",
      accent: "violet",
        links: [
          { label: "About Us", href: "/about-us" },
          { label: "Careers", href: "/careers" },
          { label: "Contact", href: "/contact" },
          { label: "Blog", href: "/blog" },
          { label: "Content Status", href: "/content-status" },
        ],
      },
    ],
    promo: {
      tag: "Since day one",
      icon: "building",
      accent: "violet",
      title: "An independent practice, built on evidence",
      body: "We publish how we work, what we charge and where our limits are - before you ask.",
      facts: ["Independent, not a network", "Remote-first delivery"],
      cta: { label: "About Digimark", href: "/about-us" },
    },
  },

  "white-label": {
    categories: [
      {
        name: "Resell our services",
        icon: "users",
      accent: "teal",
        links: [
          { label: "White Label SEO", href: whiteLabelPath("seo") },
          { label: "White Label PPC", href: whiteLabelPath("ppc") },
          { label: "White Label Social Media", href: whiteLabelPath("social-media") },
          { label: "White Label Digital Marketing", href: whiteLabelPath("digital-marketing") },
        ],
      },
      {
        name: "Content & links",
        icon: "pen",
        links: [
          { label: "White Label Link Building", href: whiteLabelPath("link-building") },
          { label: "White Label Guest Posts", href: whiteLabelPath("guest-posts") },
        ],
      },
      {
        name: "Build & support",
        icon: "code",
        links: [
          { label: "White Label Web Development", href: whiteLabelPath("web-development") },
          { label: "White Label AI Services", href: whiteLabelPath("ai-services") },
          { label: "White Label Virtual Assistant", href: whiteLabelPath("virtual-assistant") },
        ],
      },
    ],
    promo: {
      tag: "Partner programme",
      icon: "users",
      accent: "teal",
      title: "Deliver under your brand, with our team behind it",
      body: "White-label delivery, your logo on the report, and a senior pod that never contacts your client directly.",
      facts: ["Your brand on every report", "NDA by default"],
      cta: { label: "See the programme", href: "/white-label" },
    },
  },

  technology: {
    categories: [
      {
        name: "AI search & visibility",
        icon: "sparkles",
      accent: "blue",
        links: [
          { label: "GEO & AEO Services", href: "/geo-aeo-services" },
          { label: "AI Marketing", href: "/ai-marketing" },
          { label: "Signal AI System", href: "/signal-ai-system" },
        ],
      },
      {
        name: "Automation",
        icon: "bolt",
      accent: "cyan",
        links: [
          { label: "AI Receptionist", href: "/ai-receptionist" },
          { label: "Analytics & GA4", href: "/analytics-services" },
        ],
      },
      {
        name: "Build & tools",
        icon: "code",
        links: [
          { label: "Web Development", href: "/web-development-services" },
          { label: "Free Schema Generator", href: "/tools/schema-generator" },
          { label: "AI Visibility Audit", href: "/ai-audit" },
        ],
      },
    ],
    promo: {
      tag: "AI-first",
      icon: "bolt",
      accent: "cyan",
      title: "Be the source AI answers cite",
      body: "Entity work, answer-ready content and crawler access - tracked across six engines every month.",
      facts: ["6 engines tracked", "Monthly re-testing"],
      cta: { label: "Explore AI services", href: "/geo-aeo-services" },
    },
  },

  work: {
    categories: [
      {
        name: "Our work",
        icon: "star",
      accent: "amber",
        links: [
          { label: "Case Studies", href: "/case-studies" },
          { label: "Locations", href: "/locations" },
          { label: "Service Areas", href: "/areas" },
          { label: "Industries", href: "/industries" },
        ],
      },
    ],
    promo: {
      tag: "How we measure",
      icon: "star",
      accent: "amber",
      title: "Work described by method, not adjectives",
      body: "Every engagement is documented by what we changed, what moved and what we would do differently.",
      facts: ["Baselines before claims", "Documented reviews"],
      cta: { label: "See how we work", href: "/case-studies" },
    },
  },
};

export const megaTrust = [
  { value: "12+", label: "Markets served" },
  { value: "1,100+", label: "Projects delivered" },
  { value: "7X", label: "Revenue growth" },
  { value: "8", label: "Industry playbooks" },
];
