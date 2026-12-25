import { Eyebrow } from "@/components/site/Eyebrow";
import type { Metadata } from "next";
import Link from "next/link";
import { Accordion } from "@/components/site/Accordion";
import { ContactForm } from "@/components/site/ContactForm";
import { Icon } from "@/components/Icon";
import { usDeliveryFaq } from "@/lib/faq";
import { breadcrumbSchema, faqPageSchema, serviceSchema } from "@/lib/schema";
import { JsonLd } from "@/components/site/JsonLd";
import { share } from "@/lib/metadata";

export const metadata: Metadata = {
  title: "AI Visibility Audit",
  description:
    "See how ChatGPT, Gemini, Perplexity and Google AI describe your brand — who they cite, what is wrong, and the priority fixes. Delivered in five working days.",
  alternates: { canonical: "/ai-audit" },
  ...share({
    title: "AI Visibility Audit",
    description:
      "See how ChatGPT, Gemini, Perplexity and Google AI describe your brand — who they cite, what is wrong, and the priority fixes. Delivered in five working days.",
    path: "/ai-audit",
  }),
};

const reportItems = [
  "20 buying prompts run across 4 AI engines",
  "Mention, citation and sentiment for your brand",
  "The exact sources models preferred over you",
  "Competitor share of voice, prompt by prompt",
  "Factual errors and where they came from",
  "A prioritised 30-day fix list",
];

const deliverables = [
  {
    icon: "search" as const,
    title: "Prompt set built for your category",
    body: "We interview your sales team and mine search data to find the 20 questions buyers actually ask an assistant — not generic keywords.",
  },
  {
    icon: "chart" as const,
    title: "Answer-level scorecard",
    body: "Every prompt, every engine: were you mentioned, were you cited, which URL was used and how favourable was the framing.",
  },
  {
    icon: "link" as const,
    title: "Citation gap analysis",
    body: "The listicles, review sites and publications models quoted. We show which ones you are missing from and how hard each is to enter.",
  },
  {
    icon: "shield" as const,
    title: "Fact accuracy review",
    body: "Where models describe your product, pricing or positioning incorrectly — and the source they learned it from.",
  },
  {
    icon: "code" as const,
    title: "Technical AI-readiness check",
    body: "Crawler access, robots rules, schema, llms.txt and content structure — the plumbing that decides whether you can be retrieved.",
  },
  {
    icon: "bolt" as const,
    title: "30-day action plan",
    body: "Six to eight specific fixes ranked by effort and likely impact, with owners and a way to re-test each one.",
  },
];

const auditTypes = [
  {
    term: "AI visibility audit",
    def: "Tracks whether your brand appears in answer-engine responses, how often it is cited and which competitors share the same answer.",
  },
  {
    term: "LLM visibility audit",
    def: "The same measurement focused on large language models such as ChatGPT, Claude, Gemini and Perplexity, with the raw prompt log included.",
  },
  {
    term: "AI brand audit",
    def: "Reviews factual accuracy and consistency: what each model says about your product, pricing, positioning and credentials, and the sources it repeats.",
  },
  {
    term: "Semantic audit",
    def: "Checks whether your services, locations, expertise and entity details are clear enough for models to retrieve, understand and quote.",
  },
];

const audiences = [
  {
    title: "Large brands & multi-market teams",
    body: "Use the standard 20-prompt audit as a baseline, then expand prompts by product line, region or buyer group so leadership sees share of voice by market.",
    href: "/enterprise-seo-services",
    linkLabel: "Enterprise search programmes",
  },
  {
    title: "Agencies & white-label partners",
    body: "Run the audit under your brand for client pitches or reporting. White-label reporting and prompts can be adapted to your templates.",
    href: "/white-label-ai-services",
    linkLabel: "White label AI services",
  },
  {
    title: "Speakers, experts & personal brands",
    body: "Test the questions event organisers and clients ask an assistant, check how your name and expertise are cited, and fix the profiles or pages models rely on.",
    href: "/contact",
    linkLabel: "Request an audit",
  },
];

