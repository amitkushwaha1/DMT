import { Icon, type IconName } from "@/components/Icon";

const palettes = [
  { a: "#6d46e8", b: "#e0577a", c: "#F5A623" },
  { a: "#5a34c9", b: "#a78bfa", c: "#F5A623" },
  { a: "#e0577a", b: "#6d46e8", c: "#F2B45C" },
  { a: "#7c5cf5", b: "#F5A623", c: "#e0577a" },
];

const nodeSets = [
  [
    [96, 158],
    [372, 118],
    [394, 286],
    [150, 356],
    [306, 372],
    [64, 246],
  ],
  [
    [118, 104],
    [352, 152],
    [404, 246],
    [330, 344],
    [130, 330],
    [62, 206],
  ],
  [
    [82, 136],
    [340, 96],
    [390, 254],
    [284, 384],
    [126, 360],
    [58, 258],
  ],
  [
    [104, 96],
    [368, 170],
    [396, 312],
    [268, 382],
    [112, 338],
    [56, 220],
  ],
];

function hash(input: string) {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

/**
 * Transparent, AI-styled hero illustration. Each page seeds it with its slug,
 * so rings, nodes, colours and floating chips differ page to page.
 */
export function AiHeroVisual({
  seed,
  icon,
  className = "",
}: {
  seed: string;
  icon: IconName;
  className?: string;
}) {
  const h = hash(seed);
  const uid = `v${h % 99991}`;
  const palette = palettes[h % palettes.length];
  const nodes = nodeSets[(h >> 3) % nodeSets.length];
  const variant = (h >> 6) % 4;
  const rotation = [-24, -12, 18, 32][variant];
  const rotation2 = [34, 22, -28, -16][variant];

  return (
    <div
      className={`ai-visual relative mx-auto w-full max-w-[430px] ${className}`}
      aria-hidden="true"
    >
      <svg viewBox="0 0 460 460" className="h-auto w-full overflow-visible">
        <defs>
          <linearGradient id={`ring-${uid}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={palette.a} stopOpacity="0.9" />
            <stop offset="55%" stopColor={palette.b} stopOpacity="0.55" />
            <stop offset="100%" stopColor={palette.c} stopOpacity="0.8" />
          </linearGradient>
          <radialGradient id={`haze-${uid}`}>
            <stop offset="0%" stopColor={palette.a} stopOpacity="0.5" />
            <stop offset="55%" stopColor={palette.b} stopOpacity="0.18" />
            <stop offset="100%" stopColor={palette.a} stopOpacity="0" />
          </radialGradient>
          <filter id={`blur-${uid}`} x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="26" />
          </filter>
          <filter id={`soft-${uid}`} x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="7" />
          </filter>
        </defs>

        {/* soft colour haze, fully transparent at the edges */}
        <circle cx="232" cy="234" r="196" fill={`url(#haze-${uid})`} />
        <circle
          cx={variant % 2 ? 118 : 348}
          cy={variant % 2 ? 340 : 118}
          r="86"
          fill={palette.b}
          opacity="0.16"
          filter={`url(#blur-${uid})`}
        />
        <circle
          cx={variant % 2 ? 358 : 106}
          cy={variant % 2 ? 106 : 350}
          r="64"
          fill={palette.c}
          opacity="0.12"
          filter={`url(#blur-${uid})`}
        />

        {/* orbit rings */}
        <g fill="none" stroke={`url(#ring-${uid})`}>
          <ellipse
            cx="230"
            cy="230"
            rx="176"
            ry="70"
            strokeWidth="1.4"
            opacity="0.55"
            transform={`rotate(${rotation} 230 230)`}
          />
          <ellipse
            cx="230"
            cy="230"
            rx="150"
            ry="118"
            strokeWidth="1"
            opacity="0.38"
            strokeDasharray="3 9"
            transform={`rotate(${rotation2} 230 230)`}
          />
          <ellipse
            cx="230"
            cy="230"
            rx="196"
            ry="96"
            strokeWidth="1"
            opacity="0.25"
            transform={`rotate(${rotation + 64} 230 230)`}
          />
        </g>

        {/* nodes */}
        <g>
          {nodes.map(([x, y], i) => {
            const color = [palette.a, palette.b, palette.c][i % 3];
            return (
              <g key={i}>
                <circle cx={x} cy={y} r="12" fill={color} opacity="0.16" filter={`url(#soft-${uid})`} />
                <circle cx={x} cy={y} r="3.4" fill={color} opacity="0.9" />
                <circle cx={x} cy={y} r="7" fill="none" stroke={color} strokeWidth="0.9" opacity="0.45" />
              </g>
            );
          })}
        </g>

        {/* centre glass orb */}
        <circle
          cx="230"
          cy="230"
          r="104"
          fill="#ffffff"
          fillOpacity="0.32"
          stroke={`url(#ring-${uid})`}
          strokeWidth="1.4"
        />
        <circle
          cx="230"
          cy="230"
          r="82"
          fill="none"
          stroke={palette.a}
          strokeOpacity="0.22"
          strokeDasharray="2 8"
        />

        {/* sparkles */}
        <g>
          {(
            [
              [46, 132, 8, palette.c],
              [408, 196, 6, palette.a],
              [362, 396, 9, palette.b],
              [120, 62, 5, palette.b],
              [64, 372, 6, palette.a],
            ] as [number, number, number, string][]
          ).map(([x, y, s, color], i) => (
            <path
              key={i}
              transform={`translate(${x} ${y}) scale(${s / 12})`}
              fill={color}
              opacity={i % 2 ? 0.55 : 0.75}
              d="M12 1.6c.7 5.1 2.7 7.1 7.8 7.8-5.1.7-7.1 2.7-7.8 7.8-.7-5.1-2.7-7.1-7.8-7.8 5.1-.7 7.1-2.7 7.8-7.8Z"
            />
          ))}
        </g>
      </svg>

      {/* floating glass chips + central icon */}
      <div className="pointer-events-none absolute inset-0">
        <span
          className="ai-visual-float absolute rounded-2xl border border-white/70 bg-white/70 p-2.5 shadow-[0_18px_40px_-22px_rgba(20,19,38,0.45)] backdrop-blur-md"
          style={{
            top: variant % 2 ? "auto" : "12%",
            bottom: variant % 2 ? "13%" : "auto",
            left: variant % 2 ? "2%" : "auto",
            right: variant % 2 ? "auto" : "4%",
            animationDelay: "-2.4s",
          }}
        >
          <span className="flex items-end gap-1">
            <span className="block h-3 w-1.5 rounded-full" style={{ background: palette.a }} />
            <span className="block h-5 w-1.5 rounded-full" style={{ background: palette.b }} />
            <span className="block h-8 w-1.5 rounded-full" style={{ background: palette.c }} />
          </span>
        </span>

        <span
          className="ai-visual-float absolute rounded-2xl border border-white/70 bg-white/70 px-2.5 py-2 shadow-[0_18px_40px_-22px_rgba(20,19,38,0.45)] backdrop-blur-md"
          style={{
            top: variant % 2 ? "16%" : "auto",
            bottom: variant % 2 ? "auto" : "18%",
            left: variant % 2 ? "auto" : "3%",
            right: variant % 2 ? "5%" : "auto",
            animationDelay: "-5.1s",
          }}
        >
          <Icon name="sparkles" size={18} style={{ color: palette.b }} />
        </span>

        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
          <span
            className="ai-visual-float flex h-[92px] w-[92px] items-center justify-center rounded-[26px] border border-white/80 bg-white/75 shadow-[0_26px_60px_-24px_rgba(20,19,38,0.5)] backdrop-blur-xl"
            style={{ color: palette.a }}
          >
            <Icon name={icon} size={40} />
          </span>
        </div>
      </div>
    </div>
  );
}
