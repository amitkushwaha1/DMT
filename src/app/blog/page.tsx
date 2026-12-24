import { Eyebrow } from "@/components/site/Eyebrow";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/site/PageHero";
import { CtaBand } from "@/components/site/CtaBand";
import { GetStartedForm } from "@/components/site/GetStartedForm";
import { Icon, type IconName } from "@/components/Icon";
import { posts } from "@/lib/content";
import { absoluteUrl, itemListSchema } from "@/lib/schema";
import { JsonLd } from "@/components/site/JsonLd";
import { site } from "@/lib/site";
import { share } from "@/lib/metadata";

export const metadata: Metadata = {
  title: { absolute: "Insights | AI Search, SEO & Digital Marketing | Digimark" },
  description:
    "Original thinking on AI search, SEO, AEO and GEO, technical content, paid media and conversion - written by the team doing the work.",
  alternates: { canonical: "/blog" },
  ...share({
    title: "Digital marketing insights | Digimark Technologies",
    description: "Original thinking on AI search, SEO, AEO and GEO, technical content, paid media and conversion - written by the team doing the work.",
    path: "/blog",
  }),
};

const dateFmt = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  year: "numeric",
});

const topics: { name: string; icon: IconName; blurb: string }[] = [
  {
    name: "AI search",
    icon: "sparkles",
    blurb: "How answer engines retrieve, compare and cite sources.",
  },
  {
    name: "LLM optimisation",
    icon: "pulse",
    blurb: "The structure and facts that make a brand machine-readable.",
  },
  {
    name: "AEO",
    icon: "chat",
    blurb: "Answer-first pages built for snippets, assistants and people.",
  },
  {
    name: "Local SEO",
    icon: "pin",
    blurb: "Profiles, proximity and the signals behind the map pack.",
  },
  {
    name: "Technical SEO",
    icon: "code",
    blurb: "Crawling, rendering and the issues that quietly cap growth.",
  },
  {
    name: "Content",
    icon: "pen",
    blurb: "Briefs, editing and pages that deserve to be cited.",
  },
  {
    name: "Paid media",
    icon: "target",
    blurb: "Landing pages, measurement and where budgets actually leak.",
  },
  {
    name: "Strategy",
    icon: "compass",
    blurb: "Joining search, paid and revenue into one plan.",
  },
  {
    name: "Social media",
    icon: "share",
    blurb: "Proof, distribution and credibility beyond the feed.",
  },
  {
    name: "Web & CRO",
    icon: "gauge",
    blurb: "Speed, usability and the details that change conversion.",
  },
  {
    name: "Case notes",
    icon: "briefcase",
    blurb: "What we changed, why we changed it and what we learned.",
  },
];

