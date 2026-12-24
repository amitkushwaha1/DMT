import { Eyebrow } from "@/components/site/Eyebrow";
import { Sparkles } from "@/components/site/Sparkles";
import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/Icon";
import { platformLogos } from "@/lib/platform-logos";

const features = [
  { label: "AI Content Optimization", icon: "pen" as const },
  { label: "GEO & AEO Ready", icon: "globals" as const },
  { label: "Smart Keyword Prediction", icon: "search" as const },
  { label: "LLM Visibility Optimization", icon: "sparkles" as const },
];

const platforms = [
  { name: "ChatGPT", logo: platformLogos.chatgpt, note: "Brand mentions, cited sources and shortlist position" },
  { name: "Gemini", logo: platformLogos.gemini, note: "Presence in AI Overviews and Gemini answers" },
  { name: "Perplexity", logo: platformLogos.perplexity, note: "Citations and source prominence" },
  { name: "Claude", logo: platformLogos.claude, note: "Mentions in research-style answers" },
  { name: "DeepSeek", logo: platformLogos.deepseek, note: "Visibility across DeepSeek responses" },
  { name: "Grok", logo: platformLogos.grok, note: "Mentions in Grok's live answers" },
  { name: "Microsoft Copilot", logo: platformLogos.copilot, note: "Presence in Copilot search results" },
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

          <Link href="/geo-aeo-services" className="link-arrow mt-6" prefetch={false}>
            How GEO and AEO work
            <Icon name="arrow-right" size={14} />
          </Link>
        </div>

        {/* right: platform visibility card */}
        <div className="reveal relative" data-delay="80">
          <div className="relative overflow-hidden rounded-3xl border border-line bg-white p-3 shadow-[0_30px_70px_-45px_rgba(17, 17, 17,0.45)]">
            <div
              className="pointer-events-none absolute -right-12 -top-12 h-56 w-56 rounded-full bg-[radial-gradient(circle,rgba(207, 59, 15,0.14),transparent_70%)] blur-2xl"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -bottom-14 -left-10 h-44 w-44 rounded-full bg-[radial-gradient(circle,rgba(207, 59, 15,0.12),transparent_70%)] blur-2xl"
              aria-hidden="true"
            />

            <div className="relative overflow-hidden rounded-2xl bg-[linear-gradient(180deg,#FFFFFF_0%,#F8FAFC_100%)] p-4 ring-1 ring-line sm:p-5">
              <span
                className="absolute inset-x-0 top-0 h-[3px] bg-[linear-gradient(90deg,#E24706_0%,#B8340C_55%,transparent_100%)]"
                aria-hidden="true"
              />
              <div className="flex flex-col gap-2.5 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <p className="font-mono text-[0.54rem] uppercase tracking-[0.16em] text-[#B8340C]">
                    AI answer visibility
                  </p>
                  <h3 className="mt-1.5 text-[1rem] font-semibold text-navy-900">
                    AI platforms we optimise for
                  </h3>
                  <p className="mt-1.5 max-w-[20rem] text-[0.76rem] leading-relaxed text-muted">
                    We monitor how your brand appears in the answer engines buyers actually use —
                    share of voice, cited sources and prompt-level mentions, reviewed every month.
                  </p>
                </div>
                <span className="shrink-0 self-start rounded-full bg-[#111111] px-2.5 py-1 font-mono text-[0.5rem] uppercase tracking-[0.08em] text-white">
                  7 engines tracked
                </span>
              </div>

              <ul className="mt-4 divide-y divide-line">
                {platforms.map((p, i) => (
                  <li key={p.name} className="group flex items-center gap-3 py-2.5">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line bg-white shadow-[0_6px_14px_-10px_rgba(17,17,17,0.55)] transition-colors group-hover:border-[#E3B7A7]">
                      <Image
                        src={p.logo}
                        alt=""
                        width={20}
                        height={20}
                        unoptimized
                        className="h-[18px] w-[18px] object-contain mix-blend-multiply"
                      />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-[0.78rem] font-semibold leading-tight text-navy-900">
                        {p.name}
                      </p>
                      <p className="mt-0.5 text-[0.66rem] leading-snug text-muted">{p.note}</p>
                    </div>
                    <span className="font-mono text-[0.58rem] text-muted" aria-hidden="true">
                      0{i + 1}
                    </span>
                  </li>
                ))}
              </ul>

              <p className="mt-3 border-t border-line pt-3 text-[0.64rem] text-muted">
                Prompt set, cadence and reporting scope are agreed at kickoff.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
