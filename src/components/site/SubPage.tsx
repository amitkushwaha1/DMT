import { Eyebrow } from "@/components/site/Eyebrow";
import { Sparkles } from "@/components/site/Sparkles";
import Link from "next/link";
import Image from "next/image";
import { PageHero } from "@/components/site/PageHero";
import { CtaBand } from "@/components/site/CtaBand";
import { PageTrust } from "@/components/site/PageTrust";
import { GetStartedForm } from "@/components/site/GetStartedForm";
import { Accordion } from "@/components/site/Accordion";
import { Icon } from "@/components/Icon";
import { AiHeroVisual, type HeroScene } from "@/components/site/AiHeroVisual";
import { JsonLd } from "@/components/site/JsonLd";
import { faqPageSchema, serviceSchema } from "@/lib/schema";

export type SubPageProps = {
  eyebrow: string;
  title: React.ReactNode;
  lead: string;
  crumbs: { label: string; href?: string }[];
  meta?: string;
  primary?: { label: string; href: string };
  facts?: { value: string; label: string }[];
  intro?: string[];
  features?: { title: string; body: string }[];
  featuresHeading?: { eyebrow: string; title: string; lead?: string };
  steps?: { title: string; body: string }[];
  stepsHeading?: { eyebrow: string; title: string; lead?: string };
  faqs?: { q: string; a: string }[];
  related?: { label: string; href: string }[];
  image?: { src: string; alt: string; caption?: string };
  heroArt?: { seed: string; type: HeroScene; label?: string; context?: { title?: string; query?: string; items?: string[]; points?: { title: string; detail?: string }[]; stats?: { value: string; label: string }[] }; whiteLabel?: boolean };
  cta?: { title?: string; body?: string; primary?: { label: string; href: string } };
  path?: string;
  serviceName?: string;
  children?: React.ReactNode;
};

