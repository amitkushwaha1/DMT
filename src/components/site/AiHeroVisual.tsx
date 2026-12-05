import Image from "next/image";
import { Icon, type IconName } from "@/components/Icon";

type Kind = "search" | "demand" | "build" | "ai" | "white-label" | "pricing";

export type HeroKind = Kind;

const palettes = [
  { a: "#6d46e8", b: "#e0577a", c: "#F5A623" },
  { a: "#5a34c9", b: "#a78bfa", c: "#F5A623" },
  { a: "#e0577a", b: "#6d46e8", c: "#F2B45C" },
  { a: "#7c5cf5", b: "#F5A623", c: "#e0577a" },
];

const platforms = ["/logos/chatgpt.svg", "/logos/gemini.svg", "/logos/perplexity.svg", "/logos/claude.svg"];

const copy: Record<
  Kind,
  {
    aLabel: string;
    aBadge: string;
    bLabel: string;
    bRows: { icon: IconName; text: string }[];
    bFoot: string;
    bigLabel: string;
    chips: string[];
  }
> = {
  search: {
    aLabel: "Organic",
    aBadge: "#1",
    bLabel: "Map pack",
    bRows: [
      { icon: "pin", text: "Top 3 nearby" },
      { icon: "pin", text: "City pages" },
      { icon: "star", text: "Review signals" },
    ],
    bFoot: "Local + national",
    bigLabel: "AI answer",
    chips: ["Rankings", "Citations", "Pipeline"],
  },
  demand: {
    aLabel: "Campaign",
    aBadge: "4.8x",
    bLabel: "Audience",
    bRows: [
      { icon: "users", text: "Qualified reach" },
      { icon: "target", text: "Intent audiences" },
      { icon: "chart", text: "Pipeline value" },
    ],
    bFoot: "Paid + retargeting",
    bigLabel: "Pipeline",
    chips: ["Spend", "ROAS", "Booked calls"],
  },
  build: {
    aLabel: "Performance",
    aBadge: "98",
    bLabel: "Core Web Vitals",
    bRows: [
      { icon: "bolt", text: "LCP 1.2s" },
      { icon: "check", text: "Accessibility" },
      { icon: "code", text: "Clean markup" },
    ],
    bFoot: "Search-ready build",
    bigLabel: "Launch",
    chips: ["Speed", "Schema", "Conversion"],
  },
  ai: {
    aLabel: "Prompt",
    aBadge: "Live",
    bLabel: "Engines",
    bRows: [
      { icon: "sparkles", text: "ChatGPT" },
      { icon: "sparkles", text: "Gemini" },
      { icon: "sparkles", text: "Perplexity" },
    ],
    bFoot: "Answer tracking",
    bigLabel: "AI answer",
    chips: ["Mentions", "Citations", "Accuracy"],
  },
  "white-label": {
    aLabel: "Client report",
    aBadge: "Your logo",
    bLabel: "Delivery pod",
    bRows: [
      { icon: "users", text: "Named strategist" },
      { icon: "pen", text: "Editor" },
      { icon: "code", text: "Engineer" },
    ],
    bFoot: "Client-ready output",
    bigLabel: "White label",
    chips: ["Your brand", "Our team", "Fixed fee"],
  },
  pricing: {
    aLabel: "Plan",
    aBadge: "Fixed",
    bLabel: "Included",
    bRows: [
      { icon: "check", text: "Named strategist" },
      { icon: "check", text: "Live dashboard" },
      { icon: "check", text: "Monthly review" },
    ],
    bFoot: "No % of ad spend",
    bigLabel: "Retainer",
    chips: ["Scope", "Cadence", "Reporting"],
  },
};

