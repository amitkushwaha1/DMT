import { Eyebrow } from "@/components/site/Eyebrow";
import type { Metadata } from "next";
import Link from "next/link";import { CosmicOrb } from "@/components/site/CosmicOrb";
import { AeoGeo } from "@/components/site/AeoGeo";
import { AiPlatformsSection } from "@/components/site/AiPlatformsSection";
import { Recognition } from "@/components/site/Recognition";
import { Accordion } from "@/components/site/Accordion";
import { Counter } from "@/components/site/Counter";
import { GetStartedForm } from "@/components/site/GetStartedForm";
import { Sparkles } from "@/components/site/Sparkles";



import { SectionHeading } from "@/components/site/PageHero";
import { Icon } from "@/components/Icon";
import { homeFaqs, industries, process } from "@/lib/content";
import { usOfficeFaq } from "@/lib/faq";

import { services, servicesBySlug } from "@/lib/services";
import { servicePath } from "@/lib/paths";
import { breadcrumbSchema, itemListSchema, webPageSchema } from "@/lib/schema";
import { JsonLd } from "@/components/site/JsonLd";
import { site } from "@/lib/site";
import { share } from "@/lib/metadata";

export const metadata: Metadata = {
  title: {
    absolute: "Digimark Technologies | Digital Marketing & AI Marketing Agency",
  },
  description: site.description,
  alternates: { canonical: "/" },
  ...share({
    title: "Digimark Technologies | Digital Marketing & AI Marketing Agency",
    description: site.description,
    path: "/",
  }),
};

/**
 * Homepage service grid: the seven priority landing pages first (digital
 * marketing, AI marketing, SEO, PPC, social, web development, mobile
 * marketing), then the supporting services.
 */
const homeServiceCards: { name: string; short: string; icon: string; href: string }[] =
  [
    "digital-marketing",
    "seo-services",
    "ppc-services",
    "social-media-marketing",
    "web-design-development",
    "mobile-marketing",
    "ai-search-optimisation",
    "local-seo",
    "content-marketing",
    "ecommerce-seo",
    "analytics-and-ga4",
  ].flatMap((slug) => {
    const service = servicesBySlug[slug];
    if (!service) return [];
    const cards = [
      {
        name: service.navName,
        short: service.short,
        icon: service.icon,
        href: servicePath(service.slug),
      },
    ];
    if (slug === "digital-marketing") {
      cards.push({
        name: "AI Marketing Agency",
        short:
          "AI lead response, qualification, routing and follow-up built around your CRM.",
        icon: "chat",
        href: "/ai-marketing/",
      });
    }
    return cards;
  }).slice(0, 12);

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [...homeFaqs, usOfficeFaq].map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

const capabilities = [
  "SEO services",
  "AI search & GEO",
  "Local SEO",
  "Paid media & PPC",
  "Social media",
  "Content & editorial",
  "Digital PR & links",
  "Web design & engineering",
  "Ecommerce SEO",
  "Enterprise SEO",
  "Conversion optimisation",
  "Analytics & GA4",
  "Email marketing",
  "Mobile marketing",
  "Digital marketing",
];

const reasons = [
  {
    icon: "sparkles" as const,
    title: "Search and AI, one programme",
    body: "The same team optimises for Google and for answer engines — no separate silo, no contradictory advice.",
  },
  {
    icon: "target" as const,
    title: "Revenue-first strategy",
    body: "We prioritise the pages and prompts closest to buying intent, then report on pipeline rather than sessions.",
  },
  {
    icon: "building" as const,
    title: "Enterprise-grade delivery",
    body: "Governance, migration QA and multi-market architecture for brands with more pages than people.",
  },
  {
    icon: "chart" as const,
    title: "Full-funnel media",
    body: "Paid search, social and retargeting planned alongside organic so the same landing pages work everywhere.",
  },
  {
    icon: "users" as const,
    title: "A named senior pod",
    body: "Strategist, search lead, editor and engineer. The people in your pitch are the people doing the work.",
  },
  {
    icon: "shield" as const,
    title: "Reporting you can defend",
    body: "One dashboard, monthly written reviews and numbers reconciled with your CRM — not platform vanity metrics.",
  },
];

