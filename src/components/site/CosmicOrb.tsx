import Image from "next/image";
import type { CSSProperties } from "react";

const platforms = [
  { name: "ChatGPT", logo: "/logos/chatgpt.svg", orbit: 0, delay: 0, accent: "#10A37F", full: false, dark: false, blend: false },
  { name: "Gemini", logo: "/logos/gemini.svg", orbit: 0, delay: 6.29, accent: "#4285F4", full: false, dark: false, blend: false },
  { name: "Perplexity", logo: "/logos/perplexity.svg", orbit: 0, delay: 12.57, accent: "#20B2AA", full: false, dark: false, blend: false },
  { name: "Claude", logo: "/logos/claude.svg", orbit: 0, delay: 18.86, accent: "#D97757", full: false, dark: false, blend: false },
  { name: "DeepSeek", logo: "/logos/deepseek.svg", orbit: 0, delay: 25.14, accent: "#4D6BFE", full: false, dark: false, blend: false },
  { name: "Grok", logo: "/logos/grok-official.jpg", orbit: 0, delay: 31.43, accent: "#E5E7EB", full: false, dark: false, blend: true },
  { name: "Copilot", logo: "/logos/copilot.svg", orbit: 0, delay: 37.71, accent: "#2563EB", full: false, dark: false, blend: false },
];

const SPEED = 44;

/* ---------- spiral galaxy geometry ---------- */
type Dot = { x: number; y: number; r: number; o: number; c: string };

const palette = ["#e8f1ff", "#a8ceff", "#a78bfa", "#7dd3fc", "#f0abfc", "#ffffff"];

function armDots(arm: number): Dot[] {
  const dots: Dot[] = [];
  for (let i = 0; i < 64; i++) {
    const t = i / 63;
    const radius = 30 + t * 196;
    const angle = (arm * 120 + t * 210) * (Math.PI / 180);
    const jitter = (((i * 37) % 13) / 13 - 0.5) * 1.4;
    const r = radius + jitter * 16;
    const a = angle + jitter * 0.05;
    dots.push({
      x: Math.cos(a) * r,
      y: Math.sin(a) * r,
      r: 1.3 + (1 - t) * 2.6,
      o: 0.62 + (1 - t) * 0.38,
      c: palette[(i + arm * 2) % palette.length],
    });
  }
  return dots;
}

const arms = [0, 1, 2].map((i) => ({ i, dots: armDots(i) }));

/* ---------- drifting AI data points (3D depth) ---------- */
const particles = Array.from({ length: 44 }).map((_, i) => {
  const angle = ((i * 137.508) % 360) * (Math.PI / 180);
  const radius = 8 + ((i * 41) % 44);
  const depth = 0.42 + ((i * 17) % 10) / 13;
  return {
    x: 50 + Math.cos(angle) * radius,
    y: 50 + Math.sin(angle) * radius * 0.82,
    size: 1.4 + depth * 2.4,
    dx: Math.cos(angle + 1.15) * (24 + ((i * 13) % 48)),
    dy: Math.sin(angle + 1.15) * (20 + ((i * 11) % 42)),
    dur: 9 + ((i * 7) % 9),
    delay: -((i * 3) % 14),
    color:
      i % 6 === 0 ? "#c4b5fd" : i % 4 === 0 ? "#7dd3fc" : i % 9 === 0 ? "#f0abfc" : "#eaf2ff",
    blur: depth < 0.58 ? 1.3 : depth < 0.72 ? 0.6 : 0,
    opacity: 0.45 + depth * 0.45,
    z: Math.round((depth - 0.75) * 160),
  };
});

