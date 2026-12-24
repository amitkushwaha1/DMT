import { GetStartedForm } from "@/components/site/GetStartedForm";
import { Eyebrow } from "@/components/site/Eyebrow";
import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/site/PageHero";
import { AiHeroVisual } from "@/components/site/AiHeroVisual";
import { CtaBand } from "@/components/site/CtaBand";
import { Accordion } from "@/components/site/Accordion";
import { Icon } from "@/components/Icon";
import { whiteLabelPoints } from "@/lib/content";
import { whiteLabelPages } from "@/lib/whiteLabel";
import { faqPageSchema, itemListSchema } from "@/lib/schema";
import { JsonLd } from "@/components/site/JsonLd";
import { usDeliveryFaq } from "@/lib/faq";
import { whiteLabelPath } from "@/lib/paths";
import { share } from "@/lib/metadata";

export const metadata: Metadata = {
  title: "White label partnership",
  description:
    "Resell SEO, AI search, content, paid media and web development under your own brand. Senior-only delivery pods, 48-hour brief turnaround, no poaching.",
  alternates: { canonical: "/white-label" },
  ...share({
    title: "White label partnership",
    description: "Resell SEO, AI search, content, paid media and web development under your own brand. Senior-only delivery pods, 48-hour brief turnaround, no poaching.",
    path: "/white-label",
  }),
};

const pods = [
  {
    name: "SEO pod",
    price: "from $1,800 / mo",
    includes: ["Technical monitoring", "2 content pieces", "4 link placements", "Monthly reporting"],
  },
  {
    name: "Search + content pod",
    price: "from $3,200 / mo",
    includes: ["Everything in SEO pod", "4 content pieces", "Content strategy", "Quarterly review"],
    popular: true,
  },
  {
    name: "Full growth pod",
    price: "from $6,500 / mo",
    includes: ["SEO + GEO", "6 content pieces", "Paid media management", "CRO experiments", "Dedicated strategist"],
  },
];

const faqs = [
  {
    q: "Will you contact my clients directly?",
    a: "Never. Every engagement is covered by a non-solicitation clause. You own the relationship, the contract and the data. We can be client-facing as your team or stay entirely invisible.",
  },
  {
    q: "How do you handle reporting under our brand?",
    a: "Reports and dashboards are white-labelled with your logo and colours. We can also supply raw data and commentary if you prefer to build the deck yourself.",
  },
  {
    q: "What is the minimum commitment?",
    a: "Pods run on a 90-day initial term, then monthly. That gives enough runway to show results without locking you into an annual contract you cannot flex.",
  },
  {
    q: "Can you work with our project management setup?",
    a: "Yes — Asana, ClickUp, Jira, Notion, Slack or email. You get one delivery contact who owns coordination so your team is not chasing four specialists.",
  },
  {
    q: "How fast can you take on a new account?",
    a: "A standard SEO pod can start within five working days. Larger or specialised requirements may need two weeks for staffing.",
  },
];

