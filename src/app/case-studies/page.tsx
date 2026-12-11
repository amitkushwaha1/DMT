import { GetStartedForm } from "@/components/site/GetStartedForm";
import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/site/PageHero";
import { CtaBand } from "@/components/site/CtaBand";
import { Icon } from "@/components/Icon";
import { share } from "@/lib/metadata";

export const metadata: Metadata = {
  title: "How engagements work",
  description:
    "The three engagement shapes we run: a search foundation sprint, a growth retainer and a site build. Scope, deliverables and timelines, without invented case studies.",
  alternates: { canonical: "/case-studies" },
  ...share({
    title: "How engagements work",
    description: "The three engagement shapes we run: a search foundation sprint, a growth retainer and a site build. Scope, deliverables and timelines, without invented case studies.",
    path: "/case-studies",
  }),
};

const patterns = [
  {
    tag: "Sprint",
    duration: "4–6 weeks",
    title: "Search foundation sprint",
    summary:
      "For teams that need a clear diagnosis and a fix list before committing to a retainer.",
    body: [
      "We audit the crawl, indexation, templates and internal linking, then map demand against the pages that already exist. The output is a prioritised ticket list and a 90-day roadmap.",
      "The sprint is fixed-price and ends with a working session with your developers and marketing owner.",
    ],
    deliverables: [
      "Technical audit with prioritised fixes",
      "Keyword and intent map",
      "Competitor visibility baseline",
      "90-day roadmap with owners",
    ],
  },
  {
    tag: "Retainer",
    duration: "90-day initial term",
    title: "Growth retainer",
    summary:
      "For teams that want search, content and AI visibility run together on one monthly cycle.",
    body: [
      "Each month starts with a planning note and ends with a written review. In between, we ship technical fixes, publish briefed content, run outreach and re-test the AI prompt set.",
      "Scope is defined in deliverables, not hours. You can see exactly what is queued and what shipped.",
    ],
    deliverables: [
      "Monthly delivery against the roadmap",
      "Content briefs, writing and editing",
      "Digital PR and link acquisition",
      "AI citation tracking and reporting",
    ],
  },
  {
    tag: "Build",
    duration: "6–10 weeks",
    title: "Site build or migration",
    summary:
      "For teams replacing a slow or hard-to-edit site without losing the organic footprint.",
    body: [
      "Design and engineering run together: templates, CMS, analytics and redirects are agreed before build. Performance and accessibility targets are part of the brief, not a clean-up task.",
      "We map every old URL, monitor the crawl after launch and keep a rollback plan ready.",
    ],
    deliverables: [
      "UX and template design",
      "Next.js build with a headless CMS",
      "Full redirect map and migration QA",
      "Analytics, schema and 60-day monitoring",
    ],
  },
];

export default function WorkPage() {
  return (
    <>
      <PageHero
        eyebrow="Our work"
        title={
          <>
            Digital marketing engagements, not <span className="text-blue-500">showreels.</span>
          </>
        }
        lead="We do not publish client names, logos or results without written permission. What we can show is exactly how an engagement is structured, what ships and how it is measured."
        crumbs={[{ label: "Our work" }]}
        meta="3 engagement shapes · Scope published"
      >
        <Link href="/contact" className="btn btn-primary">
          Discuss your project
          <Icon name="arrow-right" size={16} />
        </Link>
      </PageHero>

      <section className="bg-white py-14 md:py-18">
        <div className="shell space-y-5">
          {patterns.map((p, i) => (
            <article
              key={p.title}
              className="reveal grid gap-6 rounded-3xl border border-line bg-cloud-50 p-6 md:grid-cols-[0.9fr_1.1fr] md:p-8"
              data-delay={i * 50}
            >
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <span className="chip">{p.tag}</span>
                  <span className="font-mono text-[0.62rem] uppercase tracking-[0.1em] text-muted">
                    {p.duration}
                  </span>
                </div>
                <h2 className="mt-4 text-[1.5rem] font-semibold leading-tight tracking-tight text-ink">
                  {p.title}
                </h2>
                <p className="mt-3 text-[0.9rem] leading-relaxed text-muted">{p.summary}</p>
                <div className="mt-5 h-px w-full bg-line" />
                <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                  {p.deliverables.map((d) => (
                    <li key={d} className="flex items-start gap-2 text-[0.82rem] text-[#112D4E]">
                      <Icon name="check" size={13} className="mt-0.5 shrink-0 text-blue-600" />
                      {d}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-2xl bg-white p-5">
                {p.body.map((para) => (
                  <p key={para} className="mb-3 text-[0.85rem] leading-relaxed text-[#112D4E] last:mb-0">
                    {para}
                  </p>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y border-line bg-cloud-100 py-12">
        <div className="shell flex flex-wrap items-center gap-4 rounded-2xl border border-blue-200 bg-white p-6">
          <Icon name="shield" size={18} className="text-blue-600" />
          <p className="max-w-3xl text-[0.86rem] leading-relaxed text-muted">
            <strong className="text-ink">A note on proof:</strong> this site does not list client
            names, testimonials, metrics or case studies because none have been verified and
            approved for publication. When clients consent, this page will carry real work — not
            illustrative numbers.
          </p>
        </div>
      </section>

      <CtaBand
        title="Tell us which engagement fits"
        body="Send the goal, the constraint and the current setup. We will recommend a sprint, retainer or build — and say if none of them fits."
        primary={{ label: "Start an enquiry", href: "/contact" }}
        secondary={{ label: "See pricing", href: "/pricing" }}
      />
      <GetStartedForm />
    </>
  );
}
