import { GetStartedForm } from "@/components/site/GetStartedForm";
import { Eyebrow } from "@/components/site/Eyebrow";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Icon } from "@/components/Icon";
import { AiHeroVisual, type HeroScene } from "@/components/site/AiHeroVisual";
import { Accordion } from "@/components/site/Accordion";
import { CtaBand } from "@/components/site/CtaBand";

import { JsonLd } from "@/components/site/JsonLd";
import { services, servicesBySlug } from "@/lib/services";
import { servicePath } from "@/lib/paths";
import { CONTENT_UPDATED } from "@/lib/authors";
import { usDeliveryFaq } from "@/lib/faq";
import { absoluteUrl } from "@/lib/schema";
import { site } from "@/lib/site";
import { share } from "@/lib/metadata";
import { serviceSnippet } from "@/lib/serviceSeo";

const heroScenes: Record<string, HeroScene> = {
  "seo-services": "serp",
  "ai-search-optimisation": "chat",
  "local-seo": "map",
  "ppc-services": "ads",
  "social-media-marketing": "social",
  "content-marketing": "article",
  "link-building": "links",
  "web-design-development": "device",
  "ecommerce-seo": "product",
  "enterprise-seo": "architecture",
  "conversion-optimisation": "split",
  "analytics-and-ga4": "analytics",
  "email-marketing": "inbox",
  "mobile-marketing": "mobile",
  "digital-marketing": "funnel",
};

const heroHeadings: Record<string, string> = {
  "seo-services":
    "SEO services that make you the result people click — not the tenth blue link they scroll past.",
  "ai-search-optimisation":
    "AI search & GEO for the customer who may never see a search results page.",
  "local-seo": "Local SEO that wins the three-pack in every neighbourhood you serve.",
  "ppc-services":
    "PPC advertising that buys attention where it is cheap and measures it where it counts.",
  "social-media-marketing":
    "Social media marketing that makes you remembered before someone starts typing.",
  "content-marketing": "Content marketing that earns trust before it earns rankings.",
  "link-building":
    "Digital PR and link building that earn authority from publishers people actually read.",
  "web-design-development":
    "Web development services that load fast, rank well and make the next step obvious.",
  "ecommerce-seo": "Ecommerce SEO that makes the catalogue the result shoppers click — and trust.",
  "enterprise-seo": "Enterprise SEO governance for brands with more pages than people.",
  "conversion-optimisation": "Conversion optimisation: traffic is rented, conversion is owned.",
  "analytics-and-ga4": "Analytics and GA4 reporting that keeps every decision honest.",
  "email-marketing": "Email marketing: the cheapest channel you already own.",
  "mobile-marketing":
    "Mobile marketing services that meet customers on the device they never put down.",
  "digital-marketing": "Digital marketing agency services built around one shared plan.",
};

type Params = { slug: string };

// Every slug is generated at build time; block instead of streaming a shell.
export const instant = false;

export function generateStaticParams(): Params[] {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = servicesBySlug[slug];
  if (!service) notFound();
  const snippet = serviceSnippet(service.slug, service.name, service.short);
  return {
    title: snippet.title,
    description: snippet.description,
    alternates: { canonical: servicePath(service.slug) },
    ...share({
      title: snippet.title,
      description: snippet.description,
      path: servicePath(service.slug),
    }),
  };
}

