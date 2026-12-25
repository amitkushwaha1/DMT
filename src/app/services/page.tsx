import { GetStartedForm } from "@/components/site/GetStartedForm";
import { Eyebrow } from "@/components/site/Eyebrow";
import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/site/PageHero";
import { AiHeroVisual } from "@/components/site/AiHeroVisual";
import { CtaBand } from "@/components/site/CtaBand";
import { Accordion } from "@/components/site/Accordion";
import { Icon } from "@/components/Icon";
import { serviceCategories, services } from "@/lib/services";
import { faqPageSchema, itemListSchema } from "@/lib/schema";
import { JsonLd } from "@/components/site/JsonLd";
import { usDeliveryFaq } from "@/lib/faq";
import { platforms } from "@/lib/content";
import { servicePath } from "@/lib/paths";
import { share } from "@/lib/metadata";

export const metadata: Metadata = {
  title: "Services",
  description:
    "SEO, AI search optimisation, paid media, content, social, digital PR, local SEO and web engineering — delivered by one senior team on one roadmap.",
  alternates: { canonical: "/services" },
  ...share({
    title: "Services",
    description:
      "SEO, AI search optimisation, paid media, content, social, digital PR, local SEO and web engineering, delivered by one senior team.",
    path: "/services",
  }),
};

const engagementModels = [
  {
    name: "Growth retainer",
    price: "from $2,500 / mo",
    body: "An ongoing programme across two or more services, with a monthly roadmap and reporting cycle.",
    best: "Brands with a 6–12 month horizon",
    icon: "chart" as const,
  },
  {
    name: "Focused sprint",
    price: "from $6,000 fixed",
    body: "A defined outcome in 4–8 weeks: technical audit and fixes, AI visibility baseline, content refresh, migration.",
    best: "Teams that need a specific problem solved",
    icon: "bolt" as const,
  },
  {
    name: "Website build",
    price: "from $12,000 fixed",
    body: "Design and engineering for marketing sites and storefronts, including SEO migration and analytics.",
    best: "Rebuilds and replatforms",
    icon: "code" as const,
  },
  {
    name: "White label pod",
    price: "from $1,800 / mo",
    body: "A dedicated delivery pod under your brand, with your logo on every report and 48-hour brief turnaround.",
    best: "Agencies and consultants",
    icon: "users" as const,
  },
];

const serviceFaqs = [
  {
    q: "Can we start with just one service?",
    a: "Yes. Most engagements start with an audit or a single channel, then expand once the reporting is trusted. We would rather earn the second workstream than bundle it into the pitch.",
  },
  {
    q: "Do you work with in-house teams?",
    a: "Frequently. We can own strategy and technical execution while your team handles brand, product marketing and approvals — or work as an embedded pod inside your marketing function.",
  },
  {
    q: "How do you report on performance?",
    a: "A live dashboard plus a monthly written review. Rankings, non-brand clicks, AI citations, leads and revenue by landing page. We reconcile platform numbers with your CRM wherever access allows.",
  },
  {
    q: "What do you need from us to start?",
    a: "Analytics and Search Console access, a 60-minute kickoff with the commercial owner, and a single approver for work. That is enough to begin the audit.",
  },
];

