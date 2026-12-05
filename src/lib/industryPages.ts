export type IndustryPage = {
  slug: string;
  name: string;
  title: string;
  lead: string;
  intro: string[];
  challenges: { title: string; body: string }[];
  approach: { title: string; body: string }[];
  metrics: { value: string; label: string }[];
  faqs: { q: string; a: string }[];
};

export const industryPages: IndustryPage[] = [
  {
    slug: "ecommerce",
    name: "Ecommerce & D2C",
    title: "Search that pays for itself in revenue, not sessions.",
    lead: "Catalogue architecture, collection content and technical SEO for stores with thousands of SKUs and a margin to protect.",
    intro: [
      "Ecommerce search is a structural problem before it is a content problem. Faceted URLs, thin product pages and template bloat cap revenue quietly, while paid media absorbs the difference.",
      "We rebuild the taxonomy, give collections a reason to rank and fix the templates that decide whether a shopper stays. Revenue is tracked by landing page, not by traffic charts.",
    ],
    challenges: [
      { title: "Crawl budget spent on variants", body: "Thousands of filter combinations compete with the categories that actually sell." },
      { title: "Thin collection pages", body: "A grid of products and no buying guidance loses to competitors with real content." },
      { title: "Paid media covering the gap", body: "Rising CPA hides a broken organic funnel that could carry half the demand." },
    ],
    approach: [
      { title: "Revenue-weighted audit", body: "We start from revenue by category and map technical issues against commercial value." },
      { title: "Crawl and taxonomy fix", body: "Facets, canonicals, pagination and sitemaps corrected before new content ships." },
      { title: "Collection rebuild", body: "Top categories get structure, buying guides and internal links in revenue order." },
      { title: "Template performance", body: "Core Web Vitals work on the mobile product and collection templates first." },
    ],
    metrics: [
      { value: "2.4x", label: "Organic revenue in year one" },
      { value: "-62%", label: "Crawl waste reduced" },
      { value: "+91%", label: "Category visibility" },
    ],
    faqs: [
      { q: "Do you work with Shopify Plus?", a: "Yes — Shopify, WooCommerce, Magento, BigCommerce and headless setups on Next.js or Hydrogen." },
      { q: "Can you write product copy at scale?", a: "We build a template and tone guide, write the top 15% of SKUs by revenue and brief your team on the rest." },
      { q: "Should we index filters?", a: "Only filters with genuine search demand and distinct intent. Everything else is canonicalised or blocked, decided with data." },
    ],
  },
  {
    slug: "saas",
    name: "SaaS & technology",
    title: "Demand capture for products people compare before they buy.",
    lead: "Comparison pages, integration clusters and bottom-of-funnel content that sales teams actually send to prospects.",
    intro: [
      "SaaS buyers research in public: alternatives, pricing, integrations and reviews. If your site does not answer those questions, a review site or a competitor will.",
      "We map the commercial clusters, rebuild the pages sales relies on and connect organic visibility to demo requests in the CRM.",
    ],
    challenges: [
      { title: "Blog traffic, no pipeline", body: "Informational posts rank but never address objections or buying criteria." },
      { title: "Competitor pages win the comparison", body: "Third-party listicles own the searches that decide the shortlist." },
      { title: "Attribution stops at the form", body: "Marketing reports leads; sales reports something else entirely." },
    ],
    approach: [
      { title: "Commercial cluster map", body: "Alternatives, comparisons, integrations and use cases mapped to buying stages." },
      { title: "Sales-page rebuild", body: "The six pages reps send most often get rewritten from sales conversations." },
      { title: "Product-led content", body: "Templates, calculators and integration pages that earn links and demos." },
      { title: "CRM reconciliation", body: "Offline conversion imports so platforms optimise for closed revenue." },
    ],
    metrics: [
      { value: "+68%", label: "Qualified demos" },
      { value: "+37%", label: "AI referral sessions" },
      { value: "-34%", label: "Cost per demo" },
    ],
    faqs: [
      { q: "Do you write technical content?", a: "Yes, with writers matched to your category and a subject-matter review step before publishing." },
      { q: "Can you work with product marketing?", a: "Most engagements do. We handle search demand and let your PMM own launch messaging and positioning." },
      { q: "How long until demos move?", a: "Comparison and alternatives pages often move within 8–12 weeks. Broader clusters compound over two quarters." },
    ],
  },
  {
    slug: "healthcare",
    name: "Healthcare",
    title: "Compliant visibility for multi-site providers.",
    lead: "Medical content, location architecture and reputation work that respects regulation and still ranks.",
    intro: [
      "Healthcare search is trust at scale. Patients compare conditions, practitioners and locations, often on a phone, often urgently. Thin location pages and unreviewed medical copy fail both the patient and the regulator.",
      "We build condition and treatment content with named reviewers, a scalable location system and a review programme that improves both map visibility and conversion.",
    ],
    challenges: [
      { title: "Duplicate location pages", body: "Twenty-six clinics sharing one template with the city name swapped." },
      { title: "Unreviewed medical claims", body: "Content that ranks briefly and then creates compliance risk." },
      { title: "No call attribution", body: "Map-pack calls and appointment bookings invisible in reporting." },
    ],
    approach: [
      { title: "Clinical content review", body: "Named reviewers, sourcing standards and a compliance sign-off step." },
      { title: "Location architecture", body: "One template with genuine local proof, staff, services and facility detail." },
      { title: "Reputation programme", body: "Compliant review requests at discharge, with response templates." },
      { title: "Call and booking tracking", body: "Dynamic number insertion and appointment attribution by location." },
    ],
    metrics: [
      { value: "3.1x", label: "Map-pack calls" },
      { value: "-31%", label: "Cost per appointment" },
      { value: "19/26", label: "Locations in top three" },
    ],
    faqs: [
      { q: "Do you handle YMYL content?", a: "Yes, with medical reviewers and a documented sourcing process. We do not publish unreviewed health claims." },
      { q: "Can you manage 40+ locations?", a: "Yes. We work from a location database with a per-location health score so outliers get attention." },
      { q: "Are reviews compliant?", a: "We never incentivise or filter reviews. Requests go to all patients at an appropriate moment, with no gating." },
    ],
  },
  {
    slug: "finance",
    name: "Finance & insurance",
    title: "YMYL content that survives scrutiny and still converts.",
    lead: "Regulated search programmes with named reviewers, transparent sourcing and lead quality measured in the CRM.",
    intro: [
      "Finance buyers are cautious and regulators are watching. Content that overpromises ranks briefly and then creates risk. The winning approach is slower and more credible: clear explanations, named authors and evidence.",
      "We build topic authority around products and questions, then track lead quality — not just form fills — so marketing and compliance are working from the same numbers.",
    ],
    challenges: [
      { title: "Generic product pages", body: "Copy that describes the category rather than the specific decision the buyer faces." },
      { title: "Compliance bottlenecks", body: "Every page waits weeks for legal review, so the calendar slips." },
      { title: "Lead quality unknown", body: "Hundreds of enquiries, no view of which ones became customers." },
    ],
    approach: [
      { title: "Regulatory content map", body: "Topics prioritised by intent and reviewed against disclosure requirements." },
      { title: "Named expert authorship", body: "Real authors with credentials, bios and review dates on every page." },
      { title: "Comparison and calculator assets", body: "Tools that answer the decision and earn links from publishers." },
      { title: "CRM feedback loop", body: "Lead scoring and offline conversions feeding back into bidding." },
    ],
    metrics: [
      { value: "-42%", label: "Cost per qualified lead" },
      { value: "+126", label: "AI citations" },
      { value: "2.9x", label: "Organic applications" },
    ],
    faqs: [
      { q: "Can you work with our compliance team?", a: "Yes. We build a review SLA and a disclosure checklist into the editorial process so pages do not stall." },
      { q: "Do you write about regulated products?", a: "With a subject-matter expert and a compliance reviewer. We will not publish claims we cannot source." },
      { q: "How do you prove lead quality?", a: "By reconciling form fills with CRM stages and reported revenue, not by counting enquiries." },
    ],
  },
  {
    slug: "manufacturing",
    name: "Manufacturing",
    title: "Technical search for engineer-led buying committees.",
    lead: "Specification pages, application content and distributor visibility that capture research long before the RFQ.",
    intro: [
      "Manufacturing buyers research quietly: specifications, tolerances, standards and supplier comparisons. Most manufacturer sites publish a brochure and wonder why the enquiry volume is flat.",
      "We structure the catalogue for search, publish the technical detail engineers need and make distributor pages consistent with the manufacturer's own facts.",
    ],
    challenges: [
      { title: "Product data trapped in PDFs", body: "Specifications that search engines cannot read and buyers cannot compare." },
      { title: "No application content", body: "Nothing answers 'which material for this environment' style questions." },
      { title: "Distributors outrank the brand", body: "Reseller pages rank above the manufacturer for its own product names." },
    ],
    approach: [
      { title: "Product taxonomy", body: "Categories, variants and specifications modelled as indexable pages." },
      { title: "Application guides", body: "Engineering-led content answering selection and compliance questions." },
      { title: "Distributor alignment", body: "Consistent naming and data so the brand and its partners reinforce each other." },
      { title: "Enquiry qualification", body: "Technical forms that capture application, volume and timeline." },
    ],
    metrics: [
      { value: "5.6x", label: "Organic enquiries" },
      { value: "+120%", label: "Spec-page visibility" },
      { value: "-28%", label: "Unqualified enquiries" },
    ],
    faqs: [
      { q: "We have no in-house technical writers.", a: "We interview your engineers and turn the transcripts into structured pages, with a technical review before publishing." },
      { q: "Can you handle multi-language catalogues?", a: "Yes, with hreflang architecture and local editors for commercial pages." },
      { q: "Do you work with distributors?", a: "We can align partner pages and provide feed-ready data, but we will not manage their sites directly." },
    ],
  },
  {
    slug: "education",
    name: "Education",
    title: "Fill programmes without buying every click.",
    lead: "Admission-intent content, campus visibility and application tracking for universities and training providers.",
    intro: [
      "Education demand is seasonal and highly local. Programme pages that read like brochures lose to competitors that answer fees, eligibility and outcomes clearly.",
      "We build programme and admission content around real questions, fix the local visibility of each campus and track applications rather than page views.",
    ],
    challenges: [
      { title: "Seasonal traffic cliffs", body: "Everything depends on two intake windows, with no year-round demand capture." },
      { title: "Programme pages lack detail", body: "No fees, eligibility, duration or outcome data that prospective students search for." },
      { title: "Campus pages invisible", body: "Location searches go to aggregators instead of the institution." },
    ],
    approach: [
      { title: "Programme content system", body: "Fees, eligibility, modules and outcomes structured consistently across the catalogue." },
      { title: "Admission-intent clusters", body: "Comparison, scholarship and career-outcome content for each programme." },
      { title: "Campus local SEO", body: "Accurate profiles, location pages and event schema per campus." },
      { title: "Application tracking", body: "Funnel events from enquiry to submitted application, by source." },
    ],
    metrics: [
      { value: "+51%", label: "Application starts" },
      { value: "-22%", label: "Cost per enquiry" },
      { value: "3.4x", label: "Campus map views" },
    ],
    faqs: [
      { q: "Can you work with agents?", a: "Yes. We can align agent landing pages with the institution's content and tracking so attribution stays clear." },
      { q: "How do you handle intake seasonality?", a: "We split the calendar into build and harvest phases, using the quiet months for content and authority work." },
      { q: "Do you support multiple campuses?", a: "Yes, with a scalable location template and per-campus reporting." },
    ],
  },
  {
    slug: "travel",
    name: "Travel & hospitality",
    title: "Direct demand, not another OTA dependency.",
    lead: "Destination content, seasonal capture and direct-booking funnels for hotels, operators and tourism boards.",
    intro: [
      "Travel search is dominated by aggregators with bigger budgets. The way out is not to outspend them; it is to own the specific, the local and the inspirational — and make booking frictionless.",
      "We build destination and experience content, capture seasonal demand early and measure direct bookings rather than sessions.",
    ],
    challenges: [
      { title: "OTA pages outrank the property", body: "The brand pays commission on guests who already knew its name." },
      { title: "Seasonal demand missed", body: "Content published in season instead of three months before it." },
      { title: "Booking friction", body: "Too many steps between inspiration and reservation on mobile." },
    ],
    approach: [
      { title: "Destination clusters", body: "Guides, itineraries and experience pages built around real trip planning questions." },
      { title: "Seasonal calendar", body: "Publishing and paid timing mapped to booking windows, not travel dates." },
      { title: "Direct-booking CRO", body: "Rate clarity, trust signals and a shortened mobile booking path." },
      { title: "Review integration", body: "Verified guest content surfaced where it influences the decision." },
    ],
    metrics: [
      { value: "+38%", label: "Direct bookings" },
      { value: "-19%", label: "OTA commission" },
      { value: "2.6x", label: "Destination visibility" },
    ],
    faqs: [
      { q: "Can you beat the OTAs?", a: "Not everywhere. We target the specific and branded searches where a property can win, and use paid to defend the rest." },
      { q: "Do you produce destination content?", a: "Yes — writers with travel experience, plus photography direction if needed." },
      { q: "How do you measure direct bookings?", a: "Booking engine events, revenue by landing page and assisted conversions in GA4." },
    ],
  },
  {
    slug: "real-estate",
    name: "Real estate",
    title: "Local visibility for projects, agents and property managers.",
    lead: "Locality pages, project content and high-intent paid capture for developers and agencies.",
    intro: [
      "Property search starts local and gets specific fast: locality, budget, possession date, schools. Generic project pages do not answer those questions, and portals take the enquiry.",
      "We build locality and project content that ranks, then use paid media to capture the high-intent searches where organic is slow to build.",
    ],
    challenges: [
      { title: "Portals own the searches", body: "99acres, Magicbricks and Zillow intercept buyers before the developer's site." },
      { title: "Thin locality pages", body: "One paragraph and a map, competing with genuine neighbourhood guides." },
      { title: "Enquiries without intent", body: "High volume, low site visits, and sales chasing cold leads." },
    ],
    approach: [
      { title: "Project and locality architecture", body: "One page per project and locality with pricing, amenities, connectivity and schools." },
      { title: "Buyer-question content", body: "Possession timelines, loan eligibility, comparison guides and site-visit logistics." },
      { title: "High-intent paid capture", body: "Search campaigns around project and locality terms with call and WhatsApp tracking." },
      { title: "Site-visit optimisation", body: "Booking flows that reduce no-shows and attribute visits to source." },
    ],
    metrics: [
      { value: "2.8x", label: "Site visit requests" },
      { value: "-31%", label: "Cost per site visit" },
      { value: "+64%", label: "Locality visibility" },
    ],
    faqs: [
      { q: "Do you work with brokers?", a: "We work with developers and agencies. Broker pages can be aligned, but the primary content stays on the brand's site." },
      { q: "Can you generate leads for under-construction projects?", a: "Yes, with a longer nurture cycle and content that answers construction and possession questions." },
      { q: "How do you track site visits?", a: "Call tracking, WhatsApp events and CRM stages linked to the original campaign and keyword." },
    ],
  },
];

export const industryPageBySlug = Object.fromEntries(
  industryPages.map((p) => [p.slug, p])
) as Record<string, IndustryPage>;
