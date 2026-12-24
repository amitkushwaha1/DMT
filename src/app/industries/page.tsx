import { GetStartedForm } from "@/components/site/GetStartedForm";
import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/site/PageHero";
import { CtaBand } from "@/components/site/CtaBand";
import { Icon } from "@/components/Icon";
import { industries } from "@/lib/content";
import { itemListSchema } from "@/lib/schema";
import { JsonLd } from "@/components/site/JsonLd";
import { share } from "@/lib/metadata";

export const metadata: Metadata = {
  title: "Industries",
  description:
    "Search and AI visibility programmes built for ecommerce, SaaS, healthcare, finance, manufacturing, education, travel and real estate.",
  alternates: { canonical: "/industries" },
  ...share({
    title: "Industries",
    description: "Search and AI visibility programmes built for ecommerce, SaaS, healthcare, finance, manufacturing, education, travel and real estate.",
    path: "/industries",
  }),
};

const focus: Record<string, string[]> = {
  ecommerce: [
    "Category and faceted URL architecture",
    "Collection content that converts",
    "Template performance for heavy catalogues",
  ],
  saas: [
    "Comparison, alternatives and integration pages",
    "Product-led keyword mapping",
    "Demo-request conversion tracking",
  ],
  healthcare: [
    "Compliant condition and treatment content",
    "Multi-location profile management",
    "Review and reputation systems",
  ],
  finance: [
    "YMYL content with named reviewers",
    "Regulatory-safe landing pages",
    "Lead quality and CRM reconciliation",
  ],
  manufacturing: [
    "Technical specification pages",
    "Engineer-led research content",
    "Distributor and dealer visibility",
  ],
  education: [
    "Programme and admission-intent pages",
    "Campus and city-level visibility",
    "Application funnel measurement",
  ],
  travel: [
    "Destination and seasonal content",
    "Direct-booking conversion paths",
    "Review and UGC integration",
  ],
  "real-estate": [
    "Project and locality page systems",
    "High-intent paid capture",
    "Site-visit booking optimisation",
  ],
};

export default function IndustriesPage() {
  const listLd = itemListSchema({
    name: "Industry marketing playbooks",
    path: "/industries",
    items: industries.map((ind) => ({ name: ind.name, path: `/industries/${ind.slug}` })),
  });

  return (
    <>
      <PageHero
        eyebrow="Industry focus"
        title="Industry marketing playbooks built on sector research."
        lead="We work across sectors, from local services to enterprise SaaS. These eight have published playbooks — if yours is not listed, we research the category first and build the plan from that evidence."
        crumbs={[{ label: "Industries" }]}
      >
        <Link href="/contact" className="btn btn-primary" prefetch={false}>
          Talk about your category
          <Icon name="arrow-right" size={16} />
        </Link>
      </PageHero>

      <section className="shell py-16 md:py-20">
        <div className="space-y-4">
          {industries.map((ind, i) => (
            <article
              key={ind.slug}
              id={ind.slug}
              className="reveal scroll-mt-28 overflow-hidden rounded-lg border border-line bg-white"
            >
              <div className="grid gap-6 p-6 md:grid-cols-[auto_1.2fr_1fr_auto] md:items-center md:gap-8 md:p-8">
                <span className="flex h-12 w-12 items-center justify-center border border-gold-500/30 bg-transparent text-navy-900">
                  <Icon name={ind.icon as never} size={22} />
                </span>

                <div>
                  <h2 className="text-[1.15rem] font-semibold tracking-tight text-navy-900">
                    {ind.name}
                  </h2>
                  <p className="mt-1.5 text-[0.87rem] leading-relaxed text-muted">{ind.blurb}</p>
                </div>

                <ul className="space-y-1.5">
                  {focus[ind.slug]?.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-[0.8rem] text-[#111111]">
                      <Icon name="check" size={13} className="mt-0.5 shrink-0 text-blue-500" />
                      {f}
                    </li>
                  ))}
                </ul>

                <div className="flex items-center justify-between gap-4 md:flex-col md:items-end">
                  <span className="rounded-sm bg-gold-100 px-2.5 py-1.5 text-center font-mono text-[0.62rem] leading-tight tracking-[0.04em] text-gold-600">
                    {ind.proof}
                  </span>
                  <Link
                    href={`/industries/${ind.slug}`}
                    className="inline-flex items-center gap-1.5 text-[0.78rem] font-semibold text-navy-900 hover:text-blue-600"
                   prefetch={false}>
                    Playbook
                    <Icon name="arrow-right" size={14} />
                  </Link>
                </div>
              </div>
              {i < industries.length - 1 && <div className="h-px w-full bg-line" />}
            </article>
          ))}
        </div>
      </section>

      <section className="border-y border-line bg-cloud-100 py-14">
        <div className="shell grid gap-8 md:grid-cols-3">
          {[
            {
              k: "Category research",
              v: "Buyer language, competitor coverage and the questions assistants actually get asked in your sector.",
            },
            {
              k: "Compliance-aware",
              v: "Healthcare and finance content routed through subject-matter and legal review before publishing.",
            },
            {
              k: "Benchmarked",
              v: "Every programme reports against named competitors in your category, not a generic industry average.",
            },
          ].map((item) => (
            <div key={item.k} className="reveal">
              <p className="font-mono text-[0.62rem] tracking-[0.14em] text-blue-600 uppercase">
                {item.k}
              </p>
              <p className="mt-2 text-[0.88rem] leading-relaxed text-[#111111]">{item.v}</p>
            </div>
          ))}
        </div>
      </section>

      <CtaBand
        title="Every category has its own rules. We plan around them"
        body="Tell us the sector and the constraint. We will come back with a category-specific read on where the demand is and what it would take to own it."
        primary={{ label: "Request a category plan", href: "/contact" }}
        secondary={{ label: "How we work", href: "/about-us" }}
      />
      <GetStartedForm />
      <JsonLd data={listLd} />
    </>
  );
}