export function CosmicOrb() {
  return (
    <div className="relative mx-auto w-full max-w-[560px]">
      {/* deep-space stage */}
      <div
        className="absolute inset-0 overflow-hidden rounded-[26px] bg-[linear-gradient(168deg,#03060f_0%,#070d26_38%,#0b1238_68%,#150d33_100%)] shadow-[0_46px_90px_-46px_rgba(4,8,24,0.8)] ring-1 ring-white/10"
        aria-hidden="true"
      >
        <div className="absolute -left-[18%] -top-[22%] h-[70%] w-[70%] rounded-full bg-[radial-gradient(circle,rgba(108,76,241,0.5),transparent_66%)] blur-2xl" />
        <div className="absolute -right-[16%] top-[8%] h-[64%] w-[64%] rounded-full bg-[radial-gradient(circle,rgba(37,99,235,0.45),transparent_68%)] blur-2xl" />
        <div className="absolute bottom-[-18%] left-[16%] h-[58%] w-[58%] rounded-full bg-[radial-gradient(circle,rgba(236,72,153,0.22),transparent_70%)] blur-2xl" />
        <div className="absolute bottom-[-10%] right-[-6%] h-[46%] w-[46%] rounded-full bg-[radial-gradient(circle,rgba(45,212,191,0.16),transparent_70%)] blur-2xl" />
      </div>

      <div className="cosmic-scene relative aspect-square w-full overflow-hidden rounded-[26px]">
        {/* dense star field */}
        <svg viewBox="0 0 600 600" className="absolute inset-0 h-full w-full" aria-hidden="true">
          {Array.from({ length: 150 }).map((_, i) => {
            const x = (i * 137.508 + ((i * 29) % 17)) % 600;
            const y = (i * 79.31 + ((i * 53) % 31)) % 600;
            const big = i % 13 === 0;
            const mid = i % 5 === 0;
            const r = big ? 2.2 : mid ? 1.3 : 0.75;
            return (
              <g key={i}>
                {big && <circle cx={x} cy={y} r={7} fill="#c7d2fe" opacity="0.16" />}
                <circle
                  cx={x}
                  cy={y}
                  r={r}
                  fill={i % 11 === 0 ? "#f0abfc" : i % 7 === 0 ? "#a8ceff" : "#f2f6ff"}
                  opacity={0.42 + (i % 6) * 0.1}
                  className="cosmic-star"
                  style={{ animationDelay: `${(i % 11) * 0.6}s` }}
                />
              </g>
            );
          })}
        </svg>

        {/* galactic core glow */}
        <div
          className="pointer-events-none absolute left-1/2 top-1/2 z-0 h-[66%] w-[66%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(191,219,254,0.4),rgba(129,140,248,0.26)_30%,rgba(76,29,149,0.16)_54%,transparent_74%)] blur-xl"
          aria-hidden="true"
        />

        {/* spiral arms */}
        <svg viewBox="0 0 600 600" className="absolute inset-0 z-0 h-full w-full" aria-hidden="true">
          <defs>
            <radialGradient id="discGlow">
              <stop offset="0" stopColor="#a5b4fc" stopOpacity="0.32" />
              <stop offset="0.55" stopColor="#6d28d9" stopOpacity="0.18" />
              <stop offset="1" stopColor="#312e81" stopOpacity="0" />
            </radialGradient>
          </defs>
          <g transform="translate(300 302) rotate(-14) scale(1.16 0.66)">
            <ellipse cx="0" cy="0" rx="252" ry="152" fill="url(#discGlow)" opacity="0.4" />
            {arms.map((arm) => (
              <g
                key={arm.i}
                className="galaxy-arm"
                style={{ animationDuration: `${150 + arm.i * 22}s` }}
              >
                {arm.dots.map((d, i) => (
                  <circle key={i} cx={d.x} cy={d.y} r={d.r} fill={d.c} opacity={d.o} />
                ))}
              </g>
            ))}
            <g className="galaxy-arm" style={{ animationDuration: "96s", opacity: 0.55 }}>
              {armDots(0)
                .slice(0, 30)
                .map((d, i) => (
                  <circle key={i} cx={d.x * 0.58} cy={d.y * 0.58} r={d.r * 0.7} fill="#ffffff" opacity={d.o * 0.8} />
                ))}
            </g>
          </g>
        </svg>

        {/* cosmos behind the hands: nebula clouds + soft dark halo for contrast */}
        <div
          className="pointer-events-none absolute left-1/2 top-1/2 z-10 h-[74%] w-[74%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(3,6,18,0.62),rgba(8,14,40,0.38)_46%,transparent_72%)] blur-2xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute left-[46%] top-[40%] z-10 h-[46%] w-[46%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(139,92,246,0.45),transparent_68%)] blur-2xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute left-[64%] top-[62%] z-10 h-[36%] w-[36%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.32),transparent_70%)] blur-2xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute left-[34%] top-[66%] z-10 h-[30%] w-[30%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(236,72,153,0.24),transparent_72%)] blur-2xl"
          aria-hidden="true"
        />

        {/* human + AI handshake floating in the universe */}
        <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center">
          <Image
            src="/images/hands-cosmic.webp"
            alt="A human hand clasping a robotic hand, floating in deep space"
            width={640}
            height={640}
            priority
            sizes="(min-width: 1024px) 430px, 300px"
            className="h-auto w-[92%] max-w-[480px]"
          />
        </div>

        {/* drifting AI data points */}
        <div
          className="pointer-events-none absolute inset-0 z-[25]"
          style={{ perspective: "760px" }}
          aria-hidden="true"
        >
          {particles.map((p, i) => (
            <span
              key={i}
              className="cosmic-dust absolute rounded-full"
              style={
                {
                  left: `${p.x}%`,
                  top: `${p.y}%`,
                  width: `${p.size}px`,
                  height: `${p.size}px`,
                  background: p.color,
                  boxShadow: `0 0 ${p.size * 3.2}px ${p.color}`,
                  filter: p.blur ? `blur(${p.blur}px)` : undefined,
                  animationDuration: `${p.dur}s`,
                  animationDelay: `${p.delay}s`,
                  "--dx": `${p.dx}px`,
                  "--dy": `${p.dy}px`,
                  "--dz": `${p.z}px`,
                } as CSSProperties
              }
            />
          ))}
        </div>

        {/* cosmic orbital trails — stardust, not flat blue rings */}
        <svg
          viewBox="0 0 600 600"
          className="pointer-events-none absolute inset-0 z-10 h-full w-full"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="orbitTrail" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#ffffff" stopOpacity="0.04" />
              <stop offset="0.3" stopColor="#c4b5fd" stopOpacity="0.55" />
              <stop offset="0.55" stopColor="#7dd3fc" stopOpacity="0.38" />
              <stop offset="0.82" stopColor="#f0abfc" stopOpacity="0.34" />
              <stop offset="1" stopColor="#ffffff" stopOpacity="0.04" />
            </linearGradient>
            <filter id="orbitGlow" x="-40%" y="-40%" width="180%" height="180%">
              <feGaussianBlur stdDeviation="2.2" result="b" />
              <feMerge>
                <feMergeNode in="b" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          <g transform="rotate(-14 300 300)" filter="url(#orbitGlow)">
            {[
              { rx: 246, ry: 94, o: 0.55 },
              { rx: 210, ry: 80, o: 0.46 },
              { rx: 174, ry: 66, o: 0.4 },
            ].map((ring, i) => (
              <g key={i}>
                <ellipse
                  cx="300"
                  cy="302"
                  rx={ring.rx}
                  ry={ring.ry}
                  fill="none"
                  stroke="url(#orbitTrail)"
                  strokeWidth="1.15"
                  strokeDasharray="1.5 9"
                  strokeLinecap="round"
                  opacity={ring.o}
                />
                <ellipse
                  cx="300"
                  cy="302"
                  rx={ring.rx}
                  ry={ring.ry}
                  fill="none"
                  stroke="url(#orbitTrail)"
                  strokeWidth="0.5"
                  strokeDasharray="0.5 20"
                  strokeLinecap="round"
                  opacity={ring.o * 0.65}
                />
              </g>
            ))}
          </g>
        </svg>

        {/* shooting stars */}
        <div className="pointer-events-none absolute inset-0 z-10" aria-hidden="true">
          <span className="shooting-star absolute left-[16%] top-[18%] h-px w-24 bg-[linear-gradient(90deg,transparent,#cfe0ff)]" />
          <span
            className="shooting-star absolute right-[12%] top-[30%] h-px w-16 bg-[linear-gradient(90deg,transparent,#e9d5ff)]"
            style={{ animationDelay: "4.5s", animationDuration: "11s" }}
          />
        </div>

        {/* light circular interlink connecting every AI platform */}
        <svg
          viewBox="0 0 600 600"
          className="pointer-events-none absolute inset-0 z-[24] h-full w-full"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="aiNet" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#E7C27A" stopOpacity="0.5" />
              <stop offset="0.35" stopColor="#cfe0ff" stopOpacity="0.7" />
              <stop offset="0.65" stopColor="#a8ceff" stopOpacity="0.55" />
              <stop offset="1" stopColor="#c4b5fd" stopOpacity="0.45" />
            </linearGradient>
            <filter id="netGlow" x="-40%" y="-40%" width="180%" height="180%">
              <feGaussianBlur stdDeviation="1.8" result="b" />
              <feMerge>
                <feMergeNode in="b" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* mobile orbit: 80% */}
          <g className="sm:hidden">
            <circle cx="300" cy="300" r="240" fill="none" stroke="#cfe0ff" strokeWidth="0.6" opacity="0.16" />
            <circle
              cx="300"
              cy="300"
              r="240"
              fill="none"
              stroke="url(#aiNet)"
              strokeWidth="2"
              strokeDasharray="0.5 7"
              strokeLinecap="round"
              opacity="0.8"
              filter="url(#netGlow)"
              className="network-flow"
            />
          </g>

          {/* desktop orbit: 84% */}
          <g className="hidden sm:block">
            <circle cx="300" cy="300" r="252" fill="none" stroke="#cfe0ff" strokeWidth="0.6" opacity="0.16" />
            <circle
              cx="300"
              cy="300"
              r="252"
              fill="none"
              stroke="url(#aiNet)"
              strokeWidth="2"
              strokeDasharray="0.5 7"
              strokeLinecap="round"
              opacity="0.8"
              filter="url(#netGlow)"
              className="network-flow"
            />
          </g>
        </svg>

        {/* orbiting platform orbs */}
        {platforms.map((p) => {
          const dur = SPEED;
          return (
            <div
              key={p.name}
              className={`cosmic-orbit cosmic-orbit-${p.orbit} absolute left-1/2 top-1/2 z-30`}
              style={{
                animationDuration: `${dur}s`,
                animationDelay: `-${p.delay}s`,
              }}
            >
              <div className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2">
                <div
                  className="cosmic-counter"
                  style={{ animationDuration: `${dur}s`, animationDelay: `-${p.delay}s` }}
                >
                  <div className="cosmic-badge relative flex flex-col items-center">
                    <span
                      className={`flex h-9 w-9 items-center justify-center overflow-hidden rounded-full sm:h-10 sm:w-10 ${
                        p.dark
                          ? "bg-[#0b0b14] ring-2 ring-white/25"
                          : p.full
                            ? ""
                            : "bg-white ring-2 ring-white/40"
                      }`}
                      style={{
                        boxShadow: `0 0 22px -2px ${p.accent}99, 0 10px 26px -12px rgba(2,6,18,0.95)`,
                      }}
                    >
                      <Image
                        src={p.logo}
                        alt=""
                        width={p.full ? 40 : 20}
                        height={p.full ? 40 : 20}
                        unoptimized
                        className={
                          p.full
                            ? "h-full w-full object-cover"
                            : p.blend
                              ? "h-5 w-5 object-contain mix-blend-multiply sm:h-[1.4rem] sm:w-[1.4rem]"
                              : p.dark
                                ? "h-[1.35rem] w-[1.35rem] object-contain sm:h-6 sm:w-6"
                                : "h-5 w-5 object-contain sm:h-[1.4rem] sm:w-[1.4rem]"
                        }
                      />
                    </span>
                    <span className="absolute top-full mt-0.5 whitespace-nowrap rounded-full bg-[#050a1a]/85 px-1.5 py-0 text-[0.5rem] font-medium leading-[1.35] tracking-[0.04em] text-white/90 ring-1 ring-white/10 sm:text-[0.55rem]">
                      {p.name}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}


      </div>
    </div>
  );
}
