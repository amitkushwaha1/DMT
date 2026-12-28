import type { ReactNode } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Eyebrow } from "@/components/site/Eyebrow";
import { CtaBand } from "@/components/site/CtaBand";
import { GetStartedForm } from "@/components/site/GetStartedForm";
import { JsonLd } from "@/components/site/JsonLd";
import { BlogLibrary } from "@/components/blog/BlogLibrary";
import { Icon } from "@/components/Icon";
import { posts } from "@/lib/content";
import {
  formatPostDate,
  formatPostMonth,
  sortByNewest,
  type PostSummary,
} from "@/lib/blog";
import { absoluteUrl, itemListSchema } from "@/lib/schema";
import { site } from "@/lib/site";
import { share } from "@/lib/metadata";

export const metadata: Metadata = {
  title: { absolute: "Insights | AI Search, SEO & Digital Marketing | Digimark" },
  description:
    "Original thinking on AI search, SEO, AEO and GEO, technical content, paid media and conversion - written by the team doing the work.",
  alternates: { canonical: "/blog" },
  ...share({
    title: "Digital marketing insights | Digimark Technologies",
    description:
      "Original thinking on AI search, SEO, AEO and GEO, technical content, paid media and conversion - written by the team doing the work.",
    path: "/blog",
  }),
};

const principles: { title: string; body: ReactNode }[] = [
  {
    title: "Written by the people doing the work",
    body: "Every article is written by the team that runs the work and published under the Digimark Editorial byline. No stock author photos and no borrowed credentials.",
  },
  {
    title: "Checked against primary sources",
    body: "Technical claims are verified against platform documentation, client analytics or our own research before publishing. If a piece needs a named specialist, we say who reviewed it.",
  },
  {
    title: "No invented proof",
    body: "We do not publish invented case studies or unnamed client wins. Delivery patterns are described only where they can be supported by our own records.",
  },
  {
    title: "Corrections stay on the page",
    body: (
      <>
        If something here is wrong, tell us and we will correct it with the date.{" "}
        <Link
          href="/contact/"
          className="font-semibold text-white underline decoration-white/30 underline-offset-4 transition-colors hover:decoration-white"
          prefetch={false}
        >
          Report an error
        </Link>
        .
      </>
    ),
  },
];

