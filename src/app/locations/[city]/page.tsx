import { GetStartedForm } from "@/components/site/GetStartedForm";
import { Eyebrow } from "@/components/site/Eyebrow";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Icon } from "@/components/Icon";
import { CityHeroScene } from "@/components/site/CityHeroScene";
import { Accordion } from "@/components/site/Accordion";
import { PageTrust } from "@/components/site/PageTrust";
import { CtaBand } from "@/components/site/CtaBand";
import { areaBySlug, areaPages } from "@/lib/areas";
import { getLocationKeywords } from "@/lib/locationKeywords";
import { services } from "@/lib/services";
import { industries } from "@/lib/content";
import { locationPath, servicePath } from "@/lib/paths";
import { site } from "@/lib/site";

type Params = { city: string };

export const instant = false;

export function generateStaticParams(): Params[] {
  return areaPages.map((a) => ({ city: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { city } = await params;
  const area = areaBySlug[city];
  if (!area) notFound();
  const title = `SEO Company in ${area.city} | SEO & Digital Marketing`;
  const path = locationPath(area.slug);
  const ogImage = ["austin", "boston", "charlotte", "chicago", "columbus", "dallas", "denver", "houston", "indianapolis", "jacksonville", "los-angeles", "miami", "new-york", "philadelphia", "phoenix", "san-antonio", "san-diego", "san-francisco", "seattle", "toronto"].includes(area.slug)
    ? `/images/cities/${area.slug}.jpg`
    : "/images/og-cover.png";
  const shortDistrict = area.neighbourhoods.slice(0, 2).join(" & ");
  return {
    title: { absolute: title },
    description: `SEO company in ${area.city}, ${area.region}: local SEO, PPC, AI search visibility and web design for ${shortDistrict}.`,
    alternates: { canonical: path },
    openGraph: {
      title,
      description: `Local SEO, AI visibility and paid media for ${area.city}, ${area.region} — built around ${shortDistrict}.`,
      url: path,
      images: [{ url: ogImage }],
    },
  };
}

const serviceSlugs = [
  "seo-services",
  "ai-search-optimisation",
  "local-seo",
  "ppc-services",
  "content-marketing",
  "web-design-development",
  "conversion-optimisation",
  "analytics-and-ga4",
];

const monthly = [
  "A written review of what moved and what did not",
  "Work shipped, listed and linked so you can check it",
  "A live dashboard with rankings, citations and pipeline",
  "The next 30 days, agreed before the month starts",
];

function keywordSentence(items: string[]): string {
  if (items.length === 0) return "";
  if (items.length === 1) return items[0];
  return `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;
}

export default async function CityPage({ params }: { params: Promise<Params> }) {
  const { city } = await params;
  const area = areaBySlug[city];
  if (!area) notFound();

  const index = areaPages.findIndex((a) => a.slug === area.slug);
  const nearby = [...areaPages.slice(index + 1), ...areaPages.slice(0, index)].slice(0, 4);
  const [n1, n2, n3] = area.neighbourhoods;

  const groupKeywords = getLocationKeywords(area.slug);
  const digitalMarketingKeywords = groupKeywords.filter((keyword) => /digital marketing/i.test(keyword));
  const seoKeywords = groupKeywords.filter(
    (keyword) => !/digital marketing/i.test(keyword) && /seo|optimization/i.test(keyword),
  );
  const otherKeywords = groupKeywords.filter(
    (keyword) => !digitalMarketingKeywords.includes(keyword) && !seoKeywords.includes(keyword),
  );

  const pillars = [
    {
      k: "SEO services in " + area.city,
      body: `We map ${area.city} demand by neighbourhood — ${n1}, ${n2} and ${n3} — then fix the technical issues, entity gaps and content keeping ${area.sectors} businesses off page one.`,
      href: servicePath("seo-services"),
      label: "SEO services",
    },
    {
      k: "PPC management in " + area.city,
      body: `Paid search and social campaigns for ${area.city} buyers, built on the same intent model as organic. We cut spend on queries that never convert in ${area.region}.`,
      href: servicePath("ppc-services"),
      label: "PPC management",
    },
    {
      k: "Web design in " + area.city,
      body: `Fast, accessible sites with local schema, service-area pages and conversion paths built for ${area.city} customers — not a national template with the city swapped.`,
      href: servicePath("web-design-development"),
      label: "Web design",
    },
  ];

  const capabilities = [
    "SEO",
    "Local SEO",
    "AI search (GEO)",
    "PPC & paid social",
    "Web design",
    "Content & editorial",
    "CRO",
    "Analytics & GA4",
  ];

  const rules = [
    {
      no: "01",
      title: "Neighbourhood targets before city-wide keywords",
      body: `A ${n1} business does not rank for "best in ${area.city}" by launching a campaign. We start with the areas you actually serve — ${area.neighbourhoods.slice(0, 3).join(", ")} — and expand only from positions that are already proven.`,
    },
    {
      no: "02",
      title: "Google Business Profile gets fixed first",
      body: `In ${area.city} categories with high review counts, the map pack decides who gets the click. Categories, hours, services, photos and review velocity are corrected before any on-page work starts.`,
    },
    {
      no: "03",
      title: "Neighbourhood content, not city-level filler",
      body: `A page titled "digital marketing in ${area.city}" with a stock skyline ranks nowhere. Every page we publish reflects how ${n2} and ${n3} actually search, with the detail that proves local knowledge.`,
    },
    {
      no: "04",
      title: `Links from ${area.region} and category sources`,
      body: `Every link we earn is either ${area.region}-relevant or category-relevant. Directory spam and unrelated placements cost more in lost trust than they return in authority.`,
    },
  ];

  const leaks = [
    {
      leak: `One "${area.city}" landing page instead of neighbourhood pages`,
      why: `Google cannot tell whether you serve ${n1} or ${area.neighbourhoods[4] ?? n2}. Residents here identify with the neighbourhood first, and their searches reflect that.`,
      fix: "Dedicated pages per area, each with its own intent map, competitors and proof — not one page with the city name swapped.",
    },
    {
      leak: "A profile weaker than the category baseline",
      why: `Review depth and profile completeness decide the map pack in ${area.city}. A business 200 reviews behind its category rarely appears, regardless of website quality.`,
      fix: "A review cadence built into how the business already operates, plus posts, services, photos and Q&A managed weekly.",
    },
    {
      leak: "Content that reads like a template",
      why: `Buyers in ${area.region} compare methodology. Promotional language signals a generic agency and loses the enquiry before it happens.`,
      fix: "Method explanations, specific numbers and honest trade-offs — the depth that survives a buyer who already knows the subject.",
    },
    {
      leak: "The wider metro is ignored",
      why: `People work in ${area.city} and buy where they live. Suburban demand often converts better than the city centre.`,
      fix: "Metro-level keyword mapping alongside neighbourhood targeting, with pages for the suburbs you genuinely serve.",
    },
  ];

  const phases = [
    {
      window: "Weeks 1–4",
      title: "Audit and scoping",
      body: `Technical audit, content gap against the top-ranking ${area.city} competitors, profile review per location, and neighbourhood keyword research.`,
      deliverable: "A strategy document naming priority neighbourhoods, anchor content and the first profile fixes.",
    },
    {
      window: "Months 2–3",
      title: "Foundation",
      body: "Technical fixes shipped, location pages built or rebuilt, schema applied, and profile work completed: categories, services, photos and a review workflow.",
      deliverable: "First pages live, structured data validated, review requests running.",
    },
    {
      window: "Months 4–6",
      title: "Content and links",
      body: `Editorial on the calendar agreed in month one, plus citation and PR work in ${area.region} — publications, chambers and category sources that actually operate here.`,
      deliverable: "Published content calendar, earned links, review velocity tracked against the category baseline.",
    },
    {
      window: "Month 6+",
      title: "Iterate on what ranks",
      body: "Map-pack positions tracked by neighbourhood, organic traffic segmented by landing page, underperformers diagnosed, winners expanded.",
      deliverable: "Monthly review with the next 30 days agreed before the month starts.",
    },
  ];

  const comparison = [
    {
      label: "In-house team",
      rows: [
        "Knows the business, rarely has SEO depth for this competition",
        "One generalist covering SEO, ads, content and reporting",
        "Usually one 'areas we serve' page",
        "Platform defaults, map pack rarely tracked",
        "Best when you have a senior SEO hire with time to spare",
      ],
    },
    {
      label: "Generalist agency",
      rows: [
        "Category knowledge, limited local market knowledge",
        "Templated content with the city name swapped",
        "Neighbourhood pages with identical structure",
        "Keyword reports without neighbourhood detail",
        "Best when the goal is coverage, not local dominance",
      ],
    },
    {
      label: "Digimark managed",
      rows: [
        `Neighbourhood-level targeting across ${area.city} and ${area.region}`,
        "Content written for how local buyers actually compare",
        "Pages that reflect each area, not a template",
        "Rankings by neighbourhood, pipeline by landing page",
        `Built for ${area.city} and greater ${area.region} demand`,
      ],
      featured: true,
    },
  ];

  const faqs = [
    {
      q: `How much does digital marketing cost in ${area.city}?`,
      a: "Retainers start at $499/month for SEO and $299/month for PPC, and every tier is published on the pricing page. What changes the number is scope: how many locations you run, how many languages, and how competitive your category is.",
    },
    {
      q: `Do you have an office in ${area.city}?`,
      a: `We do not run a local office in ${area.city}. Our US office and senior delivery team support the market remotely, with communication over email and shared documents in ${area.timezone} working hours and at least four hours of overlap with your day.`,
    },
    {
      q: `How long before we see results in ${area.city}?`,
      a: "Map-pack movement often shows in 6–12 weeks once profiles, reviews and location data are fixed. Competitive organic terms take two to three quarters. We will tell you which of those is realistic for your category before you commit.",
    },
    {
      q: "Can you cover the whole metro?",
      a: `Yes — ${area.neighbourhoods.slice(0, 4).join(", ")} and the surrounding suburbs are planned as separate demand clusters rather than one page with the city name inserted.`,
    },
    {
      q: `Who actually does the work for a ${area.city} account?`,
      a: "A named senior pod: a growth strategist, an SEO and GEO lead, an editor and an engineer. There is no junior hand-off and no rotating account manager.",
    },
    {
      q: "Do you require a long contract?",
      a: "The first term is 90 days, which is the minimum needed for a baseline, a build and one honest review. After that it is month to month, and you keep access to every account and asset.",
    },
    {
      q: `Do you work with businesses outside ${area.city}?`,
      a: `Yes. We run programmes across ${areaPages.length} North American locations and further afield, with the same senior pod and the same reporting standard.`,
    },
  ];

  const canonicalPath = locationPath(area.slug);
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${site.url}${canonicalPath}#service`,
        name: `Digital marketing in ${area.city}`,
        serviceType: "Digital marketing",
        provider: {
          "@type": "ProfessionalService",
          "@id": `${site.url}/#organization`,
          name: site.name,
          url: site.url,
          telephone: site.phoneIN.replace(/[^\d+]/g, ""),
          email: site.email,
        },
        areaServed: {
          "@type": ["cook-county", "georgia", "macon-bibb-county"].includes(area.slug) ? "AdministrativeArea" : "City",
          name: `${area.city}, ${area.region}`,
        },
        url: `${site.url}${canonicalPath}`,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${site.url}/` },
          { "@type": "ListItem", position: 2, name: "Locations", item: `${site.url}/locations/` },
          {
            "@type": "ListItem",
            position: 3,
            name: `${area.city}, ${area.region}`,
            item: `${site.url}${canonicalPath}`,
          },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };

  return (
    <>
      {/* ---------------- HERO ---------------- */}
      <section className="relative overflow-hidden border-b border-line bg-cloud-50">
        <div className="hairline-grid-light absolute inset-0 opacity-70" aria-hidden="true" />
        <div
          className="pointer-events-none absolute -left-28 top-0 h-[340px] w-[340px] rounded-full bg-blue-200/40 blur-[110px]"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -right-20 bottom-0 h-[300px] w-[300px] rounded-full bg-blue-100/50 blur-[110px]"
          aria-hidden="true"
        />

        <div className="shell relative grid gap-10 py-10 md:py-14 lg:grid-cols-[1.04fr_0.96fr] lg:items-center lg:gap-14">
          <div className="reveal">
            <div className="mt-1 flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white px-3.5 py-1.5 text-[0.64rem] font-semibold uppercase tracking-[0.14em] text-blue-700 shadow-[var(--shadow-soft)]">
                <span className="h-1.5 w-1.5 rounded-full bg-blue-500" />
                {area.city} · {area.region}
              </span>
              <span className="text-[0.74rem] font-medium text-muted">{area.timezone} coverage</span>
            </div>

            <h1 className="font-hero mt-4 max-w-[620px] text-[clamp(1.9rem,3.6vw,2.9rem)] font-bold leading-[1.06] tracking-[-0.03em] text-navy-900">
              SEO company in{" "}
              <span className="text-blue-600">
                {area.city}
              </span>{" "}
              that turns searches into booked work
            </h1>

            <p className="lead mt-5 max-w-[540px]">{area.angle}</p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link href="/contact" className="btn btn-primary" prefetch={false}>
                Request a local plan
                <Icon name="arrow-right" size={15} />
              </Link>
              <Link href="/pricing" className="btn btn-outline" prefetch={false}>
                See pricing
              </Link>
            </div>

            <div className="mt-8 grid gap-2.5 border-t border-line pt-5 sm:grid-cols-3">
              {["Senior team, no juniors", "Fixed monthly pricing", "Reporting you can defend"].map(
                (item) => (
                  <p key={item} className="flex items-center gap-2 text-[0.76rem] text-muted">
                    <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-gold-100 text-gold-600">
                      <Icon name="check" size={10} />
                    </span>
                    {item}
                  </p>
                )
              )}
            </div>
          </div>

          <div className="reveal relative" data-delay="90">
            <CityHeroScene city={area.city} />
          </div>
        </div>
      </section>

      {/* ---------------- CAPABILITY MARQUEE ---------------- */}
      <div className="border-b border-line bg-white">
        <div className="shell flex items-center gap-6 py-4">
          <span className="hidden shrink-0 text-[0.78rem] font-semibold text-navy-900 sm:block">
            In {area.city} we run
          </span>
          <div className="relative flex-1 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#111111_6%,#111111_94%,transparent)]">
            <div className="marquee items-center gap-8">
              {[...capabilities, ...capabilities].map((c, i) => (
                <span
                  key={`${c}-${i}`}
                  className="flex items-center gap-8 whitespace-nowrap text-[0.86rem] font-medium text-[#B8340C]"
                >
                  {c}
                  <span className="h-1 w-1 rounded-full bg-blue-300" aria-hidden="true" />
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>


      {/* ---------------- AT A GLANCE ---------------- */}
      <section className="bg-white pt-12 md:pt-16">
        <div className="shell">
          <div className="reveal grid gap-6 rounded-3xl border border-line bg-cloud-50 p-7 md:grid-cols-3 md:gap-10 md:p-8">
            {[
              {
                k: "What it is",
                v: `An SEO and AI-search programme scoped for ${area.city}: neighbourhood keyword targeting, profile work, local content, citations and link building across ${area.region}.`,
              },
              {
                k: "Who it is for",
                v: `${area.sectors} businesses in ${area.city} and the wider metro that need qualified enquiries, not vanity traffic.`,
              },
              {
                k: "What changes",
                v: "Map-pack positions by neighbourhood, citations in AI answers, and pipeline attributed to the pages that produced it.",
              },
            ].map((item) => (
              <div key={item.k}>
                <p className="text-[0.72rem] font-semibold text-blue-600">
                  {item.k}
                </p>
                <p className="mt-2 text-[0.84rem] leading-relaxed text-[#111111]">{item.v}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- MARKET ---------------- */}
      <section className="bg-white py-16 md:py-24">
        <div className="shell">
          <div className="grid gap-10 lg:grid-cols-[0.86fr_1.14fr] lg:gap-16">
            <div className="reveal lg:sticky lg:top-28 lg:self-start">
              <Eyebrow>The market</Eyebrow>
              <h2 className="h2 mt-4 text-navy-900">
                What decides whether you get found in {area.city}
              </h2>
              <p className="lead mt-4">
                Reaching buyers here is not a website plus a few ads. It is local search, paid media
                and the pages behind both, working from the same map of demand.
              </p>

              <div className="mt-6 rounded-2xl border border-line bg-cloud-50 p-5">
                <p className="text-[0.86rem] leading-relaxed text-[#111111]">
                  <span className="font-semibold text-navy-900">How we handle it:</span> one demand
                  map for the metro, split by neighbourhood and category, then SEO, AI citations and
                  paid media planned against the same priorities.
                </p>
              </div>
            </div>

            <ol className="reveal border-t border-line">
              {area.pains.map((p, i) => (
                <li
                  key={p.title}
                  className="grid grid-cols-[auto_1fr] gap-5 border-b border-line py-7 md:gap-8"
                >
                  <span className="pt-1 text-[0.68rem] font-semibold text-blue-400">
                    0{i + 1}
                  </span>
                  <div>
                    <h3 className="text-[1.02rem] font-semibold tracking-tight text-navy-900">
                      {p.title}
                    </h3>
                    <p className="mt-2 max-w-[520px] text-[0.88rem] leading-relaxed text-muted">
                      {p.body}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="reveal mt-12 border-t border-line pt-6">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <p className="max-w-[520px] text-[0.84rem] leading-relaxed text-muted">
                <span className="font-semibold text-navy-900">Areas we plan for:</span> each cluster
                gets its own intent map, competitor set and landing page — not one page with the city
                name swapped.
              </p>
              <div className="flex flex-wrap gap-2">
                {area.neighbourhoods.map((n) => (
                  <span
                    key={n}
                    className="rounded-full border border-line bg-cloud-50 px-3 py-1.5 text-[0.75rem] text-[#111111]"
                  >
                    {n}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- SEO / PPC / WEB ---------------- */}
      <section className="border-y border-line bg-cloud-100 py-16 md:py-20">
        <div className="shell">
          <div className="reveal max-w-2xl">
            <Eyebrow>{area.city} services</Eyebrow>
            <h2 className="h2 mt-4 text-navy-900">
              SEO, PPC and web design built for {area.city}
            </h2>
            <p className="lead mt-4">
              Three disciplines, one demand model. Each one is scoped to the {area.region} market
              rather than a national template.
            </p>
          </div>

          <div className="mt-9 grid gap-4 md:grid-cols-3">
            {pillars.map((p, i) => (
              <article
                key={p.k}
                className="reveal flex flex-col rounded-2xl border border-line bg-white p-6"
                data-delay={i * 40}
              >
                <span className="text-[0.68rem] font-semibold text-blue-400">
                  0{i + 1}
                </span>
                <h3 className="mt-2 text-[1rem] font-semibold leading-snug text-navy-900">{p.k}</h3>
                <p className="mt-2 flex-1 text-[0.85rem] leading-relaxed text-muted">{p.body}</p>
                <Link href={p.href} className="link-arrow mt-4 text-[0.8rem]" prefetch={false}>
                  {p.label}
                  <Icon name="arrow-right" size={12} />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- RULES ---------------- */}
      <section className="bg-white py-16 md:py-24">
        <div className="shell">
          <div className="reveal max-w-2xl">
            <Eyebrow>How we operate</Eyebrow>
            <h2 className="h2 mt-4 text-navy-900">
              Four rules we do not break in {area.city}
            </h2>
            <p className="lead mt-4">
              These govern every proposal, scope and recommendation — because most local programmes
              fail on process, not on tactics.
            </p>
          </div>

          <div className="mt-10 grid gap-x-12 gap-y-9 sm:grid-cols-2">
            {rules.map((r, i) => (
              <div key={r.no} className="reveal flex gap-5" data-delay={i * 40}>
                <span className="font-display text-[1.6rem] font-bold leading-none tracking-[-0.03em] text-blue-500">
                  {r.no}
                </span>
                <div>
                  <h3 className="text-[1rem] font-semibold leading-snug text-navy-900">
                    {r.title}
                  </h3>
                  <p className="mt-2 max-w-[440px] text-[0.86rem] leading-relaxed text-muted">
                    {r.body}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- WHERE VISIBILITY LEAKS ---------------- */}
      <section className="border-y border-line bg-cloud-100 py-16 md:py-20">
        <div className="shell">
          <div className="reveal max-w-2xl">
            <Eyebrow>Diagnosis</Eyebrow>
            <h2 className="h2 mt-4 text-navy-900">
              Where {area.city} search visibility actually leaks
            </h2>
            <p className="lead mt-4">
              The same four failures show up in almost every audit we run. Each has a fix that is
              cheaper than another year of the same leak.
            </p>
          </div>

          <div className="mt-9 overflow-hidden rounded-2xl border border-line bg-white">
            <div className="hidden grid-cols-[1.1fr_1.3fr_1.1fr] gap-6 border-b border-line bg-cloud-50 px-6 py-3 md:grid">
              {["Where it leaks", `Why it happens in ${area.city}`, "The fix"].map((h) => (
                <p
                  key={h}
                  className="text-[0.72rem] font-semibold text-muted"
                >
                  {h}
                </p>
              ))}
            </div>

            <div className="divide-y divide-line">
              {leaks.map((row) => (
                <div
                  key={row.leak}
                  className="grid gap-2 px-6 py-5 md:grid-cols-[1.1fr_1.3fr_1.1fr] md:gap-6"
                >
                  <p className="text-[0.88rem] font-semibold leading-snug text-navy-900">
                    {row.leak}
                  </p>
                  <p className="text-[0.83rem] leading-relaxed text-muted">{row.why}</p>
                  <p className="text-[0.83rem] leading-relaxed text-[#111111]">{row.fix}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- SERVICES ---------------- */}
      <section className="bg-white py-16 md:py-24">
        <div className="shell">
          <div className="reveal flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <Eyebrow>What we do</Eyebrow>
              <h2 className="h2 mt-4 text-navy-900">
                Every service {area.city} needs, under one roof
              </h2>
              <p className="lead mt-4">
                One growth engine, connected services — search, AI answers, content, paid media and
                web. Pick one, or let us build the whole programme.
              </p>
            </div>
            <Link href="/services" className="link-arrow shrink-0" prefetch={false}>
              All services
              <Icon name="arrow-right" size={15} />
            </Link>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {serviceSlugs.map((slug, i) => {
              const s = services.find((x) => x.slug === slug);
              if (!s) return null;
              return (
                <Link
                  key={slug}
                  href={servicePath(slug)}
                  className="reveal group flex flex-col rounded-2xl border border-line bg-white p-5 transition-all hover:-translate-y-1 hover:border-blue-200 hover:shadow-[var(--shadow-lift)]"
                  data-delay={i * 30}
                 prefetch={false}>
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600 transition-colors group-hover:bg-blue-500 group-hover:text-white">
                    <Icon name={s.icon as never} size={19} />
                  </span>
                  <h3 className="mt-4 text-[0.98rem] font-semibold leading-snug tracking-tight text-navy-900 group-hover:text-blue-600">
                    {s.navName}
                  </h3>
                  <p className="mt-2 flex-1 text-[0.8rem] leading-relaxed text-muted">{s.short}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-[0.78rem] font-semibold text-blue-600">
                    Learn more
                    <Icon
                      name="arrow-right"
                      size={13}
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ---------------- INDUSTRIES ---------------- */}
      <section className="border-y border-line bg-cloud-100 py-14 md:py-18">
        <div className="shell">
          <div className="reveal flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <Eyebrow>Industries</Eyebrow>
              <h2 className="h2 mt-4 text-navy-900">Every sector, its own playbook</h2>
              <p className="lead mt-3">
                We work across sectors — from local services to enterprise SaaS. These eight have
                published playbooks; if yours is not listed, we research the category first and
                build the plan from that.
              </p>
            </div>
            <Link href="/industries" className="link-arrow shrink-0" prefetch={false}>
              All industries
              <Icon name="arrow-right" size={14} />
            </Link>
          </div>

          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {industries.map((ind, i) => (
              <Link
                key={ind.slug}
                href={`/industries/${ind.slug}`}
                className="reveal group flex items-center gap-3 rounded-2xl border border-line bg-white px-4 py-3.5 transition-all hover:border-blue-200 hover:shadow-[var(--shadow-soft)]"
                data-delay={i * 25}
               prefetch={false}>
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600 transition-colors group-hover:bg-blue-500 group-hover:text-white">
                  <Icon name={ind.icon as never} size={15} />
                </span>
                <span className="text-[0.85rem] font-medium text-navy-900 group-hover:text-blue-600">
                  {ind.name}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- PROCESS ---------------- */}
      <section className="bg-white py-16 md:py-24">
        <div className="shell">
          <div className="reveal flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <Eyebrow>How it runs</Eyebrow>
              <h2 className="h2 mt-4 text-navy-900">The first six months, mapped</h2>
              <p className="lead mt-4">
                Every phase has a deliverable you keep — whether or not the engagement continues.
              </p>
            </div>
            <p className="max-w-[280px] text-[0.8rem] leading-relaxed text-muted">
              Communication over email and shared documents in {area.timezone} working hours, with four hours of daily overlap.
            </p>
          </div>

          <ol className="mt-10 grid gap-4 lg:grid-cols-2">
            {phases.map((p, i) => (
              <li
                key={p.window}
                className="reveal relative overflow-hidden rounded-2xl border border-line p-6 md:p-7"
                data-delay={i * 40}
              >
                <span className="relative inline-flex rounded-full bg-blue-50 px-2.5 py-1 text-[0.68rem] font-semibold text-blue-700">
                  {p.window}
                </span>
                <h3 className="relative mt-4 text-[1.02rem] font-semibold text-navy-900">
                  {p.title}
                </h3>
                <p className="relative mt-2 text-[0.85rem] leading-relaxed text-muted">{p.body}</p>
                <p className="relative mt-4 border-t border-line pt-3 text-[0.8rem] leading-relaxed text-[#111111]">
                  <span className="font-semibold text-navy-900">Deliverable: </span>
                  {p.deliverable}
                </p>
              </li>
            ))}
          </ol>

          <div className="reveal mt-6 rounded-2xl border border-line bg-cloud-50 p-5">
            <p className="text-[0.78rem] font-semibold text-navy-900">
              Every month, in writing
            </p>
            <ul className="mt-3 grid gap-2 sm:grid-cols-2">
              {monthly.map((m) => (
                <li key={m} className="flex items-start gap-2 text-[0.83rem] text-[#111111]">
                  <Icon name="check" size={13} className="mt-[3px] shrink-0 text-gold-600" />
                  {m}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ---------------- COMPARISON ---------------- */}
      <section className="border-t border-line bg-cloud-100 py-16 md:py-20">
        <div className="shell">
          <div className="reveal max-w-2xl">
            <Eyebrow>Honest comparison</Eyebrow>
            <h2 className="h2 mt-4 text-navy-900">In-house, generalist agency, or managed</h2>
            <p className="lead mt-4">
              All three can work. They fail in different places, and it is worth knowing which trade
              you are making before you sign anything.
            </p>
          </div>

          <div className="mt-9 grid gap-4 lg:grid-cols-3">
            {comparison.map((col, i) => (
              <div
                key={col.label}
                className={
                  col.featured
                    ? "reveal relative rounded-2xl bg-[#111111] p-6 text-white shadow-[0_30px_60px_-40px_rgba(17, 17, 17,0.8)]"
                    : "reveal relative rounded-2xl border border-line bg-white p-6"
                }
                data-delay={i * 40}
              >
                {col.featured && (
                  <span className="absolute right-5 top-5 rounded-full bg-white/10 px-2.5 py-1 text-[0.64rem] font-semibold text-blue-200">
                    Recommended
                  </span>
                )}
                <p
                  className={
                    col.featured
                      ? "text-[0.98rem] font-semibold text-white"
                      : "text-[0.98rem] font-semibold text-navy-900"
                  }
                >
                  {col.label}
                </p>

                <ul className="mt-4 space-y-3">
                  {col.rows.map((row) => (
                    <li
                      key={row}
                      className={
                        col.featured
                          ? "flex items-start gap-2 text-[0.8rem] leading-relaxed text-blue-100/85"
                          : "flex items-start gap-2 text-[0.8rem] leading-relaxed text-muted"
                      }
                    >
                      <Icon
                        name={col.featured ? "check" : "minus"}
                        size={12}
                        className={
                          col.featured ? "mt-[3px] shrink-0 text-gold-400" : "mt-[3px] shrink-0 text-muted"
                        }
                      />
                      {row}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- LOCATION SEARCH COVERAGE ---------------- */}
      {groupKeywords.length > 0 && (
        <section className="border-t border-line bg-white py-16 md:py-20">
          <div className="shell">
            <div className="reveal max-w-3xl">
              <Eyebrow>Local search coverage</Eyebrow>
              <h2 className="h2 mt-4 text-navy-900">
                SEO and digital marketing searches we support in {area.city}
              </h2>
              <p className="lead mt-4">
                Buyers in {area.city} use several ways to describe the same requirement. Our{" "}
                {area.city} team covers the search phrases below with one joined-up SEO and digital
                marketing programme.
              </p>
            </div>
            <div className="mt-8 grid gap-4 lg:grid-cols-2">
              {seoKeywords.length > 0 && (
                <div className="reveal rounded-2xl border border-line bg-cloud-50 p-5 md:p-6">
                  <h3 className="text-[1.02rem] font-semibold text-navy-900">
                    SEO and local search in {area.city}
                  </h3>
                  <p className="mt-2 text-[0.86rem] leading-relaxed text-muted">
                    Our {area.city} SEO work covers searches such as{" "}
                    {keywordSentence(seoKeywords)}.
                  </p>
                </div>
              )}
              {digitalMarketingKeywords.length > 0 && (
                <div
                  className="reveal rounded-2xl border border-line bg-cloud-50 p-5 md:p-6"
                  data-delay="40"
                >
                  <h3 className="text-[1.02rem] font-semibold text-navy-900">
                    Digital marketing services in {area.city}
                  </h3>
                  <p className="mt-2 text-[0.86rem] leading-relaxed text-muted">
                    Broader digital marketing searches include{" "}
                    {keywordSentence(digitalMarketingKeywords)}.
                  </p>
                </div>
              )}
              {otherKeywords.length > 0 && (
                <div className="reveal rounded-2xl border border-line bg-cloud-50 p-5 md:p-6 lg:col-span-2">
                  <h3 className="text-[1.02rem] font-semibold text-navy-900">
                    Additional local search variations
                  </h3>
                  <p className="mt-2 text-[0.86rem] leading-relaxed text-muted">
                    Related search variations include {keywordSentence(otherKeywords)}.
                  </p>
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* ---------------- FAQ + NEARBY ---------------- */}
      <section className="border-t border-line bg-cloud-100 py-16 md:py-20">
        <div className="shell grid gap-10 lg:grid-cols-[0.72fr_1.28fr] lg:gap-16">
          <div className="reveal">
            <Eyebrow>FAQ</Eyebrow>
            <h2 className="h2 mt-4 text-navy-900">{area.city} questions, answered</h2>
            <p className="lead mt-4">
              Still unsure?{" "}
              <Link href="/contact" className="text-blue-600 underline" prefetch={false}>
                Send the details
              </Link>{" "}
              — we will tell you honestly whether we are the right fit.
            </p>

            <div className="mt-8">
              <p className="text-[0.72rem] font-semibold text-muted">
                Nearby markets
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {nearby.map((n) => (
                  <Link
                    key={n.slug}
                    href={locationPath(n.slug)}
                    className="rounded-full border border-line bg-white px-3 py-1.5 text-[0.76rem] text-navy-900 transition-colors hover:border-blue-300 hover:text-blue-600"
                   prefetch={false}>
                    {n.city}
                  </Link>
                ))}
              </div>
            </div>
          </div>
          <div className="reveal" data-delay="60">
            <Accordion items={faqs} />
          </div>
        </div>
      </section>

      <PageTrust />

      <CtaBand
        title={`Want a ${area.city}-specific plan?`}
        body={`We will review your current visibility across ${area.city}, size the opportunity and send a scoped plan with timelines and cost.`}
        primary={{ label: "Request a local audit", href: "/contact" }}
        secondary={{ label: "All locations", href: "/locations" }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <GetStartedForm />
    </>
  );
}
