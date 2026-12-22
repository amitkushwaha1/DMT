export type WhiteLabelPage = {
  slug: string;
  name: string;
  title: string;
  lead: string;
  intro: string[];
  features: { title: string; body: string }[];
  facts: { value: string; label: string }[];
  faqs: { q: string; a: string }[];
};

export const whiteLabelPages: WhiteLabelPage[] = [
  {
    slug: "seo",
    name: "White label SEO",
    title: "SEO delivery under your logo, not ours.",
    lead: "Audits, technical fixes, content and reporting delivered by a senior pod that your clients never see. You keep the relationship and the margin.",
    intro: [
      "Most agencies can sell SEO. Fewer can staff it consistently at the quality the proposal promised. Our white-label SEO pod plugs that gap: a named strategist, an editor and a technical specialist working inside your process, on your templates, with your branding on every deliverable.",
      "You approve the roadmap and the client communication. We handle crawl analysis, ticket writing, content briefs, on-page execution, link acquisition and the monthly report — including a plain-English commentary your account manager can present without edits.",
    ],
    features: [
      { title: "Technical audits and developer tickets", body: "Prioritised fix lists with acceptance criteria your client's developers can action." },
      { title: "Content briefs and production", body: "Intent-mapped briefs, specialist writing and editing under your tone of voice." },
      { title: "Authority building", body: "Editorial links and digital PR outreach, reported by placement and relevance." },
      { title: "White-labelled reporting", body: "Dashboards and decks with your logo, colours and commentary." },
    ],
    facts: [
      { value: "48 hrs", label: "Brief turnaround" },
      { value: "5 days", label: "Typical pod start" },
      { value: "0", label: "Client poaching" },
    ],
    faqs: [
      { q: "Will you speak to our clients?", a: "Only if you want us to. We can be client-facing as your delivery team, or stay entirely behind the scenes with you presenting." },
      { q: "How do you handle quality control?", a: "Every deliverable passes a second reviewer before it reaches you. Technical work is checked against the live site, not just the crawl." },
      { q: "What is the minimum commitment?", a: "A 90-day initial term, then monthly. Most partners start with one account and add pods as they win more work." },
    ],
  },
  {
    slug: "ppc",
    name: "White label PPC",
    title: "Paid media your clients can measure.",
    lead: "Google, Meta and LinkedIn campaigns built, optimised and reported by a senior performance team — delivered as your in-house department.",
    intro: [
      "Paid accounts fail quietly: tracking drifts, budgets pace badly and the report still looks fine. Our white-label PPC pod rebuilds the account structure, fixes measurement and runs a disciplined test cycle, then hands you a readout that stands up to a finance review.",
      "We work in your client's ad accounts, under your agency's access, with your naming conventions and your reporting template. Nothing about the delivery points back to us.",
    ],
    features: [
      { title: "Account rebuild and structure", body: "Intent-tiered campaigns, negative keyword hygiene and budget rules that match margin." },
      { title: "Creative testing", body: "A monthly slate of static, motion and UGC concepts, with winners scaled on evidence." },
      { title: "Tracking and attribution", body: "Server-side conversions, offline imports and CRM reconciliation." },
      { title: "White-label reporting", body: "Weekly written readouts and a monthly deck in your branding." },
    ],
    facts: [
      { value: "≤ 2 wks", label: "To first live test" },
      { value: "No markup", label: "On media or tools" },
      { value: "1 lead", label: "Named media buyer" },
    ],
    faqs: [
      { q: "Do you charge a percentage of spend?", a: "No. Pods are flat monthly fees so the incentive stays on performance rather than spending more of your client's budget." },
      { q: "Can you work in our MCC?", a: "Yes. We request access at the appropriate level, follow your naming conventions and keep all billing with you." },
      { q: "What if the account is already healthy?", a: "Then we audit, document what is working and focus on incremental tests rather than rebuilding for the sake of it." },
    ],
  },
  {
    slug: "social-media",
    name: "White label social",
    title: "Social content that looks like your agency made it.",
    lead: "Strategy, design, short-form video and community management delivered quietly behind your brand.",
    intro: [
      "Social retainers are labour-intensive and hard to scale without hiring. Our white-label social pod gives you a strategist, a designer and an editor who produce a month of content in one sprint — with approvals that do not stall delivery.",
      "We build the content calendar around your client's commercial moments, not trending audio. Every asset is delivered in your template system, with captions, alt text and a publishing schedule.",
    ],
    features: [
      { title: "Monthly content sprints", body: "12–20 posts plus 6–8 short videos, planned and produced in one cycle." },
      { title: "Design and motion", body: "On-brand templates, carousels and edits delivered in your client's visual system." },
      { title: "Community playbooks", body: "Response templates, escalation rules and DM triage for your team." },
      { title: "Reporting", body: "Reach, saves and profile visits with a short monthly commentary." },
    ],
    facts: [
      { value: "12–20", label: "Posts per month" },
      { value: "6–8", label: "Short videos" },
      { value: "1 sprint", label: "Monthly production" },
    ],
    faqs: [
      { q: "Do you shoot original footage?", a: "We edit and produce from client or creator footage. Larger shoots are coordinated with vetted partners and quoted separately." },
      { q: "Whose templates do you use?", a: "Yours. We work inside your Figma or Canva system so every asset looks native to your agency." },
      { q: "Can you manage the accounts too?", a: "Yes — scheduling, publishing and community management can be included in the pod." },
    ],
  },
  {
    slug: "digital-marketing",
    name: "White label digital marketing",
    title: "A full marketing department, invisible to your clients.",
    lead: "SEO, paid, content, social and analytics coordinated by one delivery lead and reported under your brand.",
    intro: [
      "When a client buys 'digital marketing', they expect a joined-up plan. Most agencies assemble it from freelancers and hope the channels align. Our white-label digital pod runs the whole stack with one strategist accountable for the roadmap.",
      "You get a quarterly plan, monthly execution across the agreed channels, a single dashboard and one delivery contact. Your account team stays client-facing; we stay accountable for output.",
    ],
    features: [
      { title: "One integrated roadmap", body: "Search, paid, content and social sequenced so they reinforce each other." },
      { title: "Dedicated delivery lead", body: "A single owner for scope, quality and deadlines across every channel." },
      { title: "Consolidated reporting", body: "One dashboard and one commentary, white-labelled for your client." },
      { title: "Flexible channel mix", body: "Add or pause channels each quarter without renegotiating the whole contract." },
    ],
    facts: [
      { value: "5 channels", label: "Available in one pod" },
      { value: "1 lead", label: "Delivery accountability" },
      { value: "Quarterly", label: "Planning cycle" },
    ],
    faqs: [
      { q: "Can we start with two channels?", a: "Yes. Most partners begin with search and paid, then add content or social once reporting is trusted." },
      { q: "Who owns the strategy?", a: "We draft it; you approve and present it. The strategy is written in your template and tone." },
      { q: "How is pricing structured?", a: "A flat monthly pod fee based on channels and volume, with volume tiers as you add accounts." },
    ],
  },
  {
    slug: "link-building",
    name: "White label link building",
    title: "Editorial links without the network risk.",
    lead: "Data-led digital PR and outreach that earns placements from publications people actually read — delivered under your brand.",
    intro: [
      "Cheap links are easy to buy and expensive to recover from. Our white-label link pod earns coverage through original data, expert commentary and targeted outreach, then reports every placement with relevance and traffic context.",
      "You get a monthly coverage log you can send to clients without editing, plus the raw outreach data if they ask how it was done.",
    ],
    features: [
      { title: "Link gap analysis", body: "Competitor backlink profiles mapped to realistic angles for your client." },
      { title: "Data-led assets", body: "Surveys, benchmarks and tools built to be cited by journalists." },
      { title: "Journalist outreach", body: "Targeted pitching with follow-up discipline and exclusives where useful." },
      { title: "Placement reporting", body: "Referring domains, authority, relevance and referral traffic." },
    ],
    facts: [
      { value: "DR 40+", label: "Typical placement floor" },
      { value: "0", label: "Paid link networks" },
      { value: "90 days", label: "Campaign to coverage" },
    ],
    faqs: [
      { q: "Do you guarantee a number of links?", a: "No. We guarantee the work — research, assets and outreach — and report outcomes honestly. Volume depends on the story." },
      { q: "Are the links white-labelled?", a: "The coverage is public, but the reporting and relationship are yours. We do not mention our agency in outreach." },
      { q: "Can you clean up a bad profile?", a: "Yes. We audit, separate manipulative links from noise, prepare a disavow file and support a reconsideration request." },
    ],
  },
  {
    slug: "guest-posts",
    name: "White label guest posts",
    title: "Byline placements your clients will actually approve.",
    lead: "White label guest posting services: vetted publishers, original bylined articles and transparent placement reporting — no link farms, no spun content.",
    intro: [
      "Guest posting has a poor reputation because much of the market sells placements on low-quality sites. We run a smaller, more deliberate operation: real publishers, original articles written for their audience, and a clear record of what was published and why it was worth it.",
      "Your client's byline goes on the article. Your agency's logo goes on the report. Our name appears nowhere.",
    ],
    features: [
      { title: "Publisher vetting", body: "Traffic, editorial standards and topical relevance checked before any pitch." },
      { title: "Original articles", body: "Written by specialists, edited for the publisher's audience, never spun." },
      { title: "Byline management", body: "Author bios, headshots and links coordinated with your client." },
      { title: "Transparent reporting", body: "Live URLs, placement date, authority and referral data." },
    ],
    facts: [
      { value: "Vetted", label: "Every publisher" },
      { value: "Original", label: "Every article" },
      { value: "Live URL", label: "Every placement" },
    ],
    faqs: [
      {
        q: "What is white label guest posting?",
        a: "White label guest posting is a service where we research publishers, write and place original bylined articles under your client's name, and report every placement under your agency's brand. Your client sees your agency; our name stays off the article and the report.",
      },
      { q: "Can we choose the publishers?", a: "Yes. We send a shortlist with traffic and relevance data before anything is pitched." },
      { q: "Do you write the article?", a: "We can write, edit or polish a client draft. All articles are reviewed by a human editor before submission." },
      { q: "How long does a placement take?", a: "Typically four to eight weeks from approval, depending on publisher schedules." },
    ],
  },
  {
    slug: "web-development",
    name: "White label web development",
    title: "Fast, search-ready sites delivered as your build team.",
    lead: "Design and engineering for marketing sites and stores — with SEO, analytics and accessibility built in from the first commit.",
    intro: [
      "A website build can make or break an agency relationship. Our white-label web team handles design, Next.js engineering, CMS integration and migration, with your project manager in front of the client and our developers in the background.",
      "Every build ships with Core Web Vitals targets, structured data, redirect mapping and analytics configured — because retrofitting SEO after launch is the most expensive way to do it.",
    ],
    features: [
      { title: "UX and design", body: "Wireframes and high-fidelity screens in your client's brand system." },
      { title: "Next.js engineering", body: "Server-rendered, edge-cached builds with image optimisation and clean semantics." },
      { title: "CMS and migration", body: "Headless CMS setup, content migration and full redirect mapping." },
      { title: "Launch support", body: "QA, analytics validation and 60 days of post-launch monitoring." },
    ],
    facts: [
      { value: "90+", label: "Lighthouse target" },
      { value: "6–10 wks", label: "Typical build" },
      { value: "WCAG 2.2", label: "AA baseline" },
    ],
    faqs: [
      { q: "Do you work in our repo?", a: "Yes. We follow your branching, review and deployment process, and document everything for your team." },
      { q: "Can you design as well as build?", a: "Yes — or we can build from your existing designs and design system." },
      { q: "Who handles hosting?", a: "Whichever you prefer. We commonly deploy to Vercel, AWS or the client's existing infrastructure." },
    ],
  },
  {
    slug: "virtual-assistant",
    name: "White label virtual assistant",
    title: "Trained marketing support, billed as one seat.",
    lead: "Research, reporting, publishing and admin handled by a trained assistant who works inside your tools and your brand.",
    intro: [
      "Senior teams lose hours to work that does not need a senior. Our white-label VA service provides a trained marketing assistant who owns the repeatable tasks: publishing, reporting pulls, competitor tracking, outreach lists and inbox hygiene.",
      "They work in your project management tool, follow your SOPs and appear to your clients as part of your team. You get a weekly summary of what was completed.",
    ],
    features: [
      { title: "Content publishing", body: "CMS uploads, formatting, internal links and image optimisation." },
      { title: "Reporting support", body: "Dashboard refreshes, data pulls and first-draft commentary." },
      { title: "Research tasks", body: "Competitor tracking, prospect lists and SERP snapshots." },
      { title: "Admin and coordination", body: "Project notes, task hygiene and client portal updates." },
    ],
    facts: [
      { value: "1 seat", label: "Dedicated assistant" },
      { value: "Your tools", label: "Works inside your stack" },
      { value: "Weekly", label: "Completed-work summary" },
    ],
    faqs: [
      { q: "Is it full-time or part-time?", a: "Both. Most partners start with a part-time seat (80 hours a month) and scale up." },
      { q: "Who trains them?", a: "We do, on your SOPs. Onboarding typically takes one to two weeks." },
      { q: "Can they communicate with clients?", a: "Only through you, unless you explicitly want them client-facing under your brand." },
    ],
  },
  {
    slug: "ai-services",
    name: "White label AI services",
    title: "AI visibility, delivered as your capability.",
    lead: "Prompt tracking, entity work and citation building under your brand — so you can sell GEO before your competitors can spell it.",
    intro: [
      "Clients are starting to ask why competitors appear in ChatGPT answers. Most agencies do not have an answer yet. Our white-label AI pod gives you the capability immediately: baseline audits, entity architecture, citation building and monthly re-testing.",
      "You present the findings and the roadmap. We run the measurement and the execution, including the detailed work of correcting directories and pursuing citations.",
    ],
    features: [
      { title: "AI visibility baseline", body: "A fixed prompt set across six engines, with mention, citation and sentiment recorded." },
      { title: "Entity and fact architecture", body: "Canonical facts, schema and consistent profiles so models stop guessing." },
      { title: "Answer-ready content", body: "Definition blocks, comparisons and sourced statistics formatted to be quoted." },
      { title: "Monthly re-testing", body: "Prompt-level movement reported in your template, with next actions." },
    ],
    facts: [
      { value: "6 engines", label: "Monitored monthly" },
      { value: "50 prompts", label: "Per engagement" },
      { value: "48 hrs", label: "Audit turnaround" },
    ],
    faqs: [
      { q: "Can you guarantee citations?", a: "No, and nobody credible can. We improve the inputs that correlate with citation and measure movement honestly." },
      { q: "Do we need SEO capability already?", a: "It helps. GEO builds on crawlability, content quality and authority, so a weak SEO foundation limits results." },
      { q: "How is it reported?", a: "A white-labelled monthly report showing prompts, engines, mentions, citations and the work completed." },
    ],
  },
];

export const whiteLabelBySlug = Object.fromEntries(
  whiteLabelPages.map((p) => [p.slug, p])
) as Record<string, WhiteLabelPage>;
