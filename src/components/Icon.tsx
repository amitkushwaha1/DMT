import type { SVGProps } from "react";

export type IconName =
  | "search"
  | "sparkles"
  | "pin"
  | "target"
  | "share"
  | "pen"
  | "link"
  | "code"
  | "compass"
  | "cart"
  | "cloud"
  | "heart"
  | "shield"
  | "factory"
  | "book"
  | "plane"
  | "building"
  | "arrow-right"
  | "arrow-up-right"
  | "arrow-up"
  | "check"
  | "plus"
  | "minus"
  | "menu"
  | "close"
  | "chevron-down"
  | "chevron-left"
  | "chevron-right"
  | "mail"
  | "phone"
  | "whatsapp"
  | "clock"
  | "quote"
  | "star"
  | "linkedin"
  | "instagram"
  | "x"
  | "youtube"
  | "globals"
  | "chart"
  | "bolt"
  | "users"
  | "eye"
  | "grid"
  | "layers"
  | "columns"
  | "scale"
  | "puzzle"
  | "document"
  | "help"
  | "card"
  | "cycle"
  | "gear"
  | "route"
  | "bulb"
  | "bookmark"
  | "ban"
  | "gauge"
  | "map"
  | "briefcase"
  | "tag"
  | "layout"
  | "calendar"
  | "flag"
  | "shapes"
  | "ruler"
  | "pulse"
  | "scan"
  | "sliders"
  | "chat"
  | "trend"
  | "alert"
  | "box"
  | "user-plus"
  | "wrench"
  | "lock"
  | "list";

type Props = SVGProps<SVGSVGElement> & {
  name: IconName;
  size?: number;
};

export function Icon({ name, size = 20, ...props }: Props) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      {paths[name]}
    </svg>
  );
}