export default function BlogPage() {
  const ordered = sortByNewest(posts);
  const featured = posts.find((p) => p.featured) ?? posts[0];
  const newest = ordered[0];
  const quotes = featured.body.filter(
    (block): block is { type: "blockquote"; text: string } => block.type === "blockquote",
  );
  const featureQuote = quotes[0]?.text;

  const summaries: PostSummary[] = ordered.map((post) => ({
    slug: post.slug,
    title: post.title,
    excerpt: post.excerpt,
    category: post.category,
    date: post.date,
    read: post.read,
    author: post.author,
  }));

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
  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
      { "@type": "ListItem", position: 2, name: "Insights", item: absoluteUrl("/blog") },
    ],
  };

  const featuredInitials = featured.author
    .split(" ")
    .map((name) => name[0])
    .join("");

  return (
    <>
      <section className="relative overflow-hidden border-b border-line bg-cloud-100">
        <div className="hairline-grid-light absolute inset-0" aria-hidden="true" />
        <div
          className="pointer-events-none absolute -right-32 -top-40 h-[480px] w-[480px] rounded-full bg-gold-500/[0.08] blur-[110px]"
          aria-hidden="true"
        />
        <div className="shell relative py-12 md:py-16 lg:py-20">
          <div className="grid gap-8 lg:grid-cols-[1.16fr_0.84fr] lg:items-end lg:gap-16">
            <div>
              <Eyebrow>Insights</Eyebrow>
              <h1 className="display mt-5 max-w-[780px] text-navy-900">
                Digital marketing insights drawn from live client work.
              </h1>
            </div>
            <div className="lg:pb-1">
              <p className="lead">
                Practical notes on AI visibility, search, content, paid media and conversion. No
                recycled listicles, no borrowed screenshots — just what we tested and what we would
                do differently.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-line pt-5 text-[0.78rem] text-muted">
                <span className="font-semibold text-navy-900">{posts.length} essays</span>
                <span aria-hidden="true">·</span>
                <span>{new Set(posts.map((post) => post.category)).size} topics</span>
                <span aria-hidden="true">·</span>
                <span>Updated {formatPostMonth(newest.date)}</span>
              </div>
              <Link
                href="#latest"
                className="mt-5 inline-flex items-center gap-2 text-[0.82rem] font-semibold text-navy-900 transition-colors hover:text-blue-600"
              >
                Browse the library
                <Icon name="arrow-right" size={14} className="rotate-90" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="shell pt-10 md:pt-14">
        <div className="reveal flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4">
          <Eyebrow>Editor&apos;s pick</Eyebrow>
          <span className="text-[0.78rem] text-muted">One essay worth starting with</span>
        </div>

        <Link
          href={`/blog/${featured.slug}/`}
          prefetch={false}
          className="group relative mt-5 grid overflow-hidden rounded-[30px] border border-white/10 bg-navy-900 text-white shadow-[var(--shadow-lift)] transition-[transform,box-shadow] duration-500 hover:-translate-y-1 lg:grid-cols-[1.02fr_0.98fr]"
        >
          <div className="relative z-10 flex flex-col p-7 md:p-10 lg:p-12">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[0.7rem] font-medium text-white/90">
                {featured.category}
              </span>
              <span className="text-[0.76rem] text-white/55">
                {formatPostDate(featured.date)} · {featured.read}
              </span>
            </div>

            <h2 className="mt-6 max-w-[560px] text-white">{featured.title}</h2>

            <p className="mt-4 max-w-[540px] text-[0.95rem] leading-relaxed text-white/70">
              {featured.excerpt}
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 lg:mt-10">
              <span className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[linear-gradient(145deg,#E24706_0%,#9C2B08_100%)] text-[0.68rem] font-semibold text-white">
                  {featuredInitials}
                </span>
                <span>
                  <span className="block text-[0.82rem] font-semibold text-white">
                    {featured.author}
                  </span>
                  <span className="block text-[0.72rem] text-white/55">
                    Digimark Technologies
                  </span>
                </span>
              </span>

              <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-[0.8rem] font-semibold text-navy-900 transition-colors duration-300 group-hover:bg-blue-500 group-hover:text-white">
                Read the essay
                <Icon
                  name="arrow-right"
                  size={14}
                  className="transition-transform duration-300 group-hover:translate-x-0.5"
                />
              </span>
            </div>
          </div>

          <div className="relative min-h-[300px] overflow-hidden lg:min-h-[430px]">
            <Image
              src="/images/tech.jpg"
              alt=""
              fill
              sizes="(min-width: 1024px) 580px, 100vw"
              className="object-cover opacity-65 transition-transform duration-700 ease-out group-hover:scale-[1.04]"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-navy-900 via-navy-900/35 to-transparent"
              aria-hidden="true"
            />
            <div
              className="absolute inset-0 hidden bg-gradient-to-r from-navy-900 via-transparent to-transparent lg:block"
              aria-hidden="true"
            />
            <span className="absolute right-6 top-6 font-mono text-[0.66rem] text-white/60">
              Featured
            </span>

            {featureQuote && (
              <figure className="absolute bottom-5 left-5 right-5 rounded-[18px] border border-white/15 bg-black/35 p-5 backdrop-blur-md">
                <Icon name="quote" size={18} className="text-blue-300" />
                <blockquote className="mt-2 text-[0.92rem] font-medium leading-relaxed text-white/90">
                  {featureQuote}
                </blockquote>
              </figure>
            )}
          </div>
        </Link>
      </section>

      <section
        id="latest"
        className="mt-14 scroll-mt-28 border-y border-line bg-white/70 py-14 md:mt-18 md:py-20"
      >
        <div className="shell">
          <div className="reveal flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <Eyebrow>The library</Eyebrow>
              <h2 className="h2 mt-4 text-navy-900">Read the analysis, not the press release</h2>
            </div>
            <p className="max-w-[380px] text-[0.88rem] leading-relaxed text-muted">
              Long enough to be useful, short enough to finish. Each piece ends with the decision it
              should help you make.
            </p>
          </div>

          <BlogLibrary posts={summaries} />
        </div>
      </section>

      <section className="relative overflow-hidden bg-navy-900 py-16 text-white md:py-24">
        <div className="hairline-grid absolute inset-0 opacity-70" aria-hidden="true" />
        <div
          className="pointer-events-none absolute -right-24 top-0 h-[420px] w-[420px] rounded-full bg-blue-500/25 blur-[120px]"
          aria-hidden="true"
        />
        <div className="shell relative grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div className="reveal">
            <Eyebrow light>Editorial standards</Eyebrow>
            <h2 className="h2 mt-4 text-white">Who writes this, and how it is checked</h2>
            <p className="mt-4 max-w-[360px] text-[0.92rem] leading-relaxed text-white/65">
              We would rather publish one useful page a month than ten that repeat the same advice.
            </p>
            <Link
              href="/content-status/"
              prefetch={false}
              className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-4 py-2 text-[0.8rem] font-semibold text-white transition-colors hover:border-white/40 hover:bg-white/[0.12]"
            >
              How we research
              <Icon name="arrow-right" size={14} />
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {principles.map((principle, index) => (
              <div
                key={principle.title}
                className="reveal rounded-[20px] border border-white/10 bg-white/[0.04] p-6 backdrop-blur-sm"
                data-delay={index * 50}
              >
                <span className="font-mono text-[0.68rem] font-semibold text-blue-300">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 text-white">{principle.title}</h3>
                <p className="mt-2 text-[0.86rem] leading-relaxed text-white/65">
                  {principle.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="pt-16 md:pt-24">
        <CtaBand
          title="Reading is useful. Diagnosis is better"
          body="If something here sounds like your situation, send us the details. We will tell you what we would look at first — free."
          primary={{ label: "Ask a strategist", href: "/contact" }}
          secondary={{ label: "See our services", href: "/services" }}
        />
      </div>
      <GetStartedForm />
      <JsonLd data={blogLd} />
      <JsonLd data={listLd} />
      <JsonLd data={breadcrumbLd} />
    </>
  );
}
