import { Eyebrow } from "@/components/site/Eyebrow";
import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/site/PageHero";
import { Icon } from "@/components/Icon";
import { PREVIEW_MODE } from "@/lib/preview";

export const metadata: Metadata = {
  title: "Content status",
  description:
    "What is published, what was removed, and which business details are still required before this site can be indexed.",
  robots: { index: false, follow: false },
  alternates: { canonical: "/content-status" },
};

const removed = [
  "Client names, logo strip and “trusted by” marquee",
  "Testimonials, star ratings and performance metrics",
  "Case studies, client results and average-lift statistics",
  "Team names, bios, credentials and author personas",
  "Awards, certifications and partner badges",
  "Office address, phone numbers, WhatsApp, email and map",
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
            Content status.
            <br />
            What is published. What still needs <span className="text-blue-500">proof.</span>
          </>
        }
        lead="This build contains only content we can publish without inventing business facts. The list below is the shortest path to removing preview mode."
        crumbs={[{ label: "Content status" }]}
        meta={PREVIEW_MODE ? "Preview mode: ON · noindex" : "Preview mode: OFF"}
      />

      <section className="bg-white py-14 md:py-18">
        <div className="shell grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <Eyebrow>Removed</Eyebrow>
            <h2 className="h2 mt-4 text-ink">Claims we took down</h2>
            <ul className="mt-5 space-y-2.5">
              {removed.map((r) => (
                <li key={r} className="flex items-start gap-2.5 rounded-xl bg-cloud-50 px-4 py-3">
                  <Icon name="minus" size={14} className="mt-0.5 shrink-0 text-[#b42318]" />
                  <span className="text-[0.83rem] leading-relaxed text-[#3f4c62]">{r}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-[0.8rem] leading-relaxed text-muted">
              Removed items are not hidden in the code as fakes — the data and sections are gone.
              They return only when verified.
            </p>
          </div>

          <div>
            <Eyebrow>Required</Eyebrow>
            <h2 className="h2 mt-4 text-ink">Before indexing is enabled</h2>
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
        <div className="shell rounded-2xl border border-violet-200 bg-violet-100/60 p-6">
          <p className="text-[0.7rem] font-semibold uppercase tracking-[0.12em] text-blue-700">
            Indexing is disabled
          </p>
          <p className="mt-2 max-w-3xl text-[0.86rem] leading-relaxed text-navy-900">
            The preview banner and <code className="font-mono">noindex</code> stay in place until the
            owner supplies and verifies the information above. To publish, set{" "}
            <code className="font-mono">PREVIEW_MODE = false</code> in{" "}
            <code className="font-mono">src/lib/preview.ts</code> and rebuild.
          </p>
        </div>
      </section>

      <section className="bg-white py-10">
        <div className="shell flex flex-wrap items-center gap-4">
          <Link href="/contact" className="btn btn-primary btn-sm">
            Contact us
          </Link>
          <Link href="/content-status" className="link-arrow">
            Editorial standards
          </Link>
          <Link href="/pricing" className="link-arrow">
            Pricing
          </Link>
        </div>
      </section>
    </>
  );
}