export function SubPage({
  eyebrow,
  title,
  lead,
  crumbs,
  meta,
  primary = { label: "Request a proposal", href: "/contact" },
  facts,
  intro,
  features,
  featuresHeading,
  steps,
  stepsHeading,
  faqs,
  related,
  image,
  heroArt,
  cta,
  path,
  serviceName,
  children,
}: SubPageProps) {
  const faqLd = faqs && faqs.length ? faqPageSchema(faqs) : null;
  const serviceLd = path
    ? serviceSchema({
        name: serviceName ?? (typeof title === "string" ? title : eyebrow),
        description: lead,
        path,
      })
    : null;

  return (
    <>
      <PageHero
        eyebrow={eyebrow}
        title={title}
        lead={lead}
        crumbs={crumbs}
        meta={meta}
        visual={
          heroArt ? (
            <AiHeroVisual
              seed={heroArt.seed}
              type={heroArt.type}
              label={heroArt.label}
              context={heroArt.context}
              whiteLabel={heroArt.whiteLabel}
            />
          ) : undefined
        }
      >
        <Link href={primary.href} className="btn btn-primary" prefetch={false}>
          {primary.label}
          <Icon name="arrow-right" size={16} />
        </Link>
      </PageHero>

      {facts && facts.length > 0 && (
        <section className="border-b border-line bg-white">
          <div
            className={`shell grid grid-cols-2 gap-4 py-8 ${
              facts.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4"
            }`}
          >
            {facts.map((f) => (
              <div key={f.label} className="rounded-2xl border border-line bg-cloud-50 px-5 py-4">
                <p className="text-[1.5rem] font-bold leading-none tracking-[-0.03em] text-navy-900">
                  {f.value}
                </p>
                <p className="mt-1.5 text-[0.72rem] text-muted">{f.label}</p>
              </div>
            ))}
          </div>        </section>
      )}

      {intro && intro.length > 0 && (
        <section className="bg-white py-14 md:py-20">
          <div className="shell grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <div className="reveal">
              <Eyebrow>Overview</Eyebrow>
              <h2 className="h2 mt-4 text-navy-900">What the engagement covers</h2>
            </div>
            <div className="reveal prose-dg max-w-none" data-delay="60">
              {intro.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
        </section>
      )}

      {image && (
        <section className="bg-white pb-12 md:pb-16">
          <div className="shell">
            <div className="reveal relative overflow-hidden rounded-3xl border border-line">
              <Image
                src={image.src}
                alt={image.alt}
                width={1600}
                height={900}
                unoptimized={image.src.endsWith(".svg")}
                className="h-[280px] w-full object-cover sm:h-[360px] lg:h-[440px]"
                sizes="(min-width: 1240px) 1180px, 92vw"
              />
            </div>
            {image.caption && (
              <p className="mt-3 text-center text-[0.72rem] text-muted">{image.caption}</p>
            )}
          </div>
        </section>
      )}

      {features && features.length > 0 && (
        <section className="relative overflow-hidden border-y border-line bg-cloud-100 py-14 md:py-20">
          <Sparkles variant="section" />
          <div className="shell">
            <div className="reveal max-w-2xl">
              <Eyebrow>{featuresHeading?.eyebrow ?? "Scope"}</Eyebrow>
              <h2 className="h2 mt-4 text-navy-900">
                {featuresHeading?.title ?? "What is included."}
              </h2>
              {featuresHeading?.lead && <p className="lead mt-4">{featuresHeading.lead}</p>}
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              {features.map((f, i) => (
                <div
                  key={f.title}
                  className="reveal flex gap-4 rounded-2xl border border-line bg-white p-6"
                  data-delay={i * 40}
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                    <Icon name="check" size={16} />
                  </span>
                  <div>
                    <h3 className="text-[0.96rem] font-semibold text-navy-900">{f.title}</h3>
                    <p className="mt-1.5 text-[0.84rem] leading-relaxed text-muted">{f.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {steps && steps.length > 0 && (
        <section className="relative overflow-hidden bg-white py-14 md:py-20">
          <Sparkles variant="section" />
          <div className="shell">
            <div className="reveal max-w-2xl">
              <Eyebrow>{stepsHeading?.eyebrow ?? "Process"}</Eyebrow>
              <h2 className="h2 mt-4 text-navy-900">
                {stepsHeading?.title ?? "How it runs."}
              </h2>
              {stepsHeading?.lead && <p className="lead mt-4">{stepsHeading.lead}</p>}
            </div>

            <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {steps.map((s, i) => (
                <li
                  key={s.title}
                  className="reveal rounded-2xl border border-line bg-cloud-50 p-6"
                  data-delay={i * 40}
                >
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-blue-500 text-[0.7rem] font-semibold text-white">
                    {i + 1}
                  </span>
                  <h3 className="mt-4 text-[0.94rem] font-semibold text-navy-900">{s.title}</h3>
                  <p className="mt-1.5 text-[0.82rem] leading-relaxed text-muted">{s.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

      {related && related.length > 0 && (
        <section className="border-t border-line bg-white py-12">
          <div className="shell flex flex-wrap items-center gap-3">
            <span className="text-[0.78rem] font-medium text-muted">Related:</span>
            {related.map((r) => (
              <Link
                key={r.href}
                href={r.href}
                className="rounded-full border border-line bg-cloud-50 px-3.5 py-2 text-[0.78rem] font-medium text-navy-900 transition-colors hover:border-blue-300 hover:text-blue-600"
               prefetch={false}>
                {r.label}
              </Link>
            ))}
          </div>
        </section>
      )}

      {faqs && faqs.length > 0 && (
        <section className="relative overflow-hidden border-t border-line bg-cloud-100 py-14 md:py-20">
          <Sparkles variant="section" />
          <div className="shell grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
            <div className="reveal">
              <Eyebrow>FAQ</Eyebrow>
              <h2 className="h2 mt-4 text-navy-900">Questions, answered</h2>
              <p className="lead mt-4">
                Not covered here?{" "}
                <Link href="/contact" className="text-blue-600 underline" prefetch={false}>
                  Ask directly
                </Link>{" "}
                — no discovery process needed.
              </p>
            </div>
            <div className="reveal" data-delay="60">
              <Accordion items={faqs} />
            </div>
          </div>
        </section>
      )}

      {children}

      <PageTrust />

      <CtaBand
        title={cta?.title}
        body={cta?.body}
        primary={cta?.primary ?? { label: "Request a proposal", href: "/contact" }}
        secondary={{ label: "All services", href: "/services" }}
      />
      <GetStartedForm />
      {serviceLd && <JsonLd data={serviceLd} />}
      {faqLd && <JsonLd data={faqLd} />}
    </>
  );
}
