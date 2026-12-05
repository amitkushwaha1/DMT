export type ProductPage = {
  slug: string;
  eyebrow: string;
  title: string;
  lead: string;
  meta: string;
  intro: string[];
  features: { title: string; body: string }[];
  featuresHeading: { eyebrow: string; title: string; lead?: string };
  steps: { title: string; body: string }[];
  stepsHeading: { eyebrow: string; title: string; lead?: string };
  facts: { value: string; label: string }[];
  faqs: { q: string; a: string }[];
  related: { label: string; href: string }[];
};

export const products: ProductPage[] = [
  {
    slug: "ai-marketing",
    eyebrow: "AI marketing",
    title: "Marketing that responds while the lead is still interested.",
    lead: "We connect search, paid media, lead capture and follow-up into one automated loop — so enquiries are answered in minutes, not the next working day.",
    meta: "Lead capture · Qualification · Follow-up · Reporting",
    intro: [
      "Most marketing teams do not lose leads because the traffic is wrong. They lose them because nobody replied fast enough. The average B2B enquiry waits hours for a first response, and the buyer has usually spoken to someone else by then.",
      "We design the automation layer around your existing stack: forms and calls feed a CRM, leads are scored and routed, and follow-ups go out within minutes. Every step is logged, so attribution stops being a guess.",
    ],
    features: [
      { title: "Instant lead response", body: "Forms and calls trigger an immediate acknowledgement, with routing to the right person or calendar." },
      { title: "Qualification and scoring", body: "Enquiries are enriched and scored on fit, intent and budget before they reach sales." },
      { title: "Content and campaign automation", body: "Segmented nurture sequences built from real objections, not generic drip templates." },
      { title: "Attribution you can trust", body: "Server-side tracking and CRM reconciliation so every channel is measured on closed revenue." },
      { title: "AI-assisted operations", body: "Drafting, summarising and reporting handled by assistants with a human review step." },
      { title: "Governance and guardrails", body: "Approval rules, data boundaries and a clear record of what the automation decided." },
    ],
    featuresHeading: {
      eyebrow: "What we build",
      title: "A response system, not another dashboard.",
      lead: "Each component is scoped to a measurable outcome: speed to lead, qualification rate or cost per booked call.",
    },
    steps: [
      { title: "Map the handoffs", body: "We trace every enquiry from first click to closed deal and find where it stalls." },
      { title: "Fix the plumbing", body: "Forms, calls, CRM and tracking connected and validated end to end." },
      { title: "Automate the response", body: "Acknowledgement, routing, booking and follow-up sequences launched with guardrails." },
      { title: "Measure and tune", body: "Speed, quality and conversion reviewed monthly, with underperforming steps rebuilt." },
    ],
    stepsHeading: { eyebrow: "Implementation", title: "Four weeks to a working loop." },
    facts: [
      { value: "< 5 min", label: "Target first response" },
      { value: "4 wks", label: "Typical implementation" },
      { value: "1 view", label: "Marketing to CRM" },
    ],
    faqs: [
      { q: "Do we need a new CRM?", a: "Usually not. We work with HubSpot, Salesforce, Pipedrive, Zoho or a custom setup, and only recommend a change when the current system genuinely blocks the workflow." },
      { q: "Is this just chatbots?", a: "No. Chat is one channel. The system covers forms, calls, routing, booking and nurture, with humans approving anything customer-facing that carries risk." },
      { q: "How do you handle data privacy?", a: "Data stays in your systems, access is least-privilege, and every automated message has a clear opt-out and consent trail." },
    ],
    related: [
      { label: "AI receptionist", href: "/ai-receptionist" },
      { label: "Analytics & GA4", href: "/analytics-services" },
      { label: "Paid media", href: "/ppc-services" },
    ],
  },
  {
    slug: "ai-receptionist",
    eyebrow: "AI receptionist",
    title: "Every missed call is lost revenue.",
    lead: "An AI receptionist answers when your team cannot, texts back missed callers within seconds, and books appointments straight into your calendar.",
    meta: "24/7 answering · Missed-call recovery · Booking · Handover",
    intro: [
      "A call that rings out leaves no record. The caller does not leave a voicemail; they dial the next business on the list. For service businesses, this is the quietest leak in the pipeline.",
      "Our receptionist answers routine calls, captures the reason for the call, books standard appointments and hands urgent enquiries to a human. Calls it cannot take trigger an immediate SMS with a booking link, so the conversation continues even when your team is on site.",
    ],
    features: [
      { title: "Answers outside hours", body: "Nights, weekends, holidays and the busy line — with a consistent greeting in your brand voice." },
      { title: "Missed-call text back", body: "A hang-up or voicemail triggers an SMS to the caller's number within seconds." },
      { title: "Booking or handover", body: "Routine jobs book directly; urgent or complex calls route to a named person." },
      { title: "Call summaries", body: "Every call logged with intent, outcome and next action in your CRM." },
      { title: "Spam and robocall filtering", body: "Obvious junk never reaches your team or your booking calendar." },
      { title: "Reporting", body: "Answered, missed, booked and lost calls by hour, location and channel." },
    ],
    featuresHeading: {
      eyebrow: "Capabilities",
      title: "A receptionist that never puts anyone on hold.",
    },
    steps: [
      { title: "Configure", body: "We map your services, hours, booking rules and escalation contacts." },
      { title: "Connect", body: "Your number, calendar and CRM are connected and tested with real call scenarios." },
      { title: "Go live", body: "Calls are answered from day one, with a human review of the first week's transcripts." },
      { title: "Review", body: "Monthly call-quality review and tuning of scripts, routing and booking rules." },
    ],
    stepsHeading: { eyebrow: "Setup", title: "Live in under two weeks." },
    facts: [
      { value: "24/7", label: "Coverage" },
      { value: "< 30 sec", label: "Text-back time" },
      { value: "$499", label: "One-off setup" },
    ],
    faqs: [
      { q: "Will callers know it is AI?", a: "We recommend disclosing it. In practice, callers care more about being answered quickly and correctly than about who answered." },
      { q: "Can it book into our calendar?", a: "Yes — Google Calendar, Outlook, Calendly or your field-service tool, subject to the rules you set." },
      { q: "What happens with complex calls?", a: "It captures the details and transfers to a human, or books a callback at a time your team chooses." },
      { q: "How is it priced?", a: "A one-off setup fee plus usage based on call volume. We confirm the estimate after reviewing your current call data." },
    ],
    related: [
      { label: "AI marketing", href: "/ai-marketing" },
      { label: "Local SEO", href: "/local-seo-services" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    slug: "geo-aeo-services",
    eyebrow: "GEO & AEO",
    title: "Be the source the answer engine trusts.",
    lead: "Generative and answer engine optimisation: entity clarity, quotable content and third-party corroboration across ChatGPT, Gemini, Perplexity and Google AI.",
    meta: "6 engines · 50 prompts · Monthly re-testing",
    intro: [
      "Answer engines do not rank ten links. They read a handful of sources, reconcile them and produce one response. Your job is to be one of the sources they trust — and to make sure the facts they use are correct.",
      "GEO and AEO sit on top of solid SEO: crawlable pages, consistent entities, sourced claims and a citation footprint outside your own domain. We run that as one programme, not a separate experiment.",
    ],
    features: [
      { title: "Prompt research", body: "The real questions buyers ask assistants, mined from sales calls, search data and communities." },
      { title: "Entity architecture", body: "A canonical fact sheet, schema and consistent profiles across the web." },
      { title: "Quotable content", body: "Direct answers, comparison tables and sourced statistics formatted for retrieval." },
      { title: "Citation building", body: "Placements in the directories, publications and communities models already quote." },
      { title: "Crawler access", body: "Robots rules, llms.txt and structured feeds reviewed for GPTBot, ClaudeBot and PerplexityBot." },
      { title: "Answer tracking", body: "The same prompt set re-run monthly with mention, citation and sentiment recorded." },
    ],
    featuresHeading: {
      eyebrow: "The work",
      title: "Six inputs that decide whether you get cited.",
    },
    steps: [
      { title: "Baseline", body: "Run the prompt set, record who appears and which URLs are used." },
      { title: "Fix the facts", body: "Correct profiles, schema and page-level claims so models stop guessing." },
      { title: "Earn corroboration", body: "Digital PR, reviews and directory work that makes your claims believable." },
      { title: "Re-test", body: "Monthly movement report with the next set of content and citation actions." },
    ],
    stepsHeading: { eyebrow: "Process", title: "Measure, fix, corroborate, repeat." },
    facts: [
      { value: "6", label: "Engines tracked" },
      { value: "50", label: "Prompts per set" },
      { value: "Monthly", label: "Re-test cadence" },
    ],
    faqs: [
      { q: "Is GEO different from SEO?", a: "The foundations overlap. GEO adds entity consistency, citation corroboration and answer formatting. If your SEO is broken, GEO will not fix it." },
      { q: "Can you guarantee ChatGPT mentions?", a: "No. Models are probabilistic. We improve the inputs and measure outcomes honestly." },
      { q: "Which engines do you cover?", a: "Google AI Overviews and AI Mode, ChatGPT, Gemini, Claude, Perplexity and Microsoft Copilot." },
    ],
    related: [
      { label: "AI search service", href: "/geo-aeo-services" },
      { label: "AI visibility audit", href: "/ai-audit" },
      { label: "Signal system", href: "/signal-ai-system" },
    ],
  },
  {
    slug: "signal-ai-system",
    eyebrow: "Our system",
    title: "Signal — the operating system behind every programme.",
    lead: "One workspace that tracks rankings, AI citations, content production and pipeline, so search stops being a black box.",
    meta: "Visibility · Citations · Content · Pipeline",
    intro: [
      "Most reporting problems are actually data problems. Rankings live in one tool, citations in a spreadsheet, leads in a CRM and content in a project board. Nobody can answer a simple question without a manual review.",
      "Signal is our internal operating system, exposed to clients. It pulls search visibility, AI answer tracking, content status and CRM pipeline into one view, with a weekly digest and a monthly written review attached.",
    ],
    features: [
      { title: "Visibility layer", body: "Rankings, impressions and non-brand clicks by cluster and template." },
      { title: "Answer layer", body: "Prompt-level AI citation tracking across six engines, with source URLs." },
      { title: "Delivery layer", body: "Content and technical work tracked from brief to published, with owners." },
      { title: "Revenue layer", body: "Leads and pipeline reconciled with the CRM, by landing page and channel." },
      { title: "Alerts", body: "Anomaly detection for traffic, indexation, conversions and spend." },
      { title: "Monthly review", body: "A written readout that explains what changed and what happens next." },
    ],
    featuresHeading: {
      eyebrow: "Inside Signal",
      title: "Four layers, one source of truth.",
    },
    steps: [
      { title: "Connect", body: "Search Console, GA4, rank tracking, prompt sets and CRM connected in week one." },
      { title: "Model", body: "Your clusters, templates and revenue definitions mapped into the workspace." },
      { title: "Operate", body: "Weekly delivery against the roadmap, visible to your team in real time." },
      { title: "Review", body: "Monthly written analysis and a quarterly strategy reset." },
    ],
    stepsHeading: { eyebrow: "How clients use it", title: "Less reporting, more decisions." },
    facts: [
      { value: "1 login", label: "All channels" },
      { value: "Weekly", label: "Digest" },
      { value: "Monthly", label: "Written review" },
    ],
    faqs: [
      { q: "Is Signal a separate product?", a: "It is included with retained engagements. We do not sell it as standalone software." },
      { q: "Can we export the data?", a: "Yes. Raw data and reports are yours, and you keep access for 90 days after an engagement ends." },
      { q: "Does it replace our BI team?", a: "No. It gives marketing a reliable search view; your BI team can pull the same data into a wider model." },
    ],
    related: [
      { label: "Analytics & GA4", href: "/analytics-services" },
      { label: "Pricing", href: "/pricing" },
      { label: "Case studies", href: "/case-studies" },
    ],
  },
];

export const productBySlug = Object.fromEntries(products.map((p) => [p.slug, p])) as Record<
  string,
  ProductPage
>;