const faqs = [
  {
    q: "How much does an AI visibility audit cost?",
    a: "The full audit is complimentary for brands with an active SEO or paid programme of $2,000+ per month, or for qualified agency partners. Otherwise it is a fixed $499, credited in full against your first month if you engage us.",
  },
  {
    q: "How long does it take?",
    a: "Five working days from access and the kickoff. Express delivery in 48 hours is available for an additional fee.",
  },
  {
    q: "Do we need to give you access?",
    a: "No analytics access is required for the AI portion — we work from public answers. If you want the technical crawl included, Search Console access helps but is optional.",
  },
  {
    q: "Can you guarantee we will be cited afterwards?",
    a: "No, and we will not pretend otherwise. Models are probabilistic and change often. We improve the inputs that correlate with citation and re-test the same prompt set monthly so progress is visible.",
  },
  {
    q: "What is the difference between an AI visibility audit and an LLM visibility audit?",
    a: "They describe the same core measurement. AI visibility audit is the broader term and covers ChatGPT, Gemini, Perplexity, Google AI and Copilot. LLM visibility audit usually refers to testing large language models such as ChatGPT, Claude, Gemini and Perplexity.",
  },
  {
    q: "What does an AI brand audit check?",
    a: "An AI brand audit checks whether models describe your business accurately — product, pricing, positioning, locations and credentials — and which sources they repeat. We log every factual error and show which page or citation is most likely feeding it.",
  },
  {
    q: "Do you run AI visibility audits for large brands and enterprise teams?",
    a: "Yes. The standard 20-prompt audit is the baseline. For larger or multi-market teams we can expand the prompt set by product line, market or buyer group, and extend the technical review of the pages models rely on.",
  },
  {
    q: "Can you run an AI visibility audit for speakers, coaches and personal brands?",
    a: "Yes. We build the prompt set around the questions event organisers, buyers or clients ask, then check how your name, expertise and supporting profiles are cited and described.",
  },
  {
    q: "Is a semantic audit included?",
    a: "Yes. The audit includes a semantic review of how your brand, services and topics are defined on your site and across the sources models cite, so you can fix ambiguous or conflicting descriptions at the source.",
  },
  {
    q: "What is an AI readiness audit?",
    a: "AI readiness is the technical foundation that lets answer engines reach and quote you: crawler access, clean HTML, structured data, llms.txt and clear definitions. We check those in the technical AI-readiness section of the audit.",
  },
];