function hash(input: string) {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

/**
 * Floating hero scene in the same visual language as the location pages:
 * layered product cards, platform logos and a live-looking answer panel.
 * Copy, colour, chart and card arrangement change per page.
 */
export function AiHeroVisual({
  seed,
  icon,
  label,
  kind = "search",
  className = "",
}: {
  seed: string;
  icon: IconName;
  label?: string;
  kind?: Kind;
  className?: string;
}) {
  const h = hash(seed);
  const palette = palettes[h % palettes.length];
  const c = copy[kind];
  const chart = (h >> 4) % 3;
  const tilt = ((h >> 7) % 7) - 3;
  const layouts = [
    { a: "left-[0%] top-[0%] w-[52%]", aRot: -6, b: "right-[0%] top-[10%] w-[47%]", bRot: 4 },
    { a: "right-[0%] top-[0%] w-[52%]", aRot: 5, b: "left-[0%] top-[12%] w-[46%]", bRot: -4 },
    { a: "left-[0%] top-[8%] w-[48%]", aRot: -4, b: "right-[0%] top-[0%] w-[52%]", bRot: 6 },
    { a: "right-[0%] top-[6%] w-[48%]", aRot: 4, b: "left-[0%] top-[0%] w-[50%]", bRot: -5 },
  ];
  const layout = layouts[(h >> 9) % layouts.length];
  const showLogos = kind === "search" || kind === "ai";
  const points =
    chart === 0
      ? "0,34 18,30 36,32 54,22 72,25 90,14 108,18 126,8 144,11"
      : chart === 1
        ? "0,30 18,34 36,26 54,28 72,18 90,22 108,12 126,16 144,7"
        : "0,26 18,22 36,25 54,16 72,20 90,12 108,16 126,9 144,13";

  return (
    <div
      className={`relative mx-auto h-[380px] w-full max-w-[500px] sm:h-[420px] ${className}`}
      aria-hidden="true"
    >
      {/* glow bed */}
      <div
        className="pointer-events-none absolute inset-x-10 inset-y-8 rounded-full blur-[70px]"
        style={{
          background: `linear-gradient(135deg, ${palette.a}55, ${palette.b}33, transparent)`,
        }}
      />

      {/* card A — metric */}
      <div
        className={`hero-float-slow absolute z-0 ${layout.a}`}
        style={{ rotate: `${layout.aRot + tilt}deg` }}
      >
        <div className="rounded-2xl border border-line bg-white/95 p-3.5 shadow-[0_24px_50px_-35px_rgba(10,31,68,0.55)]">
          <div className="flex items-center justify-between gap-2">
            <p className="font-mono text-[0.46rem] uppercase tracking-[0.14em] text-muted">
              {c.aLabel}
            </p>
            <span
              className="rounded-full px-1.5 py-0.5 font-mono text-[0.44rem] font-semibold"
              style={{ background: `${palette.c}22`, color: palette.c }}
            >
              {c.aBadge}
            </span>
          </div>
          <div className="mt-2 space-y-1.5">
            <div className="h-1.5 w-full rounded-full" style={{ background: `${palette.a}22` }} />
            <div className="h-1.5 w-4/5 rounded-full" style={{ background: `${palette.a}22` }} />
            <div className="h-1.5 w-2/3 rounded-full" style={{ background: `${palette.a}22` }} />
          </div>
          <p className="mt-2 truncate text-[0.5rem] font-medium" style={{ color: palette.a }}>
            {label ?? c.bigLabel}
          </p>
        </div>
      </div>

      {/* card B — checklist */}
      <div
        className={`hero-float absolute z-10 ${layout.b}`}
        style={{ rotate: `${layout.bRot - tilt}deg`, animationDelay: "-2s" }}
      >
        <div className="rounded-2xl border border-line bg-white/95 p-3.5 shadow-[0_24px_50px_-35px_rgba(10,31,68,0.55)]">
          <p className="font-mono text-[0.46rem] uppercase tracking-[0.14em] text-muted">
            {c.bLabel}
          </p>
          <div className="mt-2 space-y-1.5">
            {c.bRows.map((row) => (
              <div key={row.text} className="flex items-center gap-1.5">
                <span
                  className="flex h-4 w-4 items-center justify-center rounded"
                  style={{ background: `${palette.b}1a`, color: palette.b }}
                >
                  <Icon name={row.icon} size={8} />
                </span>
                <span className="truncate text-[0.48rem] text-muted">{row.text}</span>
              </div>
            ))}
          </div>
          <p className="mt-2 truncate text-[0.5rem] font-medium" style={{ color: palette.b }}>
            {c.bFoot}
          </p>
        </div>
      </div>

      {/* main card */}
      <div className="absolute inset-x-0 bottom-[1%] z-20 flex justify-center">
        <div className="hero-tilt w-[78%] max-w-[340px]" style={{ animationDelay: "-1.2s" }}>
          <div className="rounded-2xl border border-line bg-white p-4 shadow-[0_45px_90px_-45px_rgba(10,31,68,0.65)]">
            <div className="flex items-center justify-between gap-2">
              <div className="flex min-w-0 items-center gap-2">
                <span
                  className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg text-white"
                  style={{ background: `linear-gradient(135deg, ${palette.a}, ${palette.b})` }}
                >
                  <Icon name={icon} size={12} />
                </span>
                <p className="truncate text-[0.64rem] font-semibold text-navy-900">
                  {label ?? c.bigLabel}
                </p>
              </div>
              {showLogos && (
                <div className="flex -space-x-1.5">
                  {platforms.map((src) => (
                    <span
                      key={src}
                      className="flex h-5 w-5 items-center justify-center rounded-full border border-line bg-white"
                    >
                      <Image src={src} alt="" width={10} height={10} />
                    </span>
                  ))}
                </div>
              )}
            </div>

            <div className="mt-3 rounded-lg border border-line bg-cloud-50 px-2.5 py-2">
              <div className="flex items-center gap-1.5">
                <Icon name="search" size={9} className="text-muted" />
                <span className="h-1.5 flex-1 rounded-full bg-line" />
                <span
                  className="rounded px-1 py-0.5 text-[0.4rem] font-semibold"
                  style={{ background: `${palette.c}22`, color: palette.c }}
                >
                  {c.aBadge}
                </span>
              </div>
            </div>

            {chart === 1 ? (
              <div className="mt-3 flex h-10 items-end gap-1.5">
                {[38, 62, 48, 80, 56, 92, 70, 100].map((v, i) => (
                  <span
                    key={i}
                    className="flex-1 rounded-t"
                    style={{
                      height: `${v}%`,
                      background: i % 2 ? `${palette.b}66` : palette.a,
                    }}
                  />
                ))}
              </div>
            ) : chart === 2 ? (
              <div className="mt-3 flex h-10 items-center justify-center">
                <svg viewBox="0 0 40 40" className="h-10 w-10 -rotate-90" fill="none">
                  <circle cx="20" cy="20" r="15" stroke={`${palette.a}22`} strokeWidth="5" />
                  <circle
                    cx="20"
                    cy="20"
                    r="15"
                    stroke={palette.a}
                    strokeWidth="5"
                    strokeDasharray="62 33"
                    strokeLinecap="round"
                  />
                  <circle
                    cx="20"
                    cy="20"
                    r="15"
                    stroke={palette.b}
                    strokeWidth="5"
                    strokeDasharray="18 77"
                    strokeDashoffset="-62"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
            ) : (
              <svg viewBox="0 0 144 40" className="mt-3 h-10 w-full" fill="none">
                <defs>
                  <linearGradient id={`fill-${h}`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={palette.a} stopOpacity="0.25" />
                    <stop offset="100%" stopColor={palette.a} stopOpacity="0" />
                  </linearGradient>
                </defs>
                <polygon points={`0,40 ${points} 144,40`} fill={`url(#fill-${h})`} />
                <polyline
                  points={points}
                  stroke={palette.a}
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            )}

            <div className="mt-2 flex flex-wrap gap-1">
              {c.chips.map((chip) => (
                <span
                  key={chip}
                  className="rounded-full border border-line bg-cloud-50 px-1.5 py-0.5 text-[0.42rem] font-medium text-muted"
                >
                  {chip}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
