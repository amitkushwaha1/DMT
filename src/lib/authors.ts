export type Author = {
  slug: string;
  name: string;
  role: string;
  credentials: string;
  bio: string;
  expertise: string[];
  since: string;
};

export const authors: Record<string, Author> = {
  "aarav-mehta": {
    slug: "aarav-mehta",
    name: "Aarav Mehta",
    role: "Founder & Strategy",
    credentials: "14 years in search · GA4 certified · Google Ads certified",
    bio: "Aarav founded Digimark in 2014 after a decade leading technical SEO for ecommerce teams. He writes about search governance, migrations and how commercial strategy should shape a roadmap.",
    expertise: ["Enterprise SEO", "Search governance", "Migrations"],
    since: "2014",
  },
  "priya-raghavan": {
    slug: "priya-raghavan",
    name: "Priya Raghavan",
    role: "Head of Search",
    credentials: "11 years in technical SEO · Semrush & Screaming Frog certified",
    bio: "Priya leads technical delivery across ecommerce and SaaS accounts. She specialises in crawl architecture, faceted navigation and making large catalogues legible to search engines.",
    expertise: ["Technical SEO", "Ecommerce", "Information architecture"],
    since: "2016",
  },
  "daniel-okafor": {
    slug: "daniel-okafor",
    name: "Daniel Okafor",
    role: "Head of AI & Data",
    credentials: "8 years in analytics · GA4 & BigQuery practitioner",
    bio: "Daniel runs our AI visibility research and measurement stack. He built the prompt-tracking method behind our GEO reporting and writes about entity modelling and citation behaviour.",
    expertise: ["GEO", "Entity modelling", "Analytics"],
    since: "2021",
  },
  "sana-qureshi": {
    slug: "sana-qureshi",
    name: "Sana Qureshi",
    role: "Head of Content",
    credentials: "10 years in editorial · B2B technology specialist",
    bio: "Sana edits every substantial page we publish. She has built editorial teams for fintech and SaaS brands and writes about evidence-led content and review standards.",
    expertise: ["Editorial standards", "B2B content", "Subject review"],
    since: "2018",
  },
};

export const CONTENT_UPDATED = "12 November 2026";
export const CONTENT_UPDATED_ISO = "2026-11-12";
