import Image from "next/image";
import { Icon, type IconName } from "@/components/Icon";
import { platformLogos } from "@/lib/platform-logos";

export type HeroScene =
  | "serp"
  | "chat"
  | "map"
  | "ads"
  | "social"
  | "article"
  | "links"
  | "device"
  | "product"
  | "architecture"
  | "split"
  | "analytics"
  | "inbox"
  | "mobile"
  | "funnel"
  | "report"
  | "pricing";

const typeLabel: Record<HeroScene, string> = {
  serp: "Search",
  chat: "AI answer",
  map: "Local",
  ads: "Paid",
  social: "Social",
  article: "Editorial",
  links: "Authority",
  device: "Web",
  product: "Ecommerce",
  architecture: "Enterprise",
  split: "CRO",
  analytics: "Analytics",
  inbox: "Lifecycle",
  mobile: "Mobile",
  funnel: "Growth",
  report: "White label",
  pricing: "Pricing",
};

const typeIcon: Record<HeroScene, IconName> = {
  serp: "search",
  chat: "sparkles",
  map: "pin",
  ads: "target",
  social: "share",
  article: "pen",
  links: "link",
  device: "code",
  product: "cart",
  architecture: "building",
  split: "bolt",
  analytics: "chart",
  inbox: "mail",
  mobile: "phone",
  funnel: "compass",
  report: "users",
  pricing: "tag",
};

const platforms = [
  platformLogos.chatgpt,
  platformLogos.gemini,
  platformLogos.perplexity,
  platformLogos.claude,
];

const palettes = [
  { a: "#112D4E", b: "#3F72AF", c: "#3F72AF" },
  { a: "#112D4E", b: "#3F72AF", c: "#112D4E" },
  { a: "#112D4E", b: "#3F72AF", c: "#DBE2EF" },
  { a: "#112D4E", b: "#3F72AF", c: "#3F72AF" },
];

type Point = { title: string; detail?: string };
type Stat = { value: string; label: string };

