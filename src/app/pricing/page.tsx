import { GetStartedForm } from "@/components/site/GetStartedForm";
import { Eyebrow } from "@/components/site/Eyebrow";
import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/site/PageHero";
import { AiHeroVisual } from "@/components/site/AiHeroVisual";
import { CtaBand } from "@/components/site/CtaBand";
import { Accordion } from "@/components/site/Accordion";
import { PricingTable } from "@/components/site/PricingTable";
import { Icon } from "@/components/Icon";
import { addOns, plans, pricingFaqs } from "@/lib/pricing";
import { pricingGuarantees, pricingProcess, planComparison } from "@/lib/pricingDetails";
import { channelPricing } from "@/lib/channelPricing";
import { pricingPath } from "@/lib/paths";
import { usDeliveryFaq } from "@/lib/faq";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Transparent retainers, fixed-scope projects and white-label pods. Flat fees, no percentage of ad spend, no surprise change orders. Compare plans and channel pricing.",
  alternates: { canonical: "/pricing" },
};

export default function PricingPage() {
  return (
    <>
      <PageHero
        eyebrow="Pricing"
        title={
          <>
            SEO, PPC and digital marketing pricing with clear scope, flat fees and no{" "}
            <span className="text-blue-500">surprises.</span>
          </>
        }
        lead="Every engagement is quoted in writing before kickoff. No open-ended hours, no percentage of ad spend, and no line item you did not approve."
        crumbs={[{ label: "Pricing" }]}
        meta="Retainers · Projects · White label"
        visual={
          <AiHeroVisual
            seed="pricing"
            type="pricing"
            label="Pricing"
            prices={plans.map((plan) => ({
              name: plan.name,
              price: plan.price,
              cadence: plan.cadence,
            }))}
            context={{
              title: "Pricing",
              items: plans.slice(0, 3).map((plan) => plan.name),
              points: plans.slice(0, 3).map((plan) => ({
                title: plan.name,
                detail: `${plan.price} ${plan.cadence}`,
              })),
              stats: [
                { value: plans[0]?.price ?? "$2,500", label: "Starting retainer" },
                { value: "3", label: "Engagement models" },
              ],
            }}
          />
        }
      >
        <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-line bg-white/70 px-3.5 py-1.5 text-[0.72rem] font-semibold text-navy-900">
          Retainers from {plans[0]?.price}
          <span className="font-normal text-muted">per month</span>
        </p>
        <Link href="/contact" className="btn btn-primary">
          Request a proposal
          <Icon name="arrow-right" size={15} />
        </Link>
      </PageHero>

      {/* plans */}
      <section className="bg-cloud-50 pb-4 pt-14 md:pt-18">
        <div className="shell">
          <div className="mx-auto max-w-2xl text-center">
            <Eyebrow>Retainers</Eyebrow>
            <h2 className="h2 mt-4 text-ink">Three engagement models</h2>
            <p className="lead mx-auto mt-3 max-w-xl">
              Every plan includes a named strategist, a live dashboard and the same reporting
              standard. The difference is scope, not seniority.
            </p>
          </div>

          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {plans.map((p, i) => (
              <div
                key={p.name}
                className={`reveal relative flex flex-col rounded-3xl border p-7 transition-shadow ${
                  p.featured
                    ? "border-blue-500 bg-white shadow-[var(--shadow-lift)]"
                    : "border-line bg-white hover:shadow-[var(--shadow-soft)]"
                }`}
                data-delay={i * 50}
              >
                {p.featured && (
                  <span className="absolute -top-3 left-7 rounded-full bg-blue-500 px-3 py-1 text-[0.6rem] font-semibold uppercase tracking-[0.1em] text-white">
                    Most chosen
                  </span>
                )}

                <p className="text-[0.68rem] font-semibold uppercase tracking-[0.12em] text-blue-600">
                  {p.best}
                </p>
                <h3 className="mt-2 text-[1.35rem] font-semibold tracking-tight text-ink">{p.name}</h3>

                <div className="mt-4 flex items-baseline gap-2">
                  <span className="text-[2.5rem] font-bold leading-none tracking-[-0.04em] text-ink">
                    {p.price}
                  </span>
                  <span className="text-[0.72rem] text-muted">{p.cadence}</span>
                </div>

                <p className="mt-4 min-h-[4.2rem] text-[0.86rem] leading-relaxed text-muted">
                  {p.summary}
                </p>

                <ul className="mt-5 flex-1 space-y-2.5 border-t border-line pt-5">
                  {p.includes.map((inc) => (
                    <li key={inc} className="flex items-start gap-2.5 text-[0.84rem] text-[#3F4C62]">
                      <Icon name="check" size={14} className="mt-0.5 shrink-0 text-blue-600" />
                      {inc}
                    </li>
                  ))}
                </ul>

                <Link
                  href="/contact"
                  className={`btn mt-6 w-full ${p.featured ? "btn-primary" : "btn-outline"}`}
                >
                  {p.price === "Custom" ? "Contact us" : "Start here"}
                  <Icon name="arrow-right" size={14} />
                </Link>
              </div>
            ))}
          </div>
          <p className="mt-5 text-center text-[0.72rem] text-muted">
            Indicative pricing. Final quotes depend on scope, market and turnaround.
          </p>
        </div>
      </section>

      {/* comparison */}
      <section className="bg-cloud-50 py-14 md:py-18">
        <div className="shell">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <Eyebrow>Compare</Eyebrow>
              <h2 className="h2 mt-3 text-ink">What changes between plans</h2>
            </div>
            <p className="max-w-sm text-[0.84rem] text-muted">
              Same team, same reporting. Scope and cadence scale with the plan.
            </p>
          </div>
          <p className="mb-3 text-[0.72rem] text-muted md:hidden">Swipe the table to compare →</p>
          <PricingTable
            tiers={plans.map((p) => ({
              name: p.name,
              price: p.price,
              cadence: p.cadence,
              featured: p.featured,
            }))}
            rows={planComparison}
          />
        </div>
      </section>

      {/* pricing by channel */}
      <section className="border-y border-line bg-cloud-100 py-14 md:py-18">
        <div className="shell">
          <div className="mx-auto max-w-2xl text-center">
            <Eyebrow>By service</Eyebrow>
            <h2 className="h2 mt-4 text-ink">Pricing for a single channel</h2>
            <p className="lead mx-auto mt-3 max-w-xl">
              Not ready for a full programme? Each channel has its own page with tiers, inclusions
              and add-ons.
            </p>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {channelPricing.map((p, i) => (
              <Link
                key={p.slug}
                href={pricingPath(p.slug)}
                className="reveal group flex flex-col rounded-2xl border border-line bg-white p-5 transition-all hover:-translate-y-1 hover:border-blue-300 hover:shadow-[var(--shadow-soft)]"
                data-delay={i * 40}
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                  <Icon name="chart" size={16} />
                </span>
                <h3 className="mt-3 text-[0.94rem] font-semibold text-ink group-hover:text-blue-600">
                  {p.name}
                </h3>
                <p className="mt-1 text-[0.72rem] text-muted">{p.tiers[0].cadence}</p>
                <p className="mt-2 text-[1.25rem] font-bold tracking-tight text-ink">
                  {p.tiers[0].price}
                </p>
                <span className="mt-3 inline-flex items-center gap-1 text-[0.72rem] font-semibold text-blue-600">
                  View pricing
                  <Icon name="arrow-right" size={12} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* add-ons */}
      <section className="bg-cloud-50 py-14 md:py-18">
        <div className="shell">
          <div className="max-w-2xl">
            <Eyebrow>Project work</Eyebrow>
            <h2 className="h2 mt-4 text-ink">Start with a defined outcome</h2>
            <p className="lead mt-3">
              Fixed-price engagements, credited against your first month if you move to a retainer
              within 60 days.
            </p>
          </div>

          <div className="mt-9 grid gap-4 sm:grid-cols-2">
            {addOns.map((a) => (
              <div
                key={a.name}
                className="flex items-start justify-between gap-6 rounded-2xl border border-line bg-white p-5"
              >
                <div>
                  <h3 className="text-[0.92rem] font-semibold text-ink">{a.name}</h3>
                  <p className="mt-1 text-[0.8rem] leading-relaxed text-muted">{a.note}</p>
                </div>
                <p className="shrink-0 text-[1.05rem] font-bold tracking-tight text-ink">{a.price}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* guarantees + process */}
      <section className="border-y border-line bg-cloud-100 py-14 md:py-18">
        <div className="shell grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <Eyebrow>The terms</Eyebrow>
            <h2 className="h2 mt-4 text-ink">What you can hold us to</h2>
            <div className="mt-7 space-y-3">
              {pricingGuarantees.map((g) => (
                <div key={g.title} className="flex gap-4 rounded-2xl border border-line bg-white p-5">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-50 text-blue-600">
                    <Icon name="check" size={14} />
                  </span>
                  <div>
                    <p className="text-[0.9rem] font-semibold text-ink">{g.title}</p>
                    <p className="mt-1 text-[0.8rem] leading-relaxed text-muted">{g.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <Eyebrow>How billing works</Eyebrow>
            <h2 className="h2 mt-4 text-ink">From brief to invoice</h2>
            <ol className="mt-7 space-y-0">
              {pricingProcess.map((s, i) => (
                <li key={s.title} className="relative border-l border-line pb-6 pl-6 last:pb-0">
                  <span className="absolute -left-[13px] top-0 flex h-6 w-6 items-center justify-center rounded-full bg-blue-500 text-[0.6rem] font-semibold text-white">
                    {i + 1}
                  </span>
                  <p className="text-[0.92rem] font-semibold text-ink">{s.title}</p>
                  <p className="mt-1 text-[0.82rem] leading-relaxed text-muted">{s.body}</p>
                </li>
              ))}
            </ol>
            <div className="mt-2 rounded-2xl border border-line bg-white p-5">
              <p className="text-[0.82rem] leading-relaxed text-muted">
                Need a purchase order, MSA or security questionnaire? We have templates for all
                three.{" "}
                <Link href="/contact" className="font-medium text-blue-600 underline underline-offset-4">
                  Ask us
                </Link>
                .
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* faq */}
      <section className="bg-cloud-50 py-14 md:py-18">
        <div className="shell grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
          <div>
            <Eyebrow>FAQ</Eyebrow>
            <h2 className="h2 mt-4 text-ink">The commercial details</h2>
            <p className="lead mt-3">
              Want the full scope document? Ask and we will send the template before you commit.
            </p>
            <Link href="/contact" className="link-arrow mt-5">
              Ask a question
              <Icon name="arrow-right" size={13} />
            </Link>
          </div>
          <Accordion items={[...pricingFaqs, usDeliveryFaq("SEO, PPC and social media")]} />
        </div>
      </section>

      <CtaBand
        title="Tell us your target. We will scope the shortest path"
        primary={{ label: "Get a proposal", href: "/contact" }}
        secondary={{ label: "See what we do", href: "/services" }}
      />
      <GetStartedForm />
    </>
  );
}
