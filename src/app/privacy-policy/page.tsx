import { Eyebrow } from "@/components/site/Eyebrow";
import type { Metadata } from "next";
import { Icon } from "@/components/Icon";
import { JsonLd } from "@/components/site/JsonLd";
import { breadcrumbSchema, webPageSchema } from "@/lib/schema";
import { site } from "@/lib/site";
import { share } from "@/lib/metadata";

export const metadata: Metadata = {
  title: "Privacy policy & terms",
  description:
    "How Digimark Technologies collects, uses and protects personal data, and the terms that apply to use of this website.",
  alternates: { canonical: "/privacy-policy" },
  robots: { index: true, follow: true },
  ...share({
    title: "Privacy policy & terms",
    description: "How Digimark Technologies collects, uses and protects personal data, and the terms that apply to use of this website.",
    path: "/privacy-policy",
  }),
};

const sections = [
  {
    id: "who-we-are",
    title: "1. Who we are",
    body: [
      `${site.legalName} ("Digimark", "we", "us") is a search and growth agency registered in India, with a US office at ${site.addressLine}. You can reach us at ${site.email} or ${site.phoneIN}.`,
      "For any question about this policy or your personal data, contact us by email or through the contact form. We aim to respond to privacy requests within 30 days.",
    ],
  },
  {
    id: "what-we-collect",
    title: "2. What we collect",
    list: [
      "Information you give us: name, work email, company, phone number, budget range, project details and any files you upload through our enquiry forms.",
      "Technical data: IP address, browser and device type, pages viewed, referring URL and approximate location, collected through analytics.",
      "Marketing attribution: UTM parameters and, where applicable, advertising click identifiers, so we can understand which campaigns generated an enquiry.",
      "Client engagement data: material you share with us during a project, including analytics access, brand assets and business information.",
    ],
  },
  {
    id: "how-we-use",
    title: "3. How we use your data",
    list: [
      "To respond to enquiries and prepare proposals.",
      "To deliver services under a contract and communicate about the work.",
      "To improve the website and understand which content is useful.",
      "To measure marketing performance in aggregate.",
      "To meet legal, tax and accounting obligations.",
    ],
  },
  {
    id: "lawful-basis",
    title: "4. Lawful basis",
    body: [
      "Where GDPR or UK GDPR applies, we rely on: legitimate interests for responding to business enquiries and improving our website; consent for marketing emails and non-essential cookies; and contract performance where we are delivering paid work.",
      "You can withdraw consent at any time. Withdrawal does not affect processing that already took place.",
    ],
  },
  {
    id: "cookies",
    title: "5. Cookies and analytics",
    body: [
      "This site uses essential cookies to function. With your consent, we may also use analytics cookies to understand aggregate traffic patterns and improve content.",
      "We do not sell personal data, and we do not use cookies to build advertising profiles of individuals. You can block or delete cookies in your browser settings; essential functionality may be affected.",
    ],
  },
  {
    id: "sharing",
    title: "6. Sharing and processors",
    body: [
      "We share data only with service providers that help us operate: hosting, email delivery, CRM, analytics and accounting. These providers act on our instructions and are bound by confidentiality and data-protection terms.",
      "We may disclose information where required by law, or to protect our legal rights. We never sell personal data.",
    ],
  },
  {
    id: "retention",
    title: "7. Retention",
    body: [
      "Enquiry data is kept for up to 24 months from the last contact, unless you ask us to delete it sooner. Client and financial records are kept for the period required by applicable tax and company law.",
    ],
  },
  {
    id: "rights",
    title: "8. Your rights",
    body: [
      "Depending on where you live, you may have the right to access, correct, delete, restrict or port your personal data, to object to processing, and to withdraw consent.",
      "To exercise any of these, contact us through the form with the subject line “Data request”. We may need to verify your identity before acting. You also have the right to complain to your local data-protection authority.",
    ],
  },
  {
    id: "transfers",
    title: "9. International transfers",
    body: [
      "We operate from India and work with clients and providers in other countries, including the United States and the United Kingdom. Where data is transferred internationally, we use appropriate safeguards such as standard contractual clauses with our processors.",
    ],
  },
  {
    id: "security",
    title: "10. Security",
    body: [
      "We use access controls, encryption in transit, least-privilege permissions and regular reviews of our tooling. No system is completely secure, but we take incidents seriously and will notify affected parties where legally required.",
    ],
  },
  {
    id: "terms",
    title: "11. Terms of use",
    body: [
      "This website is provided for information. Content, design, code and brand assets are owned by Digimark or used with permission, and may not be reproduced commercially without written consent.",
      "Case study metrics are reported by clients or taken from their analytics and are specific to those engagements. They are not a guarantee of results. Nothing on this site constitutes professional advice for your specific situation.",
      "Links to third-party sites are provided for convenience; we are not responsible for their content or privacy practices.",
    ],
  },
  {
    id: "changes",
    title: "12. Changes to this policy",
    body: [
      "We may update this policy as our services or the law change. The effective date below always reflects the current version. Material changes will be flagged on this page.",
    ],
  },
];