export default async function ServicePage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const service = servicesBySlug[slug];
  if (!service) notFound();

  const related = service.related
    .map((s) => servicesBySlug[s])
    .filter((s): s is NonNullable<typeof s> => Boolean(s));

  const faqs = [...service.faqs, usDeliveryFaq(service.navName)];
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.name,
    serviceType: service.name,
    description: service.short,
    url: absoluteUrl(servicePath(service.slug)),
    provider: {
      "@type": "ProfessionalService",
      "@id": `${site.url}/#organization`,
      name: site.name,
      url: site.url,
    },
    areaServed: ["India", "United States", "United Kingdom", "United Arab Emirates"],
    audience: { "@type": "BusinessAudience" },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
      { "@type": "ListItem", position: 2, name: "Services", item: absoluteUrl("/services") },
      {
        "@type": "ListItem",
        position: 3,
        name: service.name,
        item: absoluteUrl(servicePath(service.slug)),
      },
    ],
  };

  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden border-b border-line bg-cloud-100">
        <div className="hairline-grid-light absolute inset-0" aria-hidden="true" />
        <div
          className="pointer-events-none absolute -right-24 -top-32 h-[420px] w-[420px] rounded-full bg-blue-500/[0.08] blur-[90px]"
          aria-hidden="true"
        />
        <div className="shell relative grid gap-10 py-10 md:py-14 lg:grid-cols-[1.3fr_0.7fr] lg:gap-14">
          <div className="reveal">
            <Eyebrow>{service.category}</Eyebrow>
            <h1 className="display-sm mt-5 max-w-[800px] text-navy-900">
              {heroHeadings[service.slug] ?? service.hero}
            </h1>
            <p className="lead mt-5 max-w-[620px]">{service.intro}</p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link href="/contact" className="btn btn-primary" prefetch={false}>
                Discuss this service
                <Icon name="arrow-right" size={16} />
              </Link>
              <Link href="#deliverables" className="btn btn-outline" prefetch={false}>
                What is included
              </Link>
            </div>
          </div>

          <aside className="reveal self-start lg:mt-2" data-delay="100">
            <AiHeroVisual
              seed={service.slug}
              type={heroScenes[service.slug] ?? "serp"}
              label={service.navName}
              context={{
                title: service.navName,
                query: service.navName.toLowerCase(),
                items: service.deliverables.slice(0, 3).map((d) => d.title),
                points: service.deliverables.slice(0, 3).map((d) => ({
                  title: d.title,
                  detail: d.body.split(". ")[0],
                })),
              }}
            />
            <dl className="mt-6 grid grid-cols-3 items-stretch gap-2.5">
              {service.highlights.map((h) => (
                <div
                  key={h.label}
                  className="flex min-h-[88px] flex-col items-center justify-center rounded-xl border border-line bg-white/85 px-3 py-3.5 text-center shadow-[var(--shadow-soft)]"
                >
                  <dt className="text-[0.86rem] font-bold leading-tight tracking-[-0.02em] text-navy-900">
                    {h.value}
                  </dt>
                  <dd className="mt-1.5 text-[0.62rem] leading-snug text-muted">{h.label}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </section>

      {/* KEY TAKEAWAYS */}
      <section className="bg-white pt-8">
        <div className="shell">
          <div className="rounded-2xl border border-line bg-cloud-50 p-6 md:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <Eyebrow>Key takeaways</Eyebrow>
              <p className="text-[0.72rem] text-muted">
                Reviewed by a senior specialist · Updated {CONTENT_UPDATED}
              </p>
            </div>
            <ul className="mt-5 grid gap-4 md:grid-cols-3">
              <li className="text-[0.86rem] leading-relaxed text-[#111111]">
                <span className="block font-semibold text-ink">What it is</span>
                {service.short}
              </li>
              <li className="text-[0.86rem] leading-relaxed text-[#111111]">
                <span className="block font-semibold text-ink">First step</span>
                {service.process[0]?.title}
              </li>
              <li className="text-[0.86rem] leading-relaxed text-[#111111]">
                <span className="block font-semibold text-ink">Core deliverables</span>
                {service.deliverables.slice(0, 3).map((d) => d.title).join(", ")}.
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* DELIVERABLES */}
      <section id="deliverables" className="shell py-16 md:py-20">
        <div className="reveal max-w-2xl">
          <Eyebrow>Scope</Eyebrow>
          <h2 className="h2 mt-4 text-navy-900">What actually gets done</h2>
          <p className="lead mt-4">
            No vague line items. Each workstream below has a deliverable, an owner and a review
            cadence.
          </p>
        </div>

        <div className="mt-10 grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {service.deliverables.map((d, i) => (
            <div key={d.title} className="reveal bg-white p-6 md:p-7" data-delay={i * 40}>
              <div className="flex items-center gap-2.5">
                <span className="font-mono text-[0.62rem] text-blue-600">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="h-px flex-1 bg-line" />
              </div>
              <h3 className="mt-4 text-[0.98rem] font-semibold tracking-tight text-navy-900">
                {d.title}
              </h3>
              <p className="mt-2 text-[0.85rem] leading-relaxed text-muted">{d.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* PROCESS */}
      <section className="border-y border-line bg-white py-16 md:py-20">
        <div className="shell">
          <div className="reveal flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <Eyebrow>Delivery</Eyebrow>
              <h2 className="h2 mt-4 text-navy-900">How the first 90 days run</h2>
            </div>
            <p className="max-w-sm text-[0.85rem] leading-relaxed text-muted">
              Timelines flex by scope. The sequence does not — foundation before content, content
              before scale.
            </p>
          </div>

          <ol className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {service.process.map((p, i) => (
              <li key={p.title} className="reveal relative rounded-lg border border-line bg-cloud-50 p-6" data-delay={i * 50}>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[0.66rem] tracking-[0.1em] text-blue-600">
                    Week {i === 0 ? "1–2" : i === 1 ? "2–4" : i === 2 ? "4–8" : "8–12"}
                  </span>
                  <Icon name="arrow-right" size={14} className="text-line" />
                </div>
                <h3 className="mt-4 text-[1rem] font-semibold tracking-tight text-navy-900">
                  {p.title}
                </h3>
                <p className="mt-2 text-[0.83rem] leading-relaxed text-muted">{p.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* RELATED */}
      <section className="shell py-16 md:py-20">
        <div className="grid gap-10 lg:grid-cols-[0.6fr_1.4fr] lg:gap-16">
          <div className="reveal">
            <Eyebrow>Works with</Eyebrow>
            <h2 className="h2 mt-4 text-navy-900">Pairs well with</h2>
            <p className="lead mt-4">
              Most clients combine this service with one or two others. Here is where the overlap is
              strongest.
            </p>
          </div>
          <div className="reveal space-y-3" data-delay="60">
            {related.map((r) => (
              <Link
                key={r.slug}
                href={`${servicePath(r.slug)}`}
                className="group flex items-center justify-between gap-4 rounded-lg border border-line bg-white p-5 transition-colors hover:border-blue-400"
               prefetch={false}>
                <div className="flex items-center gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-gold-500/30 text-navy-900">
                    <Icon name={r.icon as never} size={18} />
                  </span>
                  <div>
                    <p className="text-[0.94rem] font-semibold text-navy-900 group-hover:text-blue-600">
                      {r.name}
                    </p>
                    <p className="mt-0.5 text-[0.8rem] text-muted">{r.short}</p>
                  </div>
                </div>
                <Icon
                  name="arrow-up-right"
                  size={17}
                  className="shrink-0 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:text-blue-600"
                />
              </Link>
            ))}
          </div>
        </div>
      </section>      <section className="bg-white py-8">
        <div className="shell">
          <p className="rounded-2xl border border-line bg-cloud-50 px-5 py-4 text-[0.78rem] leading-relaxed text-muted">
            Reviewed against our{" "}
            <Link href="/content-status" className="text-blue-600 underline" prefetch={false}>
              editorial standards
            </Link>
            . Last updated {CONTENT_UPDATED}. No client names or results are published without
            permission.
          </p>
        </div>
      </section>
      {/* FAQ */}
      <section className="border-t border-line bg-cloud-100 py-16 md:py-20">
        <div className="shell grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
          <div className="reveal">
            <Eyebrow>FAQ</Eyebrow>
            <h2 className="h2 mt-4 text-navy-900">{service.name}, answered</h2>
            <p className="lead mt-4">
              Not covered?{" "}
              <Link href="/contact" className="text-blue-600 underline" prefetch={false}>
                Ask directly
              </Link>{" "}
              and we will answer without a discovery process.
            </p>
          </div>
          <div className="reveal" data-delay="60">
            <Accordion items={faqs} />
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow="What you get"
        title={`What is included in ${service.name}`}
        body={`${service.short} You get a written, itemised scope before work starts — deliverables, owners and timing, not a vague retainer.`}
        primary={{ label: "Request a scoped plan", href: "/contact" }}
        secondary={{ label: "Explore all services", href: "/services" }}
        points={service.deliverables.slice(0, 3).map((d) => d.title)}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <JsonLd data={serviceSchema} />
      <JsonLd data={breadcrumbSchema} />
      <GetStartedForm />
    </>
  );
}
