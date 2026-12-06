import { GetStartedForm } from "@/components/site/GetStartedForm";
import { Eyebrow } from "@/components/site/Eyebrow";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/site/PageHero";
import { CtaBand } from "@/components/site/CtaBand";
import { Icon } from "@/components/Icon";
import { posts } from "@/lib/content";

export const metadata: Metadata = {
  title: "Insights",
  description:
    "Practical notes on SEO, AI search visibility, content strategy and paid media — written by the people doing the work.",
  alternates: { canonical: "/blog" },
};

const dateFmt = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  year: "numeric",
});

export default function BlogPage() {
  const featured = posts.find((p) => p.featured) ?? posts[0];
  const rest = posts.filter((p) => p.slug !== featured.slug);

  return (
    <>
      <PageHero
        eyebrow="Insights"
        title="Digital marketing insights from the work, not the news cycle."
        lead="No ‘top 10 tools’ listicles. Everything here comes from an engagement, a test or a mistake we made and fixed."
        crumbs={[{ label: "Insights" }]}
      />

      <section className="shell py-14 md:py-18">
        <Link
          href={`/blog/${featured.slug}`}
          className="reveal group grid overflow-hidden rounded-lg border border-line bg-white transition-all hover:border-blue-400 hover:shadow-[var(--shadow-lift)] lg:grid-cols-[1.15fr_0.85fr]"
        >
          <div className="p-7 md:p-10">
            <div className="flex flex-wrap items-center gap-3">
              <span className="chip">{featured.category}</span>
              <span className="font-mono text-[0.64rem] text-muted">
                {dateFmt.format(new Date(featured.date))} · {featured.read}
              </span>
            </div>
            <h2 className="h2 mt-5 max-w-[560px] text-navy-900 group-hover:text-blue-600">
              {featured.title}
            </h2>
            <p className="mt-3 max-w-[540px] text-[0.92rem] leading-relaxed text-muted">
              {featured.excerpt}
            </p>
            <div className="mt-8 flex items-center justify-between gap-4">
              <span className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-navy-900 font-mono text-[0.6rem] font-semibold text-white">
                  {featured.author
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </span>
                <span className="text-[0.8rem] text-muted">{featured.author}</span>
              </span>
              <span className="inline-flex items-center gap-1.5 text-[0.8rem] font-semibold text-navy-900">
                Read article
                <Icon
                  name="arrow-right"
                  size={14}
                  className="transition-transform group-hover:translate-x-1"
                />
              </span>
            </div>
          </div>

          <div className="relative min-h-[240px] overflow-hidden bg-navy-900 p-8">
            <Image
              src="/images/tech.jpg"
              alt="Abstract infrastructure representing AI answer engines"
              fill
              sizes="(min-width: 1024px) 520px, 100vw"
              className="object-cover opacity-45"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy-900 via-navy-900/60 to-navy-900/20" />
            <div className="relative flex h-full flex-col justify-between">
              <span className="font-mono text-[0.58rem] tracking-[0.16em] text-steel-300 uppercase">
                Featured
              </span>
              <div>
                <p className="font-mono text-[0.62rem] tracking-[0.1em] text-cloud-100 uppercase">
                  {featured.category}
                </p>
                <p className="mt-3 text-[1.4rem] font-semibold leading-tight tracking-[-0.02em] text-white">
                  “A ranking is a placement.
                  <br />
                  A citation is a reputation.”
                </p>
              </div>
            </div>
          </div>
        </Link>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {rest.map((p, i) => (
            <Link
              key={p.slug}
              href={`/blog/${p.slug}`}
              className="reveal group flex flex-col rounded-lg border border-line bg-white p-6 transition-all hover:-translate-y-1 hover:border-blue-400 hover:shadow-[var(--shadow-soft)]"
              data-delay={i * 60}
            >
              <div className="flex items-center justify-between gap-3">
                <span className="font-mono text-[0.6rem] tracking-[0.1em] text-blue-600 uppercase">
                  {p.category}
                </span>
                <span className="font-mono text-[0.6rem] text-muted">{p.read}</span>
              </div>
              <h3 className="mt-4 flex-1 text-[1.05rem] font-semibold leading-snug tracking-tight text-navy-900 group-hover:text-blue-600">
                {p.title}
              </h3>
              <p className="mt-2.5 text-[0.84rem] leading-relaxed text-muted">{p.excerpt}</p>
              <div className="mt-6 flex items-center justify-between border-t border-line pt-4">
                <span className="text-[0.72rem] text-muted">{dateFmt.format(new Date(p.date))}</span>
                <Icon
                  name="arrow-up-right"
                  size={15}
                  className="text-muted transition-transform group-hover:-translate-y-0.5 group-hover:text-blue-600"
                />
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="border-y border-line bg-cloud-100 py-12">
        <div className="shell flex flex-col items-start justify-between gap-5 md:flex-row md:items-center">
          <div>
            <p className="text-[1rem] font-semibold text-navy-900">
              The Digimark Brief — one useful email a month.
            </p>
            <p className="mt-1 text-[0.85rem] text-muted">
              Search and AI-answer changes worth acting on. No sponsored filler.
            </p>
          </div>
          <Link href="/contact" className="btn btn-dark btn-sm">
            Get it by email
            <Icon name="arrow-right" size={14} />
          </Link>
        </div>
      </section>

      <section className="border-t border-line bg-white py-14 md:py-18">
        <div className="shell grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div className="reveal">
            <Eyebrow>Editorial standards</Eyebrow>
            <h2 className="h2 mt-4 text-navy-900">Who writes this, and how it is checked</h2>
          </div>
          <div className="prose-dg reveal max-w-none" data-delay="60">
            <p>
              Every article is written by the team that runs the work and published under the
              Digimark Editorial byline. There are no stock author photos and no borrowed
              credentials — if a piece needs a named specialist, we say who reviewed it.
            </p>
            <p>
              Technical claims are checked against platform documentation before publishing, and
              pages are revised when Google or the assistants change how they crawl, cite or rank.
              Where the evidence is thin, the article says so instead of filling the gap with a
              confident guess.
            </p>
            <p>
              If something here is wrong, tell us and we will correct it on the page with the date.
              Spotted an error?{" "}
              <Link href="/contact" className="text-blue-600 underline">
                Report it
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      <CtaBand
        title="Reading is useful. Diagnosis is better"
        body="If something here sounds like your situation, send us the details. We will tell you what we would look at first — free."
        primary={{ label: "Ask a strategist", href: "/contact" }}
        secondary={{ label: "See our services", href: "/services" }}
      />
      <GetStartedForm />
    </>
  );
}