const paths: Record<IconName, React.ReactNode> = {
  search: (
    <>
      <circle cx="11" cy="11" r="7" />
      <path d="m16.5 16.5 4.5 4.5" />
    </>
  ),
  sparkles: (
    <>
      <path d="M12 3.5 13.9 9l5.6 1.9-5.6 1.9L12 18.4l-1.9-5.6L4.5 10.9 10.1 9Z" />
      <path d="M18.5 3.5v3M20 5h-3M6 17.5v2.5M7.25 18.75h-2.5" />
    </>
  ),
  pin: (
    <>
      <path d="M12 21.5s7-6.3 7-11.4A7 7 0 1 0 5 10.1c0 5.1 7 11.4 7 11.4Z" />
      <circle cx="12" cy="10" r="2.6" />
    </>
  ),
  target: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <circle cx="12" cy="12" r="4.6" />
      <circle cx="12" cy="12" r="1.1" fill="currentColor" stroke="none" />
    </>
  ),
  share: (
    <>
      <circle cx="18" cy="5.5" r="2.6" />
      <circle cx="6" cy="12" r="2.6" />
      <circle cx="18" cy="18.5" r="2.6" />
      <path d="m8.3 10.7 7.4-3.9M8.3 13.3l7.4 3.9" />
    </>
  ),
  pen: (
    <>
      <path d="M4 20h4.2L20 8.2a2.9 2.9 0 0 0-4.2-4.2L4 15.8Z" />
      <path d="m13.8 6.2 4 4" />
    </>
  ),
  link: (
    <>
      <path d="M10 13.2a5 5 0 0 0 7.1 0l2-2a5 5 0 0 0-7.1-7.1l-1 1" />
      <path d="M14 10.8a5 5 0 0 0-7.1 0l-2 2a5 5 0 0 0 7.1 7.1l1-1" />
    </>
  ),
  code: (
    <>
      <path d="m8 8-4 4 4 4M16 8l4 4-4 4M14 4.5 10 19.5" />
    </>
  ),
  compass: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="m15.8 8.2-2.2 5.4-5.4 2.2 2.2-5.4Z" />
    </>
  ),
  cart: (
    <>
      <circle cx="9.5" cy="19.5" r="1.4" />
      <circle cx="18" cy="19.5" r="1.4" />
      <path d="M3 4h2.2l2.4 11.1a1.8 1.8 0 0 0 1.8 1.4h8.4a1.8 1.8 0 0 0 1.8-1.4L21 7.5H6.2" />
    </>
  ),
  cloud: (
    <>
      <path d="M7.5 18.5a4.2 4.2 0 0 1-.4-8.4 5.6 5.6 0 0 1 10.8 1.3 3.6 3.6 0 0 1-.4 7.1Z" />
      <path d="M9.5 14.5h5" />
    </>
  ),
  heart: (
    <path d="M12 20.4S4.6 15.9 4.6 10.9A4.4 4.4 0 0 1 12 7.5a4.4 4.4 0 0 1 7.4 3.4c0 5-7.4 9.5-7.4 9.5Z" />
  ),
  shield: (
    <>
      <path d="M12 3 5 6v6c0 4.5 3 7.7 7 9.2 4-1.5 7-4.7 7-9.2V6Z" />
      <path d="m9 11.8 2.2 2.2L15.4 10" />
    </>
  ),
  factory: (
    <>
      <path d="M3 20.5V10l5 3v-3l5 3V6l8 5.2v9.3Z" />
      <path d="M7.5 20.5v-3.2M12 20.5v-3.2M16.5 20.5v-3.2" />
    </>
  ),
  book: (
    <>
      <path d="M4 5.2A2.2 2.2 0 0 1 6.2 3H20v18H6.2A2.2 2.2 0 0 1 4 18.8Z" />
      <path d="M8 3v18" />
    </>
  ),
  plane: (
    <path d="m3 11.2 18-7.2-7.2 18-2.4-7.4Z" />
  ),
  building: (
    <>
      <path d="M4 21V4h10v17M14 9.5h6V21" />
      <path d="M8 8h2M8 12h2M8 16h2M17 13h.01M17 17h.01" />
    </>
  ),
  "arrow-right": <path d="M4.5 12h15M13 5.5l6.5 6.5-6.5 6.5" />,
  "arrow-up-right": <path d="M6.8 17.2 17.2 6.8M8.4 6.8h8.8v8.8" />,
  "arrow-up": <path d="M12 19.5v-15M5.5 11 12 4.5 18.5 11" />,
  check: <path d="m4.5 12.5 5 5 10-11" />,
  plus: <path d="M12 5v14M5 12h14" />,
  minus: <path d="M5 12h14" />,
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  close: <path d="m6 6 12 12M18 6 6 18" />,
  "chevron-down": <path d="m6 9 6 6 6-6" />,
  "chevron-left": <path d="m14.5 5.5-6.5 6.5 6.5 6.5" />,
  "chevron-right": <path d="m9.5 5.5 6.5 6.5-6.5 6.5" />,
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3.8 6.6 8.2 5.9 8.2-5.9" />
    </>
  ),
  phone: (
    <path d="M6.4 3.2h3l1.5 4.1-2 1.5a12.4 12.4 0 0 0 6.3 6.3l1.5-2 4.1 1.5v3a2.6 2.6 0 0 1-2.8 2.6A17.2 17.2 0 0 1 3.8 6A2.6 2.6 0 0 1 6.4 3.2Z" />
  ),
  whatsapp: (
    <>
      <path d="M20.6 11.8a8.8 8.8 0 0 1-13 7.8L3.4 20.6l1.1-4.1a8.8 8.8 0 1 1 16.1-4.7Z" />
      <path d="M8.9 8.1c0 3.4 2.6 6 6 6l1-1.6-2.1-1.1-1 .9a5 5 0 0 1-2.1-2.1l.9-1L10.5 7Z" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="8.8" />
      <path d="M12 7.2V12l3.2 2" />
    </>
  ),
  quote: (
    <path d="M9.5 6.5H5.2A1.7 1.7 0 0 0 3.5 8.2v4.3h6V6.5ZM9.5 12.5c0 3.1-2 5-5.2 5.4M20.5 6.5h-4.3a1.7 1.7 0 0 0-1.7 1.7v4.3h6V6.5ZM20.5 12.5c0 3.1-2 5-5.2 5.4" />
  ),
  star: (
    <path d="m12 3.4 2.7 5.6 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1L3.2 9.9l6.1-.9Z" />
  ),
  linkedin: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <path d="M7.5 10.5V17M7.5 7.2v.01M12 17v-6.5M12 13.4a2.4 2.4 0 0 1 4.8 0V17" />
    </>
  ),
  instagram: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <path d="M17.2 6.9v.01" />
    </>
  ),
  x: <path d="M4 4h3.6L20 20h-3.6L4 4ZM20 4 4 20" />,
  youtube: (
    <>
      <rect x="2.5" y="5.5" width="19" height="13" rx="3.4" />
      <path d="m10.2 9.4 4.8 2.6-4.8 2.6Z" />
    </>
  ),
  globals: (
    <>
      <circle cx="12" cy="12" r="8.8" />
      <path d="M3.4 12h17.2M12 3.2c2.4 2.4 3.6 5.4 3.6 8.8s-1.2 6.4-3.6 8.8c-2.4-2.4-3.6-5.4-3.6-8.8S9.6 5.6 12 3.2Z" />
    </>
  ),
  chart: (
    <>
      <path d="M4 20V4M4 20h16" />
      <path d="M8 16.5v-4M12.5 16.5V8M17 16.5v-6.5" />
    </>
  ),
  bolt: <path d="M13.2 2.5 4.5 13.8h6L10 21.5l9-11.6h-6.2Z" />,
  users: (
    <>
      <circle cx="9" cy="8.2" r="3.4" />
      <path d="M3.2 20c0-3.2 2.6-5.4 5.8-5.4s5.8 2.2 5.8 5.4" />
      <path d="M16.2 5.2a3.4 3.4 0 0 1 0 6.4M18 14.9c2 .7 3.2 2.3 3.2 4.5" />
    </>
  ),
  eye: (
    <>
      <path d="M2.6 12S6.2 5.6 12 5.6 21.4 12 21.4 12 17.8 18.4 12 18.4 2.6 12 2.6 12Z" />
      <circle cx="12" cy="12" r="3.1" />
    </>
  ),
  grid: (
    <>
      <rect x="3.4" y="3.4" width="7.2" height="7.2" rx="1.6" />
      <rect x="13.4" y="3.4" width="7.2" height="7.2" rx="1.6" />
      <rect x="3.4" y="13.4" width="7.2" height="7.2" rx="1.6" />
      <rect x="13.4" y="13.4" width="7.2" height="7.2" rx="1.6" />
    </>
  ),
  layers: (
    <>
      <path d="m12 3.2 8.4 4.5L12 12.2 3.6 7.7Z" />
      <path d="m3.6 12.2 8.4 4.5 8.4-4.5" />
      <path d="m3.6 16.5 8.4 4.5 8.4-4.5" />
    </>
  ),
  columns: (
    <>
      <rect x="3.4" y="4" width="17.2" height="16" rx="2" />
      <path d="M12 4v16" />
    </>
  ),
  scale: (
    <>
      <path d="M12 3.6v16.8M7.4 20.4h9.2M4.6 7.6h14.8" />
      <path d="M4.6 7.6 2 13.4a3.1 3.1 0 0 0 5.2 0Z" />
      <path d="M19.4 7.6 16.8 13.4a3.1 3.1 0 0 0 5.2 0Z" />
    </>
  ),
  puzzle: (
    <path d="M9.8 4.6a2.2 2.2 0 0 1 4.4 0v1.5h3.2a1 1 0 0 1 1 1v3.1h1.5a2.2 2.2 0 0 1 0 4.4h-1.5v3.2a1 1 0 0 1-1 1h-3.2v-1.5a2.2 2.2 0 0 0-4.4 0v1.5H6a1 1 0 0 1-1-1v-3.2h1.5a2.2 2.2 0 0 0 0-4.4H5V7.1a1 1 0 0 1 1-1h3.8Z" />
  ),
  document: (
    <>
      <path d="M6.2 3.4h7.2l5.4 5.4v11.8H6.2Z" />
      <path d="M13.4 3.4v5.4h5.4" />
      <path d="M9 13h6M9 16.5h6" />
    </>
  ),
  help: (
    <>
      <circle cx="12" cy="12" r="8.8" />
      <path d="M9.7 9.5a2.5 2.5 0 1 1 3.6 2.2c-.8.4-1.3 1-1.3 1.9v.3" />
      <path d="M12 17.2v.01" />
    </>
  ),
  card: (
    <>
      <rect x="2.8" y="5.4" width="18.4" height="13.2" rx="2.2" />
      <path d="M2.8 10h18.4M6.4 14.8h3.2" />
    </>
  ),
  cycle: (
    <>
      <path d="M20.2 12a8.2 8.2 0 0 1-14 5.8M3.8 12a8.2 8.2 0 0 1 14-5.8" />
      <path d="M17.6 3.2v3.4h-3.4M6.4 20.8v-3.4h3.4" />
    </>
  ),
  gear: (
    <>
      <circle cx="12" cy="12" r="3.1" />
      <path d="M12 2.8v2.6M12 18.6v2.6M2.8 12h2.6M18.6 12h2.6M5.5 5.5l1.8 1.8M16.7 16.7l1.8 1.8M18.5 5.5l-1.8 1.8M7.3 16.7l-1.8 1.8" />
    </>
  ),
  route: (
    <>
      <circle cx="5.6" cy="18.4" r="2.4" />
      <circle cx="18.4" cy="5.6" r="2.4" />
      <path d="M8 18.4h5.4a3.8 3.8 0 0 0 0-7.6H10a3.4 3.4 0 0 1 0-6.8h5.6" />
    </>
  ),
  bulb: (
    <>
      <path d="M12 3.2a6.1 6.1 0 0 0-3.7 11c.6.5 1 1.2 1.1 2h5.2c.1-.8.5-1.5 1.1-2A6.1 6.1 0 0 0 12 3.2Z" />
      <path d="M9.6 19h4.8M10.3 21.4h3.4" />
    </>
  ),
  bookmark: <path d="M6.4 3.4h11.2v17.2L12 16.4l-5.6 4.2Z" />,
  ban: (
    <>
      <circle cx="12" cy="12" r="8.8" />
      <path d="m6 6 12 12" />
    </>
  ),
  gauge: (
    <>
      <path d="M4.2 17.6a9.2 9.2 0 1 1 15.6 0" />
      <path d="m12 14.2 3.6-3.6" />
      <circle cx="12" cy="14.6" r="1.3" />
    </>
  ),
  map: (
    <>
      <path d="m3.4 6.4 5.1-2 7 2.4 5.1-2v13.8l-5.1 2-7-2.4-5.1 2Z" />
      <path d="M8.5 4.4v13.8M15.5 6.8v13.8" />
    </>
  ),
  briefcase: (
    <>
      <rect x="3" y="7.4" width="18" height="12.2" rx="2" />
      <path d="M8.8 7.4V5.9a2 2 0 0 1 2-2h2.4a2 2 0 0 1 2 2v1.5M3 12.4h18" />
    </>
  ),
  tag: (
    <>
      <path d="M4 4h6.6l8.8 8.8a2 2 0 0 1 0 2.8l-3.8 3.8a2 2 0 0 1-2.8 0L4 10.6Z" />
      <circle cx="8.2" cy="8.2" r="1.4" />
    </>
  ),
  layout: (
    <>
      <rect x="3.4" y="4" width="17.2" height="16" rx="2" />
      <path d="M3.4 9.6h17.2M9.6 9.6V20" />
    </>
  ),
  calendar: (
    <>
      <rect x="3.4" y="5.2" width="17.2" height="15.4" rx="2" />
      <path d="M3.4 9.8h17.2M8 3.4v3.4M16 3.4v3.4" />
      <path d="M7.6 13.6h1.6M11.2 13.6h1.6M14.8 13.6h1.6M7.6 17h1.6M11.2 17h1.6" />
    </>
  ),
  flag: (
    <>
      <path d="M6 21V3.6" />
      <path d="M6 4.6c4.2-2 7.8 2 12 0v8.4c-4.2 2-7.8-2-12 0Z" />
    </>
  ),
  shapes: (
    <>
      <path d="m6.6 3.6 3.4 6H3.2Z" />
      <circle cx="17.2" cy="6.6" r="3.2" />
      <rect x="3.4" y="14" width="6.4" height="6.4" rx="1.4" />
      <path d="m17.2 14.2 3.4 6.2h-6.8Z" />
    </>
  ),
  ruler: (
    <>
      <rect x="2.6" y="8.4" width="18.8" height="7.2" rx="1.6" />
      <path d="M7 8.4v3.2M11 8.4v4.4M15 8.4v3.2M19 8.4v4.4" />
    </>
  ),
  pulse: <path d="M2.8 12h4.2l2.4-6.2 3.6 12.4 2.4-6.2h5.8" />,
  scan: (
    <>
      <path d="M4 8.6V5.7A1.7 1.7 0 0 1 5.7 4h2.9M15.4 4h2.9A1.7 1.7 0 0 1 20 5.7v2.9M20 15.4v2.9a1.7 1.7 0 0 1-1.7 1.7h-2.9M8.6 20H5.7A1.7 1.7 0 0 1 4 18.3v-2.9" />
      <path d="M4 12h16" />
    </>
  ),
  sliders: (
    <>
      <path d="M4 7.2h9.6M18.4 7.2H20M4 16.8h3.6M12.4 16.8H20" />
      <circle cx="16" cy="7.2" r="2.2" />
      <circle cx="10" cy="16.8" r="2.2" />
    </>
  ),
  chat: (
    <path d="M20.6 11.9a8.3 8.3 0 0 1-12 7.4l-5.1 1.3 1.3-5A8.3 8.3 0 1 1 20.6 11.9Z" />
  ),
  trend: (
    <>
      <path d="m3.4 17.6 5.6-5.6 3.6 3.6 7.9-7.9" />
      <path d="M15.4 7.7h5.1v5.1" />
    </>
  ),
  alert: (
    <>
      <path d="M12 4.2 21 19.4H3Z" />
      <path d="M12 9.8v4.2M12 16.9v.01" />
    </>
  ),
  box: (
    <>
      <path d="m12 3.2 8.4 4.4v9.2L12 21.2 3.6 16.8V7.6Z" />
      <path d="m3.6 7.6 8.4 4.4 8.4-4.4M12 12v9.2" />
    </>
  ),
  "user-plus": (
    <>
      <circle cx="9.2" cy="8" r="3.3" />
      <path d="M3.4 19.6c0-3.1 2.6-5.4 5.8-5.4s5.8 2.3 5.8 5.4" />
      <path d="M16.6 8h5M19.1 5.5v5" />
    </>
  ),
  wrench: (
    <path d="M15.2 3.6a5 5 0 0 0-4.6 7l-6.4 6.4a2 2 0 0 0 2.8 2.8l6.4-6.4a5 5 0 0 0 6.6-6.5l-2.9 2.9-2.7-.8-.8-2.7Z" />
  ),
  lock: (
    <>
      <rect x="4.6" y="10.4" width="14.8" height="10.2" rx="2.2" />
      <path d="M8.2 10.4V7.8a3.8 3.8 0 0 1 7.6 0v2.6" />
      <path d="M12 14.6v2.2" />
    </>
  ),
  list: (
    <>
      <path d="M8.6 6h12M8.6 12h12M8.6 18h12" />
      <path d="M4.2 6h.01M4.2 12h.01M4.2 18h.01" />
    </>
  ),
};
