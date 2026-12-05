import Image from "next/image";
import { Icon, type IconName } from "@/components/Icon";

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

const palettes = [
  { a: "#6d46e8", b: "#e0577a", c: "#F5A623" },
  { a: "#5a34c9", b: "#a78bfa", c: "#F5A623" },
  { a: "#e0577a", b: "#6d46e8", c: "#F2B45C" },
  { a: "#7c5cf5", b: "#F5A623", c: "#e0577a" },
];

const platforms = ["/logos/chatgpt.svg", "/logos/gemini.svg", "/logos/perplexity.svg", "/logos/claude.svg"];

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

function hash(input: string) {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

const card =
  "rounded-2xl border border-line bg-white/95 shadow-[0_26px_55px_-38px_rgba(10,31,68,0.6)]";

function Bar({
  w = "100%",
  color,
  h = 6,
}: {
  w?: string;
  color: string;
  h?: number;
}) {
  return <span className="block rounded-full" style={{ width: w, height: h, background: color }} />;
}

/** Floating mini-browser used by several scenes. */
function Window({
  url,
  children,
  className = "",
  color,
}: {
  url: string;
  children: React.ReactNode;
  className?: string;
  color: string;
}) {
  return (
    <div className={`${card} ${className}`}>
      <div className="flex items-center gap-1.5 border-b border-line pb-2">
        <span className="h-1.5 w-1.5 rounded-full" style={{ background: color }} />
        <span className="h-1.5 w-1.5 rounded-full bg-line" />
        <span className="h-1.5 w-1.5 rounded-full bg-line" />
        <span className="ml-2 flex-1 truncate rounded bg-cloud-100 px-1.5 py-0.5 text-[0.38rem] text-muted">
          {url}
        </span>
      </div>
      <div className="pt-2">{children}</div>
    </div>
  );
}

export function AiHeroVisual({
  seed,
  type,
  label,
  context,
  prices,
  whiteLabel = false,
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
    points?: { title: string; detail?: string }[];
  };
  prices?: { name: string; price: string; cadence?: string }[];
  whiteLabel?: boolean;
  className?: string;
}) {
  const h = hash(seed);
  const p = palettes[h % palettes.length];
  const tilt = ((h >> 5) % 7) - 3;
  const ctxTitle = context?.title ?? label ?? "";
  const ctxItems = (context?.items ?? []).filter(Boolean);
  const ctxPoints = context?.points ?? [];

  const scene = (() => {
    switch (type) {
      case "serp":
        return (
          <div className="space-y-2.5">
            <div className={`${card} flex items-center gap-2 rounded-full px-3 py-2`}>
              <Icon name="search" size={11} style={{ color: p.a }} />
              <span className="flex-1 truncate text-[0.4rem] text-muted">
                {context?.query ?? ctxTitle}
              </span>
              <span
                className="rounded px-1.5 py-0.5 text-[0.4rem] font-semibold"
                style={{ background: `${p.c}22`, color: p.c }}
              >
                {whiteLabel ? "Client" : "#1"}
              </span>
            </div>
            {[0, 1, 2].map((i) => (
              <div key={i} className={`${card} px-3 py-2`} style={{ opacity: 1 - i * 0.18 }}>
                <p className="truncate text-[0.44rem] font-medium text-navy-900">
                  {ctxItems[i] ?? `Result ${i + 1}`}
                </p>
                <div className="mt-1 space-y-1">
                  <Bar w="88%" color="#e3e1ef" h={4} />
                  <Bar w="64%" color="#ecebf7" h={4} />
                </div>
              </div>
            ))}
          </div>
        );

      case "chat":
        return (
          <div className="space-y-2.5">
            <div className="ml-auto w-[78%] rounded-2xl rounded-br-sm px-3 py-2 text-white" style={{ background: p.a }}>
              <p className="line-clamp-2 text-[0.42rem] leading-snug">
                {context?.query ?? `${ctxTitle} — what should we cover?`}
              </p>
            </div>
            <div className={`${card} px-3 py-2.5`}>
              <div className="flex items-center gap-1.5">
                <span
                  className="flex h-4 w-4 items-center justify-center rounded text-white"
                  style={{ background: `linear-gradient(135deg, ${p.a}, ${p.b})` }}
                >
                  <Icon name="sparkles" size={8} />
                </span>
                <span className="truncate text-[0.45rem] font-semibold text-navy-900">
                  {ctxTitle || "AI answer"}
                </span>
                <div className="ml-auto flex -space-x-1">
                  {platforms.map((src) => (
                    <span
                      key={src}
                      className="flex h-3.5 w-3.5 items-center justify-center rounded-full border border-line bg-white"
                    >
                      <Image src={src} alt="" width={7} height={7} />
                    </span>
                  ))}
                </div>
              </div>
              <div className="mt-2 space-y-1.5">
                <Bar w="94%" color="#e3e1ef" h={4} />
                <Bar w="86%" color="#e3e1ef" h={4} />
                <Bar w="64%" color={p.a} h={4} />
              </div>
              <div className="mt-2 flex flex-wrap gap-1">
                {(ctxItems.length ? ctxItems.slice(0, 3) : ["Cited", "Source", "Verified"]).map((t) => (
                  <span key={t} className="truncate rounded-full border border-line px-1.5 py-0.5 text-[0.34rem] text-muted">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        );

      case "map":
        return (
          <div className="overflow-hidden rounded-2xl border border-line bg-white/95 shadow-[0_26px_55px_-38px_rgba(10,31,68,0.6)]">
            <div className="relative h-40" style={{ background: `linear-gradient(135deg, ${p.a}18, ${p.c}14)` }}>
              <svg viewBox="0 0 300 160" className="absolute inset-0 h-full w-full" fill="none">
                <g stroke={p.a} strokeOpacity="0.18">
                  <path d="M0 40h300M0 92h300M0 132h300M54 0v160M132 0v160M214 0v160M262 0v160" />
                </g>
                <path d="M40 130c40-40 70-20 96-56s54-30 96-46" stroke={p.a} strokeWidth="2" strokeDasharray="4 6" />
                {[
                  [88, 64],
                  [150, 96],
                  [214, 54],
                ].map(([x, y], i) => (
                  <g key={i}>
                    <circle cx={x} cy={y} r="12" fill={p.a} opacity="0.14" />
                    <circle cx={x} cy={y} r="4" fill={p.a} />
                  </g>
                ))}
              </svg>
              <span className="absolute left-2 top-2 max-w-[80%] truncate rounded-full bg-white/90 px-2 py-0.5 text-[0.4rem] font-medium text-navy-900">
                {ctxTitle || "Local pack"}
              </span>
            </div>
            <div className="space-y-1.5 border-t border-line p-2.5">
              {(ctxItems.length ? ctxItems.slice(0, 3) : ["Top 3 nearby", "City pages", "Review signals"]).map((t, i) => (
                <div key={t} className="flex items-center gap-1.5">
                  <Icon name="pin" size={8} style={{ color: i === 0 ? p.a : p.b }} />
                  <span className="truncate text-[0.42rem] text-muted">{t}</span>
                  {i === 0 && (
                    <span className="ml-auto rounded px-1 text-[0.36rem] font-semibold" style={{ background: `${p.a}18`, color: p.a }}>
                      #1
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        );

      case "ads":
        return (
          <div className="space-y-2.5">
            <div className="grid grid-cols-2 gap-2">
              {[
                { k: "Spend", v: "$18k" },
                { k: "ROAS", v: "4.8x" },
              ].map((m) => (
                <div key={m.k} className={`${card} px-2.5 py-2`}>
                  <p className="text-[0.38rem] uppercase tracking-[0.1em] text-muted">{m.k}</p>
                  <p className="mt-0.5 text-[0.8rem] font-bold" style={{ color: p.a }}>
                    {m.v}
                  </p>
                </div>
              ))}
            </div>
            <div className={`${card} px-3 py-2.5`}>
              <div className="flex items-center justify-between">
                <span className="text-[0.45rem] font-semibold text-navy-900">{ctxTitle || "Campaign"}</span>
                <span className="rounded px-1 py-0.5 text-[0.38rem] font-semibold" style={{ background: `${p.c}22`, color: p.c }}>
                  Live
                </span>
              </div>
              <div className="mt-3 flex h-16 items-end gap-1.5">
                {[42, 58, 46, 72, 62, 84, 76, 94].map((v, i) => (
                  <span
                    key={i}
                    className="flex-1 rounded-t"
                    style={{ height: `${v}%`, background: i % 2 ? p.a : `${p.b}99` }}
                  />
                ))}
              </div>
            </div>
          </div>
        );

      case "social":
        return (
          <div className="space-y-2.5">
            <div className={`${card} overflow-hidden`}>
              <div className="flex items-center gap-1.5 px-3 py-2">
                <span className="h-5 w-5 rounded-full" style={{ background: `linear-gradient(135deg, ${p.a}, ${p.b})` }} />
                <div className="flex-1">
                  <Bar w="55%" color="#e3e1ef" h={4} />
                  <div className="mt-1">
                    <Bar w="30%" color="#ecebf7" h={3} />
                  </div>
                </div>
                <Icon name="share" size={9} className="text-muted" />
              </div>
              <div className="h-24" style={{ background: `linear-gradient(135deg, ${p.a}22, ${p.b}22, ${p.c}18)` }} />
              <div className="flex items-center gap-3 px-3 py-2 text-[0.4rem] text-muted">
                <span className="flex items-center gap-1">
                  <Icon name="heart" size={8} style={{ color: p.b }} /> 1.2k
                </span>
                <span className="flex items-center gap-1">
                  <Icon name="chat" size={8} /> 84
                </span>
                <span className="ml-auto rounded-full px-1.5 py-0.5 font-semibold" style={{ background: `${p.a}18`, color: p.a }}>
                  +18% reach
                </span>
              </div>
            </div>
            <div className={`${card} flex items-center gap-3 px-3 py-2`}>
              <div className="relative h-10 w-10">
                <svg viewBox="0 0 40 40" className="h-10 w-10 -rotate-90" fill="none">
                  <circle cx="20" cy="20" r="15" stroke="#ecebf7" strokeWidth="4" />
                  <circle cx="20" cy="20" r="15" stroke={p.a} strokeWidth="4" strokeDasharray="70 24" strokeLinecap="round" />
                </svg>
                <span className="absolute inset-0 flex items-center justify-center text-[0.42rem] font-bold" style={{ color: p.a }}>
                  72%
                </span>
              </div>
              <div className="flex-1 space-y-1">
                <Bar w="70%" color="#e3e1ef" h={4} />
                <Bar w="50%" color="#ecebf7" h={4} />
              </div>
            </div>
          </div>
        );

      case "article":
        return (
          <div className="grid grid-cols-[1.5fr_1fr] gap-2.5">
            <div className={`${card} px-3 py-3`}>
              <div className="flex items-center gap-1.5">
                <Icon name="pen" size={9} style={{ color: p.a }} />
                <span className="text-[0.42rem] font-semibold text-navy-900">{ctxTitle || "Draft"}</span>
              </div>
              <div className="mt-2.5 space-y-1.5">
                <Bar w="86%" color={`${p.a}66`} h={7} />
                <Bar w="60%" color={`${p.a}44`} h={7} />
              </div>
              <div className="mt-2.5 space-y-1">
                {[100, 96, 88, 94, 70, 84].map((w, i) => (
                  <Bar key={i} w={`${w}%`} color="#e3e1ef" h={4} />
                ))}
              </div>
              <div className="mt-2 rounded border-l-2 py-1 pl-2" style={{ borderColor: p.c }}>
                <Bar w="80%" color={`${p.c}44`} h={4} />
              </div>
            </div>
            <div className="space-y-2">
              <div className={`${card} px-2.5 py-2`}>
                <p className="text-[0.38rem] uppercase tracking-[0.1em] text-muted">Outline</p>
                <div className="mt-1.5 space-y-1">
                  {[92, 76, 84, 62].map((w, i) => (
                    <div key={i} className="flex items-center gap-1">
                      <span className="h-1 w-1 rounded-full" style={{ background: p.a }} />
                      <Bar w={`${w}%`} color="#e3e1ef" h={3} />
                    </div>
                  ))}
                </div>
              </div>
              <div className={`${card} px-2.5 py-2`}>
                <Icon name="check" size={10} style={{ color: p.c }} />
                <div className="mt-1">
                  <Bar w="80%" color="#ecebf7" h={3} />
                </div>
              </div>
            </div>
          </div>
        );

      case "links": {
        const nodes = [
          [50, 30],
          [140, 22],
          [220, 44],
          [90, 90],
          [180, 100],
          [260, 86],
        ];
        return (
          <div className="space-y-2.5">
            <div className={`${card} p-2.5`}>
              <svg viewBox="0 0 300 130" className="h-[130px] w-full" fill="none">
                <g stroke={p.a} strokeOpacity="0.25">
                  <path d="M50 30 140 22M140 22 220 44M50 30 90 90M140 22 90 90M140 22 180 100M220 44 180 100M220 44 260 86M90 90 180 100M180 100 260 86" />
                </g>
                {nodes.map(([x, y], i) => (
                  <g key={i}>
                    <circle cx={x} cy={y} r={i === 1 ? 9 : 6} fill={i % 2 ? p.b : p.a} opacity="0.85" />
                    <circle cx={x} cy={y} r={i === 1 ? 16 : 11} stroke={i % 2 ? p.b : p.a} strokeOpacity="0.25" />
                  </g>
                ))}
              </svg>
            </div>
            <div className={`${card} px-3 py-2`}>
              <div className="flex items-center justify-between">
                <span className="text-[0.42rem] font-semibold text-navy-900">Referring domains</span>
                <span className="rounded px-1 text-[0.36rem] font-semibold" style={{ background: `${p.a}18`, color: p.a }}>
                  +126
                </span>
              </div>
              <div className="mt-1.5 space-y-1">
                {["publisher.com", "industry.org", "news.site"].map((d) => (
                  <div key={d} className="flex items-center gap-1.5">
                    <Icon name="link" size={7} style={{ color: p.b }} />
                    <span className="text-[0.4rem] text-muted">{d}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );
      }

      case "device":
        return (
          <div className="space-y-2.5">
            <Window url={label ?? "yourdomain.com"} color={p.a}>
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <Bar w="40%" color={`${p.a}55`} h={7} />
                  <span
                    className="rounded px-1 py-0.5 text-[0.36rem] font-semibold"
                    style={{ background: `${p.c}22`, color: p.c }}
                  >
                    Responsive
                  </span>
                </div>
                <div className="h-16 rounded" style={{ background: `linear-gradient(135deg, ${p.a}18, ${p.b}18)` }} />
                <Bar w="82%" color="#e3e1ef" h={4} />
                <Bar w="58%" color="#ecebf7" h={4} />
              </div>
            </Window>
            <div className="flex gap-2">
              <div className={`${card} flex flex-1 items-center gap-2.5 px-3 py-2`}>
                <div className="relative h-9 w-9 shrink-0">
                  <svg viewBox="0 0 40 40" className="h-9 w-9 -rotate-90" fill="none">
                    <circle cx="20" cy="20" r="15" stroke="#ecebf7" strokeWidth="4" />
                    <circle cx="20" cy="20" r="15" stroke={p.a} strokeWidth="4" strokeDasharray="88 14" strokeLinecap="round" />
                  </svg>
                  <span className="absolute inset-0 flex items-center justify-center text-[0.42rem] font-bold" style={{ color: p.a }}>
                    98
                  </span>
                </div>
                <div className="flex-1 space-y-1">
                  <Bar w="76%" color="#e3e1ef" h={4} />
                  <Bar w="52%" color="#ecebf7" h={4} />
                </div>
              </div>
              <div className={`${card} w-[30%] p-1.5`}>
                <div className="h-12 rounded-lg" style={{ background: `linear-gradient(160deg, ${p.b}22, ${p.a}18)` }} />
                <div className="mt-1 space-y-1">
                  <Bar w="80%" color="#e3e1ef" h={3} />
                  <Bar w="55%" color="#ecebf7" h={3} />
                </div>
              </div>
            </div>
          </div>
        );

      case "product":
        return (
          <div className="space-y-2">
            <div className="flex gap-1.5">
              {["All", "Category", "Filter"].map((t, i) => (
                <span
                  key={t}
                  className="rounded-full px-2 py-0.5 text-[0.38rem] font-medium"
                  style={
                    i === 0
                      ? { background: p.a, color: "#fff" }
                      : { background: "#fff", color: "#615d70", border: "1px solid #e3e1ef" }
                  }
                >
                  {t}
                </span>
              ))}
            </div>
            <div className="grid grid-cols-2 gap-2">
              {[0, 1, 2, 3].map((i) => (
                <div key={i} className={`${card} p-1.5`}>
                  <div
                    className="h-12 rounded-lg"
                    style={{ background: `linear-gradient(135deg, ${i % 2 ? p.b : p.a}18, ${p.c}14)` }}
                  />
                  <div className="mt-1.5 flex items-center justify-between">
                    <Bar w="52%" color="#e3e1ef" h={3} />
                    <span className="text-[0.38rem] font-semibold" style={{ color: p.a }}>
                      ${[49, 89, 129, 59][i]}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case "architecture":
        return (
          <div className={`${card} p-3`}>
            <p className="text-[0.4rem] uppercase tracking-[0.1em] text-muted">Site architecture</p>
            <div className="mt-2 space-y-1.5">
              <div className="flex items-center gap-1.5">
                <span className="flex h-4 w-4 items-center justify-center rounded" style={{ background: `${p.a}18`, color: p.a }}>
                  <Icon name="globals" size={8} />
                </span>
                <Bar w="34%" color={`${p.a}55`} h={5} />
              </div>
              {[0, 1, 2].map((i) => (
                <div key={i} className="ml-3 flex items-center gap-1.5">
                  <span className="h-px w-3" style={{ background: "#c9b8fb" }} />
                  <span className="h-3 w-3 rounded" style={{ background: `${p.b}22` }} />
                  <Bar w={`${68 - i * 10}%`} color="#e3e1ef" h={4} />
                </div>
              ))}
              {[0, 1].map((i) => (
                <div key={i} className="ml-7 flex items-center gap-1.5">
                  <span className="h-px w-3" style={{ background: "#e3e1ef" }} />
                  <span className="h-2.5 w-2.5 rounded" style={{ background: "#ecebf7" }} />
                  <Bar w={`${48 - i * 8}%`} color="#ecebf7" h={4} />
                </div>
              ))}
            </div>
            <div className="mt-2.5 flex gap-1.5">
              {["1.2k pages", "0 orphans", "3 clicks"].map((t) => (
                <span key={t} className="rounded-full border border-line px-1.5 py-0.5 text-[0.36rem] text-muted">
                  {t}
                </span>
              ))}
            </div>
          </div>
        );

      case "split":
        return (
          <div className="space-y-2">
            <div className="grid grid-cols-2 gap-2">
              {["A", "B"].map((v, i) => (
                <div key={v} className={`${card} p-2`}>
                  <div className="flex items-center justify-between">
                    <span className="text-[0.42rem] font-semibold" style={{ color: i ? p.a : "#615d70" }}>
                      Variant {v}
                    </span>
                    {i === 1 && (
                      <span className="rounded px-1 text-[0.34rem] font-semibold" style={{ background: `${p.c}22`, color: p.c }}>
                        +34%
                      </span>
                    )}
                  </div>
                  <div className="mt-1.5 space-y-1">
                    <Bar w="70%" color={i ? `${p.a}55` : "#e3e1ef"} h={6} />
                    <Bar w="50%" color="#ecebf7" h={4} />
                    <div className="h-10 rounded" style={{ background: i ? `${p.a}14` : "#f6f5fb" }} />
                    <span
                      className="mt-1 block rounded px-1.5 py-1 text-center text-[0.36rem] font-semibold"
                      style={i ? { background: p.a, color: "#fff" } : { background: "#f6f5fb", color: "#615d70" }}
                    >
                      CTA
                    </span>
                  </div>
                </div>
              ))}
            </div>
            <div className={`${card} flex items-center justify-between px-3 py-2`}>
              <span className="text-[0.4rem] text-muted">Conversion rate</span>
              <span className="text-[0.7rem] font-bold" style={{ color: p.a }}>
                8.4%
              </span>
            </div>
          </div>
        );

      case "analytics":
        return (
          <div className="space-y-2">
            <div className="grid grid-cols-3 gap-1.5">
              {[
                { k: "Sessions", v: "48k" },
                { k: "Leads", v: "612" },
                { k: "CVR", v: "3.9%" },
              ].map((m) => (
                <div key={m.k} className={`${card} px-2 py-1.5`}>
                  <p className="text-[0.34rem] uppercase tracking-[0.08em] text-muted">{m.k}</p>
                  <p className="text-[0.66rem] font-bold" style={{ color: p.a }}>
                    {m.v}
                  </p>
                </div>
              ))}
            </div>
            <div className={`${card} px-3 py-2`}>
              <div className="flex items-center justify-between">
                <span className="text-[0.42rem] font-semibold text-navy-900">{ctxTitle || "Performance"}</span>
                <span className="text-[0.36rem] text-muted">Last 90 days</span>
              </div>
              <svg viewBox="0 0 180 54" className="mt-2 h-14 w-full" fill="none">
                <defs>
                  <linearGradient id={`an-${h}`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={p.a} stopOpacity="0.25" />
                    <stop offset="100%" stopColor={p.a} stopOpacity="0" />
                  </linearGradient>
                </defs>
                <polygon points="0,54 0,40 20,34 40,38 60,24 80,28 100,16 120,20 140,10 160,14 180,6 180,54" fill={`url(#an-${h})`} />
                <polyline
                  points="0,40 20,34 40,38 60,24 80,28 100,16 120,20 140,10 160,14 180,6"
                  stroke={p.a}
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
                <polyline
                  points="0,46 20,44 40,40 60,38 80,34 100,32 120,30 140,26 160,24 180,18"
                  stroke={p.b}
                  strokeWidth="1.2"
                  strokeDasharray="3 4"
                />
              </svg>
            </div>
          </div>
        );

      case "inbox":
        return (
          <div className="space-y-2">
            <div className={`${card} p-2.5`}>
              <p className="flex items-center gap-1 text-[0.4rem] font-semibold text-navy-900">
                <Icon name="mail" size={9} style={{ color: p.a }} /> Inbox
              </p>
              <div className="mt-1.5 space-y-1.5">
                {[0, 1, 2].map((i) => (
                  <div key={i} className="flex items-center gap-1.5">
                    <span className="h-4 w-4 rounded-full" style={{ background: `${p.a}${i ? "18" : "44"}` }} />
                    <div className="flex-1">
                      <Bar w={`${74 - i * 10}%`} color="#e3e1ef" h={3} />
                    </div>
                    <span className="text-[0.32rem] text-muted">{`09:${12 + i * 8}`}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className={`${card} p-2.5`}>
              <p className="text-[0.38rem] uppercase tracking-[0.1em] text-muted">Automation</p>
              <div className="mt-1.5 flex items-center gap-1">
                {["Trigger", "Wait", "Send"].map((s, i) => (
                  <div key={s} className="flex flex-1 items-center gap-1">
                    <span
                      className="flex-1 truncate rounded px-1 py-1 text-center text-[0.34rem] font-medium"
                      style={i === 2 ? { background: p.a, color: "#fff" } : { background: `${p.a}12`, color: "#615d70" }}
                    >
                      {s}
                    </span>
                    {i < 2 && <span className="h-px w-2" style={{ background: p.a }} />}
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      case "mobile":
        return (
          <div className="mx-auto w-[210px]">
            <div className={`${card} rounded-[26px] p-3`}>
              <div className="mx-auto h-1 w-10 rounded-full bg-line" />
              <div className="mt-2.5 space-y-1.5">
                {["New enquiry", "Booking confirmed", "Review request"].map((t, i) => (
                  <div key={t} className="rounded-lg border border-line bg-cloud-50 px-2 py-1.5">
                    <div className="flex items-center gap-1">
                      <span
                        className="flex h-3 w-3 items-center justify-center rounded"
                        style={{ background: `${i % 2 ? p.b : p.a}22`, color: i % 2 ? p.b : p.a }}
                      >
                        <Icon name={i === 1 ? "check" : "chat"} size={6} />
                      </span>
                      <span className="text-[0.36rem] font-medium text-navy-900">{t}</span>
                    </div>
                    <div className="mt-1">
                      <Bar w={`${84 - i * 12}%`} color="#e3e1ef" h={3} />
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-2 h-12 rounded-lg" style={{ background: `linear-gradient(135deg, ${p.a}18, ${p.b}18)` }} />
            </div>
            <div className={`${card} mt-2 flex items-center gap-2 px-2.5 py-2`}>
              <Icon name="phone" size={9} style={{ color: p.a }} />
              <div className="flex-1">
                <p className="text-[0.38rem] font-semibold text-navy-900">Missed call recovered</p>
                <p className="text-[0.32rem] text-muted">Texted back in 2 minutes</p>
              </div>
              <span className="h-1.5 w-1.5 rounded-full" style={{ background: p.c }} />
            </div>
          </div>
        );

      case "funnel":
        return (
          <div className={`${card} p-3`}>
            <div className="flex items-center justify-between">
              <span className="text-[0.44rem] font-semibold text-navy-900">{ctxTitle || "Growth loop"}</span>
              <span className="rounded px-1 py-0.5 text-[0.36rem] font-semibold" style={{ background: `${p.a}18`, color: p.a }}>
                +42%
              </span>
            </div>
            <div className="mt-3 space-y-1.5">
              {[
                { w: 100, t: "Reach", c: p.a },
                { w: 78, t: "Engage", c: p.b },
                { w: 54, t: "Convert", c: p.c },
                { w: 32, t: "Retain", c: p.a },
              ].map((s) => (
                <div key={s.t} className="flex items-center gap-2">
                  <span className="w-12 text-[0.36rem] text-muted">{s.t}</span>
                  <span className="h-4 rounded" style={{ width: `${s.w}%`, background: `${s.c}33` }}>
                    <span className="block h-full rounded" style={{ width: "38%", background: s.c }} />
                  </span>
                </div>
              ))}
            </div>
            <div className="mt-2 flex gap-1.5">
              {["Organic", "AI", "Paid"].map((t) => (
                <span key={t} className="rounded-full border border-line px-1.5 py-0.5 text-[0.34rem] text-muted">
                  {t}
                </span>
              ))}
            </div>
          </div>
        );

      case "report":
        return (
          <div className="grid grid-cols-[1.1fr_1fr] gap-2.5">
            <div className={`${card} overflow-hidden`}>
              <div className="px-3 py-2" style={{ background: `linear-gradient(135deg, ${p.a}18, ${p.b}14)` }}>
                <p className="text-[0.36rem] uppercase tracking-[0.12em] text-muted">Client report</p>
                <p className="mt-1 text-[0.5rem] font-bold text-navy-900">Your logo here</p>
              </div>
              <div className="space-y-1.5 px-3 py-2.5">
                {[96, 88, 74, 90, 62].map((w, i) => (
                  <Bar key={i} w={`${w}%`} color={i === 0 ? `${p.a}55` : "#e3e1ef"} h={4} />
                ))}
              </div>
            </div>
            <div className="space-y-2">
              {[
                { k: "Visibility", v: "+38%" },
                { k: "Citations", v: "24" },
              ].map((m) => (
                <div key={m.k} className={`${card} px-2.5 py-2`}>
                  <p className="text-[0.34rem] uppercase tracking-[0.08em] text-muted">{m.k}</p>
                  <p className="text-[0.7rem] font-bold" style={{ color: p.a }}>
                    {m.v}
                  </p>
                </div>
              ))}
              <div className={`${card} px-2.5 py-2`}>
                <div className="flex items-center gap-1">
                  <Icon name="users" size={8} style={{ color: p.b }} />
                  <span className="text-[0.34rem] text-muted">White-label pod</span>
                </div>
              </div>
            </div>
          </div>
        );

      case "pricing":
        return (
          <div className="space-y-2">
            {(prices ?? [
              { name: "Basic", price: "$499", cadence: "/mo" },
              { name: "Gold", price: "$999", cadence: "/mo" },
              { name: "Premium", price: "$1,799", cadence: "/mo" },
            ]).map((plan, i) => (
              <div
                key={plan.name}
                className={`${card} flex items-center justify-between px-3 py-2`}
                style={i === 1 ? { borderColor: p.a, boxShadow: `0 18px 40px -28px ${p.a}88` } : undefined}
              >
                <div className="flex items-center gap-2">
                  <span
                    className="flex h-5 w-5 items-center justify-center rounded"
                    style={{ background: i === 1 ? p.a : `${p.a}14`, color: i === 1 ? "#fff" : p.a }}
                  >
                    <Icon name="tag" size={8} />
                  </span>
                  <span className="text-[0.42rem] font-semibold text-navy-900">{plan.name}</span>
                </div>
                <span className="text-[0.55rem] font-bold" style={{ color: i === 1 ? p.a : "#141326" }}>
                  {plan.price}
                  {plan.cadence && <span className="ml-0.5 text-[0.32rem] font-normal text-muted">{plan.cadence}</span>}
                </span>
              </div>
            ))}
            <div className="flex items-center justify-center gap-1 text-[0.34rem] text-muted">
              <Icon name="check" size={7} style={{ color: p.c }} /> Fixed fee, no % of ad spend
            </div>
          </div>
        );
    }
  })();

  return (
    <div className={`relative mx-auto w-full max-w-[470px] ${className}`} aria-hidden="true">
      <div
        className="pointer-events-none absolute inset-x-10 top-6 h-[260px] rounded-full blur-[70px]"
        style={{ background: `linear-gradient(135deg, ${p.a}44, ${p.b}22, transparent)` }}
      />
      <div
        className="hero-float-slow relative h-[290px]"
        style={{ rotate: `${tilt * 0.4}deg`, animationDelay: "-2s" }}
      >
        {scene}
      </div>

      {ctxTitle && (
        <div className="relative z-30 rounded-2xl border border-line bg-white/95 p-3.5 shadow-[0_24px_55px_-36px_rgba(10,31,68,0.55)] backdrop-blur-sm">
          <div className="flex items-center justify-between gap-2">
            <p className="truncate text-[0.54rem] font-bold tracking-[-0.01em] text-navy-900">
              {ctxTitle}
            </p>
            <span
              className="shrink-0 rounded-full px-1.5 py-0.5 text-[0.36rem] font-semibold uppercase tracking-[0.08em]"
              style={{ background: `${p.a}14`, color: p.a }}
            >
              {typeLabel[type]}
            </span>
          </div>
          <ul className="mt-2 space-y-1.5">
            {(ctxPoints.length
              ? ctxPoints
              : ctxItems.map((item): { title: string; detail?: string } => ({ title: item }))
            )
              .slice(0, 3)
              .map((point) => (
                <li key={point.title} className="flex items-start gap-1.5">
                  <span
                    className="mt-[1px] flex h-3 w-3 shrink-0 items-center justify-center rounded-full"
                    style={{ background: `${p.a}14`, color: p.a }}
                  >
                    <Icon name="check" size={6} />
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-[0.46rem] font-semibold text-navy-900">
                      {point.title}
                    </p>
                    {point.detail && (
                      <p className="truncate text-[0.4rem] leading-snug text-muted">
                        {point.detail}
                      </p>
                    )}
                  </div>
                </li>
              ))}
          </ul>
        </div>
      )}
    </div>
  );
}
