import { GetStartedForm } from "@/components/site/GetStartedForm";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaBand } from "@/components/site/CtaBand";
import { Eyebrow } from "@/components/site/Eyebrow";
import { Icon } from "@/components/Icon";
import { JsonLd } from "@/components/site/JsonLd";
import { PostCard } from "@/components/blog/PostCard";
import { ReadingProgress } from "@/components/blog/ReadingProgress";
import { ShareActions } from "@/components/blog/ShareActions";
import { ArticleToc } from "@/components/blog/ArticleToc";
import { site } from "@/lib/site";
import { absoluteUrl } from "@/lib/schema";
import { posts } from "@/lib/content";
import { formatPostDate, slugifyHeading, sortByNewest } from "@/lib/blog";
import { postSources } from "@/lib/blogSources";
import { share } from "@/lib/metadata";

type Params = { slug: string };

// Every slug is generated at build time; block instead of streaming a shell.
export const instant = false;

type Block =
  | { type: "p" | "h2" | "h3" | "blockquote"; text: string }
  | { type: "ul"; items: string[] };

export function generateStaticParams(): Params[] {
  return posts.map((p) => ({ slug: p.slug }));
}

const metaTitleOverrides: Record<string, string> = {
  "geo-vs-seo": "GEO vs SEO: what changes when answers replace results",
  "ppc-landing-page-teardown": "Five landing page problems that double your cost per lead",
  "core-web-vitals-content-sites": "Core Web Vitals for content sites: where the time goes",
};

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) notFound();
  return {
    title: { absolute: metaTitleOverrides[post.slug] ?? post.title },
    description: post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
    ...share({
      title: post.title,
      description: post.excerpt,
      path: `/blog/${post.slug}`,
      type: "article",
      publishedTime: post.date,
      authors: [post.author],
    }),
  };
}

