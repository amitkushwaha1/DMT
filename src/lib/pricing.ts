export type Plan = {
  name: string;
  price: string;
  cadence: string;
  summary: string;
  best: string;
  includes: string[];
  featured?: boolean;
};

export const plans: Plan[] = [
  {
    name: "Foundation",
    price: "$2,500",
    cadence: "per month",
    summary:
      "One channel, run properly. For teams that need technical health and a publishing rhythm before they scale.",
    best: "Brands under $5m revenue",
    includes: [
      "Technical SEO monitoring & fixes",
      "2 substantial content pieces / month",
      "4 editorial link placements / quarter",
      "Monthly dashboard + written review",
      "Named strategist, shared workspace",
    ],
  },
  {
    name: "Growth",
    price: "$6,500",
    cadence: "per month",
    summary:
      "Search and AI visibility together, with content, digital PR and conversion work on one roadmap.",
    best: "Scale-ups and mid-market",
    featured: true,
    includes: [
      "Everything in Foundation",
      "AI visibility tracking across 6 engines",
      "6 content pieces / month",
      "Digital PR & citation building",
      "CRO test cycle every 4 weeks",
      "Quarterly strategy workshop",
    ],
  },
  {
    name: "Enterprise",
    price: "Custom",
    cadence: "from $12,000 / month",
    summary:
      "Multi-market, multi-brand programmes with governance, migration support and exec reporting.",
    best: "Enterprise & agency partners",
    includes: [
      "Everything in Growth",
      "Multi-market architecture & hreflang",
      "Release QA and migration support",
      "Dedicated pod (4 specialists)",
      "Executive reporting & board pack",
      "SLA-backed response times",
    ],
  },
];

export const addOns = [
  {
    name: "AI visibility audit",
    price: "$499",
    note: "12-page report + raw prompt log. Credited if you engage.",
  },
  {
    name: "Technical SEO sprint",
    price: "from $6,000",
    note: "4–6 week audit and fix programme with developer tickets.",
  },
  {
    name: "Website design & build",
    price: "from $12,000",
    note: "Next.js marketing site, CMS, analytics and migration.",
  },
  {
    name: "White label pod",
    price: "from $1,800 / mo",
    note: "Delivered under your brand, 48-hour brief turnaround.",
  },
];

export const pricingFaqs = [
  {
    q: "Why flat fees instead of percentage of spend?",
    a: "Percentage models reward agencies for spending more. A flat fee with a defined scope keeps the incentive on outcomes, and makes your costs predictable quarter to quarter.",
  },
  {
    q: "Is there a minimum term?",
    a: "Retainers start with a 90-day term so there is enough runway to show results, then continue month to month with 30 days' notice. Project work is fixed-scope and fixed-price.",
  },
  {
    q: "What is not included?",
    a: "Ad spend, third-party licences and large content production budgets are billed at cost with no markup. Anything outside scope is quoted and approved before work starts.",
  },
  {
    q: "Can we start with a project?",
    a: "Yes. Audits, technical sprints, AI visibility reviews and website builds are all available as standalone projects, and the fee is credited if you move to a retainer within 60 days.",
  },
  {
    q: "Do you offer startup pricing?",
    a: "We keep two discounted seats per quarter for pre-Series A teams. They are genuinely limited, and we will tell you honestly if the timing is wrong.",
  },
];
