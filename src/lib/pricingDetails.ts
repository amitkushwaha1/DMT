export type ComparisonRow = { label: string; values: (string | boolean)[] };

export type PricingDetail = {
  comparison: ComparisonRow[];
  addOns: { name: string; price: string; note: string }[];
  steps: { title: string; body: string }[];
  related: { label: string; href: string }[];
  bestFor: string[];
};

export const planComparison: ComparisonRow[] = [
  { label: "Monthly fee", values: ["$2,500", "$6,500", "from $12,000"] },
  { label: "Channels covered", values: ["One", "Search + AI + content + PR", "Full stack, multi-market"] },
  { label: "Technical SEO", values: [true, true, true] },
  { label: "Content pieces", values: ["2 / month", "6 / month", "Custom"] },
  { label: "AI visibility tracking", values: [false, true, true] },
  { label: "Digital PR & links", values: ["4 / quarter", "Ongoing", "Dedicated team"] },
  { label: "CRO testing", values: [false, "Every 4 weeks", "Continuous"] },
  { label: "Reporting", values: ["Monthly", "Monthly + live dashboard", "Exec pack + board review"] },
  { label: "Named strategist", values: [true, true, "Strategist + pod"] },
  { label: "Migration & release QA", values: [false, false, true] },
  { label: "Initial term", values: ["90 days", "90 days", "90 days"] },
  { label: "After initial term", values: ["Monthly, 30-day notice", "Monthly, 30-day notice", "Monthly, 30-day notice"] },
];