export default function AiAuditPage() {
  const allFaqs = [...faqs, usDeliveryFaq("AI visibility audits")];
  const faqLd = faqPageSchema(allFaqs);
  const serviceLd = serviceSchema({
    name: "AI visibility audit",
    description:
      "An AI visibility audit — also called an LLM visibility audit or AI brand audit — covering how ChatGPT, Gemini, Perplexity and Google AI answers describe your brand, with a prioritised fix list.",
    path: "/ai-audit",
  });

  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-navy-900 pt-12 text-white md:pt-16">
        <div className="hairline-grid absolute inset-0 opacity-80" aria-hidden="true" />
        <div
          className="pointer-events-none absolute -right-32 -top-24 h-[520px] w-[520px] rounded-full bg-blue-500/25 blur-[130px]"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-32 left-1/4 h-[360px] w-[360px] rounded-full bg-gold-500/15 blur-[110px]"
          aria-hidden="true"
        />

        <div className="shell relative grid gap-12 pb-14 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:pb-20">
          <div className="reveal">
            <Eyebrow light>AI visibility audit</Eyebrow>
            <h1 className="display mt-5 max-w-[680px]">
              AI visibility audit: what does AI say{" "}
              <span className="text-cloud-100">about your brand?</span>
            </h1>
            <p className="mt-5 max-w-[520px] text-[1rem] leading-relaxed text-steel-300">
              We run 20 real buying prompts across ChatGPT, Gemini, Perplexity and Google AI — then
              show you who gets cited, what is said about you, and the six fixes that would change
              it.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link href="#request" className="btn btn-gold" prefetch={false}>
                Request the audit
                <Icon name="arrow-right" size={16} />
              </Link>
              <Link href="/geo-aeo-services" className="btn btn-ghost-dark" prefetch={false}>
                How the service works
              </Link>
            </div>

            <div className="mt-8 flex flex-wrap gap-x-7 gap-y-3 text-[0.78rem] text-steel-300">
              {["5 working days", "No access needed", "$499 or free for qualified brands"].map((t) => (
                <span key={t} className="flex items-center gap-2">
                  <Icon name="check" size={14} className="text-cloud-100" />
                  {t}
                </span>
              ))}
            </div>
          </div>

          <div className="reveal" data-delay="100">
            <div className="rounded-lg border border-white/10 bg-white/[0.04] p-6 backdrop-blur-sm">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <p className="font-mono text-[0.6rem] tracking-[0.14em] text-steel-400 uppercase">
                  Inside the report
                </p>
                <span className="chip border-white/20 bg-white/5 text-steel-300">PDF + sheet</span>
              </div>
              <ul className="mt-4 space-y-3">
                {reportItems.map((r) => (
                  <li key={r} className="flex items-start gap-2.5 text-[0.83rem] text-steel-300">
                    <Icon name="check" size={14} className="mt-0.5 shrink-0 text-cloud-100" />
                    {r}
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex items-center gap-3 rounded border border-white/10 bg-navy-950/40 p-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded bg-blue-500 text-white">
                  <Icon name="sparkles" size={16} />
                </span>
                <p className="text-[0.75rem] leading-snug text-steel-300">
                  12-page report plus the raw prompt log, so your team can verify every answer.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* DEFINITION */}
      <section className="border-b border-line bg-white py-14 md:py-16">
        <div className="shell grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
          <div className="reveal">
            <Eyebrow>Definition</Eyebrow>
            <h2 className="h2 mt-4 text-navy-900">What is an AI visibility audit?</h2>
            <p className="lead mt-4">
              An AI visibility audit tests the questions your buyers ask ChatGPT, Gemini, Perplexity
              and Google AI, then measures whether your brand is mentioned, cited and described
              accurately. It combines a semantic audit of your public content with an AI-readiness
              check of your site, so you see both what answer engines say today and which changes
              will improve them.
            </p>
            <p className="mt-4 text-[0.9rem] leading-relaxed text-muted">
              It is also called an LLM visibility audit or AI brand audit. Every report uses one
              prompt set scored consistently, so you can compare your brand with the competitors
              named in the same answers.
            </p>
          </div>
          <div className="reveal rounded-2xl border border-line bg-cloud-50 p-6" data-delay="60">
            <p className="text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-muted">
              Audits we span
            </p>
            <dl className="mt-4 space-y-4">
              {auditTypes.map((t) => (
                <div key={t.term}>
                  <dt className="text-[0.9rem] font-semibold text-navy-900">{t.term}</dt>
                  <dd className="mt-1 text-[0.83rem] leading-relaxed text-muted">{t.def}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* DELIVERABLES */}
      <section className="shell py-16 md:py-20">
        <div className="reveal max-w-2xl">
          <Eyebrow>What you get</Eyebrow>
          <h2 className="h2 mt-4 text-navy-900">A clear visibility diagnosis, not another dashboard</h2>
          <p className="lead mt-4">
            Most AI-visibility tools give you a score. Scores do not tell you what to publish on
            Monday. This does.
          </p>
        </div>

        <div className="mt-10 grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {deliverables.map((d, i) => (
            <div key={d.title} className="reveal bg-white p-6 md:p-7" data-delay={i * 40}>
              <span className="flex h-9 w-9 items-center justify-center border border-gold-500/30 bg-transparent text-navy-900">
                <Icon name={d.icon} size={17} />
              </span>
              <h3 className="mt-4 text-[0.98rem] font-semibold tracking-tight text-navy-900">
                {d.title}
              </h3>
              <p className="mt-2 text-[0.84rem] leading-relaxed text-muted">{d.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* PROCESS */}
      <section className="border-y border-line bg-navy-900 py-16 text-white md:py-20">
        <div className="shell">
          <div className="reveal grid gap-8 md:grid-cols-[0.9fr_1.1fr] md:items-end">
            <div>
              <Eyebrow light>How it runs</Eyebrow>
              <h2 className="h2 mt-4">Five days, start to report</h2>
            </div>
            <p className="text-[0.92rem] leading-relaxed text-steel-300">
              You do not need to install anything or give us your analytics. We work from public
              answers, then separate the AI findings from the technical ones.
            </p>
          </div>

          <ol className="mt-10 grid gap-4 md:grid-cols-3">
            {[
              {
                no: "01",
                title: "Kickoff & prompts",
                body: "A written review with sales or marketing to capture the questions buyers actually ask. We finalise the 20-prompt set together.",
              },
              {
                no: "02",
                title: "Run & record",
                body: "Each prompt is run across four engines, logged with screenshots, cited URLs and timestamp. We repeat runs to smooth model variance.",
              },
              {
                no: "03",
                title: "Report & fix list",
                body: "A 12-page report, the raw log and a a prioritised fix list. You leave with a ranked fix list, not a vague score.",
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

      {/* FIT */}
      <section className="shell py-16 md:py-20">
        <div className="grid gap-5 md:grid-cols-2">
          <div className="reveal rounded-lg border border-line bg-white p-7">
            <span className="flex h-10 w-10 items-center justify-center rounded bg-gold-100 text-gold-600">
              <Icon name="check" size={19} />
            </span>
            <h3 className="h3 mt-4 text-navy-900">Worth doing if</h3>
            <ul className="mt-4 space-y-2.5">
              {[
                "Your buyers are technical and research in AI tools",
                "Competitors appear in answers where you do not",
                "You already invest in SEO and content",
                "You sell a considered purchase, not an impulse buy",
              ].map((i) => (
                <li key={i} className="flex items-start gap-2.5 text-[0.86rem] text-[#111111]">
                  <Icon name="check" size={14} className="mt-0.5 shrink-0 text-gold-600" />
                  {i}
                </li>
              ))}
            </ul>
          </div>

          <div className="reveal rounded-lg border border-line bg-cloud-100 p-7" data-delay="60">
            <span className="flex h-10 w-10 items-center justify-center rounded bg-white text-muted">
              <Icon name="minus" size={19} />
            </span>
            <h3 className="h3 mt-4 text-navy-900">Probably skip it if</h3>
            <ul className="mt-4 space-y-2.5">
              {[
                "Your site is not indexed or is technically broken",
                "You have no content for models to cite",
                "You need leads this week — run paid instead",
                "Your category has no meaningful AI search volume yet",
              ].map((i) => (
                <li key={i} className="flex items-start gap-2.5 text-[0.86rem] text-muted">
                  <Icon name="minus" size={14} className="mt-0.5 shrink-0 text-muted" />
                  {i}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* AUDIENCES */}
      <section className="border-t border-line bg-white py-14 md:py-16">
        <div className="shell">
          <div className="reveal max-w-2xl">
            <Eyebrow>Who it&apos;s for</Eyebrow>
            <h2 className="h2 mt-4 text-navy-900">
              AI visibility audits for large brands, agencies and personal brands
            </h2>
            <p className="lead mt-4">
              The core audit is the same 20-prompt baseline. What changes is the prompt set, the
              markets you care about and the depth of the technical review.
            </p>
          </div>
          <div className="mt-9 grid gap-4 md:grid-cols-3">
            {audiences.map((a, i) => (
              <div
                key={a.title}
                className="reveal rounded-2xl border border-line bg-cloud-50 p-6"
                data-delay={i * 50}
              >
                <h3 className="text-[1rem] font-semibold tracking-tight text-navy-900">
                  {a.title}
                </h3>
                <p className="mt-2 text-[0.84rem] leading-relaxed text-muted">{a.body}</p>
                <Link
                  href={a.href}
                  className="mt-4 inline-flex items-center gap-1.5 text-[0.82rem] font-semibold text-blue-600 underline"
                 prefetch={false}>
                  {a.linkLabel}
                  <Icon name="arrow-right" size={13} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* REQUEST FORM */}
      <section id="request" className="scroll-mt-24 border-y border-line bg-cloud-100 py-16 md:py-20">
        <div className="shell grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
          <div className="reveal">
            <Eyebrow>Request</Eyebrow>
            <h2 className="h2 mt-4 text-navy-900">Get your baseline</h2>
            <p className="lead mt-4">
              Tell us the category and the competitors you care about. We will confirm fit, scope
              and timing within one business day.
            </p>

            <div className="mt-7 space-y-4 rounded-lg border border-line bg-white p-5">
              <div className="flex items-baseline justify-between gap-4">
                <p className="text-[0.88rem] font-semibold text-navy-900">Standalone audit</p>
                <p className="font-mono text-[0.9rem] text-navy-900">$499</p>
              </div>
              <p className="text-[0.78rem] leading-relaxed text-muted">
                Credited in full against your first month if you engage us within 60 days.
              </p>
              <div className="flex items-baseline justify-between gap-4 border-t border-line pt-4">
                <p className="text-[0.88rem] font-semibold text-navy-900">Complimentary</p>
                <p className="font-mono text-[0.9rem] text-blue-600">Qualified brands</p>
              </div>
              <p className="text-[0.78rem] leading-relaxed text-muted">
                For active SEO or paid programmes above $2,000/month, and agency partners.
              </p>
            </div>

            <p className="mt-5 text-[0.78rem] text-muted">
              Prefer email?{" "}
              <a className="text-blue-600 underline" href="/contact/">
                the contact form
              </a>
            </p>
          </div>

          <div className="reveal" data-delay="80">
            <ContactForm />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="shell py-16 md:py-20">
        <div className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
          <div className="reveal">
            <Eyebrow>FAQ</Eyebrow>
            <h2 className="h2 mt-4 text-navy-900">Before you ask</h2>
            <p className="lead mt-4">
              Want the prompt template we use? Ask and we will send it — no audit required.
            </p>
          </div>
          <div className="reveal" data-delay="60">
            <Accordion items={allFaqs} />
          </div>
        </div>
      </section>
      <JsonLd data={serviceLd} />
      <JsonLd data={breadcrumbSchema([{ name: "AI visibility audit", path: "/ai-audit" }])} />
      {faqLd && <JsonLd data={faqLd} />}
    </>
  );
}
