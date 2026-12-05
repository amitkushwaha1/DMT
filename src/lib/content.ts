export const process = [
  {
    no: "01",
    title: "Diagnose",
    body: "Crawl, analytics, CRM and competitor data in one place. We size the gap between where you are and where demand actually exists.",
  },
  {
    no: "02",
    title: "Prioritise",
    body: "Every opportunity scored on revenue potential, effort and time to impact. You approve a roadmap, not a wish list.",
  },
  {
    no: "03",
    title: "Build",
    body: "Technical fixes, content, pages and campaigns ship in two-week cycles with a named owner on each workstream.",
  },
  {
    no: "04",
    title: "Corroborate",
    body: "Off-site evidence — reviews, publishers, directories, creators — so Google and AI models see the same story everywhere.",
  },
  {
    no: "05",
    title: "Measure",
    body: "Rankings, non-brand clicks, citations and pipeline in one dashboard, reviewed in a 30-minute monthly written review.",
  },
  {
    no: "06",
    title: "Compound",
    body: "Winners get more investment, losers get cut. The programme gets sharper every quarter instead of bloating.",
  },
];

export const differentiators = [
  {
    title: "Search and AI, one programme",
    body: "The same team optimises for Google and for answer engines. No separate silo, no contradictory advice, no duplicated content.",
  },
  {
    title: "Senior people, no handoffs",
    body: "The strategist in your pitch is the strategist on your account. Average experience across the delivery team is nine years.",
  },
  {
    title: "Built for revenue teams",
    body: "We reconcile platform data with your CRM so marketing reports match what finance sees at the end of the quarter.",
  },
  {
    title: "Transparent by default",
    body: "Shared workspace, live dashboards, itemised hours. You always know what is being worked on and what it costs.",
  },
];

export const engines = [
  { name: "Google", note: "Search & AI Overviews", share: 74 },
  { name: "ChatGPT", note: "Answers & browsing", share: 58 },
  { name: "Gemini", note: "AI Mode & assistant", share: 46 },
  { name: "Perplexity", note: "Cited answers", share: 39 },
  { name: "Claude", note: "Research & analysis", share: 31 },
  { name: "Copilot", note: "Work & web answers", share: 27 },
];

export const industries = [
  {
    slug: "ecommerce",
    name: "Ecommerce & D2C",
    icon: "cart",
    blurb:
      "Category architecture, faceted navigation control and product content that survives Google's quality updates.",
    proof: "Sector playbook",
  },
  {
    slug: "saas",
    name: "SaaS & technology",
    icon: "cloud",
    blurb:
      "Bottom-of-funnel comparison content, integration pages and a topical map built around product-led search demand.",
    proof: "Sector playbook",
  },
  {
    slug: "healthcare",
    name: "Healthcare",
    icon: "heart",
    blurb:
      "Compliant medical content, location architecture and reputation work for multi-site providers.",
    proof: "Sector playbook",
  },
  {
    slug: "finance",
    name: "Finance & insurance",
    icon: "shield",
    blurb:
      "YMYL-grade content with named reviewers, transparent sourcing and conversion paths that respect regulation.",
    proof: "Sector playbook",
  },
  {
    slug: "manufacturing",
    name: "Manufacturing",
    icon: "factory",
    blurb:
      "Technical product pages, specification content and distributor support that captures engineer-led research.",
    proof: "Sector playbook",
  },
  {
    slug: "education",
    name: "Education",
    icon: "book",
    blurb:
      "Programme pages, admission-intent content and local visibility for campuses and training providers.",
    proof: "Sector playbook",
  },
  {
    slug: "travel",
    name: "Travel & hospitality",
    icon: "plane",
    blurb:
      "Destination content, seasonal demand capture and direct-booking funnels that reduce OTA dependence.",
    proof: "Sector playbook",
  },
  {
    slug: "real-estate",
    name: "Real estate",
    icon: "building",
    blurb:
      "Project and locality pages that rank locally, plus paid capture for high-intent buyer searches.",
    proof: "Sector playbook",
  },
];

export const caseStudies: { slug: string; tag: string; client: string; title: string; summary: string; metrics: { value: string; label: string }[]; services: string[]; duration: string }[] = [];

