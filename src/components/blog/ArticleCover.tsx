import { BLOG_CATEGORIES, categoryNumber } from "@/lib/blog";

const stroke = "rgba(243,245,248,0.55)";
const faint = "rgba(243,245,248,0.28)";
const accent = "#E24706";

function Motif({ category }: { category: string }) {
  switch (category) {
    case "AI search":
      return (
        <g fill="none">
          <ellipse cx="208" cy="108" rx="88" ry="48" stroke={faint} strokeWidth="1" />
          <ellipse cx="208" cy="108" rx="58" ry="32" stroke={stroke} strokeWidth="1.2" />
          <ellipse cx="208" cy="108" rx="26" ry="14" stroke={accent} strokeWidth="1.5" />
          <path d="M208 108 L292 108" stroke={accent} strokeWidth="1" strokeDasharray="4 6" />
          <circle cx="292" cy="108" r="4.5" fill={accent} />
          <circle cx="208" cy="60" r="3.5" fill="#F3F5F8" />
          <circle cx="126" cy="108" r="3" fill={accent} />
          <circle cx="246" cy="140" r="3" fill={faint} />
        </g>
      );
    case "LLM optimisation":
      return (
        <g>
          <g fill="none" stroke={stroke} strokeWidth="1.2" strokeLinejoin="round">
            <path d="M156 58 L208 100 L156 142" />
            <path d="M208 100 L258 72 L258 128" />
            <path d="M258 72 L300 100 L258 128" />
            <path d="M156 58 L258 72 M156 142 L258 128" stroke={faint} strokeWidth="1" />
          </g>
          <g fill={accent}>
            <circle cx="156" cy="58" r="4" />
            <circle cx="156" cy="142" r="4" />
            <circle cx="258" cy="128" r="4.5" />
          </g>
          <g fill="#F3F5F8">
            <circle cx="208" cy="100" r="4.5" />
            <circle cx="258" cy="72" r="4" />
            <circle cx="300" cy="100" r="4" />
          </g>
        </g>
      );
    case "AEO":
      return (
        <g fill="none">
          <rect x="174" y="48" width="114" height="78" rx="18" stroke={stroke} strokeWidth="1.3" />
          <path
            d="M196 126 L186 150 L218 126"
            stroke={stroke}
            strokeWidth="1.3"
            strokeLinejoin="round"
          />
          <path d="M196 74 H262 M196 91 H246 M196 108 H226" stroke={faint} strokeWidth="1.4" />
          <path
            d="M272 36 L277 24 L282 36 L294 41 L282 46 L277 58 L272 46 L260 41 Z"
            fill={accent}
          />
          <circle cx="302" cy="104" r="4" fill="#F3F5F8" />
        </g>
      );
    case "Local SEO":
      return (
        <g fill="none">
          <circle cx="222" cy="96" r="58" stroke={faint} strokeWidth="1" strokeDasharray="3 7" />
          <circle cx="222" cy="96" r="38" stroke={stroke} strokeWidth="1.1" />
          <path
            d="M222 144 C206 126 196 112 196 96 A26 26 0 1 1 248 96 C248 112 238 126 222 144 Z"
            stroke={stroke}
            strokeWidth="1.3"
            strokeLinejoin="round"
          />
          <circle cx="222" cy="96" r="7" fill={accent} />
          <path d="M170 136 L190 150 M274 58 L292 48" stroke={faint} strokeWidth="1.2" />
          <circle cx="294" cy="46" r="3.5" fill={accent} />
        </g>
      );
    case "Technical SEO":
      return (
        <g fill="none">
          <rect x="164" y="46" width="126" height="98" rx="10" stroke={stroke} strokeWidth="1.2" />
          <path d="M164 68 H290" stroke={faint} strokeWidth="1.1" />
          <g fill={accent}>
            <circle cx="177" cy="57" r="2.4" />
            <circle cx="186" cy="57" r="2.4" />
          </g>
          <circle cx="195" cy="57" r="2.4" fill={faint} />
          <path
            d="M206 91 L192 106 L206 121 M240 91 L254 106 L240 121 M229 84 L217 128"
            stroke={stroke}
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M166 164 H288" stroke={faint} strokeWidth="1" strokeDasharray="2 6" />
        </g>
      );
    case "Content":
      return (
        <g fill="none">
          <rect x="176" y="54" width="88" height="112" rx="10" stroke={faint} strokeWidth="1.1" />
          <rect x="188" y="42" width="88" height="112" rx="10" stroke={stroke} strokeWidth="1.2" />
          <path d="M206 74 H258 M206 92 H258 M206 110 H242" stroke={faint} strokeWidth="1.4" />
          <path
            d="M246 132 L274 104 L284 114 L256 142 L240 146 Z"
            stroke={accent}
            strokeWidth="1.3"
            strokeLinejoin="round"
          />
          <path d="M268 110 L278 120" stroke={accent} strokeWidth="1.3" />
        </g>
      );
    case "Paid media":
      return (
        <g fill="none">
          <g stroke={stroke} strokeWidth="1.2">
            <rect x="168" y="106" width="18" height="38" rx="3" />
            <rect x="198" y="88" width="18" height="56" rx="3" />
            <rect x="228" y="68" width="18" height="76" rx="3" />
            <rect x="258" y="46" width="18" height="98" rx="3" />
          </g>
          <path
            d="M170 86 L212 66 L242 74 L288 40"
            stroke={accent}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="288" cy="40" r="4.5" fill={accent} />
        </g>
      );
    case "Strategy":
      return (
        <g fill="none">
          <circle cx="228" cy="100" r="56" stroke={stroke} strokeWidth="1.2" />
          <circle cx="228" cy="100" r="42" stroke={faint} strokeWidth="1" strokeDasharray="2 7" />
          <path
            d="M228 38 V54 M228 146 V162 M166 100 H182 M274 100 H290"
            stroke={stroke}
            strokeWidth="1.2"
          />
          <path d="M250 78 L237 113 L206 122 L219 87 Z" stroke={accent} strokeWidth="1.4" />
          <circle cx="228" cy="100" r="4" fill={accent} />
        </g>
      );
    case "Case notes":
      return (
        <g fill="none">
          <rect x="184" y="48" width="94" height="110" rx="10" stroke={stroke} strokeWidth="1.2" />
          <rect
            x="212"
            y="38"
            width="38"
            height="18"
            rx="6"
            fill="#111111"
            stroke={stroke}
            strokeWidth="1.2"
          />
          <path
            d="M202 82 l6 6 10-12 M202 108 l6 6 10-12 M202 134 l6 6 10-12"
            stroke={accent}
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M228 86 H262 M228 112 H262 M228 138 H252" stroke={faint} strokeWidth="1.4" />
          <circle cx="280" cy="64" r="4" fill={accent} />
        </g>
      );
    case "Social media":
      return (
        <g fill="none">
          <circle cx="184" cy="100" r="17" stroke={stroke} strokeWidth="1.2" />
          <circle cx="256" cy="64" r="15" stroke={stroke} strokeWidth="1.2" />
          <circle cx="256" cy="136" r="15" stroke={stroke} strokeWidth="1.2" />
          <path d="M199 92 L242 69 M199 108 L242 131" stroke={faint} strokeWidth="1.2" />
          <path
            d="M184 76 C168 76 168 100 184 100 C200 100 200 124 184 124"
            stroke={accent}
            strokeWidth="1.3"
            strokeLinecap="round"
          />
          <circle cx="256" cy="64" r="4" fill={accent} />
          <circle cx="256" cy="136" r="4" fill="#F3F5F8" />
        </g>
      );
    case "Web & CRO":
      return (
        <g fill="none">
          <rect x="166" y="46" width="124" height="98" rx="10" stroke={stroke} strokeWidth="1.2" />
          <path d="M166 66 H290" stroke={faint} strokeWidth="1.1" />
          <g fill={accent}>
            <circle cx="179" cy="56" r="2.4" />
            <circle cx="188" cy="56" r="2.4" />
          </g>
          <circle cx="197" cy="56" r="2.4" fill={faint} />
          <path
            d="M190 82 H266 L240 108 V134 L216 144 V108 Z"
            stroke={accent}
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <path d="M224 92 H240 M228 104 H236" stroke={faint} strokeWidth="1.3" />
          <path d="M170 162 H286" stroke={faint} strokeWidth="1" strokeDasharray="2 6" />
        </g>
      );
    default:
      return (
        <g fill="none">
          <circle cx="228" cy="100" r="44" stroke={stroke} strokeWidth="1.2" />
          <path d="M228 62 V138 M190 100 H266" stroke={faint} strokeWidth="1.1" />
          <circle cx="228" cy="100" r="6" fill={accent} />
        </g>
      );
  }
}

