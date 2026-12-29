import { Eyebrow } from "@/components/site/Eyebrow";
import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/site/PageHero";
import { CtaBand } from "@/components/site/CtaBand";
import { Icon } from "@/components/Icon";
import { JsonLd } from "@/components/site/JsonLd";
import { services } from "@/lib/services";
import { servicePath } from "@/lib/paths";
import { site } from "@/lib/site";
import { faqPageSchema, webPageSchema } from "@/lib/schema";
import { share } from "@/lib/metadata";

export const metadata: Metadata = {
  title: {
    absolute: "Digimark Technologies | Official Site & Company Profile",
  },
  description:
    "Official site of Digimark Technologies, a full-service digital marketing agency in Sheridan, Wyoming. Verify our company details and contact information.",
  alternates: { canonical: "/digimark-technologies" },
  ...share({
    title: "Digimark Technologies | Official Site & Company Profile",
    description:
      "Official site of Digimark Technologies, a full-service digital marketing agency in Sheridan, Wyoming. Verify our company details and contact information.",
    path: "/digimark-technologies",
  }),
};

const sameNameFaqs = [
  {
    q: "Is this the same company as Digimarc?",
    a: "No. Digimark Technologies (digimarktechnologies.com) is a digital marketing agency. Digimarc Corporation is an unrelated US technology company that specialises in digital watermarking and product traceability.",
  },
  {
    q: "Are you affiliated with Digimark Tech Solutions or DigiMark Technologies Ltd?",
    a: "No. Digimark Tech Solutions (India), DigiMark Technologies Ltd (Bangladesh) and Digimark (Italy) are separate businesses. Digimark Technologies is an independent digital marketing agency operating from Sheridan, Wyoming, USA.",
  },
  {
    q: "How do I confirm I am dealing with the right company?",
    a: `Check the domain (digimarktechnologies.com) and the contact details: ${site.addressLine}, ${site.email}, ${site.phoneUS} or ${site.phoneIN}. Only enquiries that use these details come from us.`,
  },
  {
    q: "What does Digimark Technologies actually do?",
    a: "We run technical SEO, AI search visibility (GEO and AEO), content, digital PR, paid media, web engineering and analytics as one programme, with published pricing and a named senior team.",
  },
];