export const posts = [
  {
    slug: "geo-vs-seo",
    title: "GEO vs SEO: what actually changes when answers replace results",
    excerpt:
      "Generative engine optimisation is not a rebrand of SEO. Here is what genuinely changes in content structure, measurement and authority — and what does not.",
    category: "AI search",
    date: "2026-11-12",
    read: "8 min",
    author: "Digimark Editorial",
    featured: true,
    body: [
      {
        type: "p",
        text: "Every few years the industry renames the same discipline and sells it back with a new deck. So it is fair to ask whether generative engine optimisation is real, or just SEO wearing a trench coat. The honest answer: the foundations are identical, but the output you are optimising for is genuinely different.",
      },
      {
        type: "h2",
        text: "What stays the same",
      },
      {
        type: "p",
        text: "Crawlability, clean information architecture, page speed and authoritative sourcing still decide whether you can be retrieved at all. If Google cannot index a page cleanly, no answer engine will cite it either. Entity consistency, clear headings and factual accuracy matter in both worlds. Anyone selling GEO as a replacement for technical hygiene is selling you a shortcut that does not exist.",
      },
      {
        type: "h2",
        text: "What changes: the unit of competition",
      },
      {
        type: "p",
        text: "In classic search you compete for a position on a results page. In an answer engine you compete to be one of two or three sources inside a synthesised response — or to be mentioned at all. That shifts the job from ranking a URL to becoming the most quotable explanation of a concept.",
      },
      {
        type: "ul",
        items: [
          "Lead with a direct, self-contained answer before the nuance.",
          "Make claims attributable: named sources, dates and numbers.",
          "Keep a canonical fact sheet so models stop hedging about what you do.",
          "Publish comparison and pricing clarity — the questions assistants get most.",
        ],
      },
      {
        type: "h2",
        text: "What changes: corroboration",
      },
      {
        type: "p",
        text: "Models lean on consensus. If your site says one thing and every third-party source says another, the model follows the crowd. Digital PR, review platforms, directories and community discussion are no longer soft branding — they are the evidence layer that makes your own content believable to a machine.",
      },
      {
        type: "blockquote",
        text: "A ranking is a placement. A citation is a reputation. Both take different work — and the brands that last do both.",
      },
      {
        type: "h2",
        text: "How to measure it without fooling yourself",
      },
      {
        type: "p",
        text: "Pick a fixed set of 30–50 prompts that reflect real buying questions. Run them monthly across the engines that matter, and log mention, citation, sentiment and which URL was used. Track AI referral sessions in analytics as a secondary signal. Resist single-run screenshots — variance is enormous, and a one-off win is not a trend.",
      },
      {
        type: "p",
        text: "Treat GEO as an extension of a healthy search programme, not a parallel one. The brands winning AI answers are, almost without exception, the brands already doing disciplined SEO and PR.",
      },
      {
        type: "p",
        text: "Want the prompt set we use for B2B and ecommerce categories? Ask us for the template — we share it freely.",
      },
    ],
  },
  {
    slug: "technical-seo-checklist-2026",
    title: "The technical SEO checklist we actually run in 2026",
    excerpt:
      "Not 200 items. Twelve checks that reliably find the issues suppressing organic performance on modern JavaScript sites.",
    category: "Technical SEO",
    date: "2026-10-28",
    read: "11 min",
    author: "Digimark Editorial",
    featured: false,
    body: [
      {
        type: "p",
        text: "Most technical audits are long because they are generated, not because they are useful. After a few hundred engagements, the same twelve issues account for the majority of lost organic performance. Here is the list we run first, in order.",
      },
      { type: "h2", text: "1. Indexation versus intention" },
      {
        type: "p",
        text: "Compare what is indexed with what should be indexed. Faceted URLs, paginated archives and parameter variants quietly consume crawl budget and dilute internal signals. Fix the rules, not the individual URLs.",
      },
      { type: "h2", text: "2. Render path" },
      {
        type: "p",
        text: "Fetch key templates with JavaScript disabled. If the primary content, links or canonical tags disappear, you have a rendering dependency that will bite eventually. Server-render the parts that matter.",
      },
      { type: "h2", text: "3. Canonical and hreflang consistency" },
      {
        type: "p",
        text: "Canonicals that point to redirects, hreflang that points to 404s, and self-referencing canonicals on paginated series are still the most common self-inflicted wounds we find.",
      },
      { type: "h2", text: "4. Internal link depth" },
      {
        type: "p",
        text: "Crawl depth from the homepage. If commercial pages sit four or more clicks deep while blog posts sit at depth one, your internal linking is telling Google the wrong story.",
      },
      { type: "h2", text: "5. Core Web Vitals in the field" },
      {
        type: "p",
        text: "Lab scores are a debugging tool; field data is the truth. Segment by template and device. One heavy template usually explains most of the poor URLs.",
      },
      { type: "h2", text: "6. Structured data validity" },
      {
        type: "p",
        text: "Schema that contradicts visible content is worse than no schema. Validate types, required properties and eligibility before chasing rich results.",
      },
      { type: "h2", text: "7. Redirect chains and loops" },
      {
        type: "p",
        text: "After every migration, old redirects pile up. Collapse chains to a single hop and remove loops — they waste crawl budget and lose link equity.",
      },
      { type: "h2", text: "8. XML sitemap hygiene" },
      {
        type: "p",
        text: "The sitemap should contain canonical, indexable, 200-status URLs only. Anything else is noise that makes discovery slower.",
      },
      { type: "h2", text: "9. Log file reality check" },
      {
        type: "p",
        text: "One week of logs tells you which sections Google actually crawls and which are being ignored. It is the fastest way to catch a robots rule you forgot about.",
      },
      { type: "h2", text: "10. Content decay signals" },
      {
        type: "p",
        text: "Pull pages with declining impressions over six months. Many are one refresh away from recovering; others should be consolidated or removed.",
      },
      { type: "h2", text: "11. Analytics and consent integrity" },
      {
        type: "p",
        text: "If consent mode is misconfigured, your attribution is fiction and every later decision is wrong. Test conversion events end to end, including server-side.",
      },
      { type: "h2", text: "12. AI crawler access" },
      {
        type: "p",
        text: "Check robots rules for GPTBot, ClaudeBot, PerplexityBot and Google-Extended. Blocking them may protect content, but it also removes you from the answers your buyers read.",
      },
      {
        type: "p",
        text: "Run these twelve before you buy another tool. In our experience, fixing them accounts for most of the upside a new platform promises.",
      },
    ],
  },
  {
    slug: "content-briefs-that-work",
    title: "Why your content briefs produce forgettable pages",
    excerpt:
      "A brief that only lists keywords and headings produces content that reads like everyone else's. Fix the angle, the evidence and the editor.",
    category: "Content",
    date: "2026-10-09",
    read: "7 min",
    author: "Digimark Editorial",
    featured: false,
    body: [
      {
        type: "p",
        text: "Search engines have seen your brief before. So has every AI model. If the brief is a keyword list plus an H2 outline, the output will be structurally correct and completely interchangeable — which is now the most expensive kind of content to publish.",
      },
      { type: "h2", text: "A brief needs a thesis" },
      {
        type: "p",
        text: "Before outlining, write one sentence the page will argue. 'Most agencies over-invest in new content and under-invest in refreshing pages that already rank' is a thesis. 'Best SEO agency in Noida' is a keyword.",
      },
      { type: "h2", text: "Name the evidence" },
      {
        type: "p",
        text: "Every substantive claim needs a source: an internal dataset, a customer interview, a survey, a regulatory document. Briefs that specify evidence produce pages that get cited. Briefs that do not produce pages that get rewritten.",
      },
      { type: "h2", text: "Give the writer access" },
      {
        type: "p",
        text: "Thirty minutes with a practitioner beats two hours of competitor reading. We build an interview slot into every brief above a certain priority, and it is the single biggest quality lever we have found.",
      },
      { type: "h2", text: "Define what 'done' means" },
      {
        type: "p",
        text: "A page is done when it answers the query in the first 80 words, proves the claim, links to the next logical step and has a reason to exist that a competitor cannot copy in an afternoon. That last condition is the hard one.",
      },
      {
        type: "p",
        text: "If you take one thing from this: hire an editor before you hire another writer. Editing is where average content becomes useful.",
      },
    ],
  },
  {
    slug: "ppc-landing-page-teardown",
    title: "The five landing page problems that quietly double your cost per lead",
    excerpt:
      "Before you raise budgets, fix these. A teardown pattern we see on almost every underperforming paid account.",
    category: "Paid media",
    date: "2026-09-21",
    read: "6 min",
    author: "Digimark Editorial",
    featured: false,
    body: [
      {
        type: "p",
        text: "When cost per lead climbs, the instinct is to blame the platform, the audience or the market. In most audits we run, the ad account is doing roughly what it was told — the landing page is losing the money.",
      },
      { type: "h2", text: "1. Message mismatch" },
      {
        type: "p",
        text: "The ad promises one thing; the page headline says another. Visitors decide in under three seconds whether they are in the right place. Repeating the ad's exact promise in the H1 is free conversion rate.",
      },
      { type: "h2", text: "2. A form that asks for too much" },
      {
        type: "p",
        text: "Every additional field costs leads. Ask for what sales genuinely needs to qualify, and enrich the rest later. Phone-only forms on high-intent pages often outperform seven-field forms by a wide margin.",
      },
      { type: "h2", text: "3. No proof near the ask" },
      {
        type: "p",
        text: "Testimonials buried at the bottom do nothing. Put one specific, quantified proof point within sight of the submit button — a number, a named customer, a rating.",
      },
      { type: "h2", text: "4. Mobile friction" },
      {
        type: "p",
        text: "Check the page on a mid-range phone on a slow connection. Sticky elements covering fields, tiny tap targets and layout shift are still the most common mobile issues we find.",
      },
      { type: "h2", text: "5. No next step after submission" },
      {
        type: "p",
        text: "A thank-you page is a conversion event and a sales asset. Confirm what happens next, when, and by whom. It reduces no-shows and gives your tracking something reliable to fire on.",
      },
      {
        type: "p",
        text: "None of this is novel. It is careful work that most teams skip while evaluating a new channel.",
      },
    ],
  },
];