/**
 * Cohesive editorial cover art for articles. Pure CSS + inline SVG so it adds
 * no image requests, stays crisp on every display and carries no meaning on
 * its own (marked aria-hidden; titles are always visible next to it).
 */
export function ArticleCover({
  category,
  className = "",
}: {
  category: string;
  className?: string;
}) {
  const number = categoryNumber(category);
  const total = BLOG_CATEGORIES.length;

  return (
    <div
      aria-hidden="true"
      className={`relative isolate overflow-hidden bg-[#111111] ${className}`}
    >
      <div className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-[1.04]">
        <div className="absolute inset-0 bg-[radial-gradient(120%_120%_at_92%_0%,rgba(226,71,6,0.46)_0%,rgba(226,71,6,0)_55%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(85%_85%_at_0%_100%,rgba(226,71,6,0.16)_0%,rgba(226,71,6,0)_62%)]" />
        <div className="hairline-grid absolute inset-0 opacity-50" />
        <svg
          viewBox="0 0 320 200"
          preserveAspectRatio="xMidYMid slice"
          className="absolute inset-0 h-full w-full"
        >
          <Motif category={category} />
        </svg>
        <span className="absolute -bottom-3 right-3 select-none text-[5.4rem] font-extrabold leading-none tracking-[-0.08em] text-white/[0.07]">
          {String(number).padStart(2, "0")}
        </span>
        <span className="absolute left-4 top-4 font-mono text-[0.64rem] font-medium tracking-[0.12em] text-white/55">
          {String(number).padStart(2, "0")} / {String(total).padStart(2, "0")}
        </span>
      </div>
    </div>
  );
}