function hash(input: string) {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

/**
 * One hero visual, everywhere. The frame stays the same; every string inside
 * comes from the page — title, query, deliverables, stats and plan prices.
 */
export function AiHeroVisual({
  seed,
  type,
  label,
  context,
  prices,
  className = "",
}: {
  seed: string;
  type: HeroScene;
  icon?: IconName;
  label?: string;
  context?: {
    title?: string;
    query?: string;
    items?: string[];
    points?: Point[];
    stats?: Stat[];
  };
  prices?: { name: string; price: string; cadence?: string }[];
  whiteLabel?: boolean;
  className?: string;
}) {
  const h = hash(seed);
  const p = palettes[h % palettes.length];
  const title = context?.title ?? label ?? "Digimark";
  const query = context?.query ?? title.toLowerCase();
  const points = (context?.points ?? []).slice(0, 3);
  const stats =
    context?.stats?.slice(0, 2) ??
    (prices?.length
      ? [
          { value: prices[0].price, label: "Starting price" },
          { value: `${prices.length} plans`, label: "Fixed monthly" },
        ]
      : []);
  const showPlatforms = type === "serp" || type === "chat";
  const chartPoints = "0,30 16,26 32,29 48,20 64,23 80,14 96,17 112,9 128,12 144,5";

  return (
    <div className={`relative mx-auto w-full max-w-[430px] ${className}`} aria-hidden="true">
      {/* glow bed */}
      <div
        className="pointer-events-none absolute -inset-6 rounded-[36px] blur-[60px]"
        style={{ background: `linear-gradient(140deg, ${p.a}38, ${p.b}22, transparent 70%)` }}
      />

      {/* orbit ring behind the card */}
      <svg
        viewBox="0 0 400 300"
        className="pointer-events-none absolute -inset-4 h-[calc(100%+2rem)] w-[calc(100%+2rem)]"
        fill="none"
      >
        <ellipse cx="200" cy="150" rx="180" ry="86" stroke={p.a} strokeOpacity="0.18" transform="rotate(-18 200 150)" />
        <ellipse cx="200" cy="150" rx="150" ry="120" stroke={p.b} strokeOpacity="0.12" transform="rotate(26 200 150)" />
        {[
          [46, 74],
          [356, 108],
          [310, 246],
          [70, 226],
        ].map(([x, y], i) => (
          <g key={i}>
            <circle cx={x} cy={y} r="7" fill={[p.a, p.b, p.c][i % 3]} opacity="0.18" />
            <circle cx={x} cy={y} r="2.4" fill={[p.a, p.b, p.c][i % 3]} opacity="0.85" />
          </g>
        ))}
      </svg>

      {/* sparkles */}
      {[
        { top: "-6%", left: "8%", size: 13, color: p.c },
        { top: "18%", right: "-4%", size: 10, color: p.a },
        { bottom: "-6%", right: "18%", size: 12, color: p.b },
        { bottom: "16%", left: "-5%", size: 8, color: p.a },
      ].map((s, i) => (
        <span
          key={i}
          className="sparkle pointer-events-none absolute"
          style={{
            top: s.top,
            bottom: s.bottom,
            left: s.left,
            right: s.right,
            width: s.size,
            height: s.size,
            color: s.color,
            animationDelay: `${i * -1.7}s`,
          }}
        >
          <svg viewBox="0 0 24 24" fill="currentColor" className="h-full w-full">
            <path d="M12 1.6c.7 5.1 2.7 7.1 7.8 7.8-5.1.7-7.1 2.7-7.8 7.8-.7-5.1-2.7-7.1-7.8-7.8 5.1-.7 7.1-2.7 7.8-7.8Z" />
          </svg>
        </span>
      ))}

      {/* gradient border frame */}
      <div
        className="relative rounded-[28px] p-[1.5px] shadow-[0_40px_80px_-44px_rgba(17,45,78,0.55)]"
        style={{ background: `linear-gradient(150deg, ${p.a}cc, ${p.b}66, ${p.c}aa)` }}
      >
        <div className="rounded-[26.5px] bg-white/95 p-4 backdrop-blur-xl">
          {/* header */}
          <div className="flex items-center justify-between gap-2">
            <div className="flex min-w-0 items-center gap-2">
              <span
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl text-white shadow-[0_10px_20px_-10px_rgba(17,45,78,0.6)]"
                style={{ background: `linear-gradient(135deg, ${p.a}, ${p.b})` }}
              >
                <Icon name={typeIcon[type]} size={14} />
              </span>
              <div className="min-w-0">
                <p className="truncate text-[0.66rem] font-bold leading-tight tracking-[-0.02em] text-navy-900">
                  {title}
                </p>
                <p className="mt-0.5 text-[0.4rem] text-muted">Digimark Technologies</p>
              </div>
            </div>
            <span
              className="shrink-0 rounded-full px-2 py-0.5 text-[0.36rem] font-semibold uppercase tracking-[0.08em]"
              style={{ background: `${p.a}12`, color: p.a }}
            >
              {typeLabel[type]}
            </span>
          </div>

          {/* query bar */}
          <div className="mt-3 flex items-center gap-1.5 rounded-xl border border-line bg-cloud-50 px-2.5 py-2">
            <Icon name="search" size={9} className="shrink-0 text-muted" />
            <span className="flex-1 truncate text-[0.44rem] text-muted">{query}</span>
            <span
              className="rounded px-1 py-0.5 text-[0.36rem] font-semibold"
              style={{ background: `${p.c}22`, color: p.c }}
            >
              {type === "pricing" ? "Live" : "#1"}
            </span>
          </div>

          {/* deliverables */}
          <ul className="mt-3 space-y-2">
            {points.map((point, i) => (
              <li key={point.title} className="flex items-start gap-2">
                <span
                  className="mt-[1px] flex h-4 w-4 shrink-0 items-center justify-center rounded-full"
                  style={{
                    background: i === 1 ? `${p.b}18` : `${p.a}14`,
                    color: i === 1 ? p.b : p.a,
                  }}
                >
                  <Icon name="check" size={8} />
                </span>
                <div className="min-w-0">
                  <p className="truncate text-[0.46rem] font-semibold text-navy-900">{point.title}</p>
                  {point.detail && (
                    <p className="mt-0.5 line-clamp-2 text-[0.38rem] leading-snug text-muted">
                      {point.detail}
                    </p>
                  )}
                </div>
              </li>
            ))}
          </ul>

          {/* chart + stats */}
          <div className="mt-3 flex items-end justify-between gap-3 border-t border-line pt-2.5">
            <svg viewBox="0 0 144 34" className="h-8 flex-1" fill="none">
              <defs>
                <linearGradient id={`hv-${h}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={p.a} stopOpacity="0.28" />
                  <stop offset="100%" stopColor={p.a} stopOpacity="0" />
                </linearGradient>
              </defs>
              <polygon points={`0,34 ${chartPoints} 144,34`} fill={`url(#hv-${h})`} />
              <polyline
                points={chartPoints}
                stroke={p.a}
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            {stats.map((stat) => (
              <div key={stat.label} className="text-right">
                <p className="text-[0.62rem] font-bold leading-none tracking-[-0.02em]" style={{ color: p.a }}>
                  {stat.value}
                </p>
                <p className="mt-0.5 text-[0.34rem] text-muted">{stat.label}</p>
              </div>
            ))}
          </div>

          {/* prices or engine strip */}
          {prices?.length ? (
            <div className="mt-2.5 flex flex-wrap gap-1">
              {prices.slice(0, 4).map((plan) => (
                <span
                  key={plan.name}
                  className="rounded-full border border-line bg-white px-1.5 py-0.5 text-[0.36rem] text-muted"
                >
                  {plan.name} <span className="font-semibold text-navy-900">{plan.price}</span>
                </span>
              ))}
            </div>
          ) : (
            <div className="mt-2.5 flex items-center justify-between gap-2">
              <p className="truncate text-[0.36rem] text-muted">
                {showPlatforms ? "Tracked across 6 AI engines" : "One senior delivery pod"}
              </p>
              {showPlatforms && (
                <div className="flex -space-x-1">
                  {platforms.map((src, i) => (
                    <span
                      key={i}
                      className="flex h-4 w-4 items-center justify-center rounded-full border border-line bg-white"
                    >
                      <Image src={src} alt="" width={8} height={8} />
                    </span>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* floating quote / result chip */}
      <div className="hero-float absolute -right-3 -top-3 z-20 rounded-xl border border-white/70 bg-white/90 px-2.5 py-1.5 shadow-[0_18px_36px_-22px_rgba(17,45,78,0.5)] backdrop-blur">
        <p className="flex items-center gap-1 text-[0.4rem] font-semibold text-navy-900">
          <Icon name={typeIcon[type]} size={9} style={{ color: p.b }} />
          {type === "pricing" ? "Fixed fee" : "Cited source"}
        </p>
        <p className="mt-0.5 text-[0.32rem] text-muted">
          {type === "pricing" ? "No % of ad spend" : "Answer-ready content"}
        </p>
      </div>
    </div>
  );
}
