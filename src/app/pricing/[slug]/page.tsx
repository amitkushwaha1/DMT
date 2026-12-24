import { GetStartedForm } from "@/components/site/GetStartedForm";
import { Eyebrow } from "@/components/site/Eyebrow";
import type { Metadata } from "next";
import { Fragment } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/site/PageHero";
import { AiHeroVisual } from "@/components/site/AiHeroVisual";
import { Accordion } from "@/components/site/Accordion";
import { CtaBand } from "@/components/site/CtaBand";
import { JsonLd } from "@/components/site/JsonLd";
import { Icon } from "@/components/Icon";
import { absoluteUrl, faqPageSchema, priceValue } from "@/lib/schema";
import { planPages } from "@/lib/planPages";
import { pricingPath } from "@/lib/paths";
import { site } from "@/lib/site";
import { usDeliveryFaq } from "@/lib/faq";
import { share } from "@/lib/metadata";

type Params = { slug: string };

const pricingService: Record<string, { label: string; href: string }> = {
  seo: { label: "SEO services", href: "/search-engine-optimization-services" },
  ppc: { label: "PPC management services", href: "/ppc-services" },
  "social-media": { label: "social media marketing services", href: "/social-media-marketing-services" },
  "web-development": { label: "web development services", href: "/web-development-services" },
};

const serviceLabel: Record<string, string> = {
  seo: "SEO services",
  ppc: "PPC management",
  "social-media": "social media management",
  "web-development": "web development",
  "mobile-app": "mobile app development",
};

export const instant = false;

export function generateStaticParams(): Params[] {
  return Object.values(planPages).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const page = planPages[slug];
  if (!page) notFound();
  return {
    title: page.metaTitle,
    description: page.metaDescription,
    alternates: { canonical: pricingPath(page.slug) },
    ...share({
      title: page.metaTitle,
      description: page.metaDescription,
      path: pricingPath(page.slug),
    }),
  };
}