export default function BrandPage() {
  const faqLd = faqPageSchema(sameNameFaqs);

  return (
    <>
      <PageHero
        eyebrow="Official brand page"
        title="Digimark Technologies"
        lead="This is the official website of Digimark Technologies — a US digital marketing agency based in Sheridan, Wyoming. If you searched for Digimark Technologies, this page confirms which company you are looking at."
        crumbs={[{ label: "Digimark Technologies" }]}
        meta={`Independent agency · ${site.addressLine}`}
      >
        <Link href="/contact" className="btn btn-primary" prefetch={false}>
          Contact the agency
          <Icon name="arrow-right" size={16} />
        </Link>
      </PageHero>

      <section className="bg-white py-14 md:py-20">
        <div className="shell grid gap-10 lg:grid-cols-[1fr_1fr] lg:gap-16">
          <div className="reveal">
            <Eyebrow>Confirm it is us</Eyebrow>
            <h2 className="h2 mt-4 text-navy-900">One agency, one domain, one address</h2>
            <p className="lead mt-4">
              Several unrelated companies use a similar name. These are the details that identify
              Digimark Technologies and nothing else.
            </p>

            <dl className="mt-8 divide-y divide-line rounded-2xl border border-line bg-cloud-50">
              {[
                ["Website", site.url.replace("https://", "")],
                ["Office", site.addressLine],
                ["Email", site.email],
                ["US phone", site.phoneUS],
                ["India phone", site.phoneIN],
                ["Legal name", site.legalName],
              ].map(([label, value]) => (
                <div key={label} className="grid gap-1 px-5 py-3.5 sm:grid-cols-[7rem_1fr]">
                  <dt className="text-[0.72rem] font-medium uppercase tracking-[0.1em] text-muted">
                    {label}
                  </dt>
                  <dd className="text-[0.9rem] font-medium break-words text-navy-900">{value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="reveal" data-delay="60">
            <Eyebrow>Name clarification</Eyebrow>
            <h2 className="h2 mt-4 text-navy-900">Not affiliated with other Digimark names</h2>
            <div className="prose-dg mt-4">
              <p>
                Digimark Technologies is an independent digital marketing agency. We are not
                affiliated, merged or partnered with companies that happen to share a similar name,
                including:
              </p>
              <ul>
                <li>Digimark Tech Solutions (India) — a separate web and marketing agency.</li>
                <li>DigiMark Technologies Ltd (Bangladesh) — a security and automation firm.</li>
                <li>Digimark (Italy) — a factory and warehouse software developer.</li>
                <li>Digimarc Corporation (US) — an unrelated digital watermarking company.</li>
              </ul>
              <p>
                If a proposal, invoice, job offer or message does not use{" "}
                <strong>digimarktechnologies.com</strong> or the contact details listed here, it did
                not come from us.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-cloud-100 py-14 md:py-20">
        <div className="shell">
          <div className="reveal max-w-2xl">
            <Eyebrow>What we do</Eyebrow>
            <h2 className="h2 mt-4 text-navy-900">The agency behind the name</h2>
            <p className="lead mt-4">
              Fifteen connected services, delivered by one senior team, with pricing published
              before you ever speak to us.
            </p>
          </div>

          <div className="mt-9 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {services.slice(0, 9).map((service, i) => (
              <Link
                key={service.slug}
                href={servicePath(service.slug)}
                className="reveal group flex items-start gap-3 rounded-2xl border border-line bg-white p-4 transition-all hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-[var(--shadow-soft)]"
                data-delay={i * 25}
               prefetch={false}>
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                  <Icon name={service.icon as never} size={15} />
                </span>
                <span>
                  <span className="block text-[0.88rem] font-semibold text-navy-900 group-hover:text-blue-600">
                    {service.navName}
                  </span>
                  <span className="mt-0.5 block text-[0.76rem] leading-relaxed text-muted">
                    {service.short}
                  </span>
                </span>
              </Link>
            ))}
          </div>

          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/services" className="link-arrow" prefetch={false}>
              All services
              <Icon name="arrow-right" size={14} />
            </Link>
            <Link href="/about-us" className="link-arrow sm:ml-4" prefetch={false}>
              How we work
              <Icon name="arrow-right" size={14} />
            </Link>
            <Link href="/contact" className="link-arrow sm:ml-4" prefetch={false}>
              Contact details
              <Icon name="arrow-right" size={14} />
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-white py-14 md:py-20">
        <div className="shell grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div className="reveal">
            <Eyebrow>Trust checks</Eyebrow>
            <h2 className="h2 mt-4 text-navy-900">Before you reply to a message</h2>
            <p className="lead mt-4">
              Brand impersonation is common. These checks take less than a minute.
            </p>
          </div>
          <div className="reveal space-y-3" data-delay="60">
            {[
              "The domain ends in digimarktechnologies.com — not a lookalike spelling.",
              "Email comes from info@digimarktechnologies.com.",
              "The postal address matches 30 N Gould St, Sheridan, WY 82801.",
              "Invoices and proposals are issued in writing with a scope and a price.",
            ].map((item) => (
              <div key={item} className="flex gap-3 rounded-2xl border border-line bg-cloud-50 p-4">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-50 text-blue-600">
                  <Icon name="check" size={13} />
                </span>
                <p className="text-[0.86rem] leading-relaxed text-[#111111]">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-cloud-50 py-14 md:py-20">
        <div className="shell grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
          <div>
            <Eyebrow>FAQ</Eyebrow>
            <h2 className="h2 mt-4 text-ink">Digimark Technologies, clearly</h2>
            <p className="lead mt-4">The questions buyers ask when several companies share a name.</p>
          </div>
          <div className="space-y-3">
            {sameNameFaqs.map((faq) => (
              <div key={faq.q} className="rounded-2xl border border-line bg-white p-5">
                <h3 className="text-[0.92rem] font-semibold text-navy-900">{faq.q}</h3>
                <p className="mt-2 text-[0.84rem] leading-relaxed text-muted">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Dealing with the right agency?"
        body="Send the brief through the contact form and a strategist will reply with a written next step, using the details on this page."
        primary={{ label: "Contact Digimark", href: "/contact" }}
        secondary={{ label: "See pricing", href: "/pricing" }}
      />

      <JsonLd
        data={webPageSchema({
          type: "AboutPage",
          name: "Digimark Technologies — official brand page",
          description:
            "Official company page for Digimark Technologies, a US digital marketing agency based in Sheridan, Wyoming.",
          path: "/digimark-technologies",
          mainEntity: { "@id": `${site.url}/#organization` },
        })}
      />
      {faqLd && <JsonLd data={faqLd} />}
    </>
  );
}
