export type HirePage = {
  slug: string;
  name: string;
  eyebrow: string;
  title: string;
  lead: string;
  meta: string;
  intro: string[];
  features: { title: string; body: string }[];
  steps: { title: string; body: string }[];
  facts: { value: string; label: string }[];
  faqs: { q: string; a: string }[];
  related: { label: string; href: string }[];
};

export const hirePages: HirePage[] = [
  {
    slug: "seo-expert",
    name: "Hire an SEO expert",
    eyebrow: "Hire",
    title: "A senior SEO expert, on your team next week.",
    lead: "Skip the three-month hiring cycle. Get a named strategist who owns audits, roadmaps and reporting — embedded in your team, on your tools.",
    meta: "From $3,200 / month · 5-day onboarding",
    intro: [
      "Hiring a senior SEO takes months, and the first ninety days are usually spent learning the account. Our embedded model gives you an experienced strategist immediately, with a delivery pod behind them for execution.",
      "They join your standups, own the search roadmap and present to stakeholders — while our writers, analysts and developers handle the output. You can scale up to a full pod without changing the contract structure.",
    ],
    features: [
      { title: "Owns the roadmap", body: "Audit, prioritisation and quarterly planning, presented in your template." },
      { title: "Technical direction", body: "Crawl analysis, ticket writing and release QA with your engineering team." },
      { title: "Content strategy", body: "Cluster mapping, briefs and editorial review, with writers available behind them." },
      { title: "Stakeholder communication", body: "Monthly reviews and executive summaries written for non-specialists." },
    ],
    facts: [
      { value: "5 days", label: "Typical onboarding" },
      { value: "$3,200", label: "From, per month" },
      { value: "9 yrs", label: "Average experience" },
    ],
    steps: [
      { title: "Brief", body: "A written review on the accounts, tools and commercial targets." },
      { title: "Match", body: "We propose a named expert with relevant sector experience within 48 hours." },
      { title: "Embed", body: "They join your workspace and standups, and audit the account in week one." },
      { title: "Review", body: "A 30-day check-in to confirm fit, scope and delivery." },
    ],
    faqs: [
      { q: "Is this a freelancer marketplace?", a: "No. The expert is a Digimark employee with a delivery pod behind them. You get one accountable person and a team that can execute." },
      { q: "Can they use our tools?", a: "Yes — Search Console, GA4, Semrush, Ahrefs, Screaming Frog or your internal stack. Licences stay in your account." },
      { q: "What if it is not a fit?", a: "The first 30 days are a trial. If the match is wrong, we replace the expert or end the engagement without a penalty." },
    ],
    related: [
      { label: "SEO services", href: "/search-engine-optimization-services" },
      { label: "White label SEO", href: "/white-label-seo-services" },
      { label: "SEO pricing", href: "/seo-pricing" },
    ],
  },
  {
    slug: "ppc-expert",
    name: "Hire a PPC expert",
    eyebrow: "Hire",
    title: "A paid media expert who owns the numbers.",
    lead: "Embedded Google, Meta and LinkedIn expertise — account structure, creative testing and tracking, without a percentage-of-spend fee.",
    meta: "From $2,400 / month · 5-day onboarding",
    intro: [
      "A good paid media manager pays for themselves in wasted spend removed. Our embedded experts rebuild account structure, fix tracking and run a disciplined test cycle, while reporting on pipeline rather than platform clicks.",
      "They work inside your ad accounts and your reporting template, work inside your weekly reporting rhythm and hand over documentation so nothing depends on one person's memory.",
    ],
    features: [
      { title: "Account architecture", body: "Campaign, ad group and audience structure aligned to margin and intent." },
      { title: "Creative testing", body: "A monthly test slate with a clear hypothesis and a decision rule for each test." },
      { title: "Measurement integrity", body: "Server-side conversion tracking, offline imports and CRM reconciliation." },
      { title: "Budget governance", body: "Pacing, dayparting and geo weighting reviewed weekly against pipeline." },
    ],
    facts: [
      { value: "5 days", label: "Typical onboarding" },
      { value: "$2,400", label: "From, per month" },
      { value: "0%", label: "Of spend charged" },
    ],
    steps: [
      { title: "Brief", body: "Current spend, channels, targets and the tracking setup." },
      { title: "Audit", body: "A rapid account review with the three biggest leaks identified in week one." },
      { title: "Stabilise", body: "Tracking and structure fixed before any new budget is committed." },
      { title: "Scale", body: "Winning combinations get more budget; the rest is cut with evidence." },
    ],
    faqs: [
      { q: "Do they manage the accounts directly?", a: "Yes, under your access and your billing. You keep ownership of every account and asset." },
      { q: "Can they produce creative?", a: "Static and motion assets are available through our design pod for a small additional fee." },
      { q: "What is the minimum commitment?", a: "90 days, then monthly. Paid media needs at least one full learning cycle to be judged fairly." },
    ],
    related: [
      { label: "PPC services", href: "/ppc-services" },
      { label: "White label PPC", href: "/white-label-ppc-services" },
      { label: "PPC pricing", href: "/ppc-pricing" },
    ],
  },
];

export const hireBySlug = Object.fromEntries(hirePages.map((p) => [p.slug, p])) as Record<
  string,
  HirePage
>;
