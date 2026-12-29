import { Eyebrow } from "@/components/site/Eyebrow";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductView } from "@/components/site/ProductView";
import { Icon } from "@/components/Icon";
import { productBySlug } from "@/lib/products";
import { share } from "@/lib/metadata";

export const metadata: Metadata = {
  title: "GEO & AEO Services",
  description:
    "GEO & AEO services from Digimark Technologies: improve AI visibility in ChatGPT, Gemini, Perplexity and Google AI with entity work and answer-ready content.",
  alternates: { canonical: "/geo-aeo-services" },
  ...share({
    title: "GEO & AEO Services",
    description:
      "GEO & AEO services from Digimark Technologies: improve AI visibility in ChatGPT, Gemini, Perplexity and Google AI with entity work and answer-ready content.",
    path: "/geo-aeo-services",
  }),
};

const metrics = [
  {
    name: "Mention rate",
    body: "The share of sampled answers that name the brand at all — the first number that has to move.",
  },
  {
    name: "Citation share",
    body: "How often an answer links to a page you own, rather than a directory, forum or competitor.",
  },
  {
    name: "Answer position",
    body: "Whether you appear in the first sentence, the shortlist, or not at all. Position still shapes trust.",
  },
  {
    name: "Accuracy",
    body: "Whether the model describes your offer, pricing and coverage correctly. A wrong citation is worse than none.",
  },
  {
    name: "Referral sessions",
    body: "Traffic from AI surfaces in analytics, matched to enquiries and pipeline — not just impressions.",
  },
];

export default function GeoAeoPage() {
  const product = productBySlug["geo-aeo-services"];
  if (!product) notFound();
  return (
    <ProductView product={product}>
      <section className="border-t border-line bg-cloud-100 py-14 md:py-20">
        <div className="shell">
          <div className="reveal max-w-2xl">
            <Eyebrow>Measurement</Eyebrow>
            <h2 className="h2 mt-4 text-navy-900">How we measure AI visibility</h2>
            <p className="lead mt-3">
              You cannot manage what you never sample. Every programme runs the same prompt set
              across the major assistants, monthly, and records exactly what came back.
            </p>
            <p className="mt-4 text-[0.88rem] text-muted">
              Need a one-off baseline first?{" "}
              <Link href="/ai-audit" className="text-blue-600 underline" prefetch={false}>
                See what our AI visibility audit covers
              </Link>
              .
            </p>
          </div>

          <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {metrics.map((m, i) => (
              <div
                key={m.name}
                className="reveal rounded-2xl border border-line bg-white p-5"
                data-delay={i * 40}
              >
                <span className="font-mono text-[0.6rem] tracking-[0.12em] text-blue-600 uppercase">
                  0{i + 1}
                </span>
                <h3 className="mt-2 text-[0.95rem] font-semibold text-navy-900">{m.name}</h3>
                <p className="mt-1.5 text-[0.83rem] leading-relaxed text-muted">{m.body}</p>
              </div>
            ))}

            <div className="reveal rounded-2xl border border-blue-200 bg-blue-50/60 p-5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white text-blue-600 shadow-[var(--shadow-soft)]">
                <Icon name="shield" size={15} />
              </span>
              <h3 className="mt-3 text-[0.95rem] font-semibold text-navy-900">
                Reported as a sample
              </h3>
              <p className="mt-1.5 text-[0.83rem] leading-relaxed text-muted">
                Models are non-deterministic. We report the sample size, the date and the variance —
                never a single screenshot presented as a trend.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-14 md:py-18">
        <div className="shell grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div className="reveal">
            <Eyebrow>Limits</Eyebrow>
            <h2 className="h2 mt-4 text-navy-900">What we will not promise</h2>
          </div>
          <div className="reveal prose-dg max-w-none" data-delay="60">
            <p>
              Answer engines are probabilistic systems owned by other companies. Anyone selling a
              guaranteed ChatGPT mention is selling something they cannot control. What we can do is
              improve the inputs — accurate facts, retrievable pages, consistent entities and
              corroboration elsewhere — and measure the result honestly.
            </p>
            <p>
              We also will not run the tricks that appear in every “AI SEO” thread: invisible text
              aimed at crawlers, fake review clusters, or doorway pages built for a single prompt.
              They work briefly, then they damage the entity you spent months cleaning up.
            </p>
            <p>
              If a competitor is already cited for the prompts that matter to you, the honest answer
              is that catching up takes a quarter, not a week. We will show you the gap and the order
              we would close it in before you commit to anything.
            </p>
          </div>
        </div>
      </section>
    </ProductView>
  );
}
