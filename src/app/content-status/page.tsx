import { Eyebrow } from "@/components/site/Eyebrow";
import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/site/PageHero";
import { Icon } from "@/components/Icon";
import { PREVIEW_MODE } from "@/lib/preview";
import { share } from "@/lib/metadata";

export const metadata: Metadata = {
  title: "Content status & editorial standards",
  description:
    "What Digimark Technologies publishes, which claims were removed, and the business details we still verify before adding.",
  alternates: { canonical: "/content-status" },
  ...share({
    title: "Content status & editorial standards",
    description:
      "What Digimark Technologies publishes, which claims were removed, and the business details we still verify before adding.",
    path: "/content-status",
  }),
};

const removed = [
  "Client names, logo strip and “trusted by” marquee",
  "Testimonials, star ratings and performance metrics",
  "Case studies, client results and average-lift statistics",
  "Team names, bios, credentials and author personas",
  "Awards, certifications and partner badges",
  "Unverified office claims and map embeds",
  "Social profiles, company history claims and newsroom items",
  "City/area landing pages with unverified local claims",
  "Industry × solution template pages",
];

const required = [
  { item: "Legal identity", detail: "Registered name, registration number, registered address." },
  { item: "Contact details", detail: "Business email, phone, WhatsApp (if used), support hours." },
  { item: "Domain", detail: "Final domain for canonical URLs and the sitemap." },
  { item: "People", detail: "Named practitioners, roles, bios and credentials — with consent." },
  { item: "Proof", detail: "Clients, testimonials and case studies with written permission and source data." },
  { item: "Certifications", detail: "Issuer, certificate ID, holder and expiry date." },
  { item: "Service areas", detail: "Regions you can genuinely serve, plus local research if city pages are wanted." },
  { item: "Imagery", detail: "Owned team/office photography; current photos are licensed stock." },
  { item: "Legal review", detail: "Privacy policy, terms, DPA and cookie/consent wording." },
  { item: "Integrations", detail: "CRM/email destination for the form, analytics and consent." },
];

export default function ContentStatusPage() {
  return (
    <>
      <PageHero
        eyebrow="Content status"
        title={
          <>
            Content status: what is published and what still needs{" "}
            <span className="text-blue-500">proof.</span>
          </>
        }
        lead="We publish only content and business claims we can stand behind. The list below shows what was removed and what still needs verification before it is added."
        crumbs={[{ label: "Content status" }]}
        meta={PREVIEW_MODE ? "Preview mode: ON · noindex" : "Live and indexable · claims verified before publishing"}
      />

      <section className="bg-white py-14 md:py-18">
        <div className="shell grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <Eyebrow>Removed</Eyebrow>
            <h2 className="h2 mt-4 text-ink">Claims we took down</h2>
            <ul className="mt-5 space-y-2.5">
              {removed.map((r) => (
                <li key={r} className="flex items-start gap-2.5 rounded-xl bg-cloud-50 px-4 py-3">
                  <Icon name="minus" size={14} className="mt-0.5 shrink-0 text-[#111111]" />
                  <span className="text-[0.83rem] leading-relaxed text-[#111111]">{r}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-[0.8rem] leading-relaxed text-muted">
              Removed items are not hidden in the code as fakes — the data and sections are gone.
              They return only when verified.
            </p>
          </div>

          <div>
            <Eyebrow>Still to verify</Eyebrow>
            <h2 className="h2 mt-4 text-ink">Before we add these claims</h2>
            <ul className="mt-5 divide-y divide-line overflow-hidden rounded-2xl border border-line">
              {required.map((r) => (
                <li key={r.item} className="p-4">
                  <p className="text-[0.86rem] font-semibold text-ink">{r.item}</p>
                  <p className="mt-1 text-[0.8rem] leading-relaxed text-muted">{r.detail}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-cloud-100 py-12">
        <div className="shell rounded-2xl border border-gold-400/40 bg-gold-100/70 p-6">
          <p className="text-[0.7rem] font-semibold uppercase tracking-[0.12em] text-blue-700">
            Indexing is enabled
          </p>
          <p className="mt-2 max-w-3xl text-[0.86rem] leading-relaxed text-navy-900">
            The site is live and indexable. Items above stay off the site until they are verified — we do not add placeholder claims, unverified profiles or invented proof to fill the gap.
          </p>
        </div>
      </section>

      <section className="bg-white py-10">
        <div className="shell flex flex-wrap items-center gap-4">
          <Link href="/contact" className="btn btn-primary btn-sm" prefetch={false}>
            Contact us
          </Link>
          <Link href="/content-status" className="link-arrow" prefetch={false}>
            Editorial standards
          </Link>
          <Link href="/pricing" className="link-arrow" prefetch={false}>
            Pricing
          </Link>
        </div>
      </section>
    </>
  );
}
