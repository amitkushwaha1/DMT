export type PricingPageData = {
  slug: string;
  name: string;
  title: string;
  lead: string;
  intro: string;
  currency: string;
  tiers: {
    name: string;
    price: string;
    cadence: string;
    summary: string;
    includes: string[];
    featured?: boolean;
  }[];
  included: string[];
  faqs: { q: string; a: string }[];
  facts: { value: string; label: string }[];
};

export const channelPricing: PricingPageData[] = [
  {
    slug: "seo",
    name: "SEO pricing",
    title: "SEO plans built for visibility on Google and in AI answers.",
    lead: "Pick the plan that fits your growth goals. Every tier includes GEO and AEO strategy, an AI compatibility audit and a monthly AI visibility report.",
    intro:
      "Pricing is transparent and fixed. You are not paying for hours or a percentage of spend — you are paying for a defined number of keywords, backlinks, optimised pages and AI-visibility reporting, delivered by a senior team.",
    currency: "USD",
    tiers: [
      {
        name: "Basic",
        price: "$499",
        cadence: "per month",
        summary: "For small sites starting organic growth and AI visibility.",
        includes: [
          "30 keywords targeted",
          "40 backlinks / month",
          "Up to 10 pages optimised",
          "Google Business Profile & geotagging",
          "GEO + AEO strategy",
          "AI visibility report — 2 pages",
        ],
      },
      {
        name: "Silver",
        price: "$699",
        cadence: "per month",
        summary: "For growing businesses that need consistent content and authority.",
        includes: [
          "40 keywords targeted",
          "60 backlinks / month",
          "Up to 15 pages optimised",
          "Everything in Basic",
          "AI visibility report — 4 pages",
          "Monthly AI index monitoring",
        ],
      },
      {
        name: "Gold",
        price: "$999",
        cadence: "per month",
        summary: "Our most popular plan for competitive categories.",
        includes: [
          "50 keywords targeted",
          "100 backlinks / month",
          "Up to 25 pages optimised",
          "Everything in Silver",
          "AI visibility report — 6 pages",
          "AI prompt-targeted landing pages",
        ],
        featured: true,
      },
      {
        name: "Premium",
        price: "$1,799",
        cadence: "per month",
        summary: "For established brands and multi-service websites.",
        includes: [
          "100 keywords targeted",
          "200 backlinks / month",
          "Up to 40 pages optimised",
          "Everything in Gold",
          "AI visibility report — 8 pages",
          "Advanced NLP & entity structuring",
        ],
      },
    ],
    included: [
      "Initial SEO assessment",
      "Competitor landscape analysis",
      "Keyword discovery & mapping",
      "Schema markup validation & fixes",
      "Answer Engine Optimisation (AEO)",
      "Monthly AI ranking & visibility report",
    ],
    facts: [
      { value: "4", label: "Plan tiers" },
      { value: "$499", label: "Starting monthly fee" },
      { value: "Month-to-month", label: "After the first 90 days" },
    ],
    faqs: [
      {
        q: "Are backlinks really included in every plan?",
        a: "Yes. Each tier includes a set number of editorial backlinks per month, earned through outreach and content — never from paid link networks.",
      },
      {
        q: "What is the AI visibility report?",
        a: "A monthly report showing how often your brand appears in ChatGPT, Gemini, Perplexity, Claude and Google AI answers for your tracked prompts, plus the sources those models cited.",
      },
      {
        q: "Is there a setup fee?",
        a: "No setup fee on SEO plans. The first month includes the initial assessment, competitor analysis and keyword mapping.",
      },
      {
        q: "Can we upgrade or downgrade?",
        a: "Yes, from the second month. Changes take effect on the next billing cycle.",
      },
    ],
  },
  {
    slug: "ppc",
    name: "PPC pricing",
    title: "PPC management plans with no percentage-of-spend fees.",
    lead: "Transparent monthly management fees. Your ad budget goes entirely to the platforms — we never take a cut of media spend.",
    intro:
      "Each plan covers a defined ad budget and number of ad groups, with a one-off setup fee. Management includes campaign structure, optimisation, tracking and reporting.",
    currency: "USD",
    tiers: [
      {
        name: "Basic",
        price: "$299",
        cadence: "per month",
        summary: "For small accounts testing paid search.",
        includes: [
          "Setup fee — $200",
          "Ad budget up to $1,000/mo",
          "Up to 5 ad groups",
          "Essential keyword targeting",
          "Full campaign optimisation",
          "Performance reporting",
        ],
      },
      {
        name: "Silver",
        price: "$399",
        cadence: "per month",
        summary: "For businesses scaling beyond a single campaign.",
        includes: [
          "Setup fee — $350",
          "Ad budget up to $2,000/mo",
          "Up to 10 ad groups",
          "Enhanced audience targeting",
          "Full campaign optimisation",
          "Performance reporting",
        ],
      },
      {
        name: "Gold",
        price: "$599",
        cadence: "per month",
        summary: "Our most popular plan for lead-gen accounts.",
        includes: [
          "Setup fee — $500",
          "Ad budget up to $3,000/mo",
          "Up to 15 ad groups",
          "Advanced audience targeting",
          "Detailed analytics & insights",
          "Performance reporting",
        ],
        featured: true,
      },
      {
        name: "Premium",
        price: "$799",
        cadence: "per month",
        summary: "For multi-channel accounts with significant spend.",
        includes: [
          "Setup fee — $750",
          "Ad budget $4,000+/mo",
          "Up to 20 ad groups",
          "Full-scale multi-channel targeting",
          "Dedicated campaign manager",
          "Priority support",
        ],
      },
    ],
    included: [
      "Campaign and ad-group structure",
      "Keyword and placement hygiene",
      "Conversion tracking configuration",
      "Ad copy and asset testing",
      "Monthly performance reporting",
      "No markup on media spend",
    ],
    facts: [
      { value: "$299", label: "Starting monthly fee" },
      { value: "4", label: "Plan tiers" },
      { value: "0%", label: "Of ad spend charged" },
    ],
    faqs: [
      {
        q: "Is the ad budget included in the fee?",
        a: "No. The monthly fee is for management. Your ad budget is paid directly to Google, Bing, Meta or LinkedIn and stays in your accounts.",
      },
      {
        q: "What does the setup fee cover?",
        a: "Account audit, structure, conversion tracking, audience research and the first campaign build. It is charged once.",
      },
      {
        q: "Which platforms are supported?",
        a: "Google Ads, Microsoft Ads, LinkedIn, Meta, Amazon and local services ads, depending on the plan and your market.",
      },
      {
        q: "Can we bring our own creative?",
        a: "Yes. We can work with your assets or produce static, motion and UGC-style creative in-house.",
      },
    ],
  },
  {
    slug: "social-media",
    name: "Social media pricing",
    title: "Social media management plans that match your ambition.",
    lead: "Content production, publishing and community management priced by output — platforms, posts, stories and video per week.",
    intro:
      "Every plan includes copywriting, graphic design and performance reporting. Higher tiers add more platforms, more video and deeper community management.",
    currency: "USD",
    tiers: [
      {
        name: "Basic",
        price: "$899",
        cadence: "per month",
        summary: "Essential management for small businesses starting out.",
        includes: [
          "2 platforms",
          "4 posts / week",
          "3 stories / week",
          "1 video / week",
          "Captions & hashtags",
          "Monthly reporting",
        ],
      },
      {
        name: "Silver",
        price: "$1,299",
        cadence: "per month",
        summary: "More platforms and stronger content cadence.",
        includes: [
          "4 platforms",
          "5 posts / week",
          "3 custom stories / week",
          "2 videos / week",
          "Graphic design",
          "Monthly reporting",
        ],
      },
      {
        name: "Gold",
        price: "$1,599",
        cadence: "per month",
        summary: "Our most popular plan for brands growing fast.",
        includes: [
          "5 platforms",
          "8 posts / week (daily)",
          "4 custom stories / week",
          "4 videos / week",
          "Advanced community management",
          "Monthly reporting",
        ],
        featured: true,
      },
      {
        name: "Premium",
        price: "$2,499",
        cadence: "per month",
        summary: "White-glove social for maximum reach and engagement.",
        includes: [
          "All platforms",
          "12 posts / week",
          "6 custom stories / week",
          "6 videos / week",
          "Influencer collaboration",
          "Bi-weekly reporting + strategy review",
        ],
      },
    ],
    included: [
      "Copywriting for captions & hashtags",
      "Graphic design for static & carousel",
      "Profile optimisation",
      "Comment & DM engagement",
      "Content calendar",
      "Performance reporting",
    ],
    facts: [
      { value: "$899", label: "Starting monthly fee" },
      { value: "4", label: "Plan tiers" },
      { value: "All platforms", label: "On Premium" },
    ],
    faqs: [
      {
        q: "Is paid social included?",
        a: "Ad spend is not included. Campaign setup and management are available on higher tiers or as an add-on.",
      },
      {
        q: "Do you create the videos?",
        a: "We edit short-form video from footage you or your creators supply. Full production shoots are quoted separately.",
      },
      {
        q: "Who owns the content?",
        a: "You do. All assets, captions and source files are handed over and remain yours.",
      },
      {
        q: "How many platforms can you manage?",
        a: "Basic covers two; Premium covers all platforms where you have an active presence.",
      },
    ],
  },
  {
    slug: "web-development",
    name: "Web development pricing",
    title: "Web development plans built to convert.",
    lead: "Project-based pricing with no hidden fees. Every build includes custom design, mobile responsiveness, SEO setup, CMS, speed optimisation and a year of support.",
    intro:
      "Choose a package based on the number of pages and complexity. All projects include source-code ownership and one year of support after launch.",
    currency: "USD",
    tiers: [
      {
        name: "Landing Page",
        price: "$799",
        cadence: "one-time project fee",
        summary: "A focused page for a campaign or a single offer.",
        includes: [
          "1–3 pages",
          "1–2 week timeline",
          "Custom design",
          "Mobile responsive",
          "SEO setup",
          "CMS integration",
        ],
      },
      {
        name: "Business Site",
        price: "$2,499",
        cadence: "one-time project fee",
        summary: "A complete marketing site for a growing business.",
        includes: [
          "5–10 pages",
          "3–5 week timeline",
          "Custom design & animations",
          "SEO setup & CMS",
          "Speed optimisation",
          "1 year support",
        ],
      },
      {
        name: "E-Commerce",
        price: "$4,999",
        cadence: "one-time project fee",
        summary: "A store built for catalogue growth and conversion.",
        includes: [
          "Unlimited pages",
          "6–8 week timeline",
          "E-commerce integration",
          "Custom animations",
          "Speed optimisation",
          "1 year support",
        ],
        featured: true,
      },
      {
        name: "Custom App",
        price: "$9,999",
        cadence: "one-time project fee",
        summary: "Web applications and complex integrations.",
        includes: [
          "Custom page count",
          "10–16 week timeline",
          "Custom design & build",
          "CMS & API integrations",
          "Performance budget",
          "1 year support",
        ],
      },
    ],
    included: [
      "Custom design (no templates)",
      "Mobile-responsive build",
      "On-page SEO setup",
      "CMS integration",
      "Speed optimisation",
      "Source-code ownership",
    ],
    facts: [
      { value: "$799", label: "Starting project fee" },
      { value: "1–2 wks", label: "Fastest delivery" },
      { value: "1 year", label: "Support included" },
    ],
    faqs: [
      {
        q: "How long does a project take?",
        a: "Landing pages take 1–2 weeks, business sites 3–5 weeks, and e-commerce or custom apps 6–16 weeks depending on scope.",
      },
      {
        q: "Do you provide hosting?",
        a: "We set hosting up in your account, so you own it. Typical costs are $20–$200 per month depending on traffic.",
      },
      {
        q: "Will the site be mobile-friendly?",
        a: "Every build is responsive and tested on real devices, with Core Web Vitals budgets agreed before development.",
      },
      {
        q: "What happens after launch?",
        a: "You get one year of support as standard, covering bug fixes and minor updates. Care plans are available after that.",
      },
    ],
  },
  {
    slug: "mobile-app",
    name: "Mobile app pricing",
    title: "App development plans users love.",
    lead: "Native iOS, Android and cross-platform development with milestone-based pricing. You own 100% of the source code.",
    intro:
      "Fixed-price packages with milestone payments. Each plan includes UI/UX design, push notifications, API integration, an admin dashboard and app store submission.",
    currency: "USD",
    tiers: [
      {
        name: "MVP App",
        price: "$4,999",
        cadence: "one-time project fee",
        summary: "Validate the idea with a focused first release.",
        includes: [
          "iOS or Android",
          "8–10 week timeline",
          "Cross-platform build",
          "Push notifications",
          "Basic API integration",
          "6 months support",
        ],
      },
      {
        name: "Standard App",
        price: "$9,999",
        cadence: "one-time project fee",
        summary: "A production app for both stores.",
        includes: [
          "iOS + Android",
          "12–16 week timeline",
          "Native or cross-platform",
          "Advanced API integration",
          "Admin dashboard",
          "6 months support",
        ],
      },
      {
        name: "Full-Featured",
        price: "$19,999",
        cadence: "one-time project fee",
        summary: "Our most popular plan for funded products.",
        includes: [
          "iOS + Android",
          "16–24 week timeline",
          "Custom API integration",
          "Push + admin dashboard",
          "App store submission",
          "6 months support",
        ],
        featured: true,
      },
      {
        name: "Enterprise",
        price: "Custom",
        cadence: "custom scope",
        summary: "Complex platforms, integrations and SLAs.",
        includes: [
          "Custom platforms",
          "Custom timeline",
          "Enterprise integrations",
          "Dedicated team",
          "SLA support",
          "Custom quote",
        ],
      },
    ],
    included: [
      "UI/UX design",
      "Native or cross-platform build",
      "Push notifications",
      "API integration",
      "Admin dashboard",
      "Source-code ownership",
    ],
    facts: [
      { value: "$4,999", label: "Starting project fee" },
      { value: "8–10 wks", label: "MVP timeline" },
      { value: "6 months", label: "Support included" },
    ],
    faqs: [
      {
        q: "How long does app development take?",
        a: "MVP apps typically take 8–12 weeks, standard apps 12–16 weeks, and full-featured apps 16–24 weeks.",
      },
      {
        q: "Do you handle App Store submission?",
        a: "Yes. We prepare the listings, assets and compliance requirements, and submit to both stores.",
      },
      {
        q: "What is your development process?",
        a: "Discovery and scope, clickable prototype, two-week build increments you can test on a device, then release and support.",
      },
      {
        q: "Do I own the source code?",
        a: "Yes — 100% ownership, handed over at launch along with documentation and store accounts.",
      },
    ],
  },
];

export const channelPricingBySlug = Object.fromEntries(
  channelPricing.map((p) => [p.slug, p])
) as Record<string, PricingPageData>;
