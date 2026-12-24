import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/site/PageHero";
import { Icon } from "@/components/Icon";
import { site } from "@/lib/site";
import { share } from "@/lib/metadata";

export const metadata: Metadata = {
  title: "Terms of service",
  description:
    "The terms that apply to use of the Digimark Technologies website and to engagements with our agency.",
  alternates: { canonical: "/terms-of-service" },
  ...share({
    title: "Terms of service",
    description: "The terms that apply to use of the Digimark Technologies website and to engagements with our agency.",
    path: "/terms-of-service",
  }),
};

const sections = [
  {
    id: "scope",
    title: "1. Scope",
    body: [
      "These terms apply to use of this website and to any services provided by Digimark Technologies unless a signed statement of work says otherwise. If a signed agreement conflicts with these terms, the signed agreement wins.",
      "By using the site or engaging us, you confirm that you have authority to accept these terms on behalf of your organisation.",
    ],
  },
  {
    id: "services",
    title: "2. Services",
    body: [
      "Deliverables, timelines and fees are defined in a written proposal or statement of work. Anything not listed is out of scope and quoted separately before work begins.",
      "We may use subcontractors for specialist work, but remain accountable for quality and confidentiality.",
    ],
  },
  {
    id: "fees",
    title: "3. Fees and payment",
    body: [
      "Retainers are invoiced monthly in advance. Project work is typically invoiced 50% on signature and 50% on delivery, unless agreed otherwise. Invoices are payable within 14 days.",
      "Media spend and third-party licences are passed through at cost and remain the client's responsibility. Late payment may pause delivery after written notice.",
    ],
  },
  {
    id: "client",
    title: "4. Client responsibilities",
    body: [
      "You agree to provide timely access to websites, analytics, ad accounts and approvers, and to ensure that materials you supply do not infringe third-party rights.",
      "Delays in access or approval may affect timelines. We will flag the impact in writing rather than silently absorbing it.",
    ],
  },
  {
    id: "ip",
    title: "5. Intellectual property",
    body: [
      "On full payment, you own the deliverables created specifically for you, including content, designs and code. We retain ownership of our pre-existing frameworks, tooling and internal systems.",
      "Unless you ask otherwise in writing, we may reference the engagement in anonymised case studies without disclosing confidential information.",
    ],
  },
  {
    id: "confidentiality",
    title: "6. Confidentiality",
    body: [
      "Each party will protect the other's confidential information and use it only for the engagement. This obligation survives the end of the contract.",
      "We will not contact your clients or customers for marketing purposes, and white-label partners are covered by non-solicitation terms in their agreements.",
    ],
  },
  {
    id: "results",
    title: "7. Results and warranties",
    body: [
      "Search and AI visibility outcomes depend on factors outside our control, including platform algorithm changes, competition and site changes made by others. We do not guarantee specific rankings, traffic or revenue unless a signed agreement explicitly says so.",
      "We warrant that services will be delivered with reasonable skill and care by suitably experienced personnel.",
    ],
  },
  {
    id: "liability",
    title: "8. Liability",
    body: [
      "To the extent permitted by law, neither party is liable for indirect or consequential loss. Our total liability for any claim is limited to the fees paid in the three months preceding the claim.",
    ],
  },
  {
    id: "termination",
    title: "9. Term and termination",
    body: [
      "Retainers run on a 90-day initial term, then month to month with 30 days' written notice. Project engagements end on delivery unless extended.",
      "Either party may terminate immediately for material breach that remains uncured 14 days after written notice.",
    ],
  },
  {
    id: "law",
    title: "10. Governing law",
    body: [
      "These terms are governed by the laws of India, with courts in Uttar Pradesh having exclusive jurisdiction, unless a signed agreement specifies otherwise.",
      "Questions about these terms can be sent through the contact form.",
    ],
  },
];

export default function TermsPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Terms of service"
        lead="The rules that apply to this website and to engagements with our agency, written to be read rather than skimmed past."
        crumbs={[{ label: "Terms" }]}
        meta={`Effective 1 November 2026 · ${site.legalName}`}
      />

      <section className="shell grid gap-10 py-12 md:py-16 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-16">
        <aside className="lg:sticky lg:top-28 lg:self-start">
          <p className="text-[0.68rem] font-semibold uppercase tracking-wide text-muted">Contents</p>
          <ul className="mt-3 space-y-1.5">
            {sections.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className="text-[0.84rem] text-muted hover:text-blue-600">
                  {s.title.replace(/^\d+\.\s/, "")}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-6 rounded-2xl border border-line bg-cloud-50 p-4">
            <p className="text-[0.8rem] leading-relaxed text-muted">
              Looking for privacy instead?{" "}
              <Link href="/privacy-policy" className="text-blue-600 underline" prefetch={false}>
                Privacy policy
              </Link>
            </p>
          </div>
        </aside>

        <div className="prose-dg max-w-[720px]">
          {sections.map((s) => (
            <section key={s.id} id={s.id} className="scroll-mt-28">
              <h2>{s.title}</h2>
              {s.body.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </section>
          ))}
          <div className="mt-10 flex items-start gap-3 rounded-2xl border border-line bg-cloud-50 p-5">
            <Icon name="shield" size={18} className="mt-0.5 shrink-0 text-blue-600" />
            <p className="text-[0.82rem] leading-relaxed text-muted">
              These terms are a starting point for a real agency engagement. Have them reviewed by a
              qualified lawyer in your jurisdiction before publishing.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
