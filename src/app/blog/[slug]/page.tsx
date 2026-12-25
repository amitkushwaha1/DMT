import { GetStartedForm } from "@/components/site/GetStartedForm";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaBand } from "@/components/site/CtaBand";
import { Icon } from "@/components/Icon";

import { JsonLd } from "@/components/site/JsonLd";
import { site } from "@/lib/site";
import { absoluteUrl } from "@/lib/schema";
import { posts } from "@/lib/content";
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

const dateFmt = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "long",
  year: "numeric",
});

export default async function BlogPostPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) notFound();

  const related = [
    ...posts.filter((p) => p.slug !== post.slug && p.category === post.category),
    ...posts.filter((p) => p.slug !== post.slug && p.category !== post.category),
  ].slice(0, 3);
  const body = post.body as Block[];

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
      <article>
        <header className="relative overflow-hidden border-b border-line bg-cloud-100">
          <div className="hairline-grid-light absolute inset-0" aria-hidden="true" />
          <div className="shell relative py-10 md:py-14">
            <div className="max-w-3xl">
              <div className="flex flex-wrap items-center gap-3">
                <span className="chip">{post.category}</span>
                <span className="font-mono text-[0.64rem] text-muted">
                  {dateFmt.format(new Date(post.date))} · {post.read} read
                </span>
              </div>
              <h1 className="display-sm mt-5 text-navy-900">{post.title}</h1>
              <p className="lead mt-4">{post.excerpt}</p>
              <div className="mt-7 flex items-center gap-3 border-t border-line pt-5">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-navy-900 font-mono text-[0.62rem] font-semibold text-white">
                  {post.author
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </span>
                <div>
                  <p className="text-[0.82rem] font-semibold text-navy-900">{post.author}</p>
                  <p className="text-[0.72rem] text-muted">Digimark Technologies</p>
                </div>
              </div>
            </div>
          </div>
        </header>

        <div className="shell grid gap-10 py-12 md:py-16 lg:grid-cols-[minmax(0,1fr)_260px] lg:gap-16">
          <div className="prose-dg max-w-[720px]">
            {body.map((block, i) => {
              if (block.type === "h2") return <h2 key={i}>{block.text}</h2>;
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
              return <p key={i}>{block.text}</p>;
            })}

            <div className="mt-10 rounded-2xl border border-line bg-cloud-50 p-6">
              <p className="text-[0.64rem] font-semibold uppercase tracking-[0.14em] text-blue-600">
                How this was researched
              </p>
              <p className="mt-2 text-[0.85rem] leading-relaxed text-[#111111]">
                This article is based on work delivered for clients and reviewed by our editorial
                team. Claims are checked against primary sources — platform documentation, client
                analytics or our own research. Corrections and clarifications are welcome at{" "}
                <a className="text-blue-600 underline" href="/contact/">
                  the contact form
                </a>
                .
              </p>
            </div>            <div className="mt-10 flex flex-wrap items-center gap-3 border-t border-line pt-6">
              <span className="text-[0.82rem] font-semibold text-navy-900">Share</span>
              {["LinkedIn", "X", "Email"].map((s) => (
                <span
                  key={s}
                  className="rounded border border-line bg-white px-3 py-1.5 text-[0.74rem] text-muted"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>

          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-lg border border-line bg-white p-6">
              <p className="font-mono text-[0.6rem] tracking-[0.14em] text-muted uppercase">
                Need this fixed?
              </p>
              <p className="mt-3 text-[0.92rem] font-semibold leading-snug text-navy-900">
                We audit your search and AI visibility, then show you the gap.
              </p>
              <Link href="/contact" className="btn btn-primary btn-sm mt-4 w-full" prefetch={false}>
                Request a free audit
              </Link>
              <Link href="/ai-audit" className="mt-3 inline-flex items-center gap-1.5 text-[0.78rem] font-semibold text-blue-600" prefetch={false}>
                Or run the AI audit
                <Icon name="arrow-up-right" size={13} />
              </Link>
            </div>

            <div className="mt-4 rounded-lg border border-line p-6">
              <p className="font-mono text-[0.6rem] tracking-[0.14em] text-muted uppercase">
                More reading
              </p>
              <ul className="mt-3 space-y-4">
                {related.map((r) => (
                  <li key={r.slug}>
                    <Link
                      href={`/blog/${r.slug}`}
                      className="text-[0.84rem] font-medium leading-snug text-navy-900 hover:text-blue-600"
                     prefetch={false}>
                      {r.title}
                    </Link>
                    <p className="mt-1 text-[0.68rem] text-muted">{r.read} read</p>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </article>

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
