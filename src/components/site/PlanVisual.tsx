/**
 * Transparent illustration for the closing panel. It shows what the scoped
 * plan actually contains, so the visual carries the same message as the copy.
 */
export function PlanVisual({ className = "" }: { className?: string }) {
  const font = "var(--font-body), ui-sans-serif, system-ui, sans-serif";

  const rows: { label: string; tint: string; ink: string }[] = [
    { label: "Technical audit and fixes", tint: "rgba(30, 77, 183,0.16)", ink: "#1E4DB7" },
    { label: "Opportunity sized in numbers", tint: "rgba(10, 37, 64,0.10)", ink: "#0A2540" },
    { label: "90-day delivery roadmap", tint: "rgba(30, 77, 183,0.10)", ink: "#1E4DB7" },
    { label: "Fixed cost, no long retainer", tint: "rgba(245, 247, 250,0.75)", ink: "#0A2540" },
  ];

  return (
    <svg
      viewBox="0 0 560 640"
      role="img"
      aria-label="A scoped plan showing a technical audit, opportunity sizing, a 90-day roadmap and a fixed cost, with a forecast chart and a no lock-in seal."
      className={className}
      style={{ fontFamily: font }}
    >
      <defs>
        <filter id="planShadow" x="-30%" y="-20%" width="160%" height="150%">
          <feDropShadow dx="0" dy="20" stdDeviation="20" floodColor="#0A2540" floodOpacity="0.18" />
        </filter>
        <linearGradient id="planArea" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1E4DB7" stopOpacity="0.22" />
          <stop offset="1" stopColor="#1E4DB7" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* document */}
      <rect
        x="48"
        y="40"
        width="464"
        height="500"
        rx="28"
        fill="#FFFFFF"
        stroke="#F5F7FA"
        strokeWidth="1.5"
        filter="url(#planShadow)"
      />

      {/* header */}
      <circle cx="84" cy="88" r="11" fill="#0A2540" />
      <path d="M79 88h10M84 83v10" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" />
      <text x="106" y="93" fontSize="17" fontWeight="700" fill="#0A2540">
        Scoped plan
      </text>
      <text x="106" y="110" fontSize="11" fill="#0A2540" fillOpacity="0.62">
        Prepared after the audit
      </text>

      {/* rows */}
      {rows.map((row, i) => {
        const y = 152 + i * 44;
        return (
          <g key={row.label}>
            <circle cx="86" cy={y} r="10" fill={row.tint} />
            <path
              d={`M81 ${y}l3.4 3.6L91 ${y - 4}`}
              fill="none"
              stroke={row.ink}
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <text x="108" y={y + 4} fontSize="13" fill="#0A2540">
              {row.label}
            </text>
          </g>
        );
      })}

      <line x1="84" y1="334" x2="476" y2="334" stroke="#F5F7FA" strokeWidth="1" />

      {/* chart */}
      <text x="84" y="362" fontSize="10" letterSpacing="1.4" fill="#0A2540" fillOpacity="0.62">
        FORECAST VISIBILITY
      </text>
      <path d="M84 446h392" stroke="#F5F7FA" strokeWidth="1" />
      <path
        d="M84 430l66-14 66 5 66-28 66 6 66-34 56-16V446H84Z"
        fill="url(#planArea)"
      />
      <path
        d="M84 430l66-14 66 5 66-28 66 6 66-34 56-16"
        fill="none"
        stroke="#1E4DB7"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="470" cy="349" r="5.5" fill="#1E4DB7" stroke="#FFFFFF" strokeWidth="2.5" />

      {/* timeline */}
      <line x1="104" y1="492" x2="456" y2="492" stroke="#F5F7FA" strokeWidth="2" strokeLinecap="round" />
      {[
        { x: 104, label: "30 days" },
        { x: 280, label: "60 days" },
        { x: 456, label: "90 days" },
      ].map((point) => (
        <g key={point.label}>
          <circle cx={point.x} cy="492" r="6" fill="#0A2540" stroke="#FFFFFF" strokeWidth="2.5" />
          <text x={point.x} y="516" fontSize="10.5" textAnchor="middle" fill="#0A2540" fillOpacity="0.62">
            {point.label}
          </text>
        </g>
      ))}

      {/* floating chips */}
      <g filter="url(#planShadow)">
        <rect x="40" y="552" width="150" height="38" rx="12" fill="#FFFFFF" stroke="#F5F7FA" />
        <circle cx="62" cy="571" r="7" fill="rgba(30, 77, 183,0.16)" />
        <path d="M59 571l2.4 2.5L66 568" fill="none" stroke="#1E4DB7" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        <text x="76" y="575" fontSize="12" fontWeight="600" fill="#0A2540">
          Written scope
        </text>
      </g>

      <g filter="url(#planShadow)">
        <rect x="398" y="236" width="150" height="38" rx="12" fill="#FFFFFF" stroke="#F5F7FA" />
        <circle cx="420" cy="255" r="7" fill="rgba(30, 77, 183,0.12)" />
        <path d="M417 255l2.4 2.5L424 252" fill="none" stroke="#1E4DB7" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        <text x="434" y="259" fontSize="12" fontWeight="600" fill="#0A2540">
          Plan you keep
        </text>
      </g>

      {/* seal */}
      <g filter="url(#planShadow)">
        <rect x="330" y="528" width="196" height="46" rx="14" fill="#F57C00" />
        <circle cx="356" cy="551" r="9" fill="#0A2540" />
        <path d="M352 551l3 3 6-6" fill="none" stroke="#F57C00" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <text x="372" y="556" fontSize="13" fontWeight="700" fill="#0A2540">
          No lock-in
        </text>
      </g>
    </svg>
  );
}
