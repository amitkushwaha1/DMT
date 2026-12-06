import { Eyebrow } from "@/components/site/Eyebrow";
import type { Metadata } from "next";
import Link from "next/link";
import { CosmicOrb } from "@/components/site/CosmicOrb";
import { AeoGeo } from "@/components/site/AeoGeo";
import { AiPlatformsSection } from "@/components/site/AiPlatformsSection";
import { Recognition } from "@/components/site/Recognition";
import { Accordion } from "@/components/site/Accordion";
import { Counter } from "@/components/site/Counter";
import { GetStartedForm } from "@/components/site/GetStartedForm";
import { Starfield } from "@/components/site/Starfield";
import { Sparkles } from "@/components/site/Sparkles";
import { LazyMount } from "@/components/site/LazyMount";



import { SectionHeading } from "@/components/site/PageHero";
import { Icon } from "@/components/Icon";
import { homeFaqs, industries, process } from "@/lib/content";
import { usOfficeFaq } from "@/lib/faq";

import { services } from "@/lib/services";
import { servicePath } from "@/lib/paths";

export const metadata: Metadata = {
  title: {
    absolute: "Digital Marketing Agency in USA | SEO, PPC & Web Design - Digimark",
  },
  description:
    "Digimark is a digital marketing agency in the USA delivering SEO, PPC, web design and AI search (GEO & AEO) that turns visibility into qualified pipeline.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Digital Marketing Agency in USA | SEO, PPC & Web Design - Digimark",
    description:
      "SEO, PPC, web design and AI search visibility for businesses across the United States. One team for Google rankings, AI citations and pipeline.",
    url: "/",
  },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [...homeFaqs, usOfficeFaq].map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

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
  return (
    <>
      {/* ---------------- HERO ---------------- */}
      <section className="relative overflow-hidden bg-cloud-50">
        <Starfield />
        <div className="hairline-grid-light absolute inset-0 opacity-70" aria-hidden="true" />
        <div
          className="pointer-events-none absolute -left-32 top-0 h-[420px] w-[420px] rounded-full bg-gold-100/20 blur-[110px]"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute right-1/4 top-24 h-[320px] w-[320px] rounded-full bg-blue-100/55 blur-[120px]"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -right-24 bottom-0 h-[360px] w-[360px] rounded-full bg-gold-100/60 blur-[120px]"
          aria-hidden="true"
        />

        <Sparkles variant="hero" />

        <div className="shell relative grid items-center gap-12 pb-14 pt-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:pb-20 lg:pt-16">
          <div className="reveal">
            <span className="inline-flex items-center gap-2 rounded-full bg-blue-500 px-3.5 py-1.5 text-[0.76rem] font-medium text-white shadow-[0_10px_24px_-14px_rgba(63,114,175,0.9)]">
              <Icon name="sparkles" size={14} />
              AI-Powered
            </span>

            <h1 className="font-hero mt-6 max-w-[660px] text-[1.6rem] font-bold leading-[1.12] tracking-[-0.03em] text-navy-900 sm:text-[1.85rem] lg:text-[2.05rem]">
              AEO, GEO, SEO &amp;
              <br />
              Digital Marketing Strategies
              <br />
              <span className="text-blue-500">Built to Generate Real Results</span>
            </h1>

            <p className="mt-6 max-w-[540px] text-[1.02rem] leading-relaxed text-muted">
              SEO, AEO and GEO under one roof. We combine technical search, answer-engine
              optimisation, editorial content and performance media so brands across the United
              States are found on Google, quoted by ChatGPT and measured on pipeline — not vanity
              traffic.
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[0.6rem] tracking-[0.14em] text-muted uppercase">
              <span>AI-powered SEO</span>
              <span className="text-line">/</span>
              <span>GEO &amp; AEO ready</span>
              <span className="text-line">/</span>
              <span>Results-driven</span>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link href="/contact" className="btn btn-primary">
                Request a free audit
                <Icon name="arrow-right" size={16} />
              </Link>
              <Link href="/geo-aeo-services" className="btn btn-outline">
                Explore AI services
              </Link>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-[0.8rem] text-muted">
              <span className="flex items-center gap-2">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-gold-100 text-gold-600">
                  <Icon name="check" size={11} />
                </span>
                Reply within one business day
              </span>
              <span className="flex items-center gap-2">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-gold-100 text-gold-600">
                  <Icon name="check" size={11} />
                </span>
                90-day initial term
              </span>

            </div>
          </div>

          <div className="reveal relative" data-delay="100">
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
                { value: 12, suffix: "+", label: "Countries served", tone: "text-[#35649B]" },
                { value: 1100, suffix: "+", label: "Projects delivered", tone: "text-[#A96B2C]" },
                { value: 7, suffix: "X", label: "Revenue growth", tone: "text-[#2F6F6B]" },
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
          <div className="flex items-center gap-8">
            <span className="hidden w-44 shrink-0 font-mono text-[0.6rem] font-medium uppercase tracking-[0.16em] text-muted sm:block">
              Capabilities
            </span>
            <div className="relative flex-1 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#112D4E_6%,#112D4E_94%,transparent)]">
              <div className="marquee items-center gap-10">
                {[...services, ...services].map((s, i) => (
                  <span
                    key={`${s.slug}-${i}`}
                    className="flex items-center gap-10 whitespace-nowrap text-[0.98rem] font-semibold tracking-tight text-[#112D4E]"
                  >
                    {s.navName}
                    <span className="h-1 w-1 rounded-full bg-blue-300" aria-hidden="true" />
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- WHY ---------------- */}
      <section className="border-y border-line bg-cloud-100 py-16 md:py-24">
        <div className="shell">
          <div className="reveal mx-auto max-w-3xl text-center">
            <Eyebrow>Why Digimark</Eyebrow>
            <h2 className="h2 mt-4 text-navy-900">
              One team for search, AI answers and{" "}
              <span className="text-blue-600">
                revenue
              </span>
            </h2>
            <p className="lead mx-auto mt-4 max-w-2xl">
              Most agencies optimise one surface and report on it. We plan the whole journey — the
              search result, the answer, the landing page and the pipeline behind it.
            </p>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {reasons.map((r, i) => (
              <div
                key={r.title}
                className="reveal rounded-2xl border border-line bg-white p-6 transition-all hover:-translate-y-1 hover:border-blue-200 hover:shadow-[var(--shadow-lift)]"
                data-delay={i * 40}
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-gold-500 text-white">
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
                  Every service you need,
                  <br className="hidden md:block" /> under one roof
                </>
              }
              lead="One growth engine, twelve connected services — search, AI answers, content, paid media and web. Pick one, or let us build the whole programme."
            />
            <Link href="/services" className="link-arrow shrink-0">
              All services
              <Icon name="arrow-right" size={15} />
            </Link>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {services.slice(0, 12).map((s, i) => (
              <Link
                key={s.slug}
                href={`${servicePath(s.slug)}`}
                className="reveal group flex flex-col rounded-2xl border border-line bg-white p-5 transition-all hover:-translate-y-1 hover:border-blue-200 hover:shadow-[var(--shadow-lift)]"
                data-delay={i * 30}
              >
                <span
                  className={`flex h-10 w-10 items-center justify-center rounded-xl transition-colors group-hover:text-white ${
                    [
                      "bg-[#3F72AF]/12 text-[#35649B] group-hover:bg-[#3F72AF]",
                      "bg-[#D9A05B]/16 text-[#A96B2C] group-hover:bg-[#D9A05B]",
                      "bg-[#3E8E8A]/14 text-[#2F6F6B] group-hover:bg-[#3E8E8A]",
                      "bg-[#C4645A]/14 text-[#A44E45] group-hover:bg-[#C4645A]",
                    ][i % 4]
                  }`}
                >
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
                <Link href="/geo-aeo-services" className="link-arrow mt-4 text-[0.82rem]">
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
            <h2 className="h2 mt-4 text-navy-900">A growth loop, not a launch</h2>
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
            <Link href="/pricing" className="link-arrow mt-6">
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
              A US digital marketing team that works on your clock
            </h2>
            <p className="lead mt-4">
              One team, US working hours and reporting built around the markets you actually sell in —
              from a single metro to all fifty states.
            </p>
            <Link href="/contact" className="link-arrow mt-6">
              Talk about your market
              <Icon name="arrow-right" size={14} />
            </Link>
            <Link href="/locations" className="link-arrow mt-6 sm:ml-6">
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
            <Link href="/industries" className="link-arrow shrink-0">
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
              >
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

      <AiPlatformsSection />

      <AeoGeo />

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
            <LazyMount minHeight={420}>
              <Accordion items={[...homeFaqs, usOfficeFaq]} />
            </LazyMount>
          </div>
        </div>
      </section>
      {/* ---------------- GET STARTED ---------------- */}
      <GetStartedForm />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
    </>
  );
}
