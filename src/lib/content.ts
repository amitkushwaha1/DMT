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
  {
    slug: "how-llms-choose-sources",
    title: "How language models choose which sources to trust",
    excerpt:
      "Retrieval, corroboration and clean facts decide whether an assistant names you. Here is the part of AI visibility most teams skip.",
    category: "LLM optimisation",
    date: "2026-11-30",
    read: "9 min",
    author: "Digimark Editorial",
    featured: false,
    body: [
      {
        type: "p",
        text: "A language model does not browse the web the way a person does. It retrieves passages, weighs them against the question and assembles an answer from whichever sources agree. If you want to be one of those sources, you have to make the model's job easy at every step.",
      },
      { type: "h2", text: "First, you have to be retrievable" },
      {
        type: "p",
        text: "Retrieval starts with crawl access, clean HTML and a page that states its topic plainly. If the main content only appears after a client-side render, or the heading is a clever slogan instead of a subject, the passage is harder to match to a real question. Server-rendered text, descriptive headings and a short summary near the top do more for AI visibility than most schema tricks.",
      },
      { type: "h2", text: "Second, the claim has to be self-contained" },
      {
        type: "p",
        text: "Models quote passages, not pages. A sentence that begins 'as we mentioned above' is useless once it is lifted out of context. Write each key claim so it still makes sense on its own: name the entity, state the number, include the time frame. This is also better writing for humans who skim.",
      },
      { type: "h2", text: "Third, the rest of the web has to agree" },
      {
        type: "p",
        text: "When several independent sources describe your business the same way, the model treats that description as stable. When your site, directories and reviews disagree about what you do or where you operate, the answer gets vague or avoids you entirely. Fix the factual base before publishing another thought-leadership piece.",
      },
      { type: "h2", text: "Fourth, make the next step obvious" },
      {
        type: "p",
        text: "Assistants increasingly answer follow-up questions. A page that defines a term, compares options and links to a clear next action gives the model more useful material to work with. Thin pages that repeat one keyword give it nothing to recommend.",
      },
      {
        type: "p",
        text: "None of this replaces technical SEO or original research. It simply applies the same discipline to a new surface. Start with a fact sheet, a handful of buyer questions and a monthly check of what the engines actually say about you.",
      },
    ],
  },
  {
    slug: "answer-first-page-structure",
    title: "Answer-first pages: the structure that earns citations",
    excerpt:
      "A practical layout for service and explainer pages that works for readers, search snippets and AI answers at the same time.",
    category: "AEO",
    date: "2026-11-21",
    read: "7 min",
    author: "Digimark Editorial",
    featured: false,
    body: [
      {
        type: "p",
        text: "Answer-first does not mean short. It means the reader gets a usable answer before the background, the caveats and the sales pitch. That order helps people decide quickly, and it gives search and AI systems a clean passage to quote.",
      },
      { type: "h2", text: "Open with the direct answer" },
      {
        type: "p",
        text: "Use the first paragraph to say what the thing is, who it is for and what it costs in time or money. Save the history of the discipline for later. If the page cannot answer its own title in three sentences, the title is probably wrong.",
      },
      { type: "h2", text: "Turn headings into real questions" },
      {
        type: "p",
        text: "Headings should match how buyers ask, not how internal teams label projects. 'What does a technical audit include?' is more useful than 'Methodology'. Keep one idea per section so the passage stays coherent when it is extracted.",
      },
      { type: "h2", text: "Add evidence close to the claim" },
      {
        type: "p",
        text: "A number without a source is decoration. Put the source, date and scope next to the claim, not in a footnote three screens away. For agency pages, that may be a documented process, a platform reference or an anonymised pattern from delivery.",
      },
      { type: "h2", text: "Design for scanning without hiding depth" },
      {
        type: "p",
        text: "Short paragraphs, descriptive subheads and a summary box help readers who are deciding in a hurry. The detail still belongs on the page for the reader who needs to evaluate the work. Answer-first is an order of information, not a reason to remove it.",
      },
      {
        type: "p",
        text: "Apply the structure to your five most commercially important pages before touching the blog. The improvement is usually visible in engagement long before it shows up in rankings.",
      },
    ],
  },
  {
    slug: "local-search-signals-2026",
    title: "Local search signals that still move the map pack in 2026",
    excerpt:
      "Reviews, proximity and category clarity still decide local visibility. The tactics that actually change them, without chasing shortcuts.",
    category: "Local SEO",
    date: "2026-10-18",
    read: "8 min",
    author: "Digimark Editorial",
    featured: false,
    body: [
      {
        type: "p",
        text: "Local search is less mysterious than it looks. The map pack rewards businesses that are relevant, prominent and close to the searcher. Most local campaigns fail because they optimise the website and ignore the profile, or the reverse.",
      },
      { type: "h2", text: "Category and service clarity" },
      {
        type: "p",
        text: "Your primary category does most of the relevance work. Choose the one that matches the majority of revenue, then use secondary categories for genuine additional services. Stuffing every category you can find dilutes the signal and attracts enquiries you cannot serve.",
      },
      { type: "h2", text: "Reviews with substance" },
      {
        type: "p",
        text: "Volume helps, but specificity helps more. Ask satisfied customers to mention the service, the location and the outcome in their own words. Reply to every review, including the difficult ones, with a factual and calm response. That public record is part of your reputation.",
      },
      { type: "h2", text: "Location pages that are actually different" },
      {
        type: "p",
        text: "A city page that swaps the name and repeats the same three paragraphs is a liability. Include local demand, travel or service-area details, relevant case context and a genuine reason to choose the office. If you cannot write something specific, you probably do not need the page.",
      },
      { type: "h2", text: "Consistent business facts" },
      {
        type: "p",
        text: "Name, address, phone, hours and categories should match across your site, the profile, directories and industry listings. Inconsistency forces search engines to guess, and guessing rarely helps visibility.",
      },
      {
        type: "p",
        text: "Measure calls, direction requests and form fills by location, not just rankings. A map pack position that produces no contact is a vanity metric.",
      },
    ],
  },
  {
    slug: "paid-and-organic-one-model",
    title: "Why paid and organic need one measurement model",
    excerpt:
      "When the two channels report separately, both look better than they are. A single model of demand, contribution and incrementality fixes it.",
    category: "Strategy",
    date: "2026-10-02",
    read: "6 min",
    author: "Digimark Editorial",
    featured: false,
    body: [
      {
        type: "p",
        text: "Paid media teams are judged on return on ad spend. SEO teams are judged on sessions and rankings. Neither number tells you whether the business grew, and both can improve while the company stands still.",
      },
      { type: "h2", text: "Start with demand, not channels" },
      {
        type: "p",
        text: "Separate branded from non-branded demand, then separate new visitors from returning ones. A rise in branded clicks after a paid campaign may be a real halo effect, or it may be double counting the same person. The only way to know is to model the journey rather than the platform.",
      },
      { type: "h2", text: "Agree on one contribution metric" },
      {
        type: "p",
        text: "Choose a metric the finance team recognises: qualified pipeline, gross profit or contribution margin. Map every channel to it with explicit assumptions. When an assumption changes, the report should show what changed and why.",
      },
      { type: "h2", text: "Test incrementality where it matters" },
      {
        type: "p",
        text: "Not every channel needs a holdout, but the largest budgets do. A geo test or a short pause can tell you whether paid search is creating demand or collecting people who would have converted anyway. Run the test before scaling the budget, not after.",
      },
      { type: "h2", text: "Let organic inform paid" },
      {
        type: "p",
        text: "Search query data is the cheapest research you have. Terms that convert organically can seed paid campaigns; terms that convert in paid can justify new content. Treat the two as one learning loop instead of two competing departments.",
      },
      {
        type: "p",
        text: "The goal is not a perfect attribution model. It is a shared, honest view that helps the business decide where the next dollar should go.",
      },
    ],
  },
  {
    slug: "service-page-rebuild-notes",
    title: "Case notes: rebuilding a service page around buyer questions",
    excerpt:
      "A repeatable process for turning a generic service page into one that answers real questions and gives sales something to send.",
    category: "Case notes",
    date: "2026-09-12",
    read: "7 min",
    author: "Digimark Editorial",
    featured: false,
    body: [
      {
        type: "p",
        text: "Most service pages are written for the company that offers the service. They list capabilities, mention years of experience and end with a contact form. Buyers arrive with a different set of questions, and the page rarely answers them in order.",
      },
      { type: "h2", text: "Collect the questions before writing" },
      {
        type: "p",
        text: "Pull the last fifty sales emails, chat transcripts and search queries. Group them into themes: fit, process, cost, timing, risk and proof. Those themes become the page structure. If a question appears repeatedly in sales, it belongs on the page.",
      },
      { type: "h2", text: "Put scope and cost in plain language" },
      {
        type: "p",
        text: "Buyers do not need a fixed quote before a conversation, but they do need a range and a description of what changes it. State what is included, what is not and what the client has to provide. Clear boundaries build more trust than confidence.",
      },
      { type: "h2", text: "Show the work, not just the outcome" },
      {
        type: "p",
        text: "A process section with real steps, owners and deliverables is more convincing than a wall of logos. Explain what happens in the first two weeks, how decisions are made and how progress is reported. That is the information a buyer needs to feel safe.",
      },
      { type: "h2", text: "Give sales a page worth sending" },
      {
        type: "p",
        text: "The rebuilt page should replace three follow-up emails. If a prospect asks how the engagement works, the answer should be one link and one sentence. That is a useful test of whether the page is doing its job.",
      },
      {
        type: "p",
        text: "We run this rebuild for one priority service at a time. It is slower than rewriting everything at once, but it produces a page the team actually uses and a template the rest of the site can follow.",
      },
    ],
  },
  {
    slug: "social-proof-in-ai-answers",
    title: "Social proof that survives an AI answer",
    excerpt:
      "Your best testimonials may never be seen if they only live in a carousel. Here is how to make proof legible to people and machines.",
    category: "Social media",
    date: "2026-09-02",
    read: "6 min",
    author: "Digimark Editorial",
    featured: false,
    body: [
      {
        type: "p",
        text: "Social proof is usually trapped in images, video and third-party platforms. That is fine for a human scrolling a feed and useless for a search engine trying to understand whether your claims are credible. The fix is not to abandon visual proof; it is to publish a text version alongside it.",
      },
      { type: "h2", text: "Write the proof down" },
      {
        type: "p",
        text: "For each testimonial, publish the customer's role, the service used and the specific change they noticed. Keep it accurate and get permission. A short written quote with context outperforms a wall of anonymous logos.",
      },
      { type: "h2", text: "Keep proof near the claim" },
      {
        type: "p",
        text: "If a page says you respond within one business day, put the evidence next to that promise. If it says you work with a particular industry, show a relevant example nearby. Proof loses power when it is separated from the thing it supports.",
      },
      { type: "h2", text: "Make third-party signals consistent" },
      {
        type: "p",
        text: "Review platforms, directories and professional profiles should tell the same story as your site. A model or a buyer who finds conflicting descriptions will trust the more consistent source. Update the profiles you control before chasing new ones.",
      },
      { type: "h2", text: "Do not manufacture certainty" },
      {
        type: "p",
        text: "Invented statistics and vague 'industry-leading' claims are easy to detect and expensive to recover from. If the evidence is thin, say what you know and what you are still testing. Honest limits are more persuasive than perfect-sounding claims.",
      },
      {
        type: "p",
        text: "The test is simple: can a stranger repeat your proof accurately after reading it once? If not, it is decoration, not evidence.",
      },
    ],
  },
  {
    slug: "core-web-vitals-content-sites",
    title: "Core Web Vitals for content sites: where the milliseconds actually go",
    excerpt:
      "A field-first way to find the template that is slowing you down, without rebuilding the whole site for a lab score.",
    category: "Web & CRO",
    date: "2026-08-24",
    read: "8 min",
    author: "Digimark Editorial",
    featured: false,
    body: [
      {
        type: "p",
        text: "A green lab score is not the goal. The goal is a page that becomes usable quickly for real people on real devices. Field data, segmented by template, is the only reliable way to find where that is failing.",
      },
      { type: "h2", text: "Find the template, not the page" },
      {
        type: "p",
        text: "Group URLs by template: article, category, product, location and so on. One heavy template usually explains most of the poor URLs. Fixing it once is cheaper and more effective than optimising individual pages.",
      },
      { type: "h2", text: "Separate loading from interaction" },
      {
        type: "p",
        text: "Largest Contentful Paint is usually an image, font or hero component. Interaction to Next Paint is usually JavaScript on the main thread. Treat them as different problems with different owners. Adding another plugin rarely fixes either.",
      },
      { type: "h2", text: "Cut the work before the content" },
      {
        type: "p",
        text: "Third-party tags, chat widgets and consent tools often load before the article does. Defer what can wait, lazy-load what is below the fold and remove what nobody uses. Measure the cost of each tag; the results are often surprising.",
      },
      { type: "h2", text: "Design for the slow case" },
      {
        type: "p",
        text: "Reserve space for images and embeds, use system fonts as a fallback and avoid layout shifts caused by late banners. A page that looks calm while it loads feels faster than a prettier page that jumps around.",
      },
      {
        type: "p",
        text: "Set a budget, assign an owner and check field data monthly. Performance is a maintenance habit, not a one-off project.",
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
  {
    q: "What is Digimark Technologies?",
    a: "Digimark Technologies is a full-service digital marketing company headquartered at 30 N Gould St, Sheridan, Wyoming 82801, with a delivery team in India. We provide SEO, AI search optimisation (GEO and AEO), PPC, social media marketing, content, digital PR, web development and analytics as one integrated programme.",
  },
  {
    q: "What digital marketing services does Digimark Technologies offer?",
    a: "Our services cover technical SEO, local SEO, ecommerce and enterprise SEO, AI search and GEO, paid media and PPC, social media marketing, content and editorial, digital PR and link building, web design and development, conversion optimisation, analytics and GA4, email marketing, mobile marketing and full-service digital marketing.",
  },
  {
    q: "Does Digimark Technologies work with clients in India?",
    a: "Yes. Alongside our US office in Sheridan, Wyoming, our India team supports clients across India, the United States, the United Kingdom, Canada, the UAE and Australia. Call +91 9220235718 or email info@digimarktechnologies.com to speak with the team.",
  },
  {
    q: "How can I contact Digimark Technologies?",
    a: "Email info@digimarktechnologies.com, call +1 (202) 101 2930 (US) or +91 9220235718 (India), or use the contact form at digimarktechnologies.com/contact. Our office is at 30 N Gould St, Sheridan, Wyoming 82801.",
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
