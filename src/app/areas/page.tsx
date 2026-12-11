import { GetStartedForm } from "@/components/site/GetStartedForm";
import { Eyebrow } from "@/components/site/Eyebrow";
import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/site/PageHero";
import { CtaBand } from "@/components/site/CtaBand";
import { usDeliveryFaq } from "@/lib/faq";
import { Accordion } from "@/components/site/Accordion";
import { Icon } from "@/components/Icon";
import { share } from "@/lib/metadata";

export const metadata: Metadata = {
  title: "Service areas",
  description:
    "Digimark works remotely with teams across India, the UK, the US, Canada, the UAE and Australia. City-level pages are published only when we have genuine local research to share.",
  alternates: { canonical: "/areas" },
  ...share({
    title: "Service areas",
    description: "Digimark works remotely with teams across India, the UK, the US, Canada, the UAE and Australia. City-level pages are published only when we have genuine local research to share.",
    path: "/areas",
  }),
};

const regions = [
  { name: "India", note: "IST working hours · English and Hindi" },
  { name: "United Kingdom", note: "GMT working hours · UK English" },
  { name: "United States", note: "EST / CST / PST overlap" },
  { name: "Canada", note: "EST working hours" },
  { name: "United Arab Emirates", note: "GST working hours" },
  { name: "Australia", note: "AEST overlap" },
];

const faqs = [
  {
    q: "Do you have offices in these countries?",
    a: "Not yet. Delivery is remote-first, with communication over email and shared documents in your working hours, and office addresses will be published when they are confirmed. You can reach us directly by email or phone in the meantime.",
  },
  {
    q: "Why are city pages limited?",
    a: "Each city page is built around that market's sectors, competitors and search behaviour — no city name swapped into a template. We publish 20 markets with real local context rather than hundreds of thin doorway pages.",
  },
  {
    q: "Can you work in our timezone?",
    a: "Yes. Communication happens over email and shared documents in your working hours, and the delivery team overlaps with at least four hours of your day for India, the UK, the US, Canada, the UAE and Australia.",
  },
  {
    q: "When will local pages be added?",
    a: "After the first local research round. Each page will include market-specific demand data, competitor context and local proof — not a rewritten template with the city name changed.",
  },
];

export default function AreasPage() {
  return (
    <>
      <PageHero
        eyebrow="Service areas"
        title={
          <>
            Digital marketing service areas delivered remote-first and research-led, with genuine
            local <span className="text-blue-500">coverage.</span>
          </>
        }
        lead="We work with teams across six regions. We do not publish city landing pages until we have genuine local research to put on them — no doorway pages, no swapped city names."
        crumbs={[{ label: "Service areas" }]}
        meta="6 regions · Remote delivery · 4-hour overlap"
      >
        <Link href="/contact" className="btn btn-primary">
          Talk about your market
          <Icon name="arrow-right" size={15} />
        </Link>
      </PageHero>

      <section className="bg-white py-14 md:py-18">
        <div className="shell">
          <div className="max-w-2xl">
            <Eyebrow>Coverage</Eyebrow>
            <h2 className="h2 mt-4 text-ink">Where we work</h2>
            <p className="lead mt-3">
              Remote delivery, scheduled around your day. No office claims until an address is
              verified.
            </p>
          </div>

          <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {regions.map((r, i) => (
              <div
                key={r.name}
                className="reveal rounded-2xl border border-line bg-cloud-50 p-5"
                data-delay={i * 40}
              >
                <div className="flex items-center gap-2.5">
                  <Icon name="globals" size={17} className="text-blue-600" />
                  <h3 className="text-[0.96rem] font-semibold text-ink">{r.name}</h3>
                </div>
                <p className="mt-2 text-[0.8rem] text-muted">{r.note}</p>
              </div>
            ))}
          </div>

          <div className="mt-6 rounded-2xl border border-gold-400/40 bg-gold-100/70 p-5">
            <p className="text-[0.84rem] leading-relaxed text-navy-900">
              <strong>Local pages are intentionally not published yet.</strong> The reference site
              lists over 100 city URLs. We will add a city page only after completing market
              research for that city — including demand, competitors and local proof — so the page
              is genuinely useful rather than a template.
            </p>
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-cloud-100 py-14 md:py-18">
        <div className="shell grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <Eyebrow>Local work</Eyebrow>
            <h2 className="h2 mt-4 text-ink">What a market programme includes</h2>
            <p className="lead mt-3">
              The same discipline everywhere: research first, then architecture, content and
              measurement.
            </p>
          </div>
          <div className="space-y-3">
            {[
              ["Market research", "Search demand, competitor coverage and buying language for the region."],
              ["Language and regulation", "Native editors where needed, and content that respects local rules."],
              ["Local proof", "Reviews, addresses and references that can be verified — never invented."],
              ["One dashboard", "Reporting segmented by market and language."],
            ].map(([t, b], i) => (
              <div key={t} className="flex gap-4 rounded-2xl border border-line bg-white p-5">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-50 text-[0.66rem] font-semibold text-blue-600">
                  0{i + 1}
                </span>
                <div>
                  <p className="text-[0.92rem] font-semibold text-ink">{t}</p>
                  <p className="mt-1 text-[0.82rem] leading-relaxed text-muted">{b}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-14 md:py-18">
        <div className="shell grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
          <div>
            <Eyebrow>FAQ</Eyebrow>
            <h2 className="h2 mt-4 text-ink">Coverage questions</h2>
            <p className="lead mt-3">
              Need a specific market?{" "}
              <Link href="/contact" className="text-blue-600 underline">
                Ask us
              </Link>{" "}
              and we will confirm whether we can staff it properly.
            </p>
          </div>
          <Accordion items={[...faqs, usDeliveryFaq("local digital marketing")]} />
        </div>
      </section>

      <CtaBand
        title="Tell us the market and the constraint"
        body="We will tell you honestly whether we can serve it, what research is needed and what the programme would cost."
        primary={{ label: "Ask about your market", href: "/contact" }}
        secondary={{ label: "See pricing", href: "/pricing" }}
      />
      <GetStartedForm />
    </>
  );
}