export const pricingDetails: Record<string, PricingDetail> = {
  seo: {
    bestFor: [
      "Sites with technical debt blocking growth",
      "Teams that need a publishing rhythm, not one-off posts",
      "Brands losing visibility after an algorithm update",
    ],
    comparison: [
      { label: "Keywords targeted", values: ["30", "40", "50", "100"] },
      { label: "Backlinks per month", values: ["40", "60", "100", "200"] },
      { label: "Pages optimised", values: ["10", "15", "25", "40"] },
      { label: "Google Business Profile", values: [true, true, true, true] },
      { label: "Geotagging", values: [true, true, true, true] },
      { label: "GEO strategy", values: [true, true, true, true] },
      { label: "AEO strategy", values: [true, true, true, true] },
      { label: "AI compatibility audit", values: [true, true, true, true] },
      { label: "AI visibility report", values: ["2 pages", "4 pages", "6 pages", "8 pages"] },
      { label: "AI index monitoring", values: ["Monthly", "Monthly", "Monthly", "Monthly"] },
      { label: "Featured snippet testing", values: [false, false, true, true] },
      { label: "AI prompt landing pages", values: [false, "1", "2", "3"] },
    ],
    addOns: [
      { name: "AI visibility audit", price: "$499", note: "12-page report across six engines, credited if you engage." },
      { name: "Technical SEO sprint", price: "from $6,000", note: "4–6 week audit and fix programme with developer tickets." },
      { name: "Content sprint", price: "from $3,500", note: "Four briefed, edited and published pieces in one cycle." },
    ],
    steps: [
      { title: "Scope brief", body: "A written review on the site, the target and the constraint." },
      { title: "Written proposal", body: "Deliverables, timeline and fixed fee, sent within two business days." },
      { title: "Kickoff", body: "Access, audit and a prioritised 90-day roadmap approved before work starts." },
      { title: "Monthly review", body: "A written readout covering rankings, citations and pipeline." },
    ],
    related: [
      { label: "SEO services", href: "/search-engine-optimization-services" },
      { label: "GEO & AEO", href: "/geo-aeo-services" },
      { label: "Case studies", href: "/case-studies" },
    ],
  },
  ppc: {
    bestFor: [
      "Accounts that have never had a proper tracking audit",
      "Brands spending $1k–$4k+ a month on media",
      "Teams that want creative testing, not just bid changes",
    ],
    comparison: [
      { label: "Setup fee (one-off)", values: ["$200", "$350", "$500", "$750"] },
      { label: "Ad budget supported", values: ["$1,000/mo", "$2,000/mo", "$3,000/mo", "$4,000+/mo"] },
      { label: "Ad groups", values: ["5", "10", "15", "20"] },
      { label: "Supported platforms", values: ["2", "3", "3+", "All"] },
      { label: "Campaign optimisation", values: [true, true, true, true] },
      { label: "Advanced audience targeting", values: [false, true, true, true] },
      { label: "Detailed analytics & insights", values: [false, false, true, true] },
      { label: "Dedicated campaign manager", values: [false, false, false, true] },
      { label: "Priority support", values: [false, false, false, true] },
    ],
    addOns: [
      { name: "Creative pack", price: "$1,200", note: "10 static and 2 motion assets, built for your top campaigns." },
      { name: "Landing page build", price: "$2,500", note: "One high-converting landing page, tracked and tested." },
      { name: "Tracking audit", price: "$1,500", note: "End-to-end tracking validation with a fix list." },
    ],
    steps: [
      { title: "Audit", body: "Account structure, tracking and creative reviewed in week one." },
      { title: "Rebuild", body: "Campaigns and conversion tracking restructured before budget is committed." },
      { title: "Test", body: "A monthly slate of creative and landing page tests with decision rules." },
      { title: "Scale", body: "Winning combinations get more budget; the rest is cut with evidence." },
    ],
    related: [
      { label: "PPC services", href: "/ppc-services" },
      { label: "Conversion optimisation", href: "/conversion-optimization-services" },
      { label: "Hire a PPC expert", href: "/hire-ppc-expert" },
    ],
  },
  "social-media": {
    bestFor: [
      "Brands with a point of view and no time to publish",
      "Founders who want to build a personal profile",
      "Teams that need assets reusable in paid media",
    ],
    comparison: [
      { label: "Platforms", values: ["2", "4", "5", "All"] },
      { label: "Posts per week", values: ["4", "5", "8 (daily)", "12"] },
      { label: "Stories per week", values: ["3", "3 custom", "4 custom", "6 custom"] },
      { label: "Video content per week", values: ["1", "2", "4", "6"] },
      { label: "Copywriting & hashtags", values: [true, true, true, true] },
      { label: "Graphic design", values: [true, true, true, true] },
      { label: "Community management", values: ["Standard", "Standard", "Advanced", "Premium"] },
      { label: "Influencer collaboration", values: [false, false, "1 / month", "2 / month"] },
      { label: "Reporting", values: ["Monthly", "Monthly", "Monthly", "Bi-weekly written review"] },
    ],
    addOns: [
      { name: "Shoot day", price: "$1,800", note: "Half-day production for 20+ assets and 4 videos." },
      { name: "Creator seeding", price: "$900", note: "Product seeding and briefs for five creators." },
      { name: "Paid social management", price: "$750 / mo", note: "Amplification of top organic posts." },
    ],
    steps: [
      { title: "Position", body: "Audience, territory and the two or three formats worth owning." },
      { title: "Produce", body: "A monthly content sprint: design, video and captions in one cycle." },
      { title: "Publish", body: "Scheduling, community management and paid amplification." },
      { title: "Review", body: "What held attention, what converted, what to retire." },
    ],
    related: [
      { label: "Social media services", href: "/social-media-marketing-services" },
      { label: "Content marketing", href: "/content-marketing-services" },
      { label: "PPC services", href: "/ppc-services" },
    ],
  },
  "web-development": {
    bestFor: [
      "Launching a campaign landing page quickly",
      "Replacing an outdated brochure site",
      "Stores that need speed and conversion work",
    ],
    comparison: [
      { label: "Pages", values: ["1–3", "5–10", "Unlimited", "Custom"] },
      { label: "Timeline", values: ["1–2 weeks", "3–5 weeks", "6–8 weeks", "10–16 weeks"] },
      { label: "Custom design", values: [true, true, true, true] },
      { label: "Mobile responsive", values: [true, true, true, true] },
      { label: "SEO setup", values: [true, true, true, true] },
      { label: "CMS integration", values: [true, true, true, true] },
      { label: "E-commerce", values: [false, false, true, true] },
      { label: "Custom animations", values: [false, true, true, true] },
      { label: "Speed optimisation", values: [true, true, true, true] },
      { label: "Support", values: ["1 year", "1 year", "1 year", "1 year"] },
    ],
    addOns: [
      { name: "Copywriting", price: "$2,500", note: "Up to 8 core pages written and edited." },
      { name: "Photography direction", price: "$1,800", note: "Art direction and a licensed image set." },
      { name: "Care plan", price: "$450 / mo", note: "Updates, monitoring, small enhancements." },
    ],
    steps: [
      { title: "Discovery", body: "Audience, content inventory, sitemap and measurement plan." },
      { title: "Design", body: "Key templates and components first, then the full page set." },
      { title: "Build", body: "Component-driven development with performance and accessibility checks." },
      { title: "Launch", body: "Redirect map, QA and 60 days of post-launch monitoring." },
    ],
    related: [
      { label: "Web development services", href: "/web-development-services" },
      { label: "Analytics & GA4", href: "/analytics-services" },
      { label: "Case studies", href: "/case-studies" },
    ],
  },
  "mobile-app": {
    bestFor: [
      "Founders validating an MVP with real users",
      "Service businesses replacing manual workflows",
      "Products that need a companion app",
    ],
    comparison: [
      { label: "Platform", values: ["iOS or Android", "iOS + Android", "iOS + Android", "Custom"] },
      { label: "Timeline", values: ["8–10 weeks", "12–16 weeks", "16–24 weeks", "Custom"] },
      { label: "UI/UX design", values: [true, true, true, true] },
      { label: "Cross-platform", values: [true, true, true, true] },
      { label: "Push notifications", values: [true, true, true, true] },
      { label: "API integration", values: ["Basic", "Advanced", "Custom", "Enterprise"] },
      { label: "Admin dashboard", values: [true, true, true, true] },
      { label: "App store submission", values: [true, true, true, true] },
      { label: "Source code ownership", values: [true, true, true, true] },
      { label: "Support", values: ["6 months", "6 months", "6 months", "6 months"] },
    ],
    addOns: [
      { name: "Design sprint", price: "$4,500", note: "Two-week UX sprint with a clickable prototype." },
      { name: "Backend / API", price: "from $8,000", note: "Custom API, database and admin tooling." },
      { name: "ASO launch", price: "$1,500", note: "Store listing, keywords and launch assets." },
    ],
    steps: [
      { title: "Define", body: "User journeys and a written MVP scope with release criteria." },
      { title: "Prototype", body: "Clickable prototype tested with five target users." },
      { title: "Build", body: "Two-week increments you can install and test on a device." },
      { title: "Release", body: "Store submission, analytics and a 90-day bug warranty." },
    ],
    related: [
      { label: "Mobile marketing", href: "/mobile-marketing-services" },
      { label: "Web development", href: "/web-development-services" },
      { label: "Contact", href: "/contact" },
    ],
  },
};

export const pricingGuarantees = [
  { title: "Flat fees, no percentage of spend", body: "Our incentive is the outcome, not a bigger media budget." },
  { title: "Scope in writing before kickoff", body: "Deliverables, timeline and fee agreed before any work starts." },
  { title: "No long-term contracts", body: "Monthly after the first 90 days, with 30 days' notice either way." },
  { title: "Tools at cost", body: "Licences passed through with no markup, and they stay in your accounts." },
];

export const pricingProcess = [
  { title: "Scope brief", body: "30 minutes on the goal, the constraint and the current setup." },
  { title: "Written proposal", body: "Deliverables, timeline and fixed pricing within two business days." },
  { title: "Kickoff", body: "Access, audit and an approved 90-day roadmap before execution." },
  { title: "Monthly review", body: "A written readout, a live dashboard and a written review." },
];
