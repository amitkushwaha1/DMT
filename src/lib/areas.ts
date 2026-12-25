import { extraAreaPages } from "./areaExtensions";

export type AreaPage = {
  slug: string;
  city: string;
  region: string;
  country: string;
  timezone: string;
  angle: string;
  sectors: string;
  neighbourhoods: string[];
  pains: { title: string; body: string }[];
};

const baseAreaPages: AreaPage[] = [
  {
    slug: "austin",
    city: "Austin",
    region: "Texas",
    country: "US",
    timezone: "CST",
    angle:
      "Austin's mix of venture-backed SaaS, home services and hospitality means one city can hold three completely different search markets. We build separate demand maps for each rather than one generic local page.",
    sectors: "B2B SaaS, home services and hospitality",
    neighbourhoods: ["Downtown", "South Congress", "East Austin", "The Domain", "Mueller", "Zilker"],
    pains: [
      {
        title: "Three markets in one city",
        body: "A SaaS buyer in The Domain searches differently from a homeowner in South Austin. One blended page serves neither.",
      },
      {
        title: "The map pack is already taken",
        body: "Established service brands hold local pack positions. New entrants need profile accuracy and review velocity first.",
      },
      {
        title: "Traffic without enquiries",
        body: "Austin buyers compare fast. Pages without pricing clarity or proof stall before anyone fills a form.",
      },
    ],
  },
  {
    slug: "boston",
    city: "Boston",
    region: "Massachusetts",
    country: "US",
    timezone: "EST",
    angle:
      "Boston buyers research heavily before they enquire — life sciences, fintech and higher education all reward long, evidence-led content over short landing pages.",
    sectors: "life sciences, fintech and education",
    neighbourhoods: ["Back Bay", "Seaport", "Cambridge", "Somerville", "Downtown Crossing", "Allston"],
    pains: [
      {
        title: "Institutions own the broad terms",
        body: "Universities and hospital systems dominate informational results, so commercial pages need a sharper angle.",
      },
      {
        title: "Long consideration cycles",
        body: "Life-science and fintech buyers read deeply and check sources. Short landing pages lose them at the first click.",
      },
      {
        title: "Neighbourhood-level intent",
        body: "Back Bay, Seaport and Cambridge generate different queries for what looks like the same service.",
      },
    ],
  },
  {
    slug: "charlotte",
    city: "Charlotte",
    region: "North Carolina",
    country: "US",
    timezone: "EST",
    angle:
      "Charlotte is a banking town with a fast-growing services sector. Compliance-aware content and credible local proof matter more here than aggressive keyword coverage.",
    sectors: "financial services, legal and B2B services",
    neighbourhoods: ["Uptown", "South End", "NoDa", "Ballantyne", "SouthPark", "Plaza Midwood"],
    pains: [
      {
        title: "Banking-grade scrutiny",
        body: "Financial and legal buyers check credentials and disclosures before they check pricing.",
      },
      {
        title: "Demand moved faster than content",
        body: "Ballantyne and South End grew quickly; most competing pages still describe the city as it was five years ago.",
      },
      {
        title: "Thin local proof",
        body: "Few competitors publish real local evidence, so reviews and citations decide the shortlist.",
      },
    ],
  },
  {
    slug: "chicago",
    city: "Chicago",
    region: "Illinois",
    country: "US",
    timezone: "CST",
    angle:
      "Chicago's density makes local search genuinely competitive: multi-location brands need clean location architecture, not twenty near-duplicate pages.",
    sectors: "retail, logistics and professional services",
    neighbourhoods: ["The Loop", "River North", "West Loop", "Lincoln Park", "Wicker Park", "Evanston"],
    pains: [
      {
        title: "Density, not distance",
        body: "The Loop, River North and Lincoln Park compete for the same queries with different intent and price points.",
      },
      {
        title: "Duplicated location pages",
        body: "Chains publish near-identical pages for each site and end up competing with themselves.",
      },
      {
        title: "Publishers in the way",
        body: "Local media already ranks for broad terms, so commercial pages need specificity to break in.",
      },
    ],
  },
  {
    slug: "columbus",
    city: "Columbus",
    region: "Ohio",
    country: "US",
    timezone: "EST",
    angle:
      "Columbus rewards pragmatic programmes. We prioritise the categories with real search volume and leave vanity keywords to competitors.",
    sectors: "insurance, retail and manufacturing",
    neighbourhoods: ["Short North", "German Village", "Downtown", "Easton", "Dublin", "Grandview"],
    pains: [
      {
        title: "Weak incumbents, weak content",
        body: "Many categories are winnable, but thin pages still lose once buyers start comparing options.",
      },
      {
        title: "Long consideration windows",
        body: "Insurance and retail purchases reward content that answers objections months before the enquiry.",
      },
      {
        title: "Suburban demand is separate",
        body: "Dublin, Easton and Grandview search differently from downtown. One page cannot cover the metro.",
      },
    ],
  },
  {
    slug: "dallas",
    city: "Dallas",
    region: "Texas",
    country: "US",
    timezone: "CST",
    angle:
      "Dallas is a multi-city metro, and search behaviour differs between Dallas, Plano and Fort Worth. We build for the metro as a set of distinct markets.",
    sectors: "real estate, logistics and healthcare",
    neighbourhoods: ["Downtown", "Uptown", "Deep Ellum", "Plano", "Frisco", "Fort Worth"],
    pains: [
      {
        title: "A metro wearing one name",
        body: "Dallas, Plano and Fort Worth behave like separate markets with separate competitors and price expectations.",
      },
      {
        title: "Crowded property queries",
        body: "Real-estate and relocation terms are heavily advertised, so organic needs a genuinely local angle.",
      },
      {
        title: "Pages for areas you do not serve",
        body: "Metro-wide businesses publish city pages they cannot deliver in, which wastes budget and trust.",
      },
    ],
  },
  {
    slug: "denver",
    city: "Denver",
    region: "Colorado",
    country: "US",
    timezone: "MST",
    angle:
      "Denver's outdoor and wellness brands compete on lifestyle content. The winners pair editorial credibility with technical hygiene on high-intent pages.",
    sectors: "outdoor, wellness and SaaS",
    neighbourhoods: ["LoDo", "RiNo", "Cherry Creek", "Capitol Hill", "Boulder", "Aurora"],
    pains: [
      {
        title: "Lifestyle content, commercial intent",
        body: "Outdoor and wellness brands win attention easily but struggle to turn it into enquiries.",
      },
      {
        title: "New neighbourhoods, no history",
        body: "RiNo and Cherry Creek demand grew faster than the content that targets it.",
      },
      {
        title: "Seasonality",
        body: "Ski and summer cycles swing demand hard, so budgets and content need to follow the calendar.",
      },
    ],
  },
  {
    slug: "houston",
    city: "Houston",
    region: "Texas",
    country: "US",
    timezone: "CST",
    angle:
      "Houston's energy and healthcare sectors buy on expertise. Named authors, reviewed content and regulatory clarity outperform generic service pages.",
    sectors: "energy, healthcare and industrial services",
    neighbourhoods: ["Downtown", "The Heights", "Montrose", "Galleria", "Katy", "Sugar Land"],
    pains: [
      {
        title: "Expertise-first buying",
        body: "Energy and healthcare buyers check authors, sources and case evidence before they enquire.",
      },
      {
        title: "Regulated claims",
        body: "Healthcare and industrial content needs review before publishing, not after a compliance complaint.",
      },
      {
        title: "Sprawl",
        body: "Katy, Sugar Land and the Heights are separate local markets with separate competitors.",
      },
    ],
  },
  {
    slug: "indianapolis",
    city: "Indianapolis",
    region: "Indiana",
    country: "US",
    timezone: "EST",
    angle:
      "Indianapolis is a low-competition market for many categories — which makes it a good place to build authority before expanding into larger metros.",
    sectors: "manufacturing, healthcare and logistics",
    neighbourhoods: ["Downtown", "Broad Ripple", "Fountain Square", "Mass Ave", "Carmel", "Fishers"],
    pains: [
      {
        title: "Under-served categories",
        body: "Many local categories have weak incumbents, so consistent publishing compounds quickly.",
      },
      {
        title: "Specification-led buyers",
        body: "Manufacturing and logistics buyers want specs, tolerances and lead times, not marketing copy.",
      },
      {
        title: "Suburban growth",
        body: "Carmel and Fishers search differently from downtown, and often convert better.",
      },
    ],
  },
  {
    slug: "jacksonville",
    city: "Jacksonville",
    region: "Florida",
    country: "US",
    timezone: "EST",
    angle:
      "Jacksonville's service businesses live and die on map-pack visibility. Review velocity and accurate location data move the needle faster than new blog posts.",
    sectors: "home services, healthcare and logistics",
    neighbourhoods: ["Downtown", "Riverside", "San Marco", "Southside", "Jacksonville Beach", "Ponte Vedra"],
    pains: [
      {
        title: "Map-pack dependence",
        body: "Most service revenue starts in the local pack, where reviews and proximity outweigh page content.",
      },
      {
        title: "Storm-season spikes",
        body: "Roofing, restoration and HVAC demand jumps seasonally; pages and budgets need to be ready in advance.",
      },
      {
        title: "Wide service areas",
        body: "Jacksonville Beach and Ponte Vedra search separately from downtown, with different expectations.",
      },
    ],
  },
  {
    slug: "los-angeles",
    city: "Los Angeles",
    region: "California",
    country: "US",
    timezone: "PST",
    angle:
      "Los Angeles is dozens of markets wearing one name. Neighbourhood-level intent, Spanish-language demand and entertainment-adjacent categories all need separate treatment.",
    sectors: "media, D2C and local services",
    neighbourhoods: ["Santa Monica", "Culver City", "Downtown LA", "Silver Lake", "Pasadena", "Long Beach"],
    pains: [
      {
        title: "Dozens of markets, one name",
        body: "Santa Monica, Silver Lake and Downtown LA behave like different cities with different competitors.",
      },
      {
        title: "Language leaves demand on the table",
        body: "Spanish-language search is significant and routinely under-served by local competitors.",
      },
      {
        title: "Entertainment adjacency",
        body: "Media and D2C brands compete with publishers for attention, not just with other brands.",
      },
    ],
  },
  {
    slug: "miami",
    city: "Miami",
    region: "Florida",
    country: "US",
    timezone: "EST",
    angle:
      "Miami is bilingual by default. English-only content leaves demand on the table, so we plan Spanish and English clusters together rather than translating after the fact.",
    sectors: "real estate, hospitality and finance",
    neighbourhoods: ["Brickell", "Wynwood", "South Beach", "Coral Gables", "Doral", "Aventura"],
    pains: [
      {
        title: "Bilingual by default",
        body: "A large share of local demand searches in Spanish first; English-only pages never see it.",
      },
      {
        title: "Season, not quarter",
        body: "Hospitality and real-estate demand follows the season, so campaigns cannot run on a generic calendar.",
      },
      {
        title: "Neighbourhood intent",
        body: "Brickell, Wynwood and Coral Gables produce different queries for the same service.",
      },
    ],
  },
  {
    slug: "new-york",
    city: "New York",
    region: "New York",
    country: "US",
    timezone: "EST",
    angle:
      "New York rewards authority and punishes thin content. In most categories you are competing with publishers, so original data and expert commentary are the entry ticket.",
    sectors: "finance, media, legal and SaaS",
    neighbourhoods: ["Manhattan", "Brooklyn", "Queens", "Jersey City", "Long Island City", "Hoboken"],
    pains: [
      {
        title: "The authority bar is high",
        body: "Publishers dominate most categories. Original data and named expertise are the entry ticket.",
      },
      {
        title: "Borough-level intent",
        body: "Brooklyn, Queens and Manhattan search separately, and cross-borough services need separate pages.",
      },
      {
        title: "Expensive clicks",
        body: "Paid media costs are unforgiving, so landing-page quality and organic coverage carry more weight.",
      },
    ],
  },
  {
    slug: "philadelphia",
    city: "Philadelphia",
    region: "Pennsylvania",
    country: "US",
    timezone: "EST",
    angle:
      "Philadelphia's education and healthcare institutions dominate search results. Commercial brands need a different angle: practical, local and specific.",
    sectors: "education, healthcare and professional services",
    neighbourhoods: ["Center City", "Old City", "Fishtown", "University City", "King of Prussia", "Cherry Hill"],
    pains: [
      {
        title: "Institutions own the broad terms",
        body: "Universities and hospital systems rank for the generic queries, leaving commercial brands the long tail.",
      },
      {
        title: "Neighbourhood split",
        body: "Fishtown and Center City behave differently in both intent and price sensitivity.",
      },
      {
        title: "A second competitive layer",
        body: "King of Prussia and Cherry Hill add suburban competitors that city-only strategies miss.",
      },
    ],
  },
  {
    slug: "phoenix",
    city: "Phoenix",
    region: "Arizona",
    country: "US",
    timezone: "MST",
    angle:
      "Phoenix's growth means new neighbourhoods with no search history. We build location pages for where demand is going, not only where it already is.",
    sectors: "real estate, home services and healthcare",
    neighbourhoods: ["Downtown", "Scottsdale", "Tempe", "Arcadia", "Chandler", "Gilbert"],
    pains: [
      {
        title: "Growth without history",
        body: "New developments have demand but no established content, so first movers keep the rankings.",
      },
      {
        title: "Relocation research",
        body: "Many buyers research Phoenix from another state months before they move or buy.",
      },
      {
        title: "Heat-season behaviour",
        body: "HVAC and home-service demand peaks in specific months; pages need to be ready beforehand.",
      },
    ],
  },
  {
    slug: "san-antonio",
    city: "San Antonio",
    region: "Texas",
    country: "US",
    timezone: "CST",
    angle:
      "San Antonio is a relationship market. Local proof, community involvement and review quality carry more weight than aggressive link acquisition.",
    sectors: "healthcare, education and services",
    neighbourhoods: ["Downtown", "Alamo Heights", "Stone Oak", "Southtown", "The Rim", "Boerne"],
    pains: [
      {
        title: "Relationships beat links",
        body: "Local proof and community presence move rankings here more than aggressive link building.",
      },
      {
        title: "Large employers shape demand",
        body: "Military and healthcare employers set expectations for compliance and response times.",
      },
      {
        title: "Suburban spread",
        body: "Stone Oak and Alamo Heights search separately, with different service expectations.",
      },
    ],
  },
  {
    slug: "san-diego",
    city: "San Diego",
    region: "California",
    country: "US",
    timezone: "PST",
    angle:
      "San Diego's biotech and defence sectors buy slowly and research deeply. Content has to survive scrutiny from people who know the subject.",
    sectors: "biotech, defence and tourism",
    neighbourhoods: ["Downtown", "La Jolla", "North Park", "Carlsbad", "Chula Vista", "Encinitas"],
    pains: [
      {
        title: "Specialist buyers",
        body: "Biotech and defence buyers check sources and credentials. Generic content is filtered out immediately.",
      },
      {
        title: "Tourism seasonality",
        body: "Hospitality demand peaks in specific months and collapses in others; budgets should follow it.",
      },
      {
        title: "Coastal versus inland",
        body: "La Jolla and Chula Vista are different markets with different competitors and price points.",
      },
    ],
  },
  {
    slug: "san-francisco",
    city: "San Francisco",
    region: "California",
    country: "US",
    timezone: "PST",
    angle:
      "San Francisco is the most AI-literate market we work in. Buyers test answers themselves, so entity accuracy and citation coverage are table stakes.",
    sectors: "SaaS, AI and venture-backed startups",
    neighbourhoods: ["SoMa", "Mission District", "Financial District", "Oakland", "Palo Alto", "Berkeley"],
    pains: [
      {
        title: "Buyers check the answers themselves",
        body: "Your prospects already ask ChatGPT and Gemini about your category. Inaccurate facts cost you the shortlist.",
      },
      {
        title: "Expensive paid media",
        body: "CPCs are among the highest in the country, so conversion quality matters more than traffic volume.",
      },
      {
        title: "Cross-bay competition",
        body: "Oakland, Palo Alto and Berkeley compete for the same terms with different positioning.",
      },
    ],
  },
  {
    slug: "seattle",
    city: "Seattle",
    region: "Washington",
    country: "US",
    timezone: "PST",
    angle:
      "Seattle's tech employers create high-intent B2B search demand with short consideration windows. Comparison and alternatives pages do the heavy lifting.",
    sectors: "SaaS, ecommerce and professional services",
    neighbourhoods: ["Downtown", "Capitol Hill", "Ballard", "South Lake Union", "Bellevue", "Redmond"],
    pains: [
      {
        title: "Short consideration windows",
        body: "Tech buyers compare quickly. Comparison and alternatives pages do more work than brand pages.",
      },
      {
        title: "Employer concentration",
        body: "A handful of large employers shape B2B demand, and their cycles set your pipeline rhythm.",
      },
      {
        title: "The Eastside is separate",
        body: "Bellevue and Redmond search separately from Seattle, with different competitors.",
      },
    ],
  },
  {
    slug: "toronto",
    city: "Toronto",
    region: "Ontario",
    country: "CA",
    timezone: "EST",
    angle:
      "Toronto sits between US and UK search behaviour. We plan Canadian English, French where relevant, and US-adjacent intent as separate clusters.",
    sectors: "finance, SaaS and retail",
    neighbourhoods: ["Downtown", "King West", "Liberty Village", "Mississauga", "North York", "Scarborough"],
    pains: [
      {
        title: "Two search cultures",
        body: "Canadian English, French and US-adjacent intent are separate clusters, not one keyword list.",
      },
      {
        title: "Financial-services scrutiny",
        body: "Compliance-aware content and clear disclosures are expected before a buyer will enquire.",
      },
      {
        title: "Suburban markets",
        body: "Mississauga, North York and Scarborough behave differently from downtown Toronto.",
      },
    ],
  },
];

export const areaPages: AreaPage[] = [...baseAreaPages, ...extraAreaPages];

export const areaBySlug = Object.fromEntries(areaPages.map((a) => [a.slug, a])) as Record<
  string,
  AreaPage
>;
