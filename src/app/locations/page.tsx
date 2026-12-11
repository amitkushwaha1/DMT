import { GetStartedForm } from "@/components/site/GetStartedForm";
import { Eyebrow } from "@/components/site/Eyebrow";
import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/site/PageHero";
import { CtaBand } from "@/components/site/CtaBand";
import { Icon } from "@/components/Icon";
import { areaPages } from "@/lib/areas";
import { locationPath } from "@/lib/paths";
import { share } from "@/lib/metadata";

export const metadata: Metadata = {
  title: "Locations",
  description:
    "Digimark works across 20 North American markets and four continents, with senior specialists delivering local, national and multilingual search programmes.",
  alternates: { canonical: "/locations" },
  ...share({
    title: "Locations",
    description: "Digimark works across 20 North American markets and four continents, with senior specialists delivering local, national and multilingual search programmes.",
    path: "/locations",
  }),
};

export default function LocationsPage() {
  return (
    <>
      <PageHero
        eyebrow="Locations"
        title="Digital marketing locations with local knowledge and global delivery."
        lead="One senior team, working across time zones. Local search is not a translated landing page — it is market-specific demand, regulation and language, handled by people who know the territory."
        crumbs={[{ label: "Locations" }]}
        meta="20 markets · 3 hubs · 4 languages"
      >
        <Link href="/contact" className="btn btn-primary">
          Talk about your market
          <Icon name="arrow-right" size={15} />
        </Link>
      </PageHero>

      <section className="shell py-14 md:py-20">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <Eyebrow>Service areas</Eyebrow>
            <h2 className="h2 mt-3 text-navy-900">Where we work</h2>
          </div>
          <p className="hidden max-w-sm text-[0.85rem] text-muted sm:block">
            Each market has its own page with local context, sectors and the programme we usually
            run.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {areaPages.map((a, i) => (
            <Link
              key={a.slug}
              href={locationPath(a.slug)}
              className="reveal group rounded-2xl border border-line bg-white p-5 transition-all hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-[var(--shadow-soft)]"
              data-delay={i * 20}
            >
              <div className="flex items-start justify-between gap-3">
                <h2 className="text-[1rem] font-semibold text-navy-900 group-hover:text-blue-600">
                  {a.city}
                </h2>
                <span className="rounded-full bg-cloud-100 px-2 py-0.5 text-[0.6rem] text-muted">
                  {a.timezone}
                </span>
              </div>
              <p className="mt-1 text-[0.72rem] text-muted">
                {a.region}, {a.country}
              </p>
              <p className="mt-3 line-clamp-2 text-[0.78rem] leading-relaxed text-muted">
                {a.sectors}
              </p>
              <span className="mt-4 inline-flex items-center gap-1.5 text-[0.74rem] font-semibold text-blue-600">
                View market
                <Icon name="arrow-right" size={12} />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="border-y border-line bg-cloud-100 py-14 md:py-20">
        <div className="shell grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <Eyebrow>Local search</Eyebrow>
            <h2 className="h2 mt-4 text-navy-900">
              One template, many markets, no duplicate pages
            </h2>
            <p className="lead mt-4 max-w-lg">
              We build location architecture that scales without cannibalising itself: real local
              proof, local staff and pricing, and schema that maps to the places you actually serve.
            </p>
            <Link href="/local-seo-services" className="link-arrow mt-6">
              Local SEO services
              <Icon name="arrow-right" size={14} />
            </Link>
          </div>

          <div className="space-y-3">
            {[
              ["Market research", "Search demand, competitors and regulatory constraints per region."],
              ["Language & tone", "Native editors for Arabic, Dutch, German and Hindi where required."],
              ["Local proof", "Reviews, addresses, staff and community references models can verify."],
              ["One dashboard", "Every market in one view, segmented by city, language and template."],
            ].map(([t, b], i) => (
              <div key={t} className="flex gap-4 rounded-2xl border border-line bg-white p-5">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-50 text-[0.66rem] font-semibold text-blue-600">
                  0{i + 1}
                </span>
                <div>
                  <p className="text-[0.92rem] font-semibold text-navy-900">{t}</p>
                  <p className="mt-1 text-[0.82rem] leading-relaxed text-muted">{b}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Not in one of these cities? Most of our work is remote"
        body="We have run programmes in 20+ countries. Tell us the market and we will tell you whether we can staff it properly."
        primary={{ label: "Ask about your market", href: "/contact" }}
        secondary={{ label: "See our services", href: "/services" }}
      />
      <GetStartedForm />
    </>
  );
}