export const homeFaqs = [
  {
    q: "How is Digimark different from a generalist agency?",
    a: "We run search and AI visibility as one programme. The same team handles technical SEO, content, digital PR and answer-engine optimisation, so you are not coordinating three vendors with three different theories about why traffic moved.",
  },
  {
    q: "Do you only work with large brands?",
    a: "No. We work with funded startups, mid-market brands and enterprise teams. What we need is a real commercial goal, access to data and someone on your side who can approve work quickly.",
  },
  {
    q: "How are engagements priced?",
    a: "Most retained work is a flat monthly fee scoped to deliverables, typically between $2,500 and $12,000 (or ₹1.5L–₹10L) per month. Project work — audits, builds, migrations — is quoted fixed-price after discovery.",
  },
  {
    q: "What happens in the first 30 days?",
    a: "Kickoff, access, a full technical and content audit, competitor and AI-visibility baseline, and a prioritised 90-day roadmap with owners and timelines. You approve the roadmap before execution starts.",
  },
  {
    q: "Can agencies resell your work?",
    a: "Yes. Our white-label pod delivers SEO, content, paid media and web builds under your brand, with your logo on reports and a single point of contact. Turnaround on new briefs is typically 48 hours.",
  },
  {
    q: "Can we cancel or pause?",
    a: "Retainers run on a 90-day initial term, then month to month with 30 days' notice. If you pause, you keep every asset, document and dashboard we built.",
  },
];