export default async function BlogPostPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) notFound();

  const ordered = sortByNewest(posts);
  const currentIndex = ordered.findIndex((p) => p.slug === post.slug);
  const newer = currentIndex > 0 ? ordered[currentIndex - 1] : null;
  const older = currentIndex < ordered.length - 1 ? ordered[currentIndex + 1] : null;

  const related = [
    ...posts.filter((p) => p.slug !== post.slug && p.category === post.category),
    ...sortByNewest(posts.filter((p) => p.slug !== post.slug && p.category !== post.category)),
  ].slice(0, 3);

  const body = post.body as Block[];
  const sources = postSources[post.slug] ?? [];
  const headings = body
    .filter((block): block is { type: "h2"; text: string } => block.type === "h2")
    .map((block) => ({ id: slugifyHeading(block.text), text: block.text }));

  const shareUrl = absoluteUrl(`/blog/${post.slug}`);
  const initials = post.author
    .split(" ")
    .map((name) => name[0])
    .join("");

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": absoluteUrl(`/blog/${post.slug}`),
    },
    headline: post.title,
    description: post.excerpt,
    image: [`${site.url}/images/og-cover.png`],
    datePublished: post.date,
    dateModified: post.date,
    inLanguage: "en-US",
    ...(sources.length ? { citation: sources.map((source) => source.url) } : {}),
    author: { "@type": "Organization", name: post.author, url: absoluteUrl("/about-us") },
    reviewedBy: { "@type": "Person", name: "Sana Qureshi" },
    publisher: {
      "@type": "Organization",
      "@id": `${site.url}/#organization`,
      name: site.name,
      logo: {
        "@type": "ImageObject",
        url: `${site.url}/brand/digimark-logo.png`,
        width: 1200,
        height: 264,
      },
    },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
      { "@type": "ListItem", position: 2, name: "Insights", item: absoluteUrl("/blog") },
      {
        "@type": "ListItem",
        position: 3,
        name: post.title,
        item: absoluteUrl(`/blog/${post.slug}`),
      },
    ],
  };

  return (
    <>
      <ReadingProgress />
      <article>
        <header className="relative overflow-hidden bg-navy-900 text-white">
          <div className="hairline-grid absolute inset-0 opacity-60" aria-hidden="true" />
          <div
            className="pointer-events-none absolute -right-24 -top-32 h-[440px] w-[440px] rounded-full bg-blue-500/25 blur-[120px]"
            aria-hidden="true"
          />
          <div className="shell relative py-10 md:py-14">
            <nav aria-label="Breadcrumb">
              <ol className="flex flex-wrap items-center gap-2 text-[0.76rem] text-white/55">
                <li>
                  <Link href="/" className="transition-colors hover:text-white" prefetch={false}>
                    Home
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li>
                  <Link
                    href="/blog/"
                    className="transition-colors hover:text-white"
                    prefetch={false}
                  >
                    Insights
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="text-white/80">
                  {post.category}
                </li>
              </ol>
            </nav>

            <div className="mt-8 max-w-4xl">
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[0.7rem] font-medium text-white/90">
                  {post.category}
                </span>
                <span className="text-[0.76rem] text-white/55">
                  {formatPostDate(post.date)} · {post.read}
                </span>
              </div>

              <h1 className="blog-article-title display-sm mt-5 max-w-[920px] text-white">
                {post.title}
              </h1>
              <p className="mt-5 max-w-[720px] text-[1rem] leading-relaxed text-white/70 md:text-[1.06rem]">
                {post.excerpt}
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
              <span className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[linear-gradient(145deg,#E24706_0%,#9C2B08_100%)] text-[0.66rem] font-semibold text-white">
                  {initials}
                </span>
                <span>
                  <span className="block text-[0.82rem] font-semibold text-white">
                    {post.author}
                  </span>
                  <span className="block text-[0.72rem] text-white/55">Digimark Technologies</span>
                </span>
              </span>

              <div className="hidden sm:block">
                <ShareActions url={shareUrl} title={post.title} variant="dark" />
              </div>
            </div>
          </div>
        </header>

        <div className="shell grid gap-10 py-12 md:py-16 lg:grid-cols-[minmax(0,1fr)_280px] lg:gap-16">
          <div className="min-w-0">
            {headings.length > 0 && (
              <details className="group mb-8 rounded-[20px] border border-line bg-white p-5 lg:hidden">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[0.82rem] font-semibold text-navy-900 [&::-webkit-details-marker]:hidden">
                  On this page
                  <Icon
                    name="chevron-down"
                    size={15}
                    className="text-muted transition-transform group-open:rotate-180"
                  />
                </summary>
                <ol className="mt-4 space-y-2.5 border-t border-line pt-4">
                  {headings.map((heading) => (
                    <li key={heading.id}>
                      <a
                        href={`#${heading.id}`}
                        className="block text-[0.84rem] leading-snug text-muted transition-colors hover:text-blue-600"
                      >
                        {heading.text}
                      </a>
                    </li>
                  ))}
                </ol>
              </details>
            )}

            <div className="prose-dg article-prose max-w-[740px]">
              {body.map((block, i) => {
                if (block.type === "h2") {
                  const id = slugifyHeading(block.text);
                  return (
                    <h2 key={i} id={id} className="scroll-mt-28">
                      {block.text}
                    </h2>
                  );
                }
                if (block.type === "h3") return <h3 key={i}>{block.text}</h3>;
                if (block.type === "blockquote") return <blockquote key={i}>{block.text}</blockquote>;
                if (block.type === "ul")
                  return (
                    <ul key={i}>
                      {block.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  );
                return (
                  <p key={i} className={i === 0 ? "article-lead" : undefined}>
                    {block.text}
                  </p>
                );
              })}
            </div>

            {sources.length > 0 && (
              <aside
                aria-label="Primary sources and further reading"
                className="mt-8 max-w-[740px] rounded-[22px] border border-line bg-white p-6 md:p-7"
              >
                <div className="flex items-start gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                    <Icon name="book" size={18} />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[0.68rem] font-semibold tracking-[0.14em] text-blue-600">
                      Primary sources & further reading
                    </p>
                    <ul className="mt-4 space-y-3">
                      {sources.map((source) => (
                        <li key={source.url}>
                          <a
                            href={source.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-start gap-2 text-[0.86rem] font-medium leading-snug text-navy-900 underline decoration-line underline-offset-4 transition-colors hover:text-blue-600"
                          >
                            <Icon
                              name="link"
                              size={13}
                              className="mt-0.5 shrink-0 text-blue-600"
                            />
                            <span>{source.label}</span>
                            <Icon
                              name="arrow-up-right"
                              size={12}
                              className="mt-0.5 shrink-0 text-muted"
                            />
                          </a>
                        </li>
                      ))}
                    </ul>
                    <p className="mt-3 text-[0.76rem] leading-relaxed text-muted">
                      Links go to the original platform documentation, standards body or regulator.
                    </p>
                  </div>
                </div>
              </aside>
            )}

            <div className="mt-10 max-w-[740px] rounded-[22px] border border-line bg-white p-6 md:p-7">
              <div className="flex items-start gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                  <Icon name="scan" size={18} />
                </span>
                <div>
                  <p className="text-[0.68rem] font-semibold tracking-[0.14em] text-blue-600">
                    How this was researched
                  </p>
                  <p className="mt-2 text-[0.86rem] leading-relaxed text-[#111111]">
                    This article is based on work delivered for clients and reviewed by our
                    editorial team. Claims are checked against primary sources — platform
                    documentation, client analytics or our own research. Corrections and
                    clarifications are welcome at{" "}
                    <Link
                      href="/contact/"
                      className="font-medium text-blue-600 underline underline-offset-2"
                      prefetch={false}
                    >
                      the contact form
                    </Link>
                    .
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 flex max-w-[740px] flex-wrap items-center justify-between gap-4 border-t border-line pt-6">
              <div className="flex items-center gap-3">
                <span className="text-[0.82rem] font-semibold text-navy-900">Share</span>
                <ShareActions url={shareUrl} title={post.title} />
              </div>
              <Link href="/blog/" className="link-arrow" prefetch={false}>
                All insights
                <Icon name="arrow-up-right" size={13} />
              </Link>
            </div>

            <div className="mt-10 flex max-w-[740px] flex-col gap-5 rounded-[22px] border border-line bg-white p-6 sm:flex-row sm:items-start sm:justify-between md:p-7">
              <div className="flex items-start gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-navy-900 to-blue-500 text-[0.8rem] font-semibold text-white">
                  {initials}
                </span>
                <div>
                  <p className="text-[0.68rem] font-semibold tracking-[0.14em] text-blue-600">
                    Published by
                  </p>
                  <p className="mt-1 text-[0.95rem] font-semibold text-navy-900">{post.author}</p>
                  <p className="mt-1 max-w-[460px] text-[0.82rem] leading-relaxed text-muted">
                    Written by the team that runs the work. Claims are checked against platform
                    documentation, client analytics or our own research before publishing.
                  </p>
                </div>
              </div>
              <Link
                href="/content-status/"
                className="link-arrow shrink-0"
                prefetch={false}
              >
                How we research
                <Icon name="arrow-right" size={13} />
              </Link>
            </div>

            {(newer || older) && (
              <nav aria-label="More articles" className="mt-10 grid max-w-[740px] gap-4 sm:grid-cols-2">
                {newer ? (
                  <Link
                    href={`/blog/${newer.slug}/`}
                    className="group rounded-[20px] border border-line bg-white p-5 transition-[border-color,transform,box-shadow] duration-300 hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-[var(--shadow-soft)]"
                    prefetch={false}
                  >
                    <span className="flex items-center gap-1.5 text-[0.7rem] text-muted">
                      <Icon name="chevron-left" size={12} />
                      Newer essay
                    </span>
                    <span className="mt-2 block text-[0.9rem] font-semibold leading-snug text-navy-900 transition-colors group-hover:text-blue-600">
                      {newer.title}
                    </span>
                  </Link>
                ) : (
                  <span aria-hidden="true" />
                )}
                {older ? (
                  <Link
                    href={`/blog/${older.slug}/`}
                    className="group rounded-[20px] border border-line bg-white p-5 text-right transition-[border-color,transform,box-shadow] duration-300 hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-[var(--shadow-soft)]"
                    prefetch={false}
                  >
                    <span className="flex items-center justify-end gap-1.5 text-[0.7rem] text-muted">
                      Older essay
                      <Icon name="chevron-right" size={12} />
                    </span>
                    <span className="mt-2 block text-[0.9rem] font-semibold leading-snug text-navy-900 transition-colors group-hover:text-blue-600">
                      {older.title}
                    </span>
                  </Link>
                ) : (
                  <span aria-hidden="true" />
                )}
              </nav>
            )}
          </div>

          <aside className="hidden lg:sticky lg:top-28 lg:block lg:self-start">
            <div className="space-y-4">
              <ArticleToc headings={headings} />

              <div className="rounded-[20px] border border-line bg-navy-900 p-6 text-white">
                <p className="text-[0.68rem] font-semibold tracking-[0.14em] text-blue-300">
                  Need this fixed?
                </p>
                <p className="mt-3 text-[0.94rem] font-semibold leading-snug text-white">
                  We audit your search and AI visibility, then show you the gap.
                </p>
                <Link
                  href="/contact/"
                  className="btn btn-primary btn-sm mt-5 w-full"
                  prefetch={false}
                >
                  Request a free audit
                </Link>
                <Link
                  href="/ai-audit/"
                  className="mt-3 inline-flex items-center gap-1.5 text-[0.78rem] font-semibold text-white/80 transition-colors hover:text-white"
                  prefetch={false}
                >
                  Or run the AI audit
                  <Icon name="arrow-up-right" size={13} />
                </Link>
              </div>

              <div className="rounded-[20px] border border-line bg-white p-5">
                <p className="text-[0.68rem] font-semibold tracking-[0.14em] text-muted">
                  More reading
                </p>
                <ul className="mt-4 space-y-4">
                  {related.map((item) => (
                    <li key={item.slug}>
                      <Link
                        href={`/blog/${item.slug}/`}
                        className="block text-[0.84rem] font-medium leading-snug text-navy-900 transition-colors hover:text-blue-600"
                        prefetch={false}
                      >
                        {item.title}
                      </Link>
                      <p className="mt-1 text-[0.68rem] text-muted">
                        {item.category} · {item.read}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </aside>
        </div>
      </article>

      <section className="shell pb-14 md:pb-20">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-5">
          <div>
            <Eyebrow>Keep reading</Eyebrow>
            <h2 className="h2 mt-3 text-navy-900">More from the library</h2>
          </div>
          <Link href="/blog/" className="link-arrow" prefetch={false}>
            All insights
            <Icon name="arrow-up-right" size={13} />
          </Link>
        </div>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {related.map((item) => (
            <PostCard key={item.slug} post={item} />
          ))}
        </div>
      </section>

      <CtaBand
        eyebrow="Apply it"
        title="Want this turned into a plan for your site?"
        body="Send the URL and the goal. We will come back with the three changes we would make first — and why."
        primary={{ label: "Get a free review", href: "/contact" }}
        secondary={{ label: "More insights", href: "/blog" }}
      />

      <JsonLd data={articleSchema} />
      <JsonLd data={breadcrumbSchema} />
      <GetStartedForm />
    </>
  );
}
