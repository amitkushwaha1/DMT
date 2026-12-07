/**
 * Transparent illustration for the closing panel. It shows what the scoped
 * plan actually contains, so the visual carries the same message as the copy.
 */
export function PlanVisual({ className = "" }: { className?: string }) {
  const font = "var(--font-body), ui-sans-serif, system-ui, sans-serif";

  const rows: { label: string; tint: string; ink: string }[] = [
    { label: "Technical audit and fixes", tint: "rgba(63,114,175,0.16)", ink: "#35649b" },
    { label: "Opportunity sized in numbers", tint: "rgba(17,45,78,0.10)", ink: "#112d4e" },
    { label: "90-day delivery roadmap", tint: "rgba(63,114,175,0.10)", ink: "#3f72af" },
    { label: "Fixed cost, no long retainer", tint: "rgba(219,226,239,0.75)", ink: "#112d4e" },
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
          <feDropShadow dx="0" dy="20" stdDeviation="20" floodColor="#112D4E" floodOpacity="0.18" />
        </filter>
        <linearGradient id="planArea" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3F72AF" stopOpacity="0.22" />
          <stop offset="1" stopColor="#3F72AF" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* document */}
      <rect
        x="48"
        y="40"
        width="464"
        height="500"
        rx="28"
        fill="#F9F7F7"
        stroke="#DBE2EF"
        strokeWidth="1.5"
        filter="url(#planShadow)"
      />

      {/* header */}
      <circle cx="84" cy="88" r="11" fill="#112D4E" />
      <path d="M79 88h10M84 83v10" stroke="#F9F7F7" strokeWidth="1.6" strokeLinecap="round" />
      <text x="106" y="93" fontSize="17" fontWeight="700" fill="#112D4E">
        Scoped plan
      </text>
      <text x="106" y="110" fontSize="11" fill="#112D4E" fillOpacity="0.62">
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
            <text x="108" y={y + 4} fontSize="13" fill="#112D4E">
              {row.label}
            </text>
          </g>
        );
      })}

      <line x1="84" y1="334" x2="476" y2="334" stroke="#DBE2EF" strokeWidth="1" />

      {/* chart */}
      <text x="84" y="362" fontSize="10" letterSpacing="1.4" fill="#112D4E" fillOpacity="0.62">
        FORECAST VISIBILITY
      </text>
      <path d="M84 446h392" stroke="#DBE2EF" strokeWidth="1" />
      <path
        d="M84 430l66-14 66 5 66-28 66 6 66-34 56-16V446H84Z"
        fill="url(#planArea)"
      />
      <path
        d="M84 430l66-14 66 5 66-28 66 6 66-34 56-16"
        fill="none"
        stroke="#3F72AF"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="470" cy="349" r="5.5" fill="#3F72AF" stroke="#F9F7F7" strokeWidth="2.5" />

      {/* timeline */}
      <line x1="104" y1="492" x2="456" y2="492" stroke="#DBE2EF" strokeWidth="2" strokeLinecap="round" />
      {[
        { x: 104, label: "30 days" },
        { x: 280, label: "60 days" },
        { x: 456, label: "90 days" },
      ].map((point) => (
        <g key={point.label}>
          <circle cx={point.x} cy="492" r="6" fill="#112D4E" stroke="#F9F7F7" strokeWidth="2.5" />
          <text x={point.x} y="516" fontSize="10.5" textAnchor="middle" fill="#112D4E" fillOpacity="0.62">
            {point.label}
          </text>
        </g>
      ))}

      {/* floating chips */}
      <g filter="url(#planShadow)">
        <rect x="40" y="552" width="150" height="38" rx="12" fill="#F9F7F7" stroke="#DBE2EF" />
        <circle cx="62" cy="571" r="7" fill="rgba(63,114,175,0.16)" />
        <path d="M59 571l2.4 2.5L66 568" fill="none" stroke="#35649b" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        <text x="76" y="575" fontSize="12" fontWeight="600" fill="#112D4E">
          Written scope
        </text>
      </g>

      <g filter="url(#planShadow)">
        <rect x="398" y="236" width="150" height="38" rx="12" fill="#F9F7F7" stroke="#DBE2EF" />
        <circle cx="420" cy="255" r="7" fill="rgba(63,114,175,0.12)" />
        <path d="M417 255l2.4 2.5L424 252" fill="none" stroke="#3f72af" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        <text x="434" y="259" fontSize="12" fontWeight="600" fill="#112D4E">
          Plan you keep
        </text>
      </g>

      {/* seal */}
      <g filter="url(#planShadow)">
        <rect x="330" y="528" width="196" height="46" rx="14" fill="#F5A623" />
        <circle cx="356" cy="551" r="9" fill="#112D4E" />
        <path d="M352 551l3 3 6-6" fill="none" stroke="#F5A623" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <text x="372" y="556" fontSize="13" fontWeight="700" fill="#112D4E">
          No lock-in
        </text>
      </g>
    </svg>
  );
}
