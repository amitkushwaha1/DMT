import { GetStartedForm } from "@/components/site/GetStartedForm";
import { Eyebrow } from "@/components/site/Eyebrow";
import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/site/PageHero";
import { AiHeroVisual } from "@/components/site/AiHeroVisual";
import { CtaBand } from "@/components/site/CtaBand";
import { Accordion } from "@/components/site/Accordion";
import { ServicePricingCards } from "@/components/site/ServicePricingCards";
import { Icon } from "@/components/Icon";
import { JsonLd } from "@/components/site/JsonLd";
import { addOns, plans, pricingFaqs } from "@/lib/pricing";
import { faqPageSchema, offerCatalogSchema } from "@/lib/schema";
import { pricingPath } from "@/lib/paths";
import { pricingGuarantees, pricingProcess } from "@/lib/pricingDetails";
import { channelPricing } from "@/lib/channelPricing";
import { usDeliveryFaq } from "@/lib/faq";
import { share } from "@/lib/metadata";

const planPrices = channelPricing.map((page) =>
  Number(page.tiers[0].price.replace(/[^0-9]/g, "")),
);
const lowestPlan = `$${Math.min(...planPrices).toLocaleString("en-US")}`;

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Retainers from $2,500 a month, single-service plans from $299, and fixed-scope projects. Flat fees, no percentage of ad spend, scope agreed in writing.",
  alternates: { canonical: "/pricing" },
  ...share({
    title: "Pricing",
    description:
      "Retainers from $2,500 a month, single-service plans from $299, and fixed-scope projects. Flat fees, no percentage of ad spend.",
    path: "/pricing",
  }),
};

export default function PricingPage() {
  const faqs = [...pricingFaqs, usDeliveryFaq("SEO, PPC and social media")];
  const faqLd = faqPageSchema(faqs);
  const catalogLd = offerCatalogSchema({
    name: "Digimark service pricing",
    path: "/pricing",
    services: channelPricing.map((page) => ({
      name: page.name,
      description: page.lead,
      path: pricingPath(page.slug),
      plans: page.tiers,
    })),
  });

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
        meta="Service plans · Projects · Retainers"
        visual={
          <AiHeroVisual
            seed="pricing"
            type="pricing"
            label="Pricing"
            prices={channelPricing.slice(0, 4).map((page) => ({
              name: page.name.replace(" pricing", ""),
              price: page.tiers[0].price,
              cadence: page.tiers[0].cadence,
            }))}
            context={{
              title: "Pricing",
              items: channelPricing.slice(0, 3).map((page) => page.name.replace(" pricing", "")),
              points: channelPricing.slice(0, 3).map((page) => ({
                title: page.name.replace(" pricing", ""),
                detail: `${page.tiers[0].price} ${page.tiers[0].cadence}`,
              })),
              stats: [
                { value: lowestPlan, label: "Starting plan" },
                { value: `${channelPricing.length}`, label: "Services priced" },
              ],
            }}
          />
        }
      >
        <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-line bg-white/70 px-3.5 py-1.5 text-[0.72rem] font-semibold text-navy-900">
          Service plans from {lowestPlan}
          <span className="font-normal text-muted">per month</span>
        </p>
        <Link href="/contact" className="btn btn-primary" prefetch={false}>
          Request a proposal
          <Icon name="arrow-right" size={15} />
        </Link>
      </PageHero>

      {/* service pricing */}
      <section className="border-b border-line bg-white py-16 md:py-20">
        <div className="shell">
          <div className="mx-auto max-w-2xl text-center">
            <Eyebrow>By service</Eyebrow>
            <h2 className="h2 mt-4 text-ink">Explore our service pricing</h2>
            <p className="lead mx-auto mt-3 max-w-2xl">
              Not ready for a full programme? Each service has its own published tiers, inclusions
              and add-ons, so you can price SEO, PPC, social media, web development or a mobile app
              on its own.
            </p>
          </div>

          <div className="mt-10">
            <ServicePricingCards />
          </div>

          <p className="mt-7 text-center text-[0.75rem] text-muted">
            Indicative pricing. Final quotes depend on scope, market and turnaround.
          </p>
        </div>
      </section>

      {/* retainers */}
      <section className="border-b border-line bg-cloud-50 py-10 md:py-12">
        <div className="shell">
          <div className="flex flex-col gap-5 rounded-3xl border border-line bg-white p-6 shadow-[var(--shadow-soft)] sm:flex-row sm:items-center sm:justify-between md:p-7">
            <div className="flex items-start gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-navy-900 text-white">
                <Icon name="users" size={18} />
              </span>
              <div>
                <h2 className="text-[1.02rem] font-semibold tracking-[-0.01em] text-ink">
                  Need several services on one roadmap?
                </h2>
                <p className="mt-1 max-w-xl text-[0.86rem] leading-relaxed text-muted">
                  Programme retainers start at {plans[0]?.price} a month: one channel run properly,
                  or search, AI, content and PR together with a named strategist and a monthly
                  written review.
                </p>
              </div>
            </div>
            <Link href="/contact" className="btn btn-primary shrink-0" prefetch={false}>
              Request a proposal
              <Icon name="arrow-right" size={14} />
            </Link>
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
            <h2 className="h2 mt-4 text-ink">Our written commitments</h2>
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
                <Link href="/contact" className="font-medium text-blue-600 underline underline-offset-4" prefetch={false}>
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
            <Link href="/contact" className="link-arrow mt-5" prefetch={false}>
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
      <JsonLd data={catalogLd} />
      {faqLd && <JsonLd data={faqLd} />}
    </>
  );
}