export const whiteLabelPoints = [
  {
    title: "Your brand, our delivery",
    body: "Every report, dashboard and deliverable carries your logo. We be client-facing as your team — or stay entirely behind the scenes.",
  },
  {
    title: "48-hour turnaround on briefs",
    body: "Send a requirement and get a scoped plan with timelines and pricing within two working days. No procurement delay.",
  },
  {
    title: "Senior-only delivery",
    body: "The people doing the work have an average of nine years' experience. We do not staff partner accounts with trainees.",
  },
  {
    title: "Predictable unit economics",
    body: "Fixed monthly pods and per-deliverable pricing that leave you healthy margin, with volume tiers as you grow.",
  },
  {
    title: "No poaching, ever",
    body: "Contracted non-solicitation. Your client relationships stay yours — including after an engagement ends.",
  },
  {
    title: "Capacity without hiring",
    body: "Scale from one SEO pod to a full search, content and paid team in weeks instead of a hiring cycle.",
  },
];

export const platforms = [
  "Google Ads",
  "Meta Ads",
  "LinkedIn Ads",
  "GA4",
  "Google Search Console",
  "Semrush",
  "Ahrefs",
  "Screaming Frog",
  "HubSpot",
  "Salesforce",
  "Shopify",
  "Webflow",
  "Contentful",
  "Sanity",
  "Vercel",
  "AWS",
];
