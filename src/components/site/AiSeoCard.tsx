import Image from "next/image";
import { Icon, type IconName } from "@/components/Icon";
import { platformLogos } from "@/lib/platform-logos";

const platforms = [
  platformLogos.chatgpt,
  platformLogos.gemini,
  platformLogos.perplexity,
  platformLogos.claude,
];

const steps: { no: string; title: string; note: string; icon: IconName }[] = [
  { no: "01", title: "Map prompts", note: "Buyer questions", icon: "search" },
  { no: "02", title: "Answer pages", note: "Schema + FAQs", icon: "pen" },
  { no: "03", title: "Earn citations", note: "Sources + PR", icon: "link" },
  { no: "04", title: "Measure pipeline", note: "CRM impact", icon: "chart" },
];

export function AiSeoCard() {
  return (
    <div className="relative mx-auto w-full max-w-[520px] overflow-hidden rounded-3xl border border-line bg-white p-4 shadow-[var(--shadow-soft)] sm:p-5">
      <div
        className="pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full bg-cloud-100 blur-3xl"
        aria-hidden="true"
      />

      {/* header */}
      <div className="relative flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-gold-500 text-white shadow-[0_8px_18px_-10px_rgba(30, 77, 183,0.9)]">
            <Icon name="sparkles" size={14} />
          </span>
          <div>
            <p className="text-[0.84rem] font-semibold text-navy-900">AI SEO visibility</p>
            <p className="flex items-center gap-1 text-[0.54rem] text-muted">
              <span className="h-1.5 w-1.5 rounded-full bg-blue-500" />
              Live model
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          {platforms.map((logo, i) => (
            <span
              key={i}
              className="flex h-7 w-7 items-center justify-center rounded-full bg-white ring-1 ring-line shadow-[0_4px_10px_-6px_rgba(10, 37, 64,0.5)]"
            >
              <Image
                src={logo}
                alt=""
                width={14}
                height={14}
                unoptimized
                className="h-3.5 w-3.5 object-contain"
              />
            </span>
          ))}
        </div>
      </div>

      {/* chart */}
      <div className="relative mt-4 rounded-2xl border border-line bg-white p-3">
        <div className="flex items-center justify-between gap-2">
          <p className="text-[0.55rem] font-medium uppercase tracking-[0.12em] text-muted">
            Visibility trend
          </p>
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1 text-[0.52rem] text-muted">
              <span className="h-1.5 w-1.5 rounded-full bg-blue-500" />
              Organic
            </span>
            <span className="flex items-center gap-1 text-[0.52rem] text-muted">
              <span className="h-1.5 w-1.5 rounded-full bg-gold-500" />
              AI citations
              <Icon name="arrow-up" size={8} className="text-gold-600" />
            </span>
          </div>
        </div>

        <svg viewBox="0 0 320 110" className="mt-2 h-[118px] w-full" aria-hidden="true">
          <defs>
            <linearGradient id="areaFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#1E4DB7" stopOpacity="0.22" />
              <stop offset="1" stopColor="#1E4DB7" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="lineBlue" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#1E4DB7" />
              <stop offset="1" stopColor="#0A2540" />
            </linearGradient>
            <linearGradient id="lineViolet" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#F5F7FA" />
              <stop offset="1" stopColor="#0A2540" />
            </linearGradient>
          </defs>

          <g stroke="#FFFFFF" strokeWidth="1">
            <line x1="0" y1="24" x2="320" y2="24" />
            <line x1="0" y1="56" x2="320" y2="56" />
            <line x1="0" y1="88" x2="320" y2="88" />
          </g>

          <path
            d="M0 88 C 40 84, 70 76, 100 74 S 160 64, 200 56 S 260 34, 320 18 L320 110 L0 110 Z"
            fill="url(#areaFill)"
          />
          <path
            d="M0 88 C 40 84, 70 76, 100 74 S 160 64, 200 56 S 260 34, 320 18"
            fill="none"
            stroke="url(#lineBlue)"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <path
            d="M0 96 C 40 92, 70 86, 100 82 S 160 70, 200 62 S 260 40, 320 10"
            fill="none"
            stroke="url(#lineViolet)"
            strokeWidth="2.5"
            strokeDasharray="5 4"
            strokeLinecap="round"
          />

          <circle cx="320" cy="18" r="3.2" fill="#0A2540" />
          <circle cx="320" cy="10" r="7" fill="#0A2540" opacity="0.2" />
          <circle cx="320" cy="10" r="3.2" fill="#0A2540" />
        </svg>

        <div className="mt-1 flex justify-between px-0.5 font-mono text-[0.46rem] text-muted/70">
          {["Jan", "Feb", "Mar", "Apr", "May", "Jun"].map((m) => (
            <span key={m}>{m}</span>
          ))}
        </div>
      </div>

      {/* workflow */}
      <div className="mt-3 grid grid-cols-2 gap-2">
        {steps.map((s) => (
          <div key={s.no} className="rounded-xl border border-line bg-white p-2.5">
            <div className="flex items-center justify-between">
              <span className="flex h-5 w-5 items-center justify-center rounded-md bg-blue-50 text-blue-600">
                <Icon name={s.icon} size={10} />
              </span>
              <span className="font-mono text-[0.42rem] text-muted/70">{s.no}</span>
            </div>
            <p className="mt-1.5 text-[0.63rem] font-semibold text-navy-900">{s.title}</p>
            <p className="text-[0.52rem] text-muted">{s.note}</p>
          </div>
        ))}
      </div>

      {/* what you get */}
      <div className="mt-2.5 flex flex-wrap items-center gap-1.5 rounded-xl border border-line bg-cloud-50 px-2.5 py-2">
        <span className="text-[0.48rem] font-semibold uppercase tracking-[0.1em] text-muted">
          What you get
        </span>
        {["AI visibility", "Citations", "Pipeline"].map((x) => (
          <span
            key={x}
            className="rounded-full bg-white px-1.5 py-0.5 text-[0.54rem] font-medium text-navy-900 ring-1 ring-line"
          >
            {x}
          </span>
        ))}
      </div>
    </div>
  );
}
