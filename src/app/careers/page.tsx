import { Eyebrow } from "@/components/site/Eyebrow";
import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/site/PageHero";
import { CtaBand } from "@/components/site/CtaBand";
import { Icon } from "@/components/Icon";
import { webPageSchema } from "@/lib/schema";
import { JsonLd } from "@/components/site/JsonLd";
import { share } from "@/lib/metadata";

export const metadata: Metadata = {
  title: "Work with us",
  description:
    "Roles we hire for at Digimark Technologies and how to introduce yourself. No fabricated job listings — only real openings are posted.",
  alternates: { canonical: "/careers" },
  ...share({
    title: "Work with us",
    description: "Roles we hire for at Digimark Technologies and how to introduce yourself. No fabricated job listings — only real openings are posted.",
    path: "/careers",
  }),
};

const disciplines = [
  {
    role: "Search strategist",
    detail:
      "Owns audits, roadmaps and client reviews. Comfortable with crawl data, analytics and explaining trade-offs to non-specialists.",
  },
  {
    role: "Content editor",
    detail:
      "Briefs writers, interviews practitioners and holds the line on evidence. B2B technology experience helps.",
  },
  {
    role: "Frontend engineer",
    detail:
      "Next.js and TypeScript, with an eye on Core Web Vitals, accessibility and clean structured data.",
  },
  {
    role: "Analyst",
    detail:
      "GA4, BigQuery and dashboards. Turns messy data into a number the team can act on.",
  },
];

export default function CareersPage() {
  return (
    <>
      <PageHero
        eyebrow="Careers"
        title={
          <>
            Digital marketing careers with a small team, senior work and{" "}
            <span className="text-blue-500">sane hours.</span>
          </>
        }
        lead="We hire when there is real work and a real seat — not to fill a bench. No roles are open at the moment, but we keep good people on file."
        crumbs={[{ label: "Careers" }]}
        meta="No open roles currently"
      >
        <Link href="/contact" className="btn btn-primary">
          Introduce yourself
          <Icon name="arrow-right" size={16} />
        </Link>
      </PageHero>

      <section className="bg-white py-14 md:py-18">
        <div className="shell grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <Eyebrow>Disciplines</Eyebrow>
            <h2 className="h2 mt-4 text-ink">What we hire for</h2>
            <p className="lead mt-3">
              These are the roles that make up a delivery pod. When a seat opens, it is posted here
              with a salary range.
            </p>
          </div>
          <div className="divide-y divide-line border-y border-line">
            {disciplines.map((d, i) => (
              <div key={d.role} className="flex gap-5 py-5">
                <span className="font-mono text-[0.62rem] text-blue-600">0{i + 1}</span>
                <div>
                  <p className="text-[0.95rem] font-semibold text-ink">{d.role}</p>
                  <p className="mt-1 text-[0.84rem] leading-relaxed text-muted">{d.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-cloud-100 py-14 md:py-18">
        <div className="shell grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <Eyebrow>How we hire</Eyebrow>
            <h2 className="h2 mt-4 text-ink">Four steps, no unpaid work</h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              ["Application review", "20 minutes on the work, the team and the salary range."],
              ["Craft conversation", "60 minutes on decisions you have made and what you would change."],
              ["Paid exercise", "A scoped, anonymised brief, paid at our day rate."],
              ["Decision", "Written feedback within 48 hours, either way."],
            ].map(([t, b], i) => (
              <div key={t} className="rounded-2xl border border-line bg-white p-5">
                <span className="font-mono text-[0.62rem] text-blue-600">0{i + 1}</span>
                <p className="mt-2 text-[0.9rem] font-semibold text-ink">{t}</p>
                <p className="mt-1 text-[0.8rem] leading-relaxed text-muted">{b}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-14">
        <div className="shell flex flex-col items-start justify-between gap-5 rounded-2xl border border-line bg-cloud-50 p-6 md:flex-row md:items-center">
          <div>
            <p className="text-[1rem] font-semibold text-ink">No open role that fits?</p>
            <p className="mt-1 text-[0.84rem] text-muted">
              Send a short note through the contact form. We keep strong applications on file and
              reach out when a seat opens.
            </p>
          </div>
          <Link href="/contact" className="btn btn-outline btn-sm shrink-0">
            Send a speculative note
            <Icon name="arrow-right" size={14} />
          </Link>
        </div>
      </section>

      <CtaBand
        eyebrow="Not job hunting?"
        title="We also work with specialist freelancers"
        body="Writers, designers and technical SEO consultants who want steady, well-briefed work — tell us what you do."
        primary={{ label: "Introduce yourself", href: "/contact" }}
        secondary={{ label: "About the practice", href: "/about-us" }}
      />
      <JsonLd
        data={webPageSchema({
          name: "Work with Digimark Technologies",
          description:
            "Roles Digimark hires for, how the hiring process runs and how specialists can introduce themselves.",
          path: "/careers",
        })}
      />
    </>
  );
}
