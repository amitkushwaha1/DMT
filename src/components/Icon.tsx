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
  | "users";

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
};