export default function WhiteLabelPage() {
  const pageFaqs = [...faqs, usDeliveryFaq("white label digital marketing")];
  const faqLd = faqPageSchema(pageFaqs);
  const listLd = itemListSchema({
    name: "White label digital marketing services",
    path: "/white-label",
    items: whiteLabelPages.map((page) => ({
      name: page.name,
      path: whiteLabelPath(page.slug),
    })),
  });

  return (
    <>
      <PageHero
        eyebrow="White label"
        title="White label digital marketing with your brand in front and our senior team behind it."
        lead="Agencies and consultants use Digimark to deliver search, content, paid media and web work without hiring a delivery team. You keep the relationship and the margin. We do the work."
        crumbs={[{ label: "White label" }]}
        visual={
          <AiHeroVisual
            seed="white-label"
            type="report"
            label="White label"
            context={{
              title: "White label",
              items: ["Your logo", "Senior pod", "Fixed fee"],
              points: whiteLabelPages.slice(0, 3).map((page) => ({
                title: page.name,
                detail: page.lead,
              })),
              stats: [
                { value: "9", label: "White-label services" },
                { value: "48 hrs", label: "Brief turnaround" },
              ],
            }}
            whiteLabel
          />
        }
      >
        <div className="flex flex-wrap items-center gap-3">
          <Link href="/contact" className="btn btn-primary" prefetch={false}>
            Request partner pricing
            <Icon name="arrow-right" size={16} />
          </Link>
          <a href="#pods" className="btn btn-outline">
            See pod pricing
          </a>
        </div>
      </PageHero>

      

      <section className="shell py-16 md:py-20">
        <div className="reveal max-w-2xl">
          <Eyebrow>Why partners stay</Eyebrow>
          <h2 className="h2 mt-4 text-navy-900">Capacity, without the hiring cycle</h2>
          <p className="lead mt-4">
            Winning the account is the easy part. Staffing it profitably, at the quality you
            promised, is where most agencies get stuck. We plug that gap.
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {whiteLabelPoints.map((p, i) => (
            <div key={p.title} className="reveal card p-6" data-delay={i * 40}>
              <span className="flex h-9 w-9 items-center justify-center rounded bg-navy-900 text-white">
                <Icon name="check" size={17} />
              </span>
              <h3 className="mt-4 text-[0.98rem] font-semibold tracking-tight text-navy-900">
                {p.title}
              </h3>
              <p className="mt-2 text-[0.84rem] leading-relaxed text-muted">{p.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-y border-line bg-navy-900 py-16 text-white md:py-20">
        <div className="shell">
          <div className="reveal grid gap-8 md:grid-cols-[0.8fr_1.2fr] md:items-end">
            <div>
              <Eyebrow light>How it works</Eyebrow>
              <h2 className="h2 mt-4">Brief to delivery, mapped upfront</h2>
            </div>
            <p className="text-[0.92rem] leading-relaxed text-steel-300">
              No procurement maze. A scoping brief, a fixed proposal inside 48 hours, and a pod
              assigned with named specialists before the first invoice.
            </p>
          </div>

          <ol className="mt-10 grid gap-4 md:grid-cols-3">
            {[
              {
                no: "01",
                title: "Send the brief",
                body: "Share the client context, scope and timeline. A short brief is enough if the brief is still forming.",
              },
              {
                no: "02",
                title: "Get the plan",
                body: "Within 48 hours: scope, pod structure, timeline and fixed pricing. No hidden hours.",
              },
              {
                no: "03",
                title: "Deliver under your brand",
                body: "Your logo, your tone, your client. We handle execution, QA and reporting.",
              },
            ].map((s) => (
              <li key={s.no} className="reveal border-t border-white/15 pt-5">
                <span className="font-mono text-[0.7rem] text-cloud-100">{s.no}</span>
                <h3 className="mt-2 text-[1.02rem] font-semibold">{s.title}</h3>
                <p className="mt-2 text-[0.85rem] leading-relaxed text-steel-300">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="pods" className="shell scroll-mt-24 py-16 md:py-20">
        <div className="reveal max-w-2xl">
          <Eyebrow>Pods</Eyebrow>
          <h2 className="h2 mt-4 text-navy-900">Simple monthly pods</h2>
          <p className="lead mt-4">
            Fixed scope, fixed price, resell at your own rate. Volume pricing available from three
            concurrent accounts.
          </p>
        </div>

        <div className="mt-10 grid gap-4 lg:grid-cols-3">
          {pods.map((p, i) => (
            <div
              key={p.name}
              className={`reveal relative flex flex-col rounded-lg border p-7 ${
                p.popular ? "border-navy-900 bg-white shadow-[var(--shadow-lift)]" : "border-line bg-white"
              }`}
              data-delay={i * 50}
            >
              {p.popular && (
                <span className="absolute -top-3 left-7 rounded-full bg-blue-500 px-2.5 py-1 font-mono text-[0.55rem] tracking-[0.1em] text-white uppercase">
                  Most resold
                </span>
              )}
              <h3 className="text-[1.05rem] font-semibold tracking-tight text-navy-900">{p.name}</h3>
              <p className="mt-1.5 font-mono text-[0.78rem] text-blue-600">{p.price}</p>
              <ul className="mt-5 flex-1 space-y-2">
                {p.includes.map((inc) => (
                  <li key={inc} className="flex items-start gap-2 text-[0.85rem] text-[#111111]">
                    <Icon name="check" size={14} className="mt-0.5 shrink-0 text-blue-500" />
                    {inc}
                  </li>
                ))}
              </ul>
              <Link href="/contact" className={`btn mt-6 w-full ${p.popular ? "btn-primary" : "btn-outline"}`} prefetch={false}>
                Request pricing
              </Link>
            </div>
          ))}
        </div>
      </section>

      <section className="border-y border-line bg-white py-16 md:py-20">
        <div className="shell">
          <div className="reveal max-w-2xl">
            <Eyebrow>Resellable services</Eyebrow>
            <h2 className="h2 mt-4 text-navy-900">Everything we do, under your label</h2>
            <p className="lead mt-3 max-w-2xl">
              Nine dedicated partner pages, each with scope, delivery model and partner pricing.
            </p>
          </div>
          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { slug: "seo", label: "White label SEO" },
              { slug: "ppc", label: "White label PPC" },
              { slug: "social-media", label: "White label social" },
              { slug: "digital-marketing", label: "White label digital marketing" },
              { slug: "link-building", label: "White label link building" },
              { slug: "guest-posts", label: "White label guest posts" },
              { slug: "web-development", label: "White label web development" },
              { slug: "virtual-assistant", label: "White label virtual assistant" },
              { slug: "ai-services", label: "White label AI services" },
            ].map((item) => (
              <Link
                key={item.slug}
                href={`${whiteLabelPath(item.slug)}`}
                className="group flex items-center justify-between gap-3 rounded-xl border border-line bg-cloud-50 px-4 py-3.5 transition-colors hover:border-blue-300 hover:bg-white"
               prefetch={false}>
                <span className="text-[0.84rem] font-medium text-navy-900 group-hover:text-blue-600">
                  {item.label}
                </span>
                <Icon name="arrow-up-right" size={14} className="text-muted group-hover:text-blue-600" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="shell py-16 md:py-20">
        <div className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
          <div className="reveal">
            <Eyebrow>Partner FAQ</Eyebrow>
            <h2 className="h2 mt-4 text-navy-900">The things partners ask first</h2>
            <p className="lead mt-4">
              We can sign your NDA, or ours — whichever moves faster.
            </p>
          </div>
          <div className="reveal" data-delay="60">
            <Accordion items={pageFaqs} />
          </div>
        </div>
      </section>

      <CtaBand
        title="Add a delivery team without adding headcount"
        body="Send one live opportunity and we will scope it at partner rates. You will see the quality before you commit to a pod."
        primary={{ label: "Talk partnership", href: "/contact" }}
        secondary={{ label: "See our capabilities", href: "/services" }}
      />
      <GetStartedForm />
      <JsonLd data={listLd} />
      {faqLd && <JsonLd data={faqLd} />}
    </>
  );
}
