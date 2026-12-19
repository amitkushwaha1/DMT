export type PlanCard = {
  name: string;
  price: string;
  cadence?: string;
  note?: string;
  summary?: string;
  features: { label: string; value?: string }[];
  featured?: boolean;
  cta: string;
};

export type CompareRow = { label: string; values?: string[] };

export type CompareGroup = { title: string; rows: CompareRow[] };

export type PlanPage = {
  slug: string;
  metaTitle: string;
  metaDescription: string;
  heroTitle: string;
  heroLead: string;
  highlights?: string[];
  plansHeading: string;
  plansIntro: string;
  plans: PlanCard[];
  comparison?: {
    title: string;
    lead?: string;
    planNames: string[];
    groups: CompareGroup[];
    note?: string;
  };
  enterprise: { title: string; body: string; cta: string };
  faqs?: { q: string; a?: string }[];
};

export const planPages: Record<string, PlanPage> = {
  seo: {
    slug: "seo",
    metaTitle: "SEO Pricing",
    metaDescription:
      "Transparent SEO pricing with keyword targets, backlinks, optimised pages, GEO and AEO strategy, AI compatibility audits and AI visibility reporting.",
    heroTitle: "SEO Pricing",
    heroLead:
      "Pick the plan that fits your growth goals and let's start ranking.",
    plansHeading: "Our SEO Plans",
    plansIntro: "Pick the plan that fits your growth goals and let's start ranking.",
    plans: [
      {
        name: "Basic",
        price: "$499",
        cadence: "/month",
        features: [
          { label: "Keywords Targeted", value: "30" },
          { label: "Backlinks / Month", value: "40" },
          { label: "Pages Optimized", value: "Up to 10" },
          { label: "Google Business Profile" },
          { label: "Geotagging" },
          { label: "G.E.O Strategy" },
          { label: "A.E.O Strategy" },
          { label: "AI Compatibility Audit" },
          { label: "AI Visibility Report", value: "2 pages" },
        ],
        cta: "Start Today",
      },
      {
        name: "Silver",
        price: "$699",
        cadence: "/month",
        features: [
          { label: "Keywords Targeted", value: "40" },
          { label: "Backlinks / Month", value: "60" },
          { label: "Pages Optimized", value: "Up to 15" },
          { label: "Google Business Profile" },
          { label: "Geotagging" },
          { label: "G.E.O Strategy" },
          { label: "A.E.O Strategy" },
          { label: "AI Compatibility Audit" },
          { label: "AI Visibility Report", value: "4 pages" },
        ],
        cta: "Start Today",
      },
      {
        name: "Gold",
        price: "$999",
        cadence: "/month",
        featured: true,
        features: [
          { label: "Keywords Targeted", value: "50" },
          { label: "Backlinks / Month", value: "100" },
          { label: "Pages Optimized", value: "Up to 25" },
          { label: "Google Business Profile" },
          { label: "Geotagging" },
          { label: "G.E.O Strategy" },
          { label: "A.E.O Strategy" },
          { label: "AI Compatibility Audit" },
          { label: "AI Visibility Report", value: "6 pages" },
        ],
        cta: "Start Today",
      },
      {
        name: "Premium",
        price: "$1,799",
        cadence: "/month",
        features: [
          { label: "Keywords Targeted", value: "100" },
          { label: "Backlinks / Month", value: "200" },
          { label: "Pages Optimized", value: "Up to 40" },
          { label: "Google Business Profile" },
          { label: "Geotagging" },
          { label: "G.E.O Strategy" },
          { label: "A.E.O Strategy" },
          { label: "AI Compatibility Audit" },
          { label: "AI Visibility Report", value: "8 pages" },
        ],
        cta: "Start Today",
      },
    ],
    comparison: {
      title: "Detailed plan comparison",
      lead: "Every category below is part of the programme. Exact allocations per plan are confirmed in your proposal.",
      planNames: ["Basic", "Silver", "Gold", "Premium"],
      note: "Only values supplied by Digimark are shown. Blank cells are confirmed in the proposal rather than assumed.",
      groups: [
        {
          title: "Initial SEO Assessment",
          rows: [
            { label: "Pre-Launch Website Review" },
            { label: "Competitor Landscape Analysis" },
            { label: "Keyword Discovery & Mapping" },
            { label: "Current Rankings Baseline" },
            { label: "Duplicate Content Scan" },
            { label: "Manual Penalty Inspection" },
            { label: "Backlink Profile Review" },
          ],
        },
        {
          title: "AI Visibility & Optimization",
          rows: [
            { label: "AI Semantic Entity Structuring" },
            { label: "AI Prompt Vulnerability Audit" },
            { label: "Schema Markup Validation & Fix" },
            { label: "Answer Engine Optimization (AEO)" },
            { label: "Featured Snippet A/B Testing" },
            { label: "AI Index Monitoring" },
            { label: "AI Image & Infographic Optimization" },
            { label: "AI Parsability & Site Architecture" },
            { label: "Internal Link Architecture" },
            { label: "Conversational AI Readiness" },
            { label: "Voice Search Readiness" },
            { label: "Zero-Click SERP Optimization" },
            { label: "AI Prompt-Targeted Landing Pages" },
            { label: "AI-Optimized Blog Content" },
            { label: "AI-Ready FAQ Sections" },
            { label: "In-Depth AI Competitor Insights" },
            { label: "AI Ranking & Visibility Report" },
          ],
        },
        {
          title: "On-Page SEO Activities",
          rows: [
            { label: "Title & meta optimisation" },
            { label: "Heading structure" },
            { label: "Internal linking" },
            { label: "Image optimisation" },
          ],
        },
        {
          title: "Off-Page SEO & Authority Building",
          rows: [
            { label: "Link building" },
            { label: "Citation building" },
            { label: "Digital PR" },
          ],
        },
        {
          title: "Social Media (Complimentary)",
          rows: [{ label: "Complimentary social media support" }],
        },
        {
          title: "Reporting & Support",
          rows: [
            { label: "Monthly reporting" },
            { label: "Strategy reviews" },
            { label: "Priority support" },
          ],
        },
      ],
    },
    enterprise: {
      title: "Need a Custom Enterprise Plan?",
      body: "Large websites and agencies get custom pricing with dedicated resources, white-label options, and priority support.",
      cta: "Request pricing",
    },
  },

  ppc: {
    slug: "ppc",
    metaTitle: "PPC Management Pricing",
    metaDescription:
      "PPC management pricing from $299/month with flat fees and 0% of ad spend charged. Compare plans for Google Ads, Bing, LinkedIn, Meta and Amazon.",
    heroTitle: "PPC Management Pricing",
    heroLead: "Transparent pricing. No percentage-of-spend fees. Your ad budget goes entirely to ads.",
    highlights: [
      "Monthly management fees from $299",
      "0% of ad spend charged",
      "One-off setup fee, confirmed by plan",
      "Ad budget stays in your accounts",
    ],
    plansHeading: "PPC Management Plans",
    plansIntro: "Transparent pricing. No percentage-of-spend fees. Your ad budget goes entirely to ads.",
    plans: [
      {
        name: "PPC Basic",
        price: "$299",
        cadence: "/month",
        note: "Setup fee: $200",
        features: [
          { label: "Ad Budget", value: "Up to $1,000/mo" },
          { label: "Ad Groups", value: "Up to 5" },
          { label: "Essential Keyword Targeting" },
          { label: "Full Campaign Optimization" },
          { label: "Performance Reporting" },
        ],
        cta: "Start Today",
      },
      {
        name: "PPC Silver",
        price: "$399",
        cadence: "/month",
        note: "Setup fee: $350",
        features: [
          { label: "Ad Budget", value: "Up to $2,000/mo" },
          { label: "Ad Groups", value: "Up to 10" },
          { label: "Enhanced Audience Targeting" },
          { label: "Full Campaign Optimization" },
          { label: "Performance Reporting" },
        ],
        cta: "Start Today",
      },
      {
        name: "PPC Gold",
        price: "$599",
        cadence: "/month",
        note: "Setup fee: $500",
        featured: true,
        features: [
          { label: "Ad Budget", value: "Up to $3,000/mo" },
          { label: "Ad Groups", value: "Up to 15" },
          { label: "Advanced Audience Targeting" },
          { label: "Full Campaign Optimization" },
          { label: "Detailed Analytics & Insights" },
          { label: "Performance Reporting" },
        ],
        cta: "Start Today",
      },
      {
        name: "PPC Premium",
        price: "$799",
        cadence: "/month",
        note: "Setup fee: $750",
        features: [
          { label: "Ad Budget", value: "$4,000+/mo" },
          { label: "Ad Groups", value: "Up to 20" },
          { label: "Full-Scale Multi-Channel Targeting" },
          { label: "Full Campaign Optimization" },
          { label: "Detailed Analytics & Insights" },
          { label: "Dedicated Campaign Manager" },
          { label: "Priority Support" },
        ],
        cta: "Start Today",
      },
    ],
    comparison: {
      title: "Detailed plan comparison",
      lead: "Platforms, tracking and creative coverage included in every engagement, with plan-level differences confirmed in the proposal.",
      planNames: ["Basic", "Silver", "Gold", "Premium"],
      note: "Only values supplied by Digimark are shown. Blank cells are confirmed in the proposal rather than assumed.",
      groups: [
        {
          title: "Ad Networks & Platforms",
          rows: [
            { label: "Supported Ad Platforms" },
            { label: "Google Ads Management" },
            { label: "Bing / Microsoft Ads" },
            { label: "Amazon Advertising" },
            { label: "Yelp Ads" },
            { label: "Walmart & eBay Ads" },
            { label: "Google Local Services Ads" },
            { label: "LinkedIn Advertising" },
            { label: "Native Ad Placements" },
          ],
        },
        {
          title: "Measurement & Tracking",
          rows: [
            { label: "Standard Conversion Tracking" },
            { label: "Advanced Conversion Tracking" },
            { label: "Server-Level Conversion Tracking" },
            { label: "Heatmap & Session Recording" },
            { label: "Phone Call Tracking" },
            { label: "Tag Manager Configuration" },
            { label: "GA4 Account Setup" },
          ],
        },
        { title: "Platform Integration", rows: [{ label: "Platform integrations" }] },
        { title: "Creative & Assets", rows: [{ label: "Ad creative and assets" }] },
        { title: "Campaign Categories", rows: [{ label: "Campaign categories" }] },
        { title: "Account Structure", rows: [{ label: "Account structure" }] },
        { title: "Audience & Targeting", rows: [{ label: "Audience and targeting" }] },
        { title: "Ad Extensions", rows: [{ label: "Ad extensions" }] },
        { title: "Campaign Management", rows: [{ label: "Campaign management" }] },
      ],
    },
    enterprise: {
      title: "Need a Custom PPC Strategy?",
      body: "Enterprise brands with larger budgets get tailored pricing, dedicated teams, and priority support.",
      cta: "Request pricing",
    },
    faqs: [
      {
        q: "How much does PPC management cost?",
        a: "Monthly management fees start at $299 for PPC Basic, $399 for Silver, $599 for Gold and $799 for Premium. One-off setup fees are $200, $350, $500 and $750 respectively. Custom enterprise pricing applies to larger budgets.",
      },
      {
        q: "Do you charge a percentage of ad spend?",
        a: "No. We charge a flat monthly management fee and 0% of ad spend. Your media budget is paid directly to the ad platforms and stays in your accounts.",
      },
      {
        q: "Is the ad budget included in the fee?",
        a: "No. The monthly fee is for management. Your ad budget is paid directly to Google, Bing, Meta, LinkedIn or Amazon and stays in your accounts.",
      },
      {
        q: "What does the setup fee cover?",
        a: "Account audit, structure, conversion tracking, audience research and the first campaign build. It is charged once.",
      },
      {
        q: "What is included in each PPC management plan?",
        a: "Every plan includes campaign structure, ad-group build, keyword or audience targeting, ongoing campaign optimisation and performance reporting. Higher tiers add more ad groups, larger ad-budget coverage, advanced analytics, and, on Premium, a dedicated campaign manager and priority support.",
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

  "social-media": {
    slug: "social-media",
    metaTitle: "Social Media Pricing",
    metaDescription:
      "Social media management pricing across content production, paid social, community management and reporting.",
    heroTitle: "Social Media Pricing",
    heroLead: "Choose the plan that matches your brand ambitions and let's grow your social presence.",
    plansHeading: "Social Media Management Plans",
    plansIntro: "Choose the plan that matches your brand ambitions and let's grow your social presence.",
    plans: [
      {
        name: "Basic",
        price: "$899",
        cadence: "/month",
        summary:
          "Essential social media management for small businesses starting their online growth journey.",
        features: [
          { label: "Platforms", value: "2" },
          { label: "Posts / Week", value: "4" },
          { label: "Stories / Week", value: "3 (Standard)" },
        ],
        cta: "Start Today",
      },
      {
        name: "Silver",
        price: "$1,299",
        cadence: "/month",
        summary: "Advanced social strategies for improved visibility and stronger online presence.",
        features: [
          { label: "Platforms", value: "4" },
          { label: "Posts / Week", value: "5" },
          { label: "Stories / Week", value: "3 (Custom)" },
        ],
        cta: "Start Today",
      },
      {
        name: "Gold",
        price: "$1,599",
        cadence: "/month",
        featured: true,
        summary: "Full-scale social media with high-impact techniques for accelerated brand growth.",
        features: [
          { label: "Platforms", value: "5" },
          { label: "Posts / Week", value: "8 (Daily)" },
          { label: "Stories / Week", value: "4 (Custom)" },
        ],
        cta: "Start Today",
      },
      {
        name: "Premium",
        price: "$2,499",
        cadence: "/month",
        summary: "Complete social media domination with white-glove service for maximum reach.",
        features: [
          { label: "Platforms", value: "All" },
          { label: "Posts / Week", value: "12 (Custom)" },
          { label: "Stories / Week", value: "6 (Custom)" },
        ],
        cta: "Start Today",
      },
    ],
    comparison: {
      title: "Full plan comparison",
      planNames: ["Basic", "Silver", "Gold", "Premium"],
      note: "Rows without supplied values are confirmed in the proposal rather than assumed.",
      groups: [
        {
          title: "Content Production",
          rows: [
            { label: "Video Content (Reels/Shorts)", values: ["1/Week", "2/Week", "4/Week", "6/Week"] },
            { label: "Copywriting (Captions & Hashtags)" },
            { label: "Graphic Design (Static & Carousel)" },
            {
              label: "Performance Reporting & Insights",
              values: ["Monthly", "Monthly", "Monthly", "Bi-weekly written review"],
            },
            {
              label: "Social Profile Optimization",
              values: ["Standard", "Standard", "Advanced", "Expert-Level"],
            },
            { label: "Comment & DM Engagement", values: ["Standard", "Standard", "Advanced", "Premium"] },
            { label: "Community Growth & Audience Building" },
            { label: "Influencer Collaboration", values: ["", "", "1/Month", "2/Month"] },
            { label: "Competitor Benchmarking" },
            { label: "Advanced Insights" },
            { label: "Dedicated Content Calendar" },
          ],
        },
        {
          title: "Paid Social Advertising",
          rows: [
            { label: "Recommended Ad Budget (Client Pays)", values: ["$100", "$200", "$300", "$500"] },
            { label: "Ad Campaign Setup & Management" },
            { label: "Audience Research & Targeting" },
            { label: "Retargeting Ad Campaigns" },
            { label: "Social Commerce (FB & IG Shop Setup)" },
            { label: "Linktree & Bio Link Optimization" },
            { label: "Contest & Giveaway Strategy" },
            { label: "Social Listening & Brand Monitoring" },
          ],
        },
      ],
    },
    enterprise: {
      title: "Need a Custom Social Strategy?",
      body: "Enterprise brands and multi-location businesses get tailored social packages with dedicated creative teams.",
      cta: "Request pricing",
    },
  },

  "web-development": {
    slug: "web-development",
    metaTitle: "Web Development & Design Pricing",
    metaDescription:
      "Website design and development pricing from $799: landing pages, business sites, e-commerce and custom builds with one-time fees and source code ownership.",
    heroTitle: "Web Development Plans Built to Convert",
    heroLead:
      "From landing pages to full e-commerce platforms — transparent project-based and retainer pricing.",
    highlights: ["No hidden fees", "No long-term contracts", "Dedicated account manager", "Results guaranteed"],
    plansHeading: "Web Development Packages",
    plansIntro:
      "One-time project pricing with optional ongoing maintenance. All projects include source code ownership.",
    plans: [
      {
        name: "Landing Page",
        price: "$799",
        cadence: "one-time project fee",
        features: [
          { label: "Pages", value: "1–3" },
          { label: "Timeline", value: "1–2 weeks" },
          { label: "Custom Design" },
          { label: "Mobile Responsive" },
          { label: "SEO Setup" },
          { label: "CMS Integration" },
          { label: "E-Commerce" },
          { label: "Custom Animations" },
          { label: "Speed Optimization" },
          { label: "1 Year Support" },
        ],
        cta: "Start Project",
      },
      {
        name: "Business Site",
        price: "$2,499",
        cadence: "one-time project fee",
        features: [
          { label: "Pages", value: "5–10" },
          { label: "Timeline", value: "3–5 weeks" },
          { label: "Custom Design" },
          { label: "Mobile Responsive" },
          { label: "SEO Setup" },
          { label: "CMS Integration" },
          { label: "E-Commerce" },
          { label: "Custom Animations" },
          { label: "Speed Optimization" },
          { label: "1 Year Support" },
        ],
        cta: "Start Project",
      },
      {
        name: "E-Commerce",
        price: "$4,999",
        cadence: "one-time project fee",
        featured: true,
        features: [
          { label: "Pages", value: "Unlimited" },
          { label: "Timeline", value: "6–8 weeks" },
          { label: "Custom Design" },
          { label: "Mobile Responsive" },
          { label: "SEO Setup" },
          { label: "CMS Integration" },
          { label: "E-Commerce" },
          { label: "Custom Animations" },
          { label: "Speed Optimization" },
          { label: "1 Year Support" },
        ],
        cta: "Start Project",
      },
      {
        name: "Custom App",
        price: "$9,999",
        cadence: "one-time project fee",
        features: [
          { label: "Pages", value: "Custom" },
          { label: "Timeline", value: "10–16 weeks" },
          { label: "Custom Design" },
          { label: "Mobile Responsive" },
          { label: "SEO Setup" },
          { label: "CMS Integration" },
          { label: "E-Commerce" },
          { label: "Custom Animations" },
          { label: "Speed Optimization" },
          { label: "1 Year Support" },
        ],
        cta: "Start Project",
      },
    ],
    enterprise: {
      title: "Need something larger?",
      body: "Multi-site builds, migrations and platform work are scoped individually with a dedicated engineer and launch plan.",
      cta: "Request pricing",
    },
    faqs: [
      {
        q: "How long does a website project take?",
        a: "Landing pages take 1–2 weeks. Business websites 3–5 weeks. E-commerce and custom apps 6–12 weeks depending on scope.",
      },
      { q: "Do you provide hosting?" },
      { q: "Will my site be mobile-friendly?" },
      { q: "What happens after launch?" },
    ],
  },

  "mobile-app": {
    slug: "mobile-app",
    metaTitle: "Mobile App Pricing",
    metaDescription:
      "Mobile app development packages for iOS, Android and cross-platform builds with milestone-based pricing and full source code ownership.",
    heroTitle: "App Development Plans Users Love",
    heroLead:
      "Native iOS, Android, and cross-platform app development with transparent milestone-based pricing.",
    highlights: ["No hidden fees", "No long-term contracts", "Dedicated account manager", "Results guaranteed"],
    plansHeading: "Mobile App Development Packages",
    plansIntro:
      "Fixed-price packages with milestone-based payments. You own 100% of the source code.",
    plans: [
      {
        name: "MVP App",
        price: "$4,999",
        cadence: "one-time project fee",
        features: [
          { label: "Platform", value: "iOS or Android" },
          { label: "Timeline", value: "8–10 weeks" },
          { label: "UI/UX Design" },
          { label: "Native or Cross-Platform", value: "Cross-Platform" },
          { label: "Push Notifications" },
          { label: "API Integration", value: "Basic" },
          { label: "Admin Dashboard" },
          { label: "App Store Submission" },
          { label: "Source Code Ownership" },
          { label: "6 Months Support" },
        ],
        cta: "Start Project",
      },
      {
        name: "Standard App",
        price: "$9,999",
        cadence: "one-time project fee",
        features: [
          { label: "Platform", value: "iOS + Android" },
          { label: "Timeline", value: "12–16 weeks" },
          { label: "UI/UX Design" },
          { label: "Native or Cross-Platform", value: "Both" },
          { label: "Push Notifications" },
          { label: "API Integration", value: "Advanced" },
          { label: "Admin Dashboard" },
          { label: "App Store Submission" },
          { label: "Source Code Ownership" },
          { label: "6 Months Support" },
        ],
        cta: "Start Project",
      },
      {
        name: "Full-Featured",
        price: "$19,999",
        cadence: "one-time project fee",
        featured: true,
        features: [
          { label: "Platform", value: "iOS + Android" },
          { label: "Timeline", value: "16–24 weeks" },
          { label: "UI/UX Design" },
          { label: "Native or Cross-Platform", value: "Both" },
          { label: "Push Notifications" },
          { label: "API Integration", value: "Custom" },
          { label: "Admin Dashboard" },
          { label: "App Store Submission" },
          { label: "Source Code Ownership" },
          { label: "6 Months Support" },
        ],
        cta: "Start Project",
      },
      {
        name: "Enterprise",
        price: "Custom pricing",
        features: [
          { label: "Platform", value: "Custom" },
          { label: "Timeline", value: "Custom" },
          { label: "UI/UX Design" },
          { label: "Native or Cross-Platform", value: "Both" },
          { label: "Push Notifications" },
          { label: "API Integration", value: "Enterprise" },
          { label: "Admin Dashboard" },
          { label: "App Store Submission" },
          { label: "Source Code Ownership" },
          { label: "6 Months Support" },
        ],
        cta: "Get Custom Quote",
      },
    ],
    enterprise: {
      title: "Need a custom build?",
      body: "Enterprise apps, integrations and long-term product teams are scoped individually with a dedicated delivery lead.",
      cta: "Request pricing",
    },
    faqs: [
      {
        q: "How long does app development take?",
        a: "MVP apps typically take 8–12 weeks. Full-featured apps take 16–24 weeks. We provide a detailed timeline after scoping.",
      },
      { q: "Do you handle App Store submission?" },
      { q: "What is your development process?" },
      { q: "Do I own the source code?" },
    ],
  },
};

export const planPageList = Object.values(planPages);
