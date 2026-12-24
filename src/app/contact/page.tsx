import { Eyebrow } from "@/components/site/Eyebrow";
import type { Metadata } from "next";
import Link from "next/link";
import { ContactForm } from "@/components/site/ContactForm";
import { Icon } from "@/components/Icon";
import { site } from "@/lib/site";
import { breadcrumbSchema, webPageSchema } from "@/lib/schema";
import { JsonLd } from "@/components/site/JsonLd";
import { share } from "@/lib/metadata";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Send a project enquiry to Digimark Technologies. Describe your goal and current setup, and a strategist will reply with a useful next step.",
  alternates: { canonical: "/contact" },
  ...share({
    title: "Contact Us",
    description: "Send a project enquiry to Digimark Technologies. Describe your goal and current setup, and a strategist will reply with a useful next step.",
    path: "/contact",
  }),
};

export default function ContactPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-line bg-cloud-100 py-12 md:py-16">
        <div className="hairline-grid-light absolute inset-0" aria-hidden="true" />
        <div className="shell relative grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
          <div className="reveal">
            <Eyebrow>Contact</Eyebrow>
            <h1 className="display mt-5 max-w-[760px] text-navy-900">
            Contact Digimark Technologies about your growth target
          </h1>
            <p className="lead mt-5 max-w-xl">
              Describe the goal, the constraint and the current setup. We will reply with an honest
              read on whether we can help — and what the first step would be.
            </p>
          </div>

          <div className="reveal rounded-2xl border border-line bg-white p-5" data-delay="80">
            <p className="text-[0.68rem] font-semibold uppercase tracking-[0.12em] text-muted">
              Direct contact
            </p>
            <div className="mt-3 space-y-3">
              <a
                href={`mailto:${site.email}`}
                className="flex items-start gap-3 rounded-xl border border-line bg-cloud-50 p-3 transition-colors hover:border-blue-300"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                  <Icon name="mail" size={15} />
                </span>
                <span>
                  <span className="block text-[0.72rem] text-muted">Email</span>
                  <span className="block break-all text-[0.86rem] font-medium text-navy-900">
                    {site.email}
                  </span>
                </span>
              </a>
              <a
                href={`tel:${site.phoneIN.replace(/[^\d+]/g, "")}`}
                className="flex items-start gap-3 rounded-xl border border-line bg-cloud-50 p-3 transition-colors hover:border-blue-300"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                  <Icon name="phone" size={15} />
                </span>
                <span>
                  <span className="block text-[0.72rem] text-muted">Phone</span>
                  <span className="block text-[0.86rem] font-medium text-navy-900">
                    {site.phoneIN}
                  </span>
                </span>
              </a>
              <div className="flex items-start gap-3 rounded-xl border border-line bg-cloud-50 p-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                  <Icon name="pin" size={15} />
                </span>
                <span>
                  <span className="block text-[0.72rem] text-muted">Office</span>
                  <span className="block text-[0.86rem] font-medium text-navy-900">
                    {site.address.line1}, {site.address.city}, {site.address.region}{" "}
                    {site.address.postalCode}
                  </span>
                </span>
              </div>
            </div>
            <p className="mt-3 text-[0.78rem] leading-relaxed text-muted">
              The enquiry form is monitored and we reply within one business day.
            </p>
          </div>
        </div>
      </section>

      <section className="shell py-12 md:py-16">
        <div className="grid gap-8 lg:grid-cols-[1.25fr_0.75fr] lg:gap-12">
          <div className="reveal">
            <ContactForm />
          </div>

          <div className="reveal space-y-4" data-delay="80">
            <div className="rounded-2xl border border-line bg-white p-5">
              <p className="font-mono text-[0.6rem] tracking-[0.14em] text-muted uppercase">
                What happens next
              </p>
              <ol className="mt-3 space-y-3">
                {[
                  "We review the details you send.",
                  "A strategist replies within one business day.",
                  "If there is a fit, we propose a written review.",
                ].map((s, i) => (
                  <li key={s} className="flex gap-3 text-[0.82rem] leading-relaxed text-[#111111]">
                    <span className="font-mono text-[0.66rem] text-blue-600">0{i + 1}</span>
                    {s}
                  </li>
                ))}
              </ol>
            </div>

            <div className="rounded-2xl border border-line bg-cloud-50 p-5">
              <p className="font-mono text-[0.6rem] tracking-[0.14em] text-muted uppercase">
                Good to include
              </p>
              <ul className="mt-3 space-y-2">
                {[
                  "Your website and target markets",
                  "The commercial goal (leads, revenue, visibility)",
                  "What you have already tried",
                  "Any hard constraints or deadlines",
                ].map((s) => (
                  <li key={s} className="flex items-start gap-2 text-[0.8rem] text-muted">
                    <Icon name="check" size={13} className="mt-0.5 shrink-0 text-blue-500" />
                    {s}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-line bg-white p-5">
              <p className="text-[0.84rem] font-semibold text-ink">Prefer to read first?</p>
              <p className="mt-1 text-[0.8rem] leading-relaxed text-muted">
                Pricing is published, so you do not need to contact us to see the tiers.
              </p>
              <Link href="/pricing" className="link-arrow mt-3" prefetch={false}>
                See pricing
                <Icon name="arrow-right" size={13} />
              </Link>
            </div>
          </div>
        </div>
      </section>
      <JsonLd
        data={webPageSchema({
          type: "ContactPage",
          name: "Contact Digimark Technologies",
          description:
            "Send a project enquiry to Digimark Technologies and get a written next step from a strategist.",
          path: "/contact",
        })}
      />
      <JsonLd data={breadcrumbSchema([{ name: "Contact", path: "/contact" }])} />
    </>
  );
}
