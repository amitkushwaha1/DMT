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
  { a: "#111111", b: "#B8340C", c: "#B8340C" },
  { a: "#111111", b: "#B8340C", c: "#111111" },
  { a: "#111111", b: "#B8340C", c: "#DDE3EC" },
  { a: "#111111", b: "#B8340C", c: "#B8340C" },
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
      {/* product preview frame */}
      <div className="relative rounded-[20px] border border-line bg-white shadow-[0_24px_60px_-42px_rgba(17, 17, 17,0.45)]">
        <div className="rounded-[19px] bg-white p-4">
          {/* header */}
          <div className="flex items-center justify-between gap-2">
            <div className="flex min-w-0 items-center gap-2">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-navy-900 text-white">
                <Icon name={typeIcon[type]} size={14} />
              </span>
              <div className="min-w-0">
                <p className="truncate text-[0.85rem] font-semibold leading-tight tracking-[-0.01em] text-navy-900">
                  {title}
                </p>
                <p className="mt-0.5 text-[0.7rem] text-muted">Digimark Technologies</p>
              </div>
            </div>
            <span className="shrink-0 rounded-full border border-line px-2 py-0.5 text-[0.7rem] font-medium text-muted">
              {typeLabel[type]}
            </span>
          </div>

          {/* query bar */}
          <div className="mt-3 flex items-center gap-1.5 rounded-xl border border-line bg-cloud-50 px-2.5 py-2">
            <Icon name="search" size={11} className="shrink-0 text-muted" />
            <span className="flex-1 truncate text-[0.78rem] text-muted">{query}</span>
            <span
              className="rounded px-1 py-0.5 text-[0.7rem] font-semibold text-navy-900"
              style={{ background: `${p.c}22` }}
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
                  <Icon name="check" size={10} />
                </span>
                <div className="min-w-0">
                  <p className="truncate text-[0.82rem] font-semibold text-navy-900">{point.title}</p>
                  {point.detail && (
                    <p className="mt-0.5 line-clamp-2 text-[0.7rem] leading-snug text-muted">
                      {point.detail}
                    </p>
                  )}
                </div>
              </li>
            ))}
          </ul>

          {/* chart + stats */}
          <div className="mt-3 flex items-end justify-between gap-3 border-t border-line pt-2.5">
            <svg viewBox="0 0 144 34" className="h-10 flex-1" fill="none">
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
                <p className="text-[0.9rem] font-bold leading-none tracking-[-0.02em]" style={{ color: p.a }}>
                  {stat.value}
                </p>
                <p className="mt-0.5 text-[0.7rem] text-muted">{stat.label}</p>
              </div>
            ))}
          </div>

          {/* prices or engine strip */}
          {prices?.length ? (
            <div className="mt-2.5 flex flex-wrap gap-1">
              {prices.slice(0, 4).map((plan) => (
                <span
                  key={plan.name}
                  className="rounded-full border border-line bg-white px-1.5 py-0.5 text-[0.7rem] text-muted"
                >
                  {plan.name} <span className="font-semibold text-navy-900">{plan.price}</span>
                </span>
              ))}
            </div>
          ) : (
            <div className="mt-2.5 flex items-center justify-between gap-2">
              <p className="truncate text-[0.7rem] text-muted">
                {showPlatforms ? "Tracked across 6 AI engines" : "One senior delivery pod"}
              </p>
              {showPlatforms && (
                <div className="flex -space-x-1">
                  {platforms.map((src, i) => (
                    <span
                      key={i}
                      className="flex h-5 w-5 items-center justify-center rounded-full border border-line bg-white"
                    >
                      <Image src={src} alt="" width={12} height={12} loading="eager" />
                    </span>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
