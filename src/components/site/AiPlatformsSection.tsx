import { Eyebrow } from "@/components/site/Eyebrow";
import { Sparkles } from "@/components/site/Sparkles";
import Link from "next/link";
import { Icon } from "@/components/Icon";

const features = [
  { label: "AI Content Optimization", icon: "pen" as const },
  { label: "GEO & AEO Ready", icon: "globals" as const },
  { label: "Smart Keyword Prediction", icon: "search" as const },
  { label: "LLM Visibility Optimization", icon: "sparkles" as const },
];

const trackedPlatforms = [
  "ChatGPT",
  "Gemini",
  "Perplexity",
  "Claude",
  "DeepSeek",
  "Grok",
  "Microsoft Copilot",
];

const steps = [
  {
    no: "01",
    title: "Map the entity",
    body: "We establish the verifiable facts about your business — services, locations, credentials — that a model can safely rely on.",
  },
  {
    no: "02",
    title: "Structure the pages",
    body: "Schema, FAQ markup and definitional copy written so an answer engine can lift a sentence and still be correct.",
  },
  {
    no: "03",
    title: "Measure the answers",
    body: "We track the prompts that matter across seven platforms every month and report which ones now name you.",
  },
];

export function AiPlatformsSection() {
  return (
    <section className="relative overflow-hidden bg-cloud-100 py-16 md:py-24">
      <Sparkles variant="section" />
      <div className="hairline-grid-light absolute inset-0 opacity-60" aria-hidden="true" />
      <div className="shell relative grid gap-12 lg:grid-cols-[1fr_1.02fr] lg:items-center lg:gap-16">
        {/* left */}
        <div className="reveal">
          <Eyebrow>AI search visibility</Eyebrow>
          <h2 className="h2 mt-4 text-ink">
            Built to be the answer,
            <br />
            not just a <span className="text-blue-500">result</span>
          </h2>
          <p className="lead mt-4 max-w-xl">
            Buyers now shortlist inside ChatGPT, Gemini and Perplexity before they ever reach a
            results page. We make your brand legible, quotable and citable in those answers — using
            the same technical and editorial standards that win organic search.
          </p>

          <div className="mt-6 grid max-w-lg gap-2.5 sm:grid-cols-2">
            {features.map((f) => (
              <div
                key={f.label}
                className="flex items-center gap-2.5 rounded-xl border border-line bg-white px-3.5 py-2.5"
              >
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-50 text-blue-600">
                  <Icon name={f.icon} size={13} />
                </span>
                <span className="text-[0.78rem] font-medium text-[#111111]">{f.label}</span>
              </div>
            ))}
          </div>

          <div className="mt-8">
            <p className="label-mark font-mono text-[0.62rem] font-semibold tracking-[0.16em] text-blue-600 uppercase">
              How we get you cited
            </p>
            <ol className="mt-4 space-y-4">
              {steps.map((s) => (
                <li key={s.no} className="flex gap-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-navy-900 text-[0.62rem] font-semibold text-white">
                    {s.no}
                  </span>
                  <div>
                    <p className="text-[0.88rem] font-semibold text-ink">{s.title}</p>
                    <p className="mt-0.5 text-[0.82rem] leading-relaxed text-muted">{s.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <Link href="/geo-aeo-services" className="link-arrow mt-6">
            How GEO and AEO work
            <Icon name="arrow-right" size={14} />
          </Link>
        </div>

        {/* right: answer pipeline visual */}
        <div className="reveal relative" data-delay="80">
          <div className="relative overflow-hidden rounded-3xl border border-line bg-white p-3 shadow-[0_30px_70px_-45px_rgba(17, 17, 17,0.45)]">
            <div className="relative overflow-hidden rounded-2xl bg-navy-900 p-5 text-white sm:p-6">
              <div
                className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(226,71,6,0.32),transparent_68%)] blur-2xl"
                aria-hidden="true"
              />
              <div className="relative flex items-center justify-between gap-3">
                <div>
                  <p className="font-mono text-[0.54rem] uppercase tracking-[0.16em] text-[#DE6A43]">
                    Answer snapshot
                  </p>
                  <p className="mt-1 text-[0.95rem] font-semibold">How an AI answer gets built</p>
                </div>
                <span className="shrink-0 rounded-full border border-white/20 bg-white/[0.06] px-2.5 py-1 font-mono text-[0.5rem] uppercase tracking-[0.08em] text-[#DDE3EC]">
                  Illustrative
                </span>
              </div>

              {/* buyer prompt */}
              <div className="relative mt-5 flex items-start gap-2.5">
                <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#CF3B0F] text-white">
                  <Icon name="search" size={13} />
                </span>
                <div className="rounded-2xl rounded-tl-sm bg-white/[0.08] px-3.5 py-2.5 text-[0.76rem] leading-relaxed text-[#F3F5F8] ring-1 ring-white/10">
                  &ldquo;Which US agency can run technical SEO and AI search together?&rdquo;
                </div>
              </div>

              {/* retrieved signals */}
              <div className="relative mt-4 grid gap-2 sm:grid-cols-3">
                {[
                  { icon: "code" as const, title: "Your pages", note: "Clear services, pricing and schema" },
                  { icon: "link" as const, title: "Citations", note: "Editorial mentions and reviews" },
                  { icon: "building" as const, title: "Entity data", note: "Same name, address and phone" },
                ].map((s) => (
                  <div key={s.title} className="rounded-xl border border-white/10 bg-white/[0.05] p-3">
                    <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#CF3B0F]/20 text-[#DE6A43]">
                      <Icon name={s.icon} size={12} />
                    </span>
                    <p className="mt-2 text-[0.72rem] font-semibold text-white">{s.title}</p>
                    <p className="mt-0.5 text-[0.64rem] leading-snug text-[#DDE3EC]">{s.note}</p>
                  </div>
                ))}
              </div>

              {/* composed answer */}
              <div className="relative mt-4 rounded-xl bg-white p-4 text-[#111111] shadow-[0_18px_40px_-24px_rgba(0,0,0,0.6)]">
                <div className="flex items-center gap-2">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#CF3B0F] text-white">
                    <Icon name="sparkles" size={12} />
                  </span>
                  <p className="text-[0.68rem] font-semibold uppercase tracking-[0.1em] text-muted">
                    Answer
                  </p>
                </div>
                <p className="mt-2.5 text-[0.8rem] leading-relaxed text-[#111111]">
                  One senior team handling technical SEO, content and AI visibility —{" "}
                  <span className="rounded bg-[#FBEDE8] px-1 py-0.5 font-medium text-[#9C2B08]">
                    cited from yourdomain.com
                  </span>
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-1.5 border-t border-line pt-3 text-[0.62rem] text-muted">
                  <span className="rounded-full bg-cloud-100 px-2 py-0.5">Service page</span>
                  <span className="rounded-full bg-cloud-100 px-2 py-0.5">Pricing page</span>
                  <span className="rounded-full bg-cloud-100 px-2 py-0.5">Independent review</span>
                </div>
              </div>

              {/* tracked engines */}
              <div className="relative mt-4 border-t border-white/10 pt-3.5">
                <p className="font-mono text-[0.54rem] uppercase tracking-[0.14em] text-[#DDE3EC]">
                  Answer engines we track
                </p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {trackedPlatforms.map((name) => (
                    <span
                      key={name}
                      className="rounded-full border border-white/15 bg-white/[0.06] px-2.5 py-1 text-[0.66rem] font-medium text-[#F3F5F8]"
                    >
                      {name}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <p className="px-2 pb-1 pt-3 text-center text-[0.64rem] leading-relaxed text-muted">
              Illustrative example — not a client result. Prompt set, cadence and reporting scope
              are agreed at kickoff.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
