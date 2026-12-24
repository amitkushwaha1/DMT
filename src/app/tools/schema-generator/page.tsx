import { Eyebrow } from "@/components/site/Eyebrow";
import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/site/PageHero";
import { SchemaGenerator } from "@/components/site/SchemaGenerator";
import { Accordion } from "@/components/site/Accordion";
import { CtaBand } from "@/components/site/CtaBand";
import { Icon } from "@/components/Icon";
import { faqPageSchema } from "@/lib/schema";
import { JsonLd } from "@/components/site/JsonLd";
import { site } from "@/lib/site";
import { share } from "@/lib/metadata";

export const metadata: Metadata = {
  title: "Free schema generator",
  description:
    "Generate valid Organization, LocalBusiness or Service JSON-LD in seconds. Copy it or download the file — no email required.",
  alternates: { canonical: "/tools/schema-generator" },
  ...share({
    title: "Free schema generator",
    description: "Generate valid Organization, LocalBusiness or Service JSON-LD in seconds. Copy it or download the file — no email required.",
    path: "/tools/schema-generator",
  }),
};

const faqs = [
  {
    q: "Which schema type should I choose?",
    a: "LocalBusiness for anything with a physical location customers visit (clinic, showroom, studio). Organization for brands and B2B companies without a storefront. Service for a specific offering you want to describe on its own page.",
  },
  {
    q: "Where does the code go?",
    a: "Inside the <head> of the relevant page, in a script tag with type=\"application/ld+json\". Most CMS platforms have a header-code field; in Next.js you can render it with dangerouslySetInnerHTML.",
  },
  {
    q: "Will this get me rich results?",
    a: "Not on its own. Organization schema helps search engines and AI models confirm identity and facts; rich results require eligible types like FAQ, Product, Recipe or Review, plus visible content that matches the markup.",
  },
  {
    q: "Can I combine several types?",
    a: "Yes. Use @graph to declare multiple entities on one page, and keep the facts consistent with your content. Contradictory markup is worse than none.",
  },
];

export default function SchemaGeneratorPage() {
  const faqLd = faqPageSchema(faqs);
  const appLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Schema generator",
    url: `${site.url}/tools/schema-generator`,
    description:
      "Build Organization, LocalBusiness and Service structured data, then copy the JSON-LD into any CMS.",
    applicationCategory: "SEO tool",
    operatingSystem: "Web",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    publisher: { "@id": `${site.url}/#organization` },
  };

  return (
    <>
      <PageHero
        eyebrow="Free tool"
        title={
          <>
            A free schema generator for JSON-LD you can{" "}
            <span className="italic text-blue-600">trust.</span>
          </>
        }
        lead="Machine-readable facts are how search engines and AI models confirm who you are. Fill in four fields and take the JSON-LD with you — no email, no account, no tracking."
        crumbs={[{ label: "Tools" }, { label: "Schema generator" }]}
        meta="Organization · LocalBusiness · Service"
      />

      <section className="shell py-14 md:py-18">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 font-mono text-[0.56rem] tracking-[0.12em] text-muted uppercase">
            <Icon name="check" size={13} className="text-gold-600" />
            Valid JSON-LD · Schema.org vocabulary
          </div>
          <p className="font-mono text-[0.56rem] tracking-[0.12em] text-muted uppercase">
            Generated in your browser
          </p>
        </div>

        <SchemaGenerator />
      </section>

      <section className="border-y border-line bg-cloud-100 py-16 md:py-20">
        <div className="shell grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <Eyebrow>Why it matters</Eyebrow>
            <h2 className="h2 mt-4 text-navy-900">Structured data, written for search engines</h2>
            <p className="lead mt-4">
              Schema does not rank a page by itself. It stops engines and assistants guessing — and
              guessing is where brands get described incorrectly.
            </p>
          </div>
          <div className="divide-y divide-line border-y border-line">
            {[
              ["Entity confirmation", "Name, URL, address and phone stated once, in a format models parse reliably."],
              ["Consistent facts", "The same details across your site, profiles and citations reduce hallucinated descriptions."],
              ["Eligibility, not magic", "FAQ, Product and Review markup can produce rich results when the visible content supports them."],
              ["Low effort, compounding", "Set it once, keep it in sync with your details, revisit after any rebrand or move."],
            ].map(([t, b], i) => (
              <div key={t} className="flex gap-5 py-5">
                <span className="font-mono text-[0.58rem] text-gold-600">0{i + 1}</span>
                <div>
                  <p className="text-[0.94rem] font-medium text-navy-900">{t}</p>
                  <p className="mt-1 text-[0.84rem] leading-relaxed text-muted">{b}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="shell py-16 md:py-20">
        <div className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
          <div>
            <Eyebrow>FAQ</Eyebrow>
            <h2 className="h2 mt-4 text-navy-900">Before you paste it</h2>
            <p className="lead mt-4">
              Want us to audit your whole structured-data layer?{" "}
              <Link href="/contact" className="text-navy-900 underline decoration-gold-500 underline-offset-4" prefetch={false}>
                Ask for the technical sprint
              </Link>
              .
            </p>
          </div>
          <Accordion items={faqs} defaultOpen={0} />
        </div>
      </section>

      <CtaBand
        title="Schema is the easy part. The hard part is being worth citing"
        body="We audit your structured data, entity consistency and AI visibility together, then fix what is actually missing."
        primary={{ label: "Request a free review", href: "/contact" }}
        secondary={{ label: "AI visibility audit", href: "/ai-audit" }}
      />
      <JsonLd data={appLd} />
      {faqLd && <JsonLd data={faqLd} />}
    </>
  );
}
