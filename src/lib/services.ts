export type ServiceCategory = "Search" | "Demand" | "Build";

export type Service = {
  slug: string;
  name: string;
  navName: string;
  category: ServiceCategory;
  icon: string;
  short: string;
  hero: string;
  intro: string;
  highlights: { value: string; label: string }[];
  deliverables: { title: string; body: string }[];
  process: { title: string; body: string }[];
  faqs: { q: string; a: string }[];
  related: string[];
};

export const services: Service[] = [
  {
    slug: "seo-services",
    name: "SEO services",
    navName: "SEO services",
    category: "Search",
    icon: "search",
    short: "Technical, on-page and content SEO built around buying intent — not vanity keywords.",
    hero: "Be the result people click, not the tenth blue link they scroll past.",
    intro:
      "Most SEO programmes stall because they optimise for volume instead of revenue. We start with the money pages, fix the technical debt that suppresses them, then build topic coverage that earns authority. You get a roadmap you can defend in a board review, and reporting that ties rankings to pipeline.",
    highlights: [
      { value: "3–6 mo", label: "Typical time to compounding growth" },
      { value: "92%", label: "Of audits ship a fix list in week one" },
      { value: "1 lead", label: "Named strategist on your account" },
    ],
    deliverables: [
      {
        title: "Technical SEO audit & fixes",
        body: "Crawl budget, indexation, render paths, canonicals, internal linking and Core Web Vitals — delivered as a prioritised ticket list your developers can actually action.",
      },
      {
        title: "Keyword & intent mapping",
        body: "We cluster demand by intent and map every cluster to one page, so new content stops competing with pages you already own.",
      },
      {
        title: "On-page & template optimisation",
        body: "Titles, headings, schema, internal links and content structure rebuilt at template level, not page by page.",
      },
      {
        title: "Content production & refresh",
        body: "Specialist-written briefs and edits, plus a quarterly refresh cycle for pages that are losing position.",
      },
      {
        title: "Authority building",
        body: "Editorial links and digital PR earned through original data, expert commentary and genuine publisher relationships.",
      },
      {
        title: "Revenue reporting",
        body: "A live dashboard with rankings, non-brand clicks, assisted conversions and revenue by landing page.",
      },
    ],
    process: [
      {
        title: "Baseline & opportunity model",
        body: "We pull GSC, GA4, crawl data and competitor visibility into one model, then size the realistic upside per cluster.",
      },
      {
        title: "Fix the foundation",
        body: "Technical and template issues come first. Nothing new gets published on top of a broken crawl path.",
      },
      {
        title: "Build the topic engine",
        body: "Priority clusters get briefed, written, internally linked and shipped on a fixed monthly cadence.",
      },
      {
        title: "Measure, prune, compound",
        body: "Monthly reviews kill what is not working, refresh what is close, and reinvest in what converts.",
      },
    ],
    faqs: [
      {
        q: "How long before we see results?",
        a: "Technical fixes can move impressions within four to six weeks. Content and authority compound over three to six months, and most clients see meaningful pipeline impact between month four and month seven. Anyone promising page-one rankings in 30 days is guessing.",
      },
      {
        q: "Do you work with our in-house team?",
        a: "Yes. Around half our engagements run as an extension of an internal marketing team — we own strategy and technical work while your team handles brand, PR and product launches.",
      },
      {
        q: "What is included in the monthly retainer?",
        a: "Strategy, technical monitoring, content briefs and editing, on-page execution, link acquisition and reporting. Ad spend and third-party tools are billed at cost with no markup.",
      },
      {
        q: "Can you fix a site that was hit by a Google update?",
        a: "Usually. We start with a recovery audit that separates quality issues, technical suppression and lost links, then rebuild in that order. Recovery is rarely instant, but it is measurable.",
      },
    ],
    related: ["ai-search-optimisation", "content-marketing", "link-building"],
  },
  {
    slug: "ai-search-optimisation",
    name: "AI search & GEO",
    navName: "AI search & GEO",
    category: "Search",
    icon: "sparkles",
    short: "Get cited in ChatGPT, Gemini and Perplexity answers — not just ranked on Google.",
    hero: "Your next customer may never see a search results page. Make sure they still see you.",
    intro:
      "Answer engines summarise the web instead of listing it. They pick sources based on entity clarity, factual consistency and third-party corroboration. We audit how models currently describe your brand, close the gaps in your content and citation footprint, then track your share of voice across the prompts that matter to your category.",
    highlights: [
      { value: "6 engines", label: "Google AI, ChatGPT, Gemini, Claude, Perplexity, Copilot" },
      { value: "50 prompts", label: "Tracked per engagement" },
      { value: "Monthly", label: "Answer-level reporting" },
    ],
    deliverables: [
      {
        title: "AI visibility baseline",
        body: "We run a fixed prompt set across major answer engines and record whether you are mentioned, cited, both or absent — with the sources the model preferred.",
      },
      {
        title: "Entity & fact architecture",
        body: "A canonical fact sheet, schema markup and consistent naming across your site, profiles and directories so models stop confusing you with competitors.",
      },
      {
        title: "Answer-ready content",
        body: "Definition blocks, comparison tables, pricing clarity and sourced statistics formatted so retrieval systems can lift and attribute them cleanly.",
      },
      {
        title: "Citation & mention building",
        body: "Placements in the listicles, review sites, communities and publications that answer engines actually quote in your category.",
      },
      {
        title: "llms.txt & crawler access",
        body: "We review bot access rules, structured feeds and machine-readable summaries so assistants can read you without exposing private areas.",
      },
      {
        title: "Prompt-level tracking",
        body: "A monthly view of share of voice, sentiment and cited URLs by engine, with the specific content moves that shifted them.",
      },
    ],
    process: [
      {
        title: "Prompt discovery",
        body: "We mine sales calls, search data and community threads for the questions buyers genuinely ask an assistant.",
      },
      {
        title: "Gap analysis",
        body: "For each prompt we record who gets cited, why, and what evidence those sources provide that you do not.",
      },
      {
        title: "Build & corroborate",
        body: "Own the answer on your site, then corroborate it off-site through reviews, directories, PR and expert contributions.",
      },
      {
        title: "Re-test & iterate",
        body: "Because models change, we re-run the prompt set monthly and report movement rather than a one-off score.",
      },
    ],
    faqs: [
      {
        q: "Is GEO just SEO with a new name?",
        a: "They overlap heavily — crawlability, authority and clear content still matter. GEO adds entity consistency, citation corroboration and answer formatting. If your SEO foundation is weak, AI visibility work will not rescue it.",
      },
      {
        q: "Can you guarantee ChatGPT will mention us?",
        a: "No, and you should be sceptical of anyone who says yes. Models are probabilistic and change frequently. We can improve the inputs that correlate with being cited, and we measure outcomes honestly.",
      },
      {
        q: "Which engines do you track?",
        a: "Google AI Overviews and AI Mode, ChatGPT, Gemini, Claude, Perplexity and Microsoft Copilot. The exact mix depends on where your buyers actually research.",
      },
      {
        q: "How is this reported?",
        a: "A monthly answer-level report: prompt, engine, whether you appeared, which URL was cited, who else appeared, and the action taken that month.",
      },
    ],
    related: ["seo-services", "content-marketing", "link-building"],
  },
  {
    slug: "local-seo",
    name: "Local SEO",
    navName: "Local SEO",
    category: "Search",
    icon: "pin",
    short: "Own the map pack in every city you serve, with location pages that actually convert.",
    hero: "Win the three-pack in every neighbourhood you serve.",
    intro:
      "Local search is won on details: accurate profiles, consistent citations, genuine reviews and location pages that answer local intent instead of repeating the same paragraph with a different city name. We build that system, then measure calls, direction requests and booked appointments — not impressions.",
    highlights: [
      { value: "1 dashboard", label: "Every location, one view" },
      { value: "Weekly", label: "Review and Q&A monitoring" },
      { value: "Multi-city", label: "Scalable location templates" },
    ],
    deliverables: [
      {
        title: "Google Business Profile optimisation",
        body: "Categories, services, attributes, photos, products, Q&A and posting cadence managed across every verified location.",
      },
      {
        title: "Location page architecture",
        body: "A template that scales to hundreds of locations without duplicate content, with local proof, staff, pricing and directions.",
      },
      {
        title: "Citations & NAP consistency",
        body: "Core directory cleanup plus industry-specific listings where local buyers actually look.",
      },
      {
        title: "Review engine",
        body: "Automated review requests at the right moment in the customer journey, with response templates and escalation rules.",
      },
      {
        title: "Local content & links",
        body: "Neighbourhood guides, local sponsorships and community coverage that earn genuine local authority.",
      },
      {
        title: "Call & visit tracking",
        body: "Dynamic number insertion, direction clicks and form attribution so you can see which locations generate revenue.",
      },
    ],
    process: [
      {
        title: "Location audit",
        body: "Profile completeness, ranking grid by pin code, review velocity and competitor gaps per location.",
      },
      {
        title: "Standardise",
        body: "NAP data, categories, hours and naming fixed across the estate before any new content is built.",
      },
      {
        title: "Localise",
        body: "Unique location pages and content for the markets with real revenue potential — not every pin code on the map.",
      },
      {
        title: "Activate",
        body: "Reviews, posts, local links and paid support where the map pack is genuinely contested.",
      },
    ],
    faqs: [
      {
        q: "We have 40 locations. Can you handle that?",
        a: "Yes. We work from a location database and manage profiles through bulk tools, with a per-location health score so outliers get attention.",
      },
      {
        q: "Do reviews really move rankings?",
        a: "Review volume, recency and content influence local rankings and, more importantly, conversion. We build a compliant request flow — never incentivised or fake reviews.",
      },
      {
        q: "Can you fix a suspended Google Business Profile?",
        a: "We can prepare and file reinstatement appeals and fix the underlying policy issue. Outcomes depend on Google, so we set expectations honestly.",
      },
      {
        q: "Is local SEO worth it for a service business?",
        a: "If you serve customers in defined geographies, it is usually the fastest revenue channel you have. Map-pack leads close at a much higher rate than cold organic traffic.",
      },
    ],
    related: ["seo-services", "ppc-services", "web-design-development"],
  },
  {
    slug: "ppc-services",
    name: "PPC advertising",
    navName: "PPC advertising",
    category: "Demand",
    icon: "target",
    short: "Google, Meta and LinkedIn campaigns judged on pipeline, not clicks.",
    hero: "Buy attention where it is cheap. Measure it where it counts.",
    intro:
      "Paid media is a maths problem with a creative variable. We structure accounts around margin and intent, test creative in disciplined sprints, and report cost per qualified lead rather than cost per click. If a campaign cannot pay for itself, we say so early.",
    highlights: [
      { value: "≤ 2 wk", label: "To first meaningful test live" },
      { value: "Full-funnel", label: "Search, social, retargeting" },
      { value: "No markup", label: "On ad spend or tools" },
    ],
    deliverables: [
      {
        title: "Account architecture",
        body: "Campaign and ad-group structure rebuilt around intent tiers, geography and margin — so budget flows to what actually closes.",
      },
      {
        title: "Creative testing system",
        body: "A monthly test slate across hooks, formats and offers, with winners scaled and losers retired on evidence.",
      },
      {
        title: "Landing page & CRO",
        body: "Message-matched landing pages, form friction reduction and A/B tests that lift conversion rate before you raise budget.",
      },
      {
        title: "Tracking & attribution",
        body: "Server-side conversion tracking, offline import and CRM reconciliation so reported leads match booked revenue.",
      },
      {
        title: "Bidding & budget pacing",
        body: "Portfolio bidding, dayparting and geo weighting tuned weekly against pipeline, not platform-reported conversions.",
      },
      {
        title: "Weekly performance review",
        body: "A short written readout: what changed, what it cost, what we are testing next. No 40-slide decks.",
      },
    ],
    process: [
      {
        title: "Economics first",
        body: "We agree target CPA, margin and lead quality definitions before a single campaign is built.",
      },
      {
        title: "Structure & tracking",
        body: "Accounts, audiences and conversion events built properly. Bad tracking makes every later decision wrong.",
      },
      {
        title: "Test & scale",
        body: "Small controlled tests, then budget shifted to proven combinations. Scale is earned, not assumed.",
      },
      {
        title: "Expand",
        body: "New channels, geographies and remarketing layers added only once the core engine is profitable.",
      },
    ],
    faqs: [
      {
        q: "What is the minimum ad budget you work with?",
        a: "Usually around $3,000 or ₹2,00,000 per month in media spend. Below that, the learning cycle is too slow to optimise properly and we would rather be honest about it.",
      },
      {
        q: "Do you charge a percentage of ad spend?",
        a: "We use a flat monthly fee with a clear scope. Percentage-of-spend models reward agencies for spending more, which is the wrong incentive.",
      },
      {
        q: "Can you run ads without a big creative team?",
        a: "Yes. We produce static, motion and UGC-style creative in-house, and we can work with your brand team for larger shoots.",
      },
      {
        q: "How quickly can we launch?",
        a: "Tracking and account structure typically take one to two weeks. First campaigns usually go live inside three weeks of kickoff.",
      },
    ],
    related: ["social-media-marketing", "content-marketing", "web-design-development"],
  },
  {
    slug: "social-media-marketing",
    name: "Social media marketing",
    navName: "Social media marketing",
    category: "Demand",
    icon: "share",
    short: "Organic social and creator partnerships that build demand before the search happens.",
    hero: "Be remembered before someone starts typing.",
    intro:
      "Social rarely converts on the first touch — it creates the familiarity that makes search and sales easier. We build a focused presence around two or three platforms where your buyers actually spend time, with a content engine that survives busy weeks and a creator programme that produces assets you can reuse in ads.",
    highlights: [
      { value: "2–3", label: "Platforms, done properly" },
      { value: "Monthly", label: "Content sprints, not random posts" },
      { value: "Reusable", label: "Assets built for paid too" },
    ],
    deliverables: [
      {
        title: "Platform strategy",
        body: "Audience research, competitor benchmarking and a clear role for each platform — reach, credibility or conversion.",
      },
      {
        title: "Content engine",
        body: "Monthly themes, a shoot or design sprint, and a publishing calendar with approvals that do not block delivery.",
      },
      {
        title: "Short-form video",
        body: "Hooks, scripts, editing and captions for Reels, Shorts and TikTok — built in batches so volume is sustainable.",
      },
      {
        title: "Creator & expert partnerships",
        body: "Sourcing, briefing and managing creators and internal experts, with usage rights for paid amplification.",
      },
      {
        title: "Community management",
        body: "Comment moderation, DM triage and a response playbook that protects brand tone without slowing the sales team.",
      },
      {
        title: "Social reporting",
        body: "Reach, saves, profile visits, follower quality and assisted pipeline — not just likes.",
      },
    ],
    process: [
      {
        title: "Listen & position",
        body: "We map what your audience already shares and where competitors are weak, then choose a narrow content territory.",
      },
      {
        title: "Build the engine",
        body: "Templates, formats and a production rhythm so content ships every week without heroics.",
      },
      {
        title: "Distribute & amplify",
        body: "Organic first, then paid amplification on the posts that earn real engagement.",
      },
      {
        title: "Review & refine",
        body: "Monthly format reviews: double down on what holds attention past three seconds.",
      },
    ],
    faqs: [
      {
        q: "Do you handle design and video in-house?",
        a: "Yes — design, short-form editing and motion are in-house. Larger production shoots are coordinated with vetted partners.",
      },
      {
        q: "How many posts per month?",
        a: "Typically 12–20 posts plus 6–8 short videos, depending on platform mix and how much source material your team can supply.",
      },
      {
        q: "Will you work with our internal experts?",
        a: "That is usually the best content we make. We interview them, ghost-write, and build a repeatable format around their expertise.",
      },
      {
        q: "Can social support our SEO?",
        a: "Indirectly, yes — brand searches, creator mentions and community discussion all feed the signals that search and AI systems use.",
      },
    ],
    related: ["content-marketing", "ppc-services", "link-building"],
  },
  {
    slug: "content-marketing",
    name: "Content & editorial",
    navName: "Content & editorial",
    category: "Demand",
    icon: "pen",
    short: "Specialist-written content with a real editorial standard — briefed, edited, measured.",
    hero: "Content that earns trust before it earns rankings.",
    intro:
      "AI made average content free, which means average content is now invisible. We produce work that carries a point of view: original data, practitioner interviews and clear explanations from people who have done the job. Every piece is briefed against intent, edited by a human and measured after publication.",
    highlights: [
      { value: "100%", label: "Human-edited before publishing" },
      { value: "4–6 wk", label: "From brief to live page" },
      { value: "1 editor", label: "Named per account" },
    ],
    deliverables: [
      {
        title: "Editorial strategy",
        body: "Topic pillars, audience questions and a publishing cadence tied to commercial priorities — not a keyword dump.",
      },
      {
        title: "Research-backed briefs",
        body: "Search intent, competitor coverage, required evidence, internal links and a clear angle for every page.",
      },
      {
        title: "Specialist writing",
        body: "Writers matched to your category — fintech, healthcare, SaaS, manufacturing — with subject-matter review built in.",
      },
      {
        title: "Editing & fact-checking",
        body: "Structure, clarity, claims and citations checked before anything goes live. No unsourced statistics.",
      },
      {
        title: "Content refresh programme",
        body: "Quarterly pruning and updates for pages with declining impressions or outdated facts.",
      },
      {
        title: "Distribution",
        body: "Newsletter, social and sales enablement versions of every major asset so one piece of research works five ways.",
      },
    ],
    process: [
      {
        title: "Map the territory",
        body: "We define the questions you want to own and the evidence needed to own them credibly.",
      },
      {
        title: "Brief & interview",
        body: "Briefs include the angle, the sources and the internal expert interview where relevant.",
      },
      {
        title: "Write & edit",
        body: "Draft, subject review, edit, fact-check, design. Two rounds, fixed timelines.",
      },
      {
        title: "Publish & measure",
        body: "We track impressions, engagement, assisted conversions and citations — then refresh what is close to breaking through.",
      },
    ],
    faqs: [
      {
        q: "Do you use AI to write?",
        a: "We use it for research summaries and outline drafts. Final copy is written and edited by humans, with sources verified. Publishing unedited AI output is how brands end up sounding identical.",
      },
      {
        q: "Who writes for regulated industries?",
        a: "Writers with domain experience, plus a compliance review step. Healthcare and finance content goes through subject-matter and legal checks before publishing.",
      },
      {
        q: "How many pieces per month?",
        a: "Most engagements produce 4–8 substantial pieces per month, plus refreshes. Quality and internal linking matter more than volume.",
      },
      {
        q: "Can you work with our existing CMS?",
        a: "Yes — WordPress, Webflow, Contentful, Sanity, HubSpot and custom headless setups. We publish directly or hand off clean, formatted drafts.",
      },
    ],
    related: ["seo-services", "ai-search-optimisation", "social-media-marketing"],
  },
  {
    slug: "link-building",
    name: "Digital PR & links",
    navName: "Digital PR & links",
    category: "Demand",
    icon: "link",
    short: "Editorial links and brand mentions earned with original data — never a link farm.",
    hero: "Authority you can point to, from publishers people actually read.",
    intro:
      "Links still move rankings, but the tactics that used to work now actively damage sites. We earn coverage by giving journalists and publishers something worth citing: original research, expert commentary and useful tools. Every placement is vetted for relevance, traffic and editorial standards.",
    highlights: [
      { value: "DR 40+", label: "Typical placement threshold" },
      { value: "0", label: "Paid link networks. Ever." },
      { value: "90 days", label: "Typical campaign to coverage" },
    ],
    deliverables: [
      {
        title: "Link gap analysis",
        body: "Who links to your competitors, which of those pages earn traffic, and where you have a realistic angle to be included.",
      },
      {
        title: "Original research & assets",
        body: "Surveys, data studies, benchmarks and calculators built to be cited — the most reliable way to earn links at scale.",
      },
      {
        title: "Digital PR outreach",
        body: "Journalist targeting with real pitches, follow-up discipline and a media list built around your category.",
      },
      {
        title: "Expert commentary",
        body: "Positioning your spokespeople in journalist request platforms and industry publications.",
      },
      {
        title: "Unlinked mention reclamation",
        body: "Finding brand mentions without links and converting them into attributable coverage.",
      },
      {
        title: "Toxic link review",
        body: "Identifying spammy inbound links and deciding, with evidence, when disavowing is actually appropriate.",
      },
    ],
    process: [
      {
        title: "Find the angle",
        body: "We look for data you already own or can collect cheaply, then test whether the story is genuinely newsworthy.",
      },
      {
        title: "Build the asset",
        body: "Design, copy and methodology that survive a journalist's scrutiny.",
      },
      {
        title: "Pitch",
        body: "Targeted outreach to relevant writers, with exclusives where they increase the chance of coverage.",
      },
      {
        title: "Report & reuse",
        body: "Coverage log with link type, authority and referral traffic — plus a plan to extend the winning story.",
      },
    ],
    faqs: [
      {
        q: "How many links do we get per month?",
        a: "It depends on the campaign. A good data study might earn 15–40 referring domains in a quarter; reactive commentary earns fewer but faster. We report on quality and relevance, not a guaranteed count.",
      },
      {
        q: "Do you buy links?",
        a: "No. We pay for research, design and outreach time. Any agency selling guaranteed links at a fixed price is selling placements, and that carries risk.",
      },
      {
        q: "Are nofollow links useful?",
        a: "Yes — for brand discovery, referral traffic and AI corroboration. We care about the mention and the audience, not only the attribute.",
      },
      {
        q: "Can you help with a manual action?",
        a: "We audit the profile, separate genuinely manipulative links from noise, prepare a disavow file and support the reconsideration request.",
      },
    ],
    related: ["seo-services", "ai-search-optimisation", "content-marketing"],
  },
  {
    slug: "web-design-development",
    name: "Web development",
    navName: "Web development",
    category: "Build",
    icon: "code",
    short: "Fast, accessible, search-ready sites built in Next.js — designed to convert, not just impress.",
    hero: "A website that loads fast, ranks well and makes the next step obvious.",
    intro:
      "Design and performance are the same conversation. We build marketing sites and storefronts in modern stacks, with Core Web Vitals, structured data and analytics treated as design requirements — not a cleanup job after launch. Then we keep iterating based on what visitors actually do.",
    highlights: [
      { value: "90+", label: "Target Lighthouse performance" },
      { value: "WCAG 2.2", label: "AA accessibility baseline" },
      { value: "6–10 wk", label: "Typical marketing site build" },
    ],
    deliverables: [
      {
        title: "UX & conversion design",
        body: "Wireframes and high-fidelity design grounded in user research, analytics and competitor teardowns.",
      },
      {
        title: "Design system",
        body: "Reusable components, type scale and tokens so your team can extend the site without breaking it.",
      },
      {
        title: "Next.js engineering",
        body: "Server-rendered, edge-cached builds with image optimisation, clean semantics and structured data baked in.",
      },
      {
        title: "CMS integration",
        body: "Headless CMS setup with editor-friendly templates, preview environments and role-based publishing.",
      },
      {
        title: "Technical SEO & analytics",
        body: "Redirect mapping, sitemaps, schema, GA4/GTM, consent handling and server-side conversion tracking.",
      },
      {
        title: "Care & iteration",
        body: "Post-launch monitoring, CRO experiments and a monthly release cadence for improvements.",
      },
    ],
    process: [
      {
        title: "Discovery & architecture",
        body: "Audience, content inventory, sitemap and measurement plan agreed before design begins.",
      },
      {
        title: "Design",
        body: "Key templates and components designed first, then the full page set and responsive states.",
      },
      {
        title: "Build & QA",
        body: "Component-driven development with accessibility, performance and SEO checks in every pull request.",
      },
      {
        title: "Launch & improve",
        body: "Migration with redirects and monitoring, then a structured CRO roadmap for the following quarter.",
      },
    ],
    faqs: [
      {
        q: "Do you work with our existing brand guidelines?",
        a: "Yes. We extend your brand into a digital system rather than replacing it — unless the guidelines themselves are the conversion problem.",
      },
      {
        q: "Can you migrate an existing site without losing rankings?",
        a: "That is a core part of the work: full URL mapping, redirect rules, internal link updates and post-launch crawl monitoring for the first 60 days.",
      },
      {
        q: "Which stack do you recommend?",
        a: "Next.js with a headless CMS for most marketing sites. Shopify or a headless commerce layer for stores. We choose based on your team's ability to maintain it.",
      },
      {
        q: "Do you offer ongoing support?",
        a: "Yes — monthly care plans covering updates, monitoring, small enhancements and CRO experiments.",
      },
    ],
    related: ["seo-services", "ppc-services", "content-marketing"],
  },
  {
    slug: "ecommerce-seo",
    name: "Ecommerce SEO",
    navName: "Ecommerce SEO",
    category: "Search",
    icon: "cart",
    short: "Category architecture, product content and technical SEO for stores that live on organic.",
    hero: "Make the catalogue the result shoppers click — and trust.",
    intro:
      "Ecommerce search is a structural problem before it is a content problem. Faceted URLs, thin product pages and template bloat quietly cap revenue. We rebuild the taxonomy, give collections a reason to rank and fix the templates that decide whether a shopper stays.",
    highlights: [
      { value: "2.4x", label: "Typical organic revenue lift in year one" },
      { value: "-60%", label: "Crawl waste after faceted-nav clean-up" },
      { value: "£0", label: "Extra ad spend required" },
    ],
    deliverables: [
      {
        title: "Catalogue architecture",
        body: "Category and collection hierarchy rebuilt around demand and margin, with one canonical page per buying job.",
      },
      {
        title: "Faceted navigation control",
        body: "Parameter rules, canonicals and robots directives so Google crawls money pages instead of colour variants.",
      },
      {
        title: "Collection & product content",
        body: "Buying guides, comparison copy and product detail that answer objections without turning every page into an essay.",
      },
      {
        title: "Template performance",
        body: "Core Web Vitals work on the templates that carry most revenue — mobile collection and product pages first.",
      },
      {
        title: "Internal linking & merchandising",
        body: "Links, breadcrumbs and related products aligned to what actually sells, not what the theme defaults to.",
      },
      {
        title: "Feed & marketplace alignment",
        body: "Google Shopping feed hygiene and marketplace pages kept consistent with the store's own content.",
      },
    ],
    process: [
      {
        title: "Revenue-weighted audit",
        body: "We start from revenue by category, then map technical issues and content gaps against commercial value.",
      },
      {
        title: "Fix the crawl",
        body: "Facets, pagination, canonicals and sitemaps corrected before any new content is published.",
      },
      {
        title: "Rebuild the money pages",
        body: "Top categories and bestsellers get new structure, copy and internal links in revenue order.",
      },
      {
        title: "Scale & measure",
        body: "Templates and briefs are rolled to the long tail, with revenue and conversion tracked by landing page.",
      },
    ],
    faqs: [
      {
        q: "Do you work with Shopify and headless stores?",
        a: "Yes — Shopify, Shopify Plus, WooCommerce, Magento, BigCommerce and headless setups on Next.js or Hydrogen. We work with your developers or ours.",
      },
      {
        q: "Can you write product descriptions at scale?",
        a: "We build a template and tone guide, write the top 10–15% of SKUs by revenue, and give your team a repeatable brief for the rest.",
      },
      {
        q: "Should we index filter combinations?",
        a: "Only the ones with real search demand and a distinct intent. Everything else is canonicalised or blocked. We decide with data, not blanket rules.",
      },
      {
        q: "How long until revenue moves?",
        a: "Technical fixes often show within 4–6 weeks. Category and content work compounds over 3–6 months, with the biggest gains usually in the second quarter.",
      },
    ],
    related: ["seo-services", "content-marketing", "web-design-development"],
  },
  {
    slug: "enterprise-seo",
    name: "Enterprise SEO",
    navName: "Enterprise SEO",
    category: "Search",
    icon: "building",
    short: "Governance, migrations and multi-market search programmes that survive real organisations.",
    hero: "Search governance for brands with more pages than people.",
    intro:
      "Enterprise search fails on coordination, not tactics. Releases break redirects, regional teams duplicate content, and nobody owns the template. We install a governance model, a release checklist and an operating rhythm that keeps visibility intact while the business ships.",
    highlights: [
      { value: "Multi-market", label: "One architecture, local execution" },
      { value: "6-week", label: "Release QA and crawl monitoring" },
      { value: "1 owner", label: "Named strategist in your standups" },
    ],
    deliverables: [
      {
        title: "Search governance model",
        body: "Decision rights, templates, naming conventions and an approval path so teams stop undoing each other's work.",
      },
      {
        title: "Migration & release QA",
        body: "Redirect maps, parity checks and post-release crawl monitoring for every major deploy — not just the big replatform.",
      },
      {
        title: "Scalable information architecture",
        body: "Facet, locale and product-line rules that hold across markets and business units.",
      },
      {
        title: "Entity & structured data at scale",
        body: "Organisation, product and FAQ schema generated from source data, with validation in CI where possible.",
      },
      {
        title: "Editorial operations",
        body: "Briefs, review SLAs and a content calendar that regional teams can execute without central bottlenecks.",
      },
      {
        title: "Executive reporting",
        body: "A single view of visibility, demand capture and pipeline by market, brand and template — reconciled with CRM.",
      },
    ],
    process: [
      {
        title: "Audit the operating model",
        body: "Who ships, who approves, where releases break. The technical audit is the easy half.",
      },
      {
        title: "Stabilise",
        body: "Fix indexation, redirects and template debt, and put monitoring in place before scaling content.",
      },
      {
        title: "Systemise",
        body: "Playbooks, QA gates and dashboards embedded into your existing delivery process.",
      },
      {
        title: "Scale by market",
        body: "Localisation and authority work prioritised by revenue potential, not by request volume.",
      },
    ],
    faqs: [
      {
        q: "Do you replace our in-house SEO team?",
        a: "Rarely. Most enterprise engagements are a partnership: we own architecture, governance and reporting while your team owns day-to-day publishing and stakeholder relationships.",
      },
      {
        q: "Can you work across multiple languages?",
        a: "Yes. We build hreflang and locale architecture with local editors or vetted translators — machine translation alone is not enough for commercial pages.",
      },
      {
        q: "Our replatform is in six months. When should we start?",
        a: "Now. URL mapping, content parity and template requirements need to be agreed before design is locked. Retrofitting SEO after build is the most expensive way to do it.",
      },
      {
        q: "How do you report to the board?",
        a: "A quarterly one-pager: visibility by market, non-brand demand capture, pipeline influenced and the risks on the roadmap. No 80-slide decks.",
      },
    ],
    related: ["seo-services", "analytics-and-ga4", "ai-search-optimisation"],
  },
  {
    slug: "conversion-optimisation",
    name: "Conversion optimisation",
    navName: "Conversion optimisation",
    category: "Demand",
    icon: "bolt",
    short: "Research-led CRO: find the friction, test the fix, prove the lift on revenue.",
    hero: "Traffic is rented. Conversion is owned.",
    intro:
      "Most sites do not have a traffic problem; they have a decision problem. We study how real visitors hesitate, form hypotheses about why, and test the fixes in disciplined cycles. Every test is measured on revenue or qualified leads, not button colours.",
    highlights: [
      { value: "+34%", label: "Median lift across tested funnels" },
      { value: "4 wk", label: "Research to first live test" },
      { value: "±95%", label: "Statistical confidence before scaling" },
    ],
    deliverables: [
      {
        title: "Behavioural research",
        body: "Session replays, funnel analysis, exit surveys and five customer interviews per cycle — the 'why' behind the drop-off.",
      },
      {
        title: "Funnel & form analytics",
        body: "Event tracking on every step, segmented by source and device, so tests are not built on vanity metrics.",
      },
      {
        title: "Hypothesis backlog",
        body: "A scored list of testable changes ranked by expected impact, effort and evidence.",
      },
      {
        title: "Design & build tests",
        body: "Variants built in your stack or ours, QA'd across devices and shipped without breaking analytics.",
      },
      {
        title: "Landing page systems",
        body: "Repeatable templates for paid and organic campaigns, with message match baked in.",
      },
      {
        title: "Readouts & rollout",
        body: "Plain-English results with confidence intervals, plus the winning pattern rolled into the design system.",
      },
    ],
    process: [
      {
        title: "Baseline",
        body: "Agree the primary metric, current rate and the minimum detectable effect before touching anything.",
      },
      {
        title: "Research",
        body: "Combine analytics, recordings and interviews to locate the highest-friction step.",
      },
      {
        title: "Test",
        body: "Ship one well-powered test at a time. No overlapping changes that make attribution impossible.",
      },
      {
        title: "Institutionalise",
        body: "Winners become templates; losers become documented learnings. The site compounds.",
      },
    ],
    faqs: [
      {
        q: "How much traffic do we need?",
        a: "Around 10,000 monthly sessions to run reliable A/B tests on a typical conversion rate. Below that we use qualitative research and sequential changes instead of pretending a test is significant.",
      },
      {
        q: "Which tools do you use?",
        a: "GA4, Hotjar or Clarity, and whichever testing platform you already own — VWO, Optimizely, GrowthBook or a custom setup. We do not force a licence.",
      },
      {
        q: "Will this conflict with our SEO programme?",
        a: "No. We test content and layout without cloaking or redirect tricks, and we check that variants keep crawlable HTML and structured data intact.",
      },
      {
        q: "Can you just fix the form?",
        a: "Sometimes that is the whole job. If the evidence points to one high-friction step, we would rather fix it in a week than sell a six-month programme.",
      },
    ],
    related: ["ppc-services", "analytics-and-ga4", "web-design-development"],
  },
  {
    slug: "analytics-and-ga4",
    name: "Analytics & GA4",
    navName: "Analytics & GA4",
    category: "Build",
    icon: "chart",
    short: "Tracking that reconciles with your CRM — so the next decision is based on truth.",
    hero: "If the dashboard lies, every decision after it is wrong.",
    intro:
      "Consent mode misconfigurations, duplicate events and unattributed leads make marketing look better or worse than it is. We rebuild measurement from the event taxonomy up, reconcile it with your CRM, and hand over a dashboard your finance team will actually trust.",
    highlights: [
      { value: "1 source", label: "Truth across ads, web and CRM" },
      { value: "Server-side", label: "Tagging where it matters" },
      { value: "90 days", label: "Historical data validation" },
    ],
    deliverables: [
      {
        title: "Measurement audit",
        body: "Event taxonomy, conversion definitions, consent setup and attribution reviewed end to end.",
      },
      {
        title: "GA4 & GTM rebuild",
        body: "Clean event naming, parameters and triggers, with a documented data layer for developers.",
      },
      {
        title: "Server-side tagging",
        body: "A server container where privacy, ad-blockers or iOS restrictions are distorting your data.",
      },
      {
        title: "CRM reconciliation",
        body: "Offline conversion imports and lead-quality feedback so platforms optimise for closed revenue.",
      },
      {
        title: "Dashboards & alerts",
        body: "Looker Studio or your BI tool, with anomaly alerts for traffic, conversion and spend.",
      },
      {
        title: "Team enablement",
        body: "Documentation, a naming convention and a short training session so the setup survives staff changes.",
      },
    ],
    process: [
      {
        title: "Audit",
        body: "Trace every conversion from click to CRM. Most accounts have two or three versions of the truth.",
      },
      {
        title: "Define",
        body: "Agree one event taxonomy and conversion set with marketing, sales and finance in the room.",
      },
      {
        title: "Implement",
        body: "GTM, consent mode and server-side tagging built in a staging container and validated before release.",
      },
      {
        title: "Verify & hand over",
        body: "Compare 30 days of old and new data, document everything, then train the team.",
      },
    ],
    faqs: [
      {
        q: "Do we need BigQuery?",
        a: "Only if you want raw-event analysis or long retention beyond GA4's limits. For most mid-market teams, a clean GA4 property plus Looker Studio is enough.",
      },
      {
        q: "Can you fix historical data?",
        a: "No — history cannot be rewritten. We document the break, mark the date, and rebuild forward so comparisons are honest from that point.",
      },
      {
        q: "How do you handle consent?",
        a: "We implement consent mode v2 with your CMP, test accepted and rejected paths, and model only where legally appropriate. We do not fabricate conversions.",
      },
      {
        q: "Is this a one-off project?",
        a: "The build is a project; monitoring is ongoing. Most clients keep a small monthly retainer for QA, new events and reporting changes.",
      },
    ],
    related: ["seo-services", "ppc-services", "conversion-optimisation"],
  },
  {
    slug: "email-marketing",
    name: "Email marketing",
    navName: "Email marketing",
    category: "Demand",
    icon: "mail",
    short: "Lifecycle email and nurture flows that turn captured demand into booked calls.",
    hero: "The cheapest channel you already own.",
    intro:
      "Most lists are a graveyard of one-off newsletters. We build the flows that actually move revenue: welcome, nurture, re-engagement and post-purchase sequences, segmented by intent and written like a human being.",
    highlights: [
      { value: "3–5", label: "Core flows built in the first month" },
      { value: "18%", label: "Typical lift in booked calls" },
      { value: "1 list", label: "One clean, consented database" },
    ],
    deliverables: [
      { title: "List and consent audit", body: "Clean the database, fix consent records and remove dead weight before sending anything." },
      { title: "Lifecycle flows", body: "Welcome, nurture, re-engagement and post-purchase sequences mapped to real behaviour." },
      { title: "Segmentation", body: "Intent, lifecycle stage and product interest used to decide who gets which message." },
      { title: "Copy and design", body: "Plain-text-first emails that look like a person wrote them, not a template." },
      { title: "Deliverability", body: "Authentication, warm-up and list hygiene so the inbox actually receives you." },
      { title: "Reporting", body: "Revenue per email, flow performance and list health, not just open rates." },
    ],
    process: [
      { title: "Audit", body: "Consent, deliverability, current flows and the gaps in the lifecycle." },
      { title: "Build", body: "Core flows written, designed and automated in your ESP." },
      { title: "Launch", body: "Controlled rollout with deliverability monitoring and A/B tests." },
      { title: "Optimise", body: "Monthly review of flow revenue, drop-off points and new segments." },
    ],
    faqs: [
      { q: "Which ESP do you use?", a: "Whatever you already pay for — Klaviyo, HubSpot, Mailchimp, Brevo or Customer.io. We do not force a migration." },
      { q: "Can you write the emails?", a: "Yes. Copy, design and build are included, with your brand tone documented first." },
      { q: "How often should we send?", a: "Less than most agencies suggest. One useful campaign a month plus behaviour-triggered flows usually beats weekly noise." },
      { q: "Is this GDPR-safe?", a: "We work with consent records, suppression lists and clear unsubscribe paths. Purchased lists are not used." },
    ],
    related: ["content-marketing", "analytics-and-ga4", "conversion-optimisation"],
  },
  {
    slug: "mobile-marketing",
    name: "Mobile marketing services",
    navName: "Mobile marketing services",
    category: "Demand",
    icon: "phone",
    short: "App store visibility, push and SMS programmes for mobile-first products.",
    hero: "Meet customers on the device they never put down.",
    intro:
      "Mobile marketing is not desktop campaigns shrunk down. App store search, push notifications and SMS each have their own rules, and each is easy to damage with the wrong frequency. We build programmes that earn attention instead of interrupting it.",
    highlights: [
      { value: "ASO", label: "Store listing and keyword work" },
      { value: "2–4", label: "Push campaigns a month, not 20" },
      { value: "SMS", label: "Compliant, consented, useful" },
    ],
    deliverables: [
      { title: "App store optimisation", body: "Title, subtitle, keywords, screenshots and ratings strategy per store." },
      { title: "Push strategy", body: "Segmented, behaviour-triggered notifications with frequency caps." },
      { title: "SMS programmes", body: "Booking reminders, re-engagement and transactional messages with consent trails." },
      { title: "Mobile landing pages", body: "Fast, thumb-friendly pages for paid and organic mobile traffic." },
      { title: "Deep linking", body: "Campaign traffic routed to the right screen instead of a generic home tab." },
      { title: "Measurement", body: "Install attribution, in-app events and revenue by channel." },
    ],
    process: [
      { title: "Audit", body: "Store listings, install funnel, notification performance and consent setup." },
      { title: "Fix the listing", body: "Creative, keywords and ratings plan for each store." },
      { title: "Build journeys", body: "Onboarding, activation and win-back flows triggered by behaviour." },
      { title: "Measure", body: "Install quality, retention and revenue per cohort." },
    ],
    faqs: [
      { q: "Do you build apps?", a: "We build them through our web and product team, and market apps built by others." },
      { q: "Can you improve ratings?", a: "We can prompt happy users at the right moment and respond to reviews. We never incentivise or fake ratings." },
      { q: "Is SMS worth it?", a: "For appointment-based businesses, often yes. For most B2B brands, email and push do the job with less friction." },
      { q: "How do you handle privacy?", a: "Consent-first collection, clear opt-outs and no purchased lists." },
    ],
    related: ["ppc-services", "social-media-marketing", "analytics-and-ga4"],
  },
  {
    slug: "digital-marketing",
    name: "Digital marketing services",
    navName: "Digital marketing agency",
    category: "Demand",
    icon: "compass",
    short: "One integrated programme across search, paid, content and social — with a single owner.",
    hero: "A marketing department that shares one plan.",
    intro:
      "Channel-by-channel agencies optimise their own slice and blame the others when the number misses. We run one roadmap across search, paid, content and social, with a single strategist accountable for the whole funnel.",
    highlights: [
      { value: "5", label: "Channels, one roadmap" },
      { value: "1", label: "Accountable strategist" },
      { value: "Quarterly", label: "Planning and reset" },
    ],
    deliverables: [
      { title: "Integrated strategy", body: "One plan sequencing search, paid, content and social against commercial targets." },
      { title: "Channel execution", body: "Specialists deliver each channel, coordinated by your strategist." },
      { title: "Creative and content", body: "Assets designed once and adapted across organic and paid." },
      { title: "Conversion layer", body: "Landing pages and forms built for the traffic each channel sends." },
      { title: "Measurement", body: "One dashboard, CRM reconciliation and a monthly written review." },
      { title: "Quarterly reset", body: "Budget and priorities reallocated based on what actually produced pipeline." },
    ],
    process: [
      { title: "Diagnose", body: "Audit every channel, the handoffs between them and the measurement layer." },
      { title: "Plan", body: "A quarterly roadmap with owners, budgets and expected outcomes." },
      { title: "Execute", body: "Two-week delivery cycles across the agreed channels." },
      { title: "Review", body: "Monthly performance review and a quarterly strategy reset." },
    ],
    faqs: [
      { q: "Can we start with one channel?", a: "Yes. Most clients begin with search or paid, then add channels once reporting is trusted." },
      { q: "Who owns the strategy?", a: "A named strategist, supported by channel specialists. You always know who is accountable." },
      { q: "How is it priced?", a: "A flat monthly fee based on channels and scope, with volume tiers for larger programmes." },
      { q: "Do you replace our in-house team?", a: "Rarely. We usually fill the gaps and give your team a plan they can execute alongside us." },
    ],
    related: ["seo-services", "ppc-services", "social-media-marketing"],
  },
];

export const servicesBySlug = Object.fromEntries(services.map((s) => [s.slug, s])) as Record<
  string,
  Service
>;

export const serviceCategories: { name: ServiceCategory; blurb: string }[] = [
  { name: "Search", blurb: "Earn demand on Google and inside AI answers." },
  { name: "Demand", blurb: "Create and capture demand across paid, social and content." },
  { name: "Build", blurb: "Ship the site and systems that make growth stick." },
];
