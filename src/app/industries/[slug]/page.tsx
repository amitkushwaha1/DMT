import { GetStartedForm } from "@/components/site/GetStartedForm";
import { Eyebrow } from "@/components/site/Eyebrow";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/site/PageHero";
import { Accordion } from "@/components/site/Accordion";
import { CtaBand } from "@/components/site/CtaBand";
import { Icon } from "@/components/Icon";
import { industryPageBySlug, industryPages } from "@/lib/industryPages";
import { usDeliveryFaq } from "@/lib/faq";
import { faqPageSchema, serviceSchema } from "@/lib/schema";
import { JsonLd } from "@/components/site/JsonLd";
import { share } from "@/lib/metadata";

type Params = { slug: string };

export const instant = false;

export function generateStaticParams(): Params[] {
  return industryPages.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const page = industryPageBySlug[slug];
  if (!page) notFound();
  return {
    title: `${page.name} SEO & growth`,
    description: page.lead,
    alternates: { canonical: `/industries/${page.slug}` },
    ...share({
      title: `${page.name} SEO & growth`,
      description: page.lead,
      path: `/industries/${page.slug}`,
    }),
  };
}

export default async function IndustryDetailPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const page = industryPageBySlug[slug];
  if (!page) notFound();

  const faqs = [...page.faqs, usDeliveryFaq(`${page.name} marketing`)];
  const faqLd = faqPageSchema(faqs);
  const serviceLd = serviceSchema({
    name: `${page.name} marketing`,
    description: page.lead,
    path: `/industries/${page.slug}`,
  });

  return (
    <>
      <PageHero
        eyebrow={`Industry · ${page.name}`}
        title={`${page.name}: ${page.title}`}
        lead={page.lead}
        crumbs={[{ label: "Industries", href: "/industries" }, { label: page.name }]}
        meta="Sector playbook · Measured on pipeline"
      >
        <Link href="/contact" className="btn btn-primary" prefetch={false}>
          Talk about your category
          <Icon name="arrow-right" size={16} />
        </Link>
      </PageHero>

      <section className="bg-white py-14 md:py-20">
        <div className="shell grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div className="reveal">
            <Eyebrow>The problem</Eyebrow>
            <h2 className="h2 mt-4 text-navy-900">Where {page.name.toLowerCase()} search breaks</h2>
            <p className="lead mt-4">
              Three issues show up in almost every audit we run in this sector.
            </p>
          </div>
          <div className="reveal space-y-3" data-delay="60">
            {page.challenges.map((c, i) => (
              <div key={c.title} className="rounded-2xl border border-line bg-cloud-50 p-5">
                <div className="flex items-start gap-3">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gold-100 text-[0.68rem] font-semibold text-gold-600">
                    0{i + 1}
                  </span>
                  <div>
                    <h3 className="text-[0.94rem] font-semibold text-navy-900">{c.title}</h3>
                    <p className="mt-1 text-[0.84rem] leading-relaxed text-muted">{c.body}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-cloud-100 py-14 md:py-20">
        <div className="shell">
          <div className="reveal max-w-2xl">
            <Eyebrow>The playbook</Eyebrow>
            <h2 className="h2 mt-4 text-navy-900">How we approach it</h2>
            <p className="lead mt-4">
              A sequence we have run repeatedly in {page.name.toLowerCase()}, adapted to each
              client&rsquo;s starting point.
            </p>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {page.approach.map((a, i) => (
              <div
                key={a.title}
                className="reveal flex gap-4 rounded-2xl border border-line bg-white p-6"
                data-delay={i * 40}
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-50 font-mono text-[0.66rem] font-semibold text-blue-600">
                  0{i + 1}
                </span>
                <div>
                  <h3 className="text-[0.96rem] font-semibold text-navy-900">{a.title}</h3>
                  <p className="mt-1.5 text-[0.84rem] leading-relaxed text-muted">{a.body}</p>
                </div>
              </div>
            ))}
          </div>


        </div>
      </section>

      <section className="bg-white py-14 md:py-20">
        <div className="shell grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
          <div>
            <Eyebrow>FAQ</Eyebrow>
            <h2 className="h2 mt-4 text-navy-900">{page.name} questions</h2>
            <p className="lead mt-4">
              Want a reference in your sector?{" "}
              <Link href="/contact" className="text-blue-600 underline" prefetch={false}>
                Ask us
              </Link>{" "}
              and we will send a scoping note.
            </p>
          </div>
          <Accordion items={faqs} />
        </div>
      </section>

      <CtaBand
        title={`Want a ${page.name.toLowerCase()} plan with actual numbers?`}
        body="We will audit your current visibility in this sector, size the opportunity and send a scoped plan."
        primary={{ label: "Request a sector audit", href: "/contact" }}
        secondary={{ label: "All industries", href: "/industries" }}
      />
      <GetStartedForm />
      <JsonLd data={serviceLd} />
      {faqLd && <JsonLd data={faqLd} />}
    </>
  );
}
