import { GetStartedForm } from "@/components/site/GetStartedForm";
import { Eyebrow } from "@/components/site/Eyebrow";
import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/site/PageHero";
import { CtaBand } from "@/components/site/CtaBand";
import { Icon } from "@/components/Icon";
import { pods, site, values } from "@/lib/site";
import { webPageSchema } from "@/lib/schema";
import { JsonLd } from "@/components/site/JsonLd";
import { share } from "@/lib/metadata";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "How Digimark Technologies works: evidence-led search strategy, senior delivery roles, transparent pricing and published editorial standards.",
  alternates: { canonical: "/about-us" },
  ...share({
    title: "About Us",
    description: "How Digimark Technologies works: evidence-led search strategy, senior delivery roles, transparent pricing and published editorial standards.",
    path: "/about-us",
  }),
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Digimark"
        title={
          <>
            About Digimark Technologies: a full-service digital marketing company built on
            evidence, not <span className="text-blue-500">assertion.</span>
          </>
        }
        lead="We are an independent digital marketing practice. We publish how we work, what we charge and how we research — and we do not publish client claims, team bios or awards until they can be verified."
        crumbs={[{ label: "About" }]}
      >
        <Link href="/contact" className="btn btn-primary" prefetch={false}>
          Start a conversation
          <Icon name="arrow-right" size={16} />
        </Link>
      </PageHero>

      <section className="bg-white py-14 md:py-18">
        <div className="shell grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div className="reveal">
            <Eyebrow>The approach</Eyebrow>
            <h2 className="h2 mt-4 text-ink">Professional delivery, evidence at every step</h2>
          </div>
          <div className="prose-dg reveal max-w-none" data-delay="60">
            <p>
              Search programmes usually fail for unremarkable reasons: a broken crawl path, pages
              competing with each other, content written for keywords instead of decisions, and
              reporting the team does not trust. We start there.
            </p>
            <p>
              Every engagement begins with a baseline — technical health, demand, competitors and
              how the brand currently appears in AI answers. The roadmap is built from that
              evidence, not from a template. If a proposed tactic cannot be tied to a query, a
              crawl issue or a commercial outcome, we do not ship it.
            </p>
            <p>
              We keep the team small on purpose. A named strategist owns the account, supported by
              an editor, a technical specialist and an engineer. There is no layer of account
              managers between you and the work.
            </p>
            <p>
              We also publish our limits: we do not guarantee rankings, we do not buy links, and we
              do not publish client names or results without written permission. When we cannot
              verify a claim, it does not go on the site.
            </p>
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-cloud-100 py-14 md:py-18">
        <div className="shell">
          <div className="reveal max-w-2xl">
            <Eyebrow>How we operate</Eyebrow>
            <h2 className="h2 mt-4 text-ink">Four principles we apply consistently</h2>
            <p className="lead mt-3">
              Principles are only credible when they carry a cost. These four shape every
              recommendation we make.
            </p>
          </div>
          <div className="mt-9 grid gap-4 sm:grid-cols-2">
            {values.map((v, i) => (
              <div key={v.title} className="reveal card p-6" data-delay={i * 50}>
                <span className="font-mono text-[0.66rem] text-blue-600">0{i + 1}</span>
                <h3 className="mt-2 text-[1rem] font-semibold text-ink">{v.title}</h3>
                <p className="mt-2 text-[0.85rem] leading-relaxed text-muted">{v.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-14 md:py-18">
        <div className="shell">
          <div className="reveal max-w-2xl">
            <Eyebrow>Delivery</Eyebrow>
            <h2 className="h2 mt-4 text-ink">The roles on every engagement</h2>
            <p className="lead mt-3">
              Role-based, not name-based. We will introduce the actual people on your kickoff.
            </p>
          </div>
          <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {pods.map((p, i) => (
              <div key={p.role} className="reveal rounded-2xl border border-line p-6" data-delay={i * 40}>
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                  <Icon name={p.icon} size={18} />
                </span>
                <h3 className="mt-4 text-[0.96rem] font-semibold text-ink">{p.role}</h3>
                <p className="mt-2 text-[0.82rem] leading-relaxed text-muted">{p.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-cloud-100 py-14 md:py-18">
        <div className="shell grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <Eyebrow>Transparency</Eyebrow>
            <h2 className="h2 mt-4 text-ink">What we publish, and what we don&apos;t</h2>
          </div>
          <div className="space-y-3">
            {[
              ["Pricing, in public", "Every retainer and project tier is published with inclusions. No 'contact us for pricing'.", "/pricing"],
              ["No invented proof", "Client names, testimonials, team bios and certifications are added only after verification and permission.", "/content-status"],
              ["Clear limitations", "We do not guarantee rankings, traffic or revenue, and we say so on the pages where it matters.", "/contact"],
            ].map(([t, b, href]) => (
              <Link
                key={t}
                href={href}
                className="flex items-start justify-between gap-4 rounded-2xl border border-line bg-white p-5 transition-colors hover:border-blue-300"
               prefetch={false}>
                <div>
                  <p className="text-[0.92rem] font-semibold text-ink">{t}</p>
                  <p className="mt-1 text-[0.82rem] leading-relaxed text-muted">{b}</p>
                </div>
                <Icon name="arrow-up-right" size={16} className="mt-1 shrink-0 text-muted" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-cloud-100 py-12 md:py-16">
        <div className="shell grid gap-6 lg:grid-cols-[1fr_1.2fr] lg:items-center lg:gap-12">
          <div>
            <Eyebrow>Name clarification</Eyebrow>
            <h2 className="h2 mt-3 text-navy-900">The right Digimark Technologies</h2>
          </div>
          <div>
            <p className="text-[0.9rem] leading-relaxed text-muted">
              Several unrelated companies use a similar name. Digimark Technologies is the US
              digital marketing agency at digimarktechnologies.com, based in Sheridan, Wyoming, and
              is not affiliated with Digimark Tech Solutions (India), DigiMark Technologies Ltd
              (Bangladesh), Digimark (Italy) or Digimarc Corporation.
            </p>
            <Link href="/digimark-technologies" className="link-arrow mt-4" prefetch={false}>
              Confirm our company details
              <Icon name="arrow-right" size={14} />
            </Link>
          </div>
        </div>
      </section>

      <CtaBand
        title="Want to see whether we are a fit?"
        body="Tell us the target and the constraint. We will tell you honestly what we would do, what it takes, and whether we are the right team for it."
        primary={{ label: "Start a conversation", href: "/contact" }}
        secondary={{ label: "Read our insights", href: "/blog" }}
      />
      <GetStartedForm />
      <JsonLd
        data={webPageSchema({
          type: "AboutPage",
          name: "About Digimark Technologies",
          description:
            "How Digimark Technologies runs search, AI visibility and performance marketing, and the standards the team is held to.",
          path: "/about-us",
          mainEntity: { "@id": `${site.url}/#organization` },
        })}
      />
    </>
  );
}
