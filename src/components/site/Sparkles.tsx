const palettes = {
  blue: "#6d46e8",
  violet: "#a78bfa",
  cyan: "#e0577a",
  amber: "#e8a33d",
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
    { top: "18%", left: "6%", size: 16, color: "blue", opacity: 0.5, delay: "0s" },
    { top: "62%", left: "3%", size: 10, color: "violet", opacity: 0.45, delay: "-1.6s" },
    { top: "12%", right: "30%", size: 12, color: "cyan", opacity: 0.4, delay: "-3.1s" },
    { bottom: "18%", right: "8%", size: 14, color: "amber", opacity: 0.4, delay: "-2.3s" },
    { top: "40%", right: "2%", size: 8, color: "blue", opacity: 0.4, delay: "-4s" },
  ],
  section: [
    { top: "14%", left: "2%", size: 12, color: "violet", opacity: 0.45, delay: "-1s" },
    { top: "70%", left: "5%", size: 8, color: "cyan", opacity: 0.4, delay: "-3.4s" },
    { top: "22%", right: "3%", size: 14, color: "blue", opacity: 0.4, delay: "-2.2s" },
    { bottom: "20%", right: "6%", size: 9, color: "amber", opacity: 0.4, delay: "-4.6s" },
    { top: "46%", left: "7%", size: 7, color: "amber", opacity: 0.35, delay: "-5.4s" },
    { bottom: "10%", right: "14%", size: 7, color: "violet", opacity: 0.35, delay: "-2.8s" },
  ],
  cta: [
    { top: "20%", left: "8%", size: 14, color: "cyan", opacity: 0.45, delay: "-1.2s" },
    { bottom: "24%", left: "4%", size: 9, color: "violet", opacity: 0.4, delay: "-3s" },
    { top: "18%", right: "6%", size: 11, color: "amber", opacity: 0.4, delay: "-2.4s" },
    { bottom: "18%", right: "3%", size: 15, color: "blue", opacity: 0.4, delay: "-4.2s" },
  ],
};

export function Sparkles({
  variant = "section",
  className = "",
}: {
  variant?: keyof typeof layouts;
  className?: string;
}) {
  const stars = layouts[variant] ?? layouts.section;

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
