const palettes = {
  plum: "#112D4E",
  lavender: "#3F72AF",
  rose: "#C4645A",
  gold: "#D9A05B",
};

type Star = {
  top?: string;
  bottom?: string;
  left?: string;
  right?: string;
  size: number;
  color: keyof typeof palettes;
  opacity: number;
  delay: string;
};

const layouts: Record<string, Star[]> = {
  hero: [
    { top: "18%", left: "6%", size: 16, color: "plum", opacity: 0.55, delay: "0s" },
    { top: "62%", left: "3%", size: 10, color: "lavender", opacity: 0.5, delay: "-1.6s" },
    { top: "12%", right: "30%", size: 12, color: "gold", opacity: 0.5, delay: "-3.1s" },
    { bottom: "18%", right: "8%", size: 14, color: "rose", opacity: 0.5, delay: "-2.3s" },
    { top: "40%", right: "2%", size: 8, color: "plum", opacity: 0.45, delay: "-4s" },
    { top: "8%", left: "42%", size: 7, color: "rose", opacity: 0.45, delay: "-5.2s" },
    { bottom: "10%", left: "18%", size: 6, color: "gold", opacity: 0.4, delay: "-3.8s" },
    { top: "74%", right: "26%", size: 7, color: "lavender", opacity: 0.4, delay: "-6.1s" },
    { top: "28%", left: "22%", size: 7, color: "gold", opacity: 0.5, delay: "-7.2s" },
    { bottom: "32%", right: "34%", size: 9, color: "plum", opacity: 0.45, delay: "-4.9s" },
    { top: "52%", left: "48%", size: 5, color: "rose", opacity: 0.5, delay: "-2.7s" },
    { bottom: "6%", right: "44%", size: 8, color: "lavender", opacity: 0.45, delay: "-6.8s" },
    { top: "38%", left: "1.5%", size: 15, color: "gold", opacity: 0.6, delay: "-3.3s" },
    { bottom: "28%", left: "2%", size: 11, color: "rose", opacity: 0.55, delay: "-5.1s" },
    { top: "56%", right: "1%", size: 13, color: "plum", opacity: 0.55, delay: "-1.4s" },
    { top: "9%", right: "12%", size: 10, color: "lavender", opacity: 0.5, delay: "-4.4s" },
  ],
  section: [
    { top: "14%", left: "2%", size: 12, color: "lavender", opacity: 0.5, delay: "-1s" },
    { top: "70%", left: "5%", size: 8, color: "rose", opacity: 0.45, delay: "-3.4s" },
    { top: "22%", right: "3%", size: 14, color: "plum", opacity: 0.45, delay: "-2.2s" },
    { bottom: "20%", right: "6%", size: 9, color: "gold", opacity: 0.45, delay: "-4.6s" },
    { top: "46%", left: "7%", size: 7, color: "gold", opacity: 0.4, delay: "-5.4s" },
    { bottom: "10%", right: "14%", size: 7, color: "lavender", opacity: 0.4, delay: "-2.8s" },
    { top: "60%", right: "2%", size: 6, color: "rose", opacity: 0.4, delay: "-6.3s" },
    { top: "8%", right: "22%", size: 6, color: "plum", opacity: 0.35, delay: "-1.9s" },
    { top: "34%", left: "13%", size: 7, color: "gold", opacity: 0.5, delay: "-7.1s" },
    { bottom: "32%", left: "30%", size: 8, color: "lavender", opacity: 0.45, delay: "-3.9s" },
    { top: "18%", right: "12%", size: 5, color: "rose", opacity: 0.5, delay: "-5.8s" },
    { bottom: "6%", left: "46%", size: 6, color: "plum", opacity: 0.45, delay: "-6.6s" },
  ],
  cta: [
    { top: "20%", left: "8%", size: 14, color: "gold", opacity: 0.55, delay: "-1.2s" },
    { bottom: "24%", left: "4%", size: 9, color: "lavender", opacity: 0.5, delay: "-3s" },
    { top: "18%", right: "6%", size: 11, color: "rose", opacity: 0.5, delay: "-2.4s" },
    { bottom: "18%", right: "3%", size: 15, color: "plum", opacity: 0.5, delay: "-4.2s" },
    { top: "50%", left: "16%", size: 6, color: "plum", opacity: 0.4, delay: "-5.5s" },
    { top: "34%", right: "20%", size: 6, color: "gold", opacity: 0.4, delay: "-3.7s" },
    { bottom: "8%", right: "30%", size: 7, color: "lavender", opacity: 0.4, delay: "-6.4s" },
    { top: "60%", left: "26%", size: 8, color: "gold", opacity: 0.5, delay: "-7.3s" },
    { top: "8%", right: "34%", size: 6, color: "plum", opacity: 0.45, delay: "-4.7s" },
    { bottom: "34%", right: "14%", size: 5, color: "rose", opacity: 0.5, delay: "-2.9s" },
  ],
};

export function Sparkles({
  variant = "section",
  className = "",
}: {
  variant?: keyof typeof layouts;
  className?: string;
}) {
  const limit = variant === "hero" ? 9 : variant === "cta" ? 6 : 7;
  const stars = (layouts[variant] ?? layouts.section).slice(0, limit);

  return (
    <div
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      aria-hidden="true"
    >
      {stars.map((star, i) => (
        <svg
          key={i}
          width={star.size}
          height={star.size}
          viewBox="0 0 24 24"
          className="sparkle absolute"
          style={{
            top: star.top,
            bottom: star.bottom,
            left: star.left,
            right: star.right,
            color: palettes[star.color],
            opacity: star.opacity,
            animationDelay: star.delay,
          }}
          fill="currentColor"
        >
          <path d="M12 1.6c.7 5.1 2.7 7.1 7.8 7.8-5.1.7-7.1 2.7-7.8 7.8-.7-5.1-2.7-7.1-7.8-7.8 5.1-.7 7.1-2.7 7.8-7.8Z" />
        </svg>
      ))}
    </div>
  );
}