export default function BlogPage() {
  const featured = posts.find((p) => p.featured) ?? posts[0];
  const rest = posts.filter((p) => p.slug !== featured.slug);

  const blogLd = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: "Digimark Insights",
    description:
      "Practical notes on search, AI visibility, content and paid media from the Digimark delivery team.",
    url: absoluteUrl("/blog"),
    publisher: { "@id": `${site.url}/#organization` },
    blogPost: posts.slice(0, 12).map((post) => ({
      "@type": "BlogPosting",
      headline: post.title,
      url: absoluteUrl(`/blog/${post.slug}`),
      datePublished: post.date,
      author: { "@type": "Organization", name: site.name },
    })),
  };
  const listLd = itemListSchema({
    name: "Digimark insights",
    path: "/blog",
    items: posts.map((post) => ({ name: post.title, path: `/blog/${post.slug}` })),
  });

  const countFor = (name: string) => posts.filter((p) => p.category === name).length;
  const firstFor = (name: string) => posts.find((p) => p.category === name);

  return (
    <>
      <PageHero
        eyebrow="Insights"
        title="Digital marketing insights drawn from live client work."
        lead="Practical notes on AI visibility, search, content, paid media and conversion. No recycled listicles, no borrowed screenshots — just what we tested and what we would do differently."
        crumbs={[{ label: "Insights" }]}
      />

      <section className="shell py-14 md:py-18">
        <Link
          href={`/blog/${featured.slug}`}
          className="reveal group grid overflow-hidden rounded-lg border border-line bg-white transition-all hover:border-blue-400 hover:shadow-[var(--shadow-lift)] lg:grid-cols-[1.15fr_0.85fr]"
         prefetch={false}>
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
      </section>

      <section className="border-y border-line bg-cloud-100 py-14 md:py-18">
        <div className="shell">
          <div className="reveal flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <Eyebrow>Browse by topic</Eyebrow>
              <h2 className="h2 mt-4 text-navy-900">Pick the question you are trying to answer</h2>
            </div>
            <p className="max-w-[380px] text-[0.88rem] leading-relaxed text-muted">
              Every topic below is part of one programme: being found in search, chosen in an answer
              and converted on the page.
            </p>
          </div>

          <div className="mt-9 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {topics.map((topic, i) => {
              const count = countFor(topic.name);
              const first = firstFor(topic.name);
              const href = first ? `/blog/${first.slug}` : "/blog";
              return (
                <Link
                  key={topic.name}
                  href={href}
                  className="reveal group flex items-start gap-3 rounded-2xl border border-line bg-white p-4 transition-all hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-[var(--shadow-soft)]"
                  data-delay={i * 30}
                 prefetch={false}>
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600 transition-colors group-hover:bg-[#B8340C] group-hover:text-white">
                    <Icon name={topic.icon} size={17} />
                  </span>
                  <span>
                    <span className="flex items-baseline gap-2">
                      <span className="text-[0.9rem] font-semibold tracking-tight text-navy-900 group-hover:text-blue-600">
                        {topic.name}
                      </span>
                      <span className="font-mono text-[0.62rem] text-muted">{count}</span>
                    </span>
                    <span className="mt-1 block text-[0.78rem] leading-relaxed text-muted">
                      {topic.blurb}
                    </span>
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section id="latest" className="shell scroll-mt-28 py-14 md:py-18">
        <div className="reveal flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <Eyebrow>Latest articles</Eyebrow>
            <h2 className="h2 mt-4 text-navy-900">Read the analysis, not the press release</h2>
          </div>
          <p className="max-w-[380px] text-[0.88rem] leading-relaxed text-muted">
            Long enough to be useful, short enough to finish. Each piece ends with the decision it
            should help you make.
          </p>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {rest.map((p, i) => (
            <Link
              key={p.slug}
              href={`/blog/${p.slug}`}
              className="reveal group flex flex-col overflow-hidden rounded-lg border border-line bg-white transition-all hover:-translate-y-1 hover:border-blue-400 hover:shadow-[var(--shadow-soft)]"
              data-delay={i * 40}
             prefetch={false}>
              <div className="relative h-28 overflow-hidden bg-[linear-gradient(135deg,#111111_0%,#B8340C_100%)]">
                <div className="hairline-grid absolute inset-0 opacity-20" aria-hidden="true" />
                <Icon
                  name={topics.find((t) => t.name === p.category)?.icon ?? "pen"}
                  size={40}
                  className="absolute right-4 top-4 text-white/20"
                />
                <span className="absolute bottom-3 left-4 font-mono text-[0.6rem] tracking-[0.12em] text-white/80 uppercase">
                  {p.category}
                </span>
                <span className="absolute bottom-3 right-4 font-mono text-[0.6rem] text-white/60">
                  {p.read}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="flex-1 text-[1.05rem] font-semibold leading-snug tracking-tight text-navy-900 group-hover:text-blue-600">
                  {p.title}
                </h3>
                <p className="mt-2.5 text-[0.84rem] leading-relaxed text-muted">{p.excerpt}</p>
                <div className="mt-6 flex items-center justify-between border-t border-line pt-4">
                  <span className="text-[0.72rem] text-muted">
                    {dateFmt.format(new Date(p.date))}
                  </span>
                  <Icon
                    name="arrow-up-right"
                    size={15}
                    className="text-muted transition-transform group-hover:-translate-y-0.5 group-hover:text-blue-600"
                  />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="border-y border-line bg-cloud-100 py-14 md:py-18">
        <div className="shell grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div className="reveal">
            <Eyebrow>Editorial standards</Eyebrow>
            <h2 className="h2 mt-4 text-navy-900">Who writes this, and how it is checked</h2>
            <p className="mt-4 max-w-[360px] text-[0.88rem] leading-relaxed text-muted">
              We would rather publish one useful page a month than ten that repeat the same advice.
            </p>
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
              We do not publish invented case studies or unnamed client wins. Delivery patterns are
              described only where they can be supported by our own records or by a client who has
              agreed to be quoted.
            </p>
            <p>
              If something here is wrong, tell us and we will correct it on the page with the date.
              Spotted an error?{" "}
              <Link href="/contact" className="text-blue-600 underline" prefetch={false}>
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
      <JsonLd data={blogLd} />
      <JsonLd data={listLd} />
    </>
  );
}