export default function PrivacyPolicyPage() {
  const pageLd = webPageSchema({
    type: "WebPage",
    name: "Privacy policy & terms",
    description:
      "How Digimark Technologies collects, uses and protects personal data, and the terms that apply to use of this website.",
    path: "/privacy-policy",
  });
  const crumbLd = breadcrumbSchema([{ name: "Privacy policy", path: "/privacy-policy" }]);

  return (
    <>
      <section className="relative overflow-hidden border-b border-line bg-cloud-100">
        <div className="hairline-grid-light absolute inset-0" aria-hidden="true" />
        <div className="shell relative py-12 md:py-16">
          <Eyebrow>Legal</Eyebrow>
          <h1 className="display-sm mt-4 max-w-2xl text-navy-900">Privacy policy &amp; terms</h1>
          <p className="mt-4 text-[0.82rem] text-muted">
            Effective 1 November 2026 · Last reviewed 1 November 2026
          </p>
        </div>
      </section>

      <section className="shell grid gap-10 py-12 md:py-16 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-16">
        <aside className="lg:sticky lg:top-28 lg:self-start">
          <p className="font-mono text-[0.6rem] tracking-[0.14em] text-muted uppercase">On this page</p>
          <ul className="mt-3 space-y-1.5">
            {sections.map((s) => (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  className="text-[0.8rem] leading-snug text-muted transition-colors hover:text-blue-600"
                >
                  {s.title.replace(/^\d+\.\s/, "")}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-6 rounded-lg border border-line bg-white p-4">
            <p className="text-[0.78rem] leading-relaxed text-muted">
              Need a DPA or security questionnaire? Email{" "}
              <a className="text-blue-600 underline" href="/contact/">
                the contact form
              </a>
              .
            </p>
          </div>
        </aside>

        <div className="prose-dg max-w-[720px]">
          {sections.map((s) => (
            <section key={s.id} id={s.id} className="scroll-mt-28">
              <h2>{s.title}</h2>
              {s.body?.map((p) => <p key={p}>{p}</p>)}
              {s.list && (
                <ul>
                  {s.list.map((li) => (
                    <li key={li}>{li}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}

          <div className="mt-10 flex items-start gap-3 rounded-lg border border-line bg-cloud-50 p-5">
            <Icon name="shield" size={18} className="mt-0.5 shrink-0 text-blue-600" />
            <p className="text-[0.82rem] leading-relaxed text-muted">
              This policy is a starting point drafted for a real agency site. Before launch, have it
              reviewed by a qualified lawyer in your jurisdiction — especially the retention periods,
              lawful bases and international transfer clauses.
            </p>
          </div>
        </div>
      </section>
      <JsonLd data={pageLd} />
      <JsonLd data={crumbLd} />
    </>
  );
}
