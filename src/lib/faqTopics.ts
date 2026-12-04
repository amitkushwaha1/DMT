export type FaqTopic = {
  slug: string;
  name: string;
  title: string;
  lead: string;
  faqs: { q: string; a: string }[];
};

export const faqTopics: FaqTopic[] = [
  {
    slug: "seo",
    name: "SEO",
    title: "SEO, answered without the jargon.",
    lead: "How search programmes are scoped, how long they take and what actually moves rankings in 2026.",
    faqs: [
      {
        q: "How long does SEO take to work?",
        a: "Technical fixes can shift impressions within four to six weeks. Content and authority compound over three to six months, with most clients seeing meaningful pipeline impact between months four and seven.",
      },
      {
        q: "Do you guarantee rankings?",
        a: "No. Rankings depend on competitors, algorithm changes and factors outside any agency's control. We commit to the work, the reporting and the roadmap — not a position.",
      },
      {
        q: "What is included in a retainer?",
        a: "Strategy, technical monitoring, content briefs and editing, on-page execution, link acquisition and reporting. Ad spend and tools are billed at cost.",
      },
      {
        q: "Can you fix a site hit by a Google update?",
        a: "Usually. We separate quality issues, technical suppression and lost links, then rebuild in that order. Recovery is rarely instant, but it is measurable.",
      },
    ],
  },
  {
    slug: "local-seo",
    name: "Local SEO",
    title: "Local search, without the guesswork.",
    lead: "Map packs, multi-location architecture and the review systems that turn visibility into calls.",
    faqs: [
      {
        q: "How many locations can you manage?",
        a: "We work from a location database with a per-location health score. Programmes range from three clinics to 40+ branches, with shared governance.",
      },
      {
        q: "Do reviews really affect rankings?",
        a: "Review volume, recency and content influence local rankings and, more importantly, conversion. We build a compliant request flow — never incentivised or fake reviews.",
      },
      {
        q: "Can you fix a suspended profile?",
        a: "We prepare and file reinstatement appeals and fix the underlying policy issue. Outcomes depend on Google, so we set expectations honestly.",
      },
      {
        q: "Is local SEO worth it for a service business?",
        a: "If you serve defined geographies, it is usually the fastest revenue channel available. Map-pack leads close at a much higher rate than cold organic traffic.",
      },
    ],
  },
  {
    slug: "digital-marketing",
    name: "Digital marketing",
    title: "One plan across every channel.",
    lead: "How search, paid, content and social fit together — and how we decide where the next rupee or dollar goes.",
    faqs: [
      {
        q: "Do you run all channels in-house?",
        a: "Strategy, search, content, paid and analytics are in-house. Specialist production such as large video shoots is coordinated with vetted partners.",
      },
      {
        q: "How do you split budget between channels?",
        a: "Start with where demand already exists, then test adjacent channels with a fixed learning budget. Allocation is reviewed monthly, not fixed for a year.",
      },
      {
        q: "Can we start with one channel?",
        a: "Yes. Most clients begin with search or paid, then add channels once reporting is trusted and the funnel is measured properly.",
      },
      {
        q: "What does reporting include?",
        a: "One dashboard and a monthly written review: visibility, traffic quality, leads, pipeline and spend efficiency by channel.",
      },
    ],
  },
  {
    slug: "content-marketing",
    name: "Content marketing",
    title: "Content that earns attention, not just word count.",
    lead: "Briefs, evidence, editing and the refresh cycle that keeps pages useful after publication.",
    faqs: [
      {
        q: "Do you use AI to write?",
        a: "We use it for research summaries and outline drafts. Final copy is written and edited by humans, with sources verified before publishing.",
      },
      {
        q: "How many pieces per month?",
        a: "Most engagements produce four to eight substantial pieces plus refreshes. Internal linking and evidence matter more than volume.",
      },
      {
        q: "Who writes for regulated industries?",
        a: "Writers with domain experience, plus subject-matter and compliance review. Healthcare and finance content is never published without sign-off.",
      },
      {
        q: "Can you work with our CMS?",
        a: "Yes — WordPress, Webflow, Contentful, Sanity, HubSpot and custom headless setups. We publish directly or hand over clean drafts.",
      },
    ],
  },
  {
    slug: "ppc-google-ads",
    name: "PPC & Google Ads",
    title: "Paid media questions, straight answers.",
    lead: "Budgets, tracking, creative testing and why we do not charge a percentage of ad spend.",
    faqs: [
      {
        q: "What is the minimum ad budget?",
        a: "Around $3,000 a month in media spend. Below that the learning cycle is too slow for reliable optimisation, and we would rather say so.",
      },
      {
        q: "Do you charge a percentage of spend?",
        a: "No. Flat monthly fees keep the incentive on performance rather than spending more of your budget.",
      },
      {
        q: "How quickly can campaigns launch?",
        a: "Tracking and account structure typically take one to two weeks. First campaigns usually go live within three weeks of kickoff.",
      },
      {
        q: "Can you run ads without a creative team?",
        a: "Yes. We produce static, motion and UGC-style creative in-house, and can work with your brand team for larger shoots.",
      },
    ],
  },
  {
    slug: "social-media-marketing",
    name: "Social media",
    title: "Social, without the vanity metrics.",
    lead: "Platform choice, content volume, creators and how social actually supports search and pipeline.",
    faqs: [
      {
        q: "Which platforms should we be on?",
        a: "Two or three where your buyers actually spend time. A focused presence beats five neglected accounts every time.",
      },
      {
        q: "How many posts per month?",
        a: "Typically 12–20 posts plus 6–8 short videos, depending on the platform mix and how much source material your team can supply.",
      },
      {
        q: "Do you handle design and video?",
        a: "Yes — design, short-form editing and motion are in-house. Larger production shoots are coordinated with vetted partners.",
      },
      {
        q: "Does social help SEO?",
        a: "Indirectly. Brand searches, creator mentions and community discussion feed the signals search and AI systems use to confirm authority.",
      },
    ],
  },
  {
    slug: "ai-seo-geo",
    name: "AI SEO & GEO",
    title: "AI search, explained clearly.",
    lead: "What generative engine optimisation can and cannot do, how it is measured and where it fits with SEO.",
    faqs: [
      {
        q: "Is GEO just SEO with a new name?",
        a: "They overlap heavily. GEO adds entity consistency, citation corroboration and answer formatting. A weak SEO foundation limits what GEO can achieve.",
      },
      {
        q: "Can you guarantee ChatGPT mentions?",
        a: "No. Models are probabilistic and change often. We improve the inputs that correlate with citation and measure movement monthly.",
      },
      {
        q: "Which engines do you track?",
        a: "Google AI Overviews and AI Mode, ChatGPT, Gemini, Claude, Perplexity and Microsoft Copilot.",
      },
      {
        q: "How is AI visibility reported?",
        a: "A monthly answer-level report: prompt, engine, whether you appeared, which URL was cited and who else was mentioned.",
      },
    ],
  },
  {
    slug: "white-label",
    name: "White label",
    title: "Partnering without the awkward questions.",
    lead: "How white-label delivery works, who owns the client and what happens when an engagement ends.",
    faqs: [
      {
        q: "Will you contact our clients directly?",
        a: "Never. Non-solicitation is contractual. You own the relationship, the contract and the data.",
      },
      {
        q: "How is reporting branded?",
        a: "Reports and dashboards carry your logo and colours. We can also supply raw data and commentary for your own deck.",
      },
      {
        q: "What is the minimum commitment?",
        a: "A 90-day initial term, then monthly. That gives enough runway to show results without locking you into a year.",
      },
      {
        q: "How fast can a pod start?",
        a: "A standard SEO pod can start within five working days. Specialised requirements may need two weeks for staffing.",
      },
    ],
  },
  {
    slug: "web-development",
    name: "Web development",
    title: "Builds, migrations and what happens after launch.",
    lead: "Stack choices, timelines, SEO migrations and ongoing care for marketing sites.",
    faqs: [
      {
        q: "Which stack do you recommend?",
        a: "Next.js with a headless CMS for most marketing sites, Shopify or a headless commerce layer for stores. We choose based on what your team can maintain.",
      },
      {
        q: "Can you migrate without losing rankings?",
        a: "That is a core part of the work: full URL mapping, redirects, internal link updates and crawl monitoring for 60 days after launch.",
      },
      {
        q: "How long does a build take?",
        a: "A typical marketing site takes 6–10 weeks from discovery to launch, depending on template count and integrations.",
      },
      {
        q: "Do you offer ongoing support?",
        a: "Yes. Care plans cover updates, monitoring, small enhancements and CRO experiments.",
      },
    ],
  },
  {
    slug: "agency-pricing",
    name: "Agency pricing",
    title: "What things cost, and why.",
    lead: "Retainers, project fees, white-label rates and the parts of the budget that are billed at cost.",
    faqs: [
      {
        q: "How much does a retainer cost?",
        a: "Most retained work sits between $2,500 and $12,000 a month depending on scope, channels and market count. Projects are quoted fixed-price.",
      },
      {
        q: "Is there a minimum term?",
        a: "A 90-day initial term, then month to month with 30 days' notice. No annual lock-in.",
      },
      {
        q: "What is billed at cost?",
        a: "Media spend, third-party licences and large production budgets. They are passed through with no markup and stay in your accounts.",
      },
      {
        q: "Do you offer startup pricing?",
        a: "We keep two discounted seats per quarter for pre-Series A teams. They are genuinely limited, and we will say if the timing is wrong.",
      },
    ],
  },
];

export const faqTopicBySlug = Object.fromEntries(faqTopics.map((t) => [t.slug, t])) as Record<
  string,
  FaqTopic
>;