export default async function PlanPricingPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const page = planPages[slug];
  if (!page) notFound();

  const cmp = page.comparison;
  const hasValues = cmp?.groups.some((g) => g.rows.some((r) => r.values?.some(Boolean))) ?? false;

  const pageUrl = absoluteUrl(pricingPath(page.slug));
  const offers = page.plans.flatMap((plan) => {
    const price = priceValue(plan.price);
    return price
      ? [
          {
            "@type": "Offer",
            name: plan.name,
            price,
            priceCurrency: "USD",
            url: pageUrl,
            availability: "https://schema.org/InStock",
          },
        ]
      : [];
  });
  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: page.metaTitle,
    description: page.metaDescription,
    serviceType: page.metaTitle,
    provider: {
      "@type": "ProfessionalService",
      "@id": `${site.url}/#organization`,
      name: site.name,
      url: site.url,
    },
    url: pageUrl,
    ...(offers.length ? { offers } : {}),
  };
  const faqs = [...(page.faqs ?? []), usDeliveryFaq(serviceLabel[page.slug] ?? page.heroTitle.replace(/ Pricing$/, ""))].map(
    (f) => ({
      q: f.q,
      a:
        f.a ??
        "This depends on your setup. Share the details through the contact form and we will confirm the specifics in writing.",
    }),
  );
  const faqLd = faqPageSchema(faqs);
  const related = pricingService[page.slug];

  return (
    <>
      <PageHero
        eyebrow="Pricing"
        title={page.heroTitle}
        lead={page.heroLead}
        crumbs={[{ label: "Pricing", href: "/pricing" }, { label: page.metaTitle }]}
        visual={
          <AiHeroVisual
            seed={`pricing-${page.slug}`}
            type="pricing"
            label={page.heroTitle}
            prices={page.plans.map((plan) => ({
              name: plan.name,
              price: plan.price,
              cadence: plan.cadence,
            }))}
            context={{
              title: page.heroTitle,
              items: page.plans.slice(0, 3).map((plan) => plan.name),
              points: page.plans.slice(0, 3).map((plan) => ({
                title: plan.name,
                detail: `${plan.price}${plan.cadence ? ` ${plan.cadence}` : ""}`,
              })),
              stats: [
                { value: page.plans[0]?.price ?? "$499", label: "Starting price" },
                { value: `${page.plans.length} plans`, label: "Fixed monthly" },
              ],
            }}
          />
        }
      >
        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-line bg-white/70 px-3.5 py-1.5 text-[0.72rem] font-semibold text-navy-900">
          Plans from {page.plans[0]?.price}
          <span className="font-normal text-muted">{page.plans[0]?.cadence}</span>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link href="#plans" className="btn btn-primary" prefetch={false}>
            View plans
            <Icon name="arrow-right" size={15} />
          </Link>
          <Link href="/contact" className="btn btn-outline" prefetch={false}>
            Request pricing
          </Link>
        </div>
        {related && (
          <p className="mt-4 text-[0.82rem] text-muted">
            Need the full scope?{" "}
            <Link href={related.href} className="font-semibold text-blue-600 underline" prefetch={false}>
              Explore {related.label}
            </Link>
            .
          </p>
        )}
      </PageHero>

      {page.highlights && (
        <section className="border-b border-line bg-white">
          <div className="shell grid gap-4 py-6 sm:grid-cols-2 lg:grid-cols-4">
            {page.highlights.map((h) => (
              <p key={h} className="flex items-center gap-2 text-[0.85rem] text-[#111111]">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-gold-100 text-gold-600">
                  <Icon name="check" size={11} />
                </span>
                {h}
              </p>
            ))}
          </div>
        </section>
      )}

      {/* plans */}
      <section id="plans" className="scroll-mt-28 bg-white py-14 md:py-20">
        <div className="shell">
          <div className="reveal mx-auto max-w-2xl text-center">
            <Eyebrow>Plans</Eyebrow>
            <h2 className="h2 mt-4 text-navy-900">{page.plansHeading}</h2>
            <p className="lead mt-4">{page.plansIntro}</p>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {page.plans.map((plan, i) => (
              <div
                key={plan.name}
                className={`reveal relative flex flex-col rounded-2xl border p-6 ${
                  plan.featured
                    ? "border-blue-300 bg-white shadow-[0_30px_60px_-40px_rgba(207, 59, 15,0.55)] ring-1 ring-blue-200"
                    : "border-line bg-white"
                }`}
                data-delay={i * 40}
              >
                {plan.featured && (
                  <span className="absolute -top-3 left-6 rounded-full bg-blue-500 px-3 py-1 text-[0.6rem] font-semibold uppercase tracking-[0.1em] text-white">
                    Most popular
                  </span>
                )}

                <p className="text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-blue-600">
                  {plan.name}
                </p>

                <div className="mt-3 flex items-baseline gap-1.5">
                  <span className="font-display text-[2.1rem] font-bold leading-none tracking-[-0.03em] text-navy-900">
                    {plan.price}
                  </span>
                  {plan.cadence && (
                    <span className="text-[0.76rem] text-muted">{plan.cadence}</span>
                  )}
                </div>
                {plan.note && <p className="mt-1 text-[0.74rem] font-medium text-muted">{plan.note}</p>}
                {plan.summary && (
                  <p className="mt-3 text-[0.82rem] leading-relaxed text-muted">{plan.summary}</p>
                )}

                <ul className="mt-5 flex-1 space-y-2">
                  {plan.features.map((f) => (
                    <li
                      key={f.label}
                      className="flex items-start justify-between gap-3 border-b border-line/60 pb-2 text-[0.82rem] last:border-0"
                    >
                      <span className="flex items-start gap-2 text-[#111111]">
                        <Icon name="check" size={12} className="mt-1 shrink-0 text-gold-600" />
                        {f.label}
                      </span>
                      {f.value && (
                        <span className="shrink-0 text-right font-medium text-navy-900">{f.value}</span>
                      )}
                    </li>
                  ))}
                </ul>

                <Link
                  href="/contact"
                  className={`mt-6 inline-flex h-10 items-center justify-center gap-1.5 rounded-lg text-[0.84rem] font-semibold transition-colors ${
                    plan.featured
                      ? "bg-blue-500 text-white hover:bg-blue-600"
                      : "border border-line bg-white text-navy-900 hover:border-blue-300 hover:text-blue-600"
                  }`}
                 prefetch={false}>
                  {plan.cta}
                  <Icon name="arrow-right" size={13} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* comparison */}
      {cmp && (
        <section className="border-y border-line bg-cloud-100 py-14 md:py-20">
          <div className="shell">
            <div className="reveal max-w-2xl">
              <Eyebrow>Compare</Eyebrow>
              <h2 className="h2 mt-4 text-navy-900">{cmp.title}</h2>
              {cmp.lead && <p className="lead mt-4">{cmp.lead}</p>}
            </div>

            {hasValues ? (
              <div className="mt-8 overflow-x-auto rounded-2xl border border-line bg-white">
                <table className="w-full min-w-[720px] border-collapse text-left">
                  <thead>
                    <tr className="border-b border-line">
                      <th className="px-5 py-4 text-[0.72rem] font-semibold uppercase tracking-[0.1em] text-muted">
                        Feature
                      </th>
                      {cmp.planNames.map((n) => (
                        <th
                          key={n}
                          className="px-4 py-4 text-center text-[0.72rem] font-semibold uppercase tracking-[0.1em] text-muted"
                        >
                          {n}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {cmp.groups.map((group) => (
                      <Fragment key={`g-${group.title}`}>
                        <tr className="bg-cloud-50">
                          <td
                            colSpan={cmp.planNames.length + 1}
                            className="px-5 py-2.5 text-[0.78rem] font-semibold text-navy-900"
                          >
                            {group.title}
                          </td>
                        </tr>
                        {group.rows.map((row) => {
                          const hasAny = row.values?.some(Boolean) ?? false;
                          return (
                            <tr key={`${group.title}-${row.label}`} className="border-b border-line/70">
                              <td className="px-5 py-3 text-[0.83rem] text-[#111111]">
                                {row.label}
                              </td>
                              {hasAny ? (
                                cmp.planNames.map((n, idx) => (
                                  <td
                                    key={`${row.label}-${n}`}
                                    className="px-4 py-3 text-center text-[0.8rem] text-muted"
                                  >
                                    {row.values?.[idx] ? (
                                      <span className="font-medium text-navy-900">
                                        {row.values[idx]}
                                      </span>
                                    ) : (
                                      <span className="text-line">—</span>
                                    )}
                                  </td>
                                ))
                              ) : (
                                <td
                                  colSpan={cmp.planNames.length}
                                  className="px-4 py-3 text-center text-[0.78rem] text-muted/80"
                                >
                                  Confirmed in your proposal
                                </td>
                              )}
                            </tr>
                          );
                        })}
                      </Fragment>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="mt-8 grid items-start gap-4 md:grid-cols-2">
                {cmp.groups.map((group) => (
                  <div key={group.title} className="rounded-2xl border border-line bg-white p-5">
                    <p className="text-[0.9rem] font-semibold text-navy-900">{group.title}</p>
                    <ul className="mt-3 grid gap-1.5">
                      {group.rows.map((row) => (
                        <li
                          key={row.label}
                          className="flex items-start gap-2 text-[0.81rem] text-[#111111]"
                        >
                          <Icon name="check" size={12} className="mt-1 shrink-0 text-gold-600" />
                          {row.label}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}

            {cmp.note && <p className="mt-4 text-[0.75rem] text-muted">{cmp.note}</p>}
          </div>
        </section>
      )}

      {/* enterprise */}
      <section className="bg-white py-14 md:py-16">
        <div className="shell">
          <div className="reveal flex flex-col items-start justify-between gap-5 rounded-2xl border border-line bg-cloud-50 p-6 md:flex-row md:items-center md:p-8">
            <div>
              <h3 className="text-[1.15rem] font-semibold text-navy-900">{page.enterprise.title}</h3>
              <p className="mt-2 max-w-[560px] text-[0.86rem] leading-relaxed text-muted">
                {page.enterprise.body}
              </p>
            </div>
            <Link href="/contact" className="btn btn-primary shrink-0" prefetch={false}>
              {page.enterprise.cta}
              <Icon name="arrow-right" size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* faqs */}
      {page.faqs && page.faqs.length > 0 && (
        <section className="border-t border-line bg-cloud-100 py-14 md:py-20">
          <div className="shell grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
            <div className="reveal">
              <Eyebrow>FAQ</Eyebrow>
              <h2 className="h2 mt-4 text-navy-900">Common questions</h2>
              <p className="lead mt-4">
                Something not covered?{" "}
                <Link href="/contact" className="text-blue-600 underline" prefetch={false}>
                  Request details
                </Link>
                .
              </p>
            </div>
            <div className="reveal" data-delay="60">
              <Accordion items={faqs} />
            </div>
          </div>
        </section>
      )}

      <CtaBand
        title="Not sure which plan fits?"
        body="Tell us the goal and the constraint. We will recommend the smallest plan that gets you there — or say if none of them do."
        primary={{ label: "Request a proposal", href: "/contact" }}
        secondary={{ label: "See all pricing", href: "/pricing" }}
      />

      <JsonLd data={schema} />
      {faqLd && <JsonLd data={faqLd} />}
      <GetStartedForm />
    </>
  );
}