export default function HomePage() {
  const homeLd = webPageSchema({
    name: "Digimark Technologies | Digital Marketing & AI Marketing Agency",
    description: site.description,
    path: "/",
  });
  const servicesLd = itemListSchema({
    name: "Digital marketing and AI marketing services",
    path: "/services",
    items: services.map((service) => ({ name: service.name, path: servicePath(service.slug) })),
  });
  const homeBreadcrumbLd = breadcrumbSchema([]);
  const serviceLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${site.url}/#services`,
    name: "Digital marketing and AI marketing services",
    serviceType: "Digital marketing and AI marketing",
    description: site.description,
    url: `${site.url}/services/`,
    provider: {
      "@type": "ProfessionalService",
      "@id": `${site.url}/#organization`,
      name: site.name,
      url: site.url,
    },
    areaServed: ["United States", "India", "United Kingdom", "United Arab Emirates", "Canada"],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Digital marketing services",
      itemListElement: services.slice(0, 15).map((service) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: service.name,
          url: `${site.url}${servicePath(service.slug)}/`,
        },
      })),
    },
  };

  return (
    <>
      {/* ---------------- HERO ---------------- */}
      <section className="relative overflow-hidden bg-cloud-50">
        <div className="shell relative grid items-center gap-12 pb-14 pt-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:pb-20 lg:pt-16">
          <div className="reveal">
            <Eyebrow icon="sparkles">AI search, SEO and paid media</Eyebrow>

            <h1 className="font-hero mt-4 max-w-[660px] text-[2.1rem] font-semibold leading-[1.12] tracking-[-0.025em] text-navy-900 sm:text-[2.25rem] lg:text-[2.5rem]">
              <span className="sr-only">Digimark Technologies: </span>
              AEO, GEO, SEO &amp;
              <br />
              Digital Marketing Strategies
              <br />
              <span className="text-blue-500">Built to Generate Real Results</span>
            </h1>

            <p className="mt-5 max-w-[540px] text-[1rem] leading-relaxed text-muted">
              Digimark Technologies runs technical SEO, answer-engine optimisation and paid media as
              one full-service team. The work is measured on qualified pipeline, not sessions.
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[0.78rem] text-muted">
              <span>Technical SEO</span>
              <span className="text-line">/</span>
              <span>Answer engines</span>
              <span className="text-line">/</span>
              <span>Paid media</span>
              <span className="text-line">/</span>
              <span>Analytics</span>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link href="/contact" prefetch={false} className="btn btn-primary">
                Request a free audit
                <Icon name="arrow-right" size={16} />
              </Link>
              <Link href="/geo-aeo-services" prefetch={false} className="btn btn-outline">
                Explore AI services
              </Link>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 text-[0.8rem] text-muted">
              <span className="flex items-center gap-2">
                <Icon name="check" size={14} className="text-muted" />
                Reply within one business day
              </span>
              <span className="flex items-center gap-2">
                <Icon name="check" size={14} className="text-muted" />
                90-day initial term
              </span>
            </div>
          </div>

          <div className="reveal relative lg:-mt-5 lg:self-start" data-delay="100">
            <CosmicOrb />
          </div>
        </div>
      </section>

      {/* ---------------- WHY PEOPLE CHOOSE US + CAPABILITIES ---------------- */}
      <section className="border-y border-line bg-white">
        <div className="shell py-7 md:py-8">
          {/* stats row */}
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-8">
            <span className="w-44 shrink-0 font-mono text-[0.6rem] font-medium uppercase tracking-[0.16em] text-muted">
              Why people choose us
            </span>
            <div className="flex flex-1 flex-wrap items-center gap-x-8 gap-y-4">
              {[
                { value: 12, suffix: "+", label: "Countries served", tone: "text-[#9C2B08]" },
                { value: 1100, suffix: "+", label: "Projects delivered", tone: "text-[#111111]" },
                { value: 7, suffix: "X", label: "Revenue growth", tone: "text-[#B8340C]" },
              ].map((s) => (
                <div key={s.label} className="flex items-baseline gap-2.5">
                  <Counter
                    value={s.value}
                    suffix={s.suffix}
                    className={`font-display text-[2rem] font-bold leading-none tracking-[-0.02em] sm:text-[2.4rem] ${s.tone}`}
                  />
                  <span className="text-[0.85rem] font-medium text-muted">{s.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* divider */}
          <div className="my-6 h-px w-full bg-line" aria-hidden="true" />

          {/* capabilities marquee */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-8">
            <span className="w-44 shrink-0 text-[0.75rem] font-medium text-muted">Capabilities</span>
            <div className="relative min-w-0 flex-1 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#111111_8%,#111111_92%,transparent)]">
              <div className="marquee marquee-capabilities">
                {[0, 1].map((copy) => (
                  <div
                    key={copy}
                    className="flex shrink-0 items-center"
                    aria-hidden={copy === 1 || undefined}
                  >
                    {capabilities.map((item) => (
                      <span
                        key={item}
                        className="flex shrink-0 items-center gap-3 pr-9 text-[0.95rem] font-medium tracking-[-0.01em] text-[#111111]"
                      >
                        {item}
                        <span className="h-1 w-1 rounded-full bg-[#DDE3EC]" aria-hidden="true" />
                      </span>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <AiPlatformsSection />

      <AeoGeo />

      {/* ---------------- WHY ---------------- */}
      <section className="border-y border-line bg-cloud-100 py-16 md:py-24">
        <div className="shell">
          <div className="reveal mx-auto max-w-3xl text-center">
            <Eyebrow>Why Digimark</Eyebrow>
            <h2 className="h2 mt-4 text-navy-900">
              One senior team across search, AI, content and{" "}
              <span className="text-blue-600">
                paid media
              </span>
            </h2>
            <p className="lead mx-auto mt-4 max-w-2xl">
              Full-service does not mean generalist. One senior team plans the whole journey — the
              search result, the AI answer, the landing page and the pipeline behind it.
            </p>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {reasons.map((r, i) => (
              <div
                key={r.title}
                className="reveal rounded-2xl border border-line bg-white p-6 transition-all hover:-translate-y-1 hover:border-blue-200 hover:shadow-[var(--shadow-lift)]"
                data-delay={i * 40}
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-navy-900 text-white">
                  <Icon name={r.icon} size={20} />
                </span>
                <h3 className="mt-5 text-[1rem] font-semibold tracking-tight text-navy-900">
                  {r.title}
                </h3>
                <p className="mt-2 text-[0.86rem] leading-relaxed text-muted">{r.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- SERVICES ---------------- */}
      <section className="relative overflow-hidden bg-white py-16 md:py-24">
        <Sparkles variant="section" />
        <div className="shell">
          <div className="reveal flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="What we do"
              title={
                <>
                  Full-service digital marketing,
                  <br className="hidden md:block" /> under one roof
                </>
              }
              lead="Fifteen connected services across search, AI answers, content, paid media and web. Pick one, or let us run the whole programme."
            />
            <Link href="/services" className="link-arrow shrink-0" prefetch={false}>
              All services
              <Icon name="arrow-right" size={15} />
            </Link>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {homeServiceCards.map((s, i) => (
              <Link
                key={s.href}
                href={s.href}
                className="reveal group flex flex-col rounded-2xl border border-line bg-white p-5 transition-all hover:-translate-y-1 hover:border-blue-200 hover:shadow-[var(--shadow-lift)]"
                data-delay={i * 30}
               prefetch={false}>
                <span
                  className={`flex h-10 w-10 items-center justify-center rounded-xl transition-colors group-hover:text-white ${
                    [
                      "bg-[#E24706]/12 text-[#B8340C] group-hover:bg-[#E24706]",
                      "bg-[#9C2B08]/10 text-[#9C2B08] group-hover:bg-[#9C2B08]",
                      "bg-[#111111]/8 text-[#111111] group-hover:bg-[#111111]",
                    ][i % 3]
                  }`}
                >
                  <Icon name={s.icon as never} size={19} />
                </span>
                <h3 className="mt-4 text-[0.98rem] font-semibold leading-snug tracking-tight text-navy-900 group-hover:text-blue-600">
                  {s.name}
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
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- DEFINITIONS ---------------- */}
      <section className="bg-white pb-16 md:pb-20">
        <div className="shell">
          <div className="reveal rounded-3xl border border-line bg-cloud-50 p-6 md:p-9">
            <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:gap-12">
              <div>
                <Eyebrow>Key terms</Eyebrow>
                <h2 className="mt-3 text-[1.4rem] font-semibold leading-snug tracking-tight text-navy-900">
                  SEO, AEO and GEO: what each discipline covers
                </h2>
                <p className="mt-2.5 text-[0.85rem] leading-relaxed text-muted">
                  All three depend on the same foundations — crawlable pages, accurate facts and
                  content worth citing — and each is measured against a different outcome.
                </p>
                <Link href="/geo-aeo-services" className="link-arrow mt-4 text-[0.82rem]" prefetch={false}>
                  How we run all three
                  <Icon name="arrow-right" size={13} />
                </Link>
              </div>

              <div className="grid gap-5 sm:grid-cols-3">
                {[
                  {
                    k: "SEO",
                    v: "Ranks your pages in classic search for the queries people type. Measured in positions and sessions.",
                  },
                  {
                    k: "AEO",
                    v: "Shapes pages so assistants can quote them directly in AI Overviews and chat answers. Measured in mentions.",
                  },
                  {
                    k: "GEO",
                    v: "Builds the entity and citation footprint that makes a model trust you. Measured in cited sources and share of voice.",
                  },
                ].map((x) => (
                  <div key={x.k} className="border-t border-line pt-4">
                    <p className="font-display text-[1rem] font-bold tracking-tight text-blue-600">
                      {x.k}
                    </p>
                    <p className="mt-1.5 text-[0.8rem] leading-relaxed text-muted">{x.v}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- PROCESS ---------------- */}
      <section id="process" className="border-y border-line bg-cloud-100 py-16 md:py-24">
        <div className="shell">
          <div className="reveal mx-auto max-w-2xl text-center">
            <Eyebrow>How we work</Eyebrow>
            <h2 className="h2 mt-4 text-navy-900">
              A structured delivery process, reviewed every 30 days
            </h2>
            <p className="lead mt-4">
              Six stages, a named owner and a review every thirty days. The programme gets sharper
              each quarter instead of bloating.
            </p>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {process.map((p, i) => (
              <div
                key={p.no}
                className="reveal rounded-2xl border border-line bg-white p-6"
                data-delay={i * 40}
              >
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-blue-50 font-mono text-[0.68rem] font-semibold text-blue-600">
                  {p.no}
                </span>
                <h3 className="mt-4 text-[1rem] font-semibold tracking-tight text-navy-900">
                  {p.title}
                </h3>
                <p className="mt-2 text-[0.85rem] leading-relaxed text-muted">{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- DELIVERABLES ---------------- */}
      <section className="border-b border-line bg-white py-16 md:py-24">
        <div className="shell grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:gap-16">
          <div className="reveal">
            <Eyebrow>Reporting</Eyebrow>
            <h2 className="h2 mt-4 text-navy-900">What you receive every month</h2>
            <p className="lead mt-4">
              A concise written review, a supporting data appendix and a written review. Decisions
              are documented, so progress is verifiable rather than assumed.
            </p>
            <Link href="/pricing" className="link-arrow mt-6" prefetch={false}>
              See what each tier includes
              <Icon name="arrow-right" size={14} />
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {[
              {
                no: "01",
                t: "A written review",
                b: "Performance against plan, what changed and the next decision — signed by the strategist accountable for the account.",
              },
              {
                no: "02",
                t: "Work delivered",
                b: "Pages published, technical fixes closed, creative and links delivered. Documented, dated and linked for verification.",
              },
              {
                no: "03",
                t: "Live dashboard",
                b: "Rankings, AI citations, sessions, enquiries and pipeline in one view, with read access for your team.",
              },
              {
                no: "04",
                t: "The next 30 days",
                b: "A sequenced plan with named owners and dates, agreed before the month begins.",
              },
            ].map((d, i) => (
              <div
                key={d.no}
                className="reveal rounded-2xl border border-line bg-cloud-50 p-5"
                data-delay={i * 40}
              >
                <span className="font-mono text-[0.62rem] tracking-[0.12em] text-blue-600">
                  {d.no}
                </span>
                <h3 className="mt-2 text-[0.95rem] font-semibold text-navy-900">{d.t}</h3>
                <p className="mt-1.5 text-[0.83rem] leading-relaxed text-muted">{d.b}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- USA COVERAGE ---------------- */}
      <section className="border-y border-line bg-cloud-100 py-16 md:py-24">
        <div className="shell grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-16">
          <div className="reveal">
            <Eyebrow>USA coverage</Eyebrow>
            <h2 className="h2 mt-4 text-navy-900">
              A US digital marketing team built around your markets
            </h2>
            <p className="lead mt-4">
              One team, US working hours and reporting built around the markets you actually sell in —
              from a single metro to all fifty states.
            </p>
            <Link href="/contact" className="link-arrow mt-6" prefetch={false}>
              Talk about your market
              <Icon name="arrow-right" size={14} />
            </Link>
            <Link href="/locations" className="link-arrow mt-6 sm:ml-6" prefetch={false}>
              See all 20 locations
              <Icon name="arrow-right" size={14} />
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {[
              {
                icon: "pin" as const,
                t: "US search demand, mapped",
                b: "We start from US query data: state-level intent, metro-level competition and the prompts buyers put to assistants.",
              },
              {
                icon: "search" as const,
                t: "The platforms US buyers use",
                b: "Google and Bing first, then AI Overviews, ChatGPT, Gemini, Perplexity and Copilot — tracked with US-locale prompts.",
              },
              {
                icon: "clock" as const,
                t: "Hours that actually overlap",
                b: "Coverage across EST, CST, MST and PST working hours, with at least four hours of daily overlap with your working day.",
              },
              {
                icon: "shield" as const,
                t: "Sector rules, respected",
                b: "Healthcare, finance and legal content is reviewed against US advertising and privacy expectations before it ships.",
              },
            ].map((item, i) => (
              <div
                key={item.t}
                className="reveal rounded-2xl border border-line bg-white p-5"
                data-delay={i * 40}
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                  <Icon name={item.icon} size={16} />
                </span>
                <h3 className="mt-3 text-[0.93rem] font-semibold text-navy-900">{item.t}</h3>
                <p className="mt-1.5 text-[0.82rem] leading-relaxed text-muted">{item.b}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- INDUSTRIES ---------------- */}
      <section className="relative overflow-hidden bg-white py-16 md:py-24">
        <Sparkles variant="section" />
        <div className="shell">
          <div className="reveal flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Industries"
              title="Every sector, its own playbook"
              lead="Search behaves differently in every sector, so we research the category before we plan. These eight have published playbooks — and every other sector gets the same approach."
            />
            <Link href="/industries" className="link-arrow shrink-0" prefetch={false}>
              All industries
              <Icon name="arrow-right" size={15} />
            </Link>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {industries.map((ind, i) => (
              <Link
                key={ind.slug}
                href={`/industries/${ind.slug}`}
                className="reveal group flex items-start gap-3 rounded-2xl border border-line bg-white p-5 transition-all hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-[var(--shadow-soft)]"
                data-delay={i * 30}
               prefetch={false}>
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                  <Icon name={ind.icon as never} size={18} />
                </span>
                <div>
                  <h3 className="text-[0.9rem] font-semibold text-navy-900 group-hover:text-blue-600">
                    {ind.name}
                  </h3>
                  <p className="mt-1 text-[0.75rem] text-muted">{ind.proof}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Recognition />

      {/* ---------------- FAQ ---------------- */}
      <section className="relative overflow-hidden bg-cloud-50 py-16 md:py-24">
        <Sparkles variant="section" />
        <div className="shell">
          <div className="reveal mx-auto max-w-2xl text-center">
            <Eyebrow>FAQ</Eyebrow>
            <h2 className="h2 mt-4 text-navy-900">AI SEO and digital marketing FAQs</h2>
            <p className="lead mx-auto mt-4 max-w-xl">
              Still unsure? Contact us and we will confirm whether your requirements fit our engagement model.
            </p>
          </div>

          <div className="reveal mx-auto mt-9 max-w-3xl" data-delay="60">
            <Accordion items={[...homeFaqs, usOfficeFaq]} />
          </div>
        </div>
      </section>
      {/* ---------------- GET STARTED ---------------- */}
      <GetStartedForm />

      <JsonLd data={homeLd} />
      <JsonLd data={servicesLd} />
      <JsonLd data={serviceLd} />
      <JsonLd data={homeBreadcrumbLd} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
    </>
  );
}