export default function ServicesPage() {
  const faqs = [...serviceFaqs, usDeliveryFaq("digital marketing services")];
  const faqLd = faqPageSchema(faqs);
  const listLd = itemListSchema({
    name: "Digital marketing services",
    path: "/services",
    items: services.map((service) => ({ name: service.name, path: servicePath(service.slug) })),
  });

  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Full-service digital marketing services, delivered as one growth roadmap."
        lead="Search, demand and build are not separate problems. We plan them together so content, technical work, paid media and web changes reinforce each other instead of competing for credit."
        crumbs={[{ label: "Services" }]}
        visual={
          <AiHeroVisual
            seed="services"
            type="funnel"
            label="Services"
            context={{
              title: "Services",
              items: ["Search", "Demand", "Build"],
              points: serviceCategories.map((cat) => ({
                title: cat.name,
                detail: cat.blurb,
              })),
              stats: [
                { value: "15", label: "Services" },
                { value: "1", label: "Senior team" },
              ],
            }}
          />
        }
      >
        <div className="flex flex-wrap items-center gap-3">
          <Link href="/contact" className="btn btn-primary" prefetch={false}>
            Get a scoped proposal
            <Icon name="arrow-right" size={16} />
          </Link>
          <Link href="/ai-audit" className="btn btn-outline" prefetch={false}>
            Start with an AI audit
          </Link>
        </div>
      </PageHero>

      

      {/* service groups */}
      <section className="shell py-16 md:py-20">
        {serviceCategories.map((cat, ci) => {
          const items = services.filter((s) => s.category === cat.name);
          return (
            <div key={cat.name} className={ci > 0 ? "mt-16 border-t border-line pt-14" : ""}>
              <div className="reveal flex flex-wrap items-baseline justify-between gap-3">
                <div className="flex items-center gap-4">
                  <span className="font-mono text-[0.7rem] tracking-[0.12em] text-blue-600">
                    0{ci + 1}
                  </span>
                  <h2 className="text-[1.6rem] font-bold tracking-[-0.03em] text-navy-900 md:text-[1.9rem]">
                    {cat.name}
                  </h2>
                </div>
                <p className="text-[0.85rem] text-muted">{cat.blurb}</p>
              </div>

              <div className="mt-7 grid gap-4 lg:grid-cols-2">
                {items.map((s, i) => (
                  <article
                    key={s.slug}
                    className="reveal group relative flex flex-col rounded-lg border border-line bg-white p-6 transition-all hover:border-blue-400 hover:shadow-[var(--shadow-soft)] sm:p-7"
                    data-delay={i * 50}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <span className="flex h-11 w-11 items-center justify-center border border-gold-500/30 bg-transparent text-navy-900">
                        <Icon name={s.icon as never} size={20} />
                      </span>
                      <span className="font-mono text-[0.6rem] text-muted">{s.deliverables.length} workstreams</span>
                    </div>
                    <h3 className="mt-5 text-[1.15rem] font-semibold tracking-tight text-navy-900">
                      <Link href={`${servicePath(s.slug)}`} className="after:absolute after:inset-0" prefetch={false}>
                        {s.name}
                      </Link>
                    </h3>
                    <p className="mt-2 text-[0.88rem] leading-relaxed text-muted">{s.short}</p>

                    <ul className="mt-5 space-y-1.5">
                      {s.deliverables.slice(0, 3).map((d) => (
                        <li
                          key={d.title}
                          className="flex items-start gap-2 text-[0.8rem] text-[#111111]"
                        >
                          <Icon name="check" size={13} className="mt-0.5 shrink-0 text-blue-500" />
                          {d.title}
                        </li>
                      ))}
                    </ul>

                    <span className="mt-5 inline-flex items-center gap-1.5 text-[0.79rem] font-semibold text-navy-900 group-hover:text-blue-600">
                      View service
                      <Icon
                        name="arrow-right"
                        size={14}
                        className="transition-transform group-hover:translate-x-1"
                      />
                    </span>
                  </article>
                ))}

                {items.length % 2 === 1 && (
                  <div className="reveal relative flex flex-col justify-between overflow-hidden rounded-lg bg-navy-900 p-6 text-white sm:p-7">
                    <div className="dot-grid absolute inset-0 opacity-25" aria-hidden="true" />
                    <div className="relative">
                      <span className="flex h-11 w-11 items-center justify-center rounded bg-white/10 text-cloud-100">
                        <Icon name="compass" size={20} />
                      </span>
                      <h3 className="mt-5 text-[1.15rem] font-semibold tracking-tight">
                        Not sure which fits?
                      </h3>
                      <p className="mt-2 max-w-sm text-[0.87rem] leading-relaxed text-steel-300">
                        Send us the goal and the constraint. We will tell you what we would do first
                        — and whether it is worth doing at all.
                      </p>
                    </div>
                    <Link
                      href="/contact"
                      className="relative mt-6 inline-flex items-center gap-2 text-[0.82rem] font-semibold text-white hover:text-white"
                     prefetch={false}>
                      Ask a strategist
                      <Icon name="arrow-right" size={15} />
                    </Link>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </section>

      {/* engagement models */}
      <section className="border-y border-line bg-cloud-100 py-16 md:py-20">
        <div className="shell">
          <div className="reveal max-w-2xl">
            <Eyebrow>Engagement shapes</Eyebrow>
            <h2 className="h2 mt-4 text-navy-900">Four engagement models</h2>
            <p className="lead mt-4">
              Scope is agreed in writing before kickoff. No open-ended hours, no surprise change
              orders — and no percentage-of-spend fees.
            </p>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {engagementModels.map((m, i) => (
              <div key={m.name} className="reveal card flex flex-col p-6" data-delay={i * 50}>
                <Icon name={m.icon} size={20} className="text-blue-600" />
                <h3 className="mt-4 text-[1rem] font-semibold tracking-tight text-navy-900">
                  {m.name}
                </h3>
                <p className="mt-1 font-mono text-[0.68rem] text-blue-600">{m.price}</p>
                <p className="mt-3 flex-1 text-[0.83rem] leading-relaxed text-muted">{m.body}</p>
                <p className="mt-4 border-t border-line pt-3 text-[0.72rem] text-muted">
                  Best for: <span className="text-navy-900">{m.best}</span>
                </p>
              </div>
            ))}
          </div>

          <p className="reveal mt-6 text-[0.76rem] text-muted">
            Indicative ranges. Final pricing depends on scope, market and required turnaround.
          </p>
        </div>
      </section>

      {/* platforms */}
      <section className="shell py-16 md:py-20">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div className="reveal">
            <Eyebrow>Tooling</Eyebrow>
            <h2 className="h2 mt-4 text-navy-900">Platforms we use daily</h2>
            <p className="lead mt-4">
              We are platform-agnostic but fluent in the stack your team already uses. Tool licences
              are billed at cost, never marked up.
            </p>
          </div>
          <div className="reveal grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-4" data-delay="60">
            {platforms.map((p) => (
              <div
                key={p}
                className="flex min-h-[74px] items-center justify-center bg-white px-3 py-4 text-center text-[0.78rem] font-medium text-[#111111]"
              >
                {p}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* faq */}
      <section className="border-t border-line bg-white py-16 md:py-20">
        <div className="shell grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
          <div className="reveal">
            <Eyebrow>Working together</Eyebrow>
            <h2 className="h2 mt-4 text-navy-900">Practical questions</h2>
            <p className="lead mt-4">
              Anything else? Email{" "}
              <a className="text-blue-600 underline" href="/contact/">
                the contact form
              </a>{" "}
              — a strategist replies, not a bot.
            </p>
          </div>
          <div className="reveal" data-delay="60">
            <Accordion items={faqs} />
          </div>
        </div>
      </section>

      <CtaBand
        title="Tell us your target. We will scope the shortest path"
        primary={{ label: "Get a proposal", href: "/contact" }}
        secondary={{ label: "How we work", href: "/about-us" }}
      />
      <GetStartedForm />
      <JsonLd data={listLd} />
      {faqLd && <JsonLd data={faqLd} />}
    </>
  );
}
