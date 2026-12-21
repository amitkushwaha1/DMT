const chips = [
  { label: "ChatGPT", dot: "#1E4DB7", className: "left-[0%] top-[16%]", delay: "0s" },
  { label: "Gemini", dot: "#1E4DB7", className: "right-[0%] top-[8%]", delay: "1.2s" },
  { label: "Google AI", dot: "#1E4DB7", className: "left-[-2%] top-[50%]", delay: "2.1s" },
  { label: "Perplexity", dot: "#1E4DB7", className: "right-[-2%] top-[44%]", delay: "0.6s" },
  { label: "Claude", dot: "#1E4DB7", className: "left-[8%] bottom-[10%]", delay: "1.7s" },
  { label: "DeepSeek", dot: "#1E4DB7", className: "right-[6%] bottom-[6%]", delay: "2.6s" },
];

export function AiOrb() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[520px]">
      {/* glow */}
      <div
        className="absolute inset-[6%] rounded-full bg-[radial-gradient(circle,rgba(30, 77, 183,0.25),rgba(30, 77, 183,0.10)_45%,transparent_70%)] blur-2xl"
        aria-hidden="true"
      />

      {/* connectors */}
      <svg viewBox="0 0 500 500" className="absolute inset-0 h-full w-full" aria-hidden="true">
        <g stroke="#F5F7FA" strokeWidth="1" strokeDasharray="4 7" fill="none" opacity="0.5">
          <path d="M250 250 L90 120" />
          <path d="M250 250 L408 92" />
          <path d="M250 250 L48 262" />
          <path d="M250 250 L452 236" />
          <path d="M250 250 L120 420" />
          <path d="M250 250 L396 434" />
        </g>
      </svg>

      {/* sphere */}
      <div className="orb-float absolute inset-[11%]">
        <div className="relative h-full w-full overflow-hidden rounded-full bg-[radial-gradient(circle_at_34%_28%,#F5F7FA_0%,#F5F7FA_24%,#1E4DB7_50%,#1E4DB7_74%,#0A2540_100%)] shadow-[inset_-30px_-40px_80px_rgba(6, 23, 43,0.5),inset_18px_20px_60px_rgba(245, 247, 250,0.45),0_60px_90px_-50px_rgba(10, 37, 64,0.6)]">
          {/* dotted texture */}
          <div
            className="absolute inset-0 rounded-full opacity-30 [background-image:radial-gradient(#0A2540_1px,transparent_1.4px)] [background-size:17px_17px] [mask-image:radial-gradient(circle_at_38%_34%,#0A2540_30%,transparent_72%)]"
            aria-hidden="true"
          />
          {/* longitude rings */}
          <div className="absolute inset-[6%] rounded-full border border-[#0A2540]/25 [transform:rotate(-18deg)_scaleY(0.42)]" aria-hidden="true" />
          <div className="absolute inset-[2%] rounded-full border border-[#0A2540]/20 [transform:rotate(16deg)_scaleY(0.58)]" aria-hidden="true" />
          <div className="absolute inset-[18%] rounded-full border border-[#F5F7FA]/25 [transform:rotate(-8deg)_scaleY(0.7)]" aria-hidden="true" />
          {/* highlight */}
          <div className="absolute left-[20%] top-[14%] h-[24%] w-[30%] rounded-full bg-white/35 blur-2xl" aria-hidden="true" />
        </div>
      </div>

      {/* floor shadow */}
      <div
        className="absolute inset-x-[22%] bottom-[2%] h-[8%] rounded-[50%] bg-[#0A2540]/25 blur-xl"
        aria-hidden="true"
      />

      {/* platform chips */}
      {chips.map((chip) => (
        <span
          key={chip.label}
          className={`orb-chip absolute ${chip.className} inline-flex items-center gap-1.5 rounded-full border border-line bg-white/95 px-3 py-1.5 text-[0.72rem] font-medium text-[#0A2540] shadow-[0_10px_24px_-14px_rgba(10, 37, 64,0.5)] backdrop-blur`}
          style={{ animationDelay: chip.delay }}
        >
          <span
            className="h-2 w-2 rounded-full"
            style={{ backgroundColor: chip.dot }}
            aria-hidden="true"
          />
          {chip.label}
        </span>
      ))}
    </div>
  );
}
