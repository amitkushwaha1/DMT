import Link from "next/link";

export function Logo({ variant = "light" }: { variant?: "light" | "dark" }) {
  const onDark = variant === "dark";
  const wordInk = onDark ? "#F9F7F7" : "#112D4E";
  const sub = onDark ? "#DBE2EF" : "#112D4E";
  const badgeBg = onDark ? "#F9F7F7" : "#112D4E";
  const markInk = onDark ? "#112D4E" : "#F9F7F7";
  const markAccent = onDark ? "#3F72AF" : "#DBE2EF";
  const badgeRing = onDark ? "rgba(245,166,35,0.75)" : "rgba(219,226,239,0.7)";
  const badgeShadow = onDark
    ? "0 10px 24px -14px rgba(0,0,0,0.65)"
    : "0 10px 24px -14px rgba(17,45,78,0.75)";

  return (
    <Link href="/" prefetch={false} className="flex shrink-0 items-center gap-2.5">
      <span
        className="flex h-10 w-10 items-center justify-center rounded-[13px]"
        style={{ background: badgeBg, boxShadow: `0 0 0 1px ${badgeRing}, ${badgeShadow}` }}
      >
        <svg viewBox="0 0 96 96" className="h-6 w-6" aria-hidden="true" focusable="false">
          <g transform="translate(13.5 .6)">
            <path fill={markInk} fillRule="evenodd" d="M4 6H22A42 42 0 0 1 22 90H4Z M22 24A24 24 0 0 1 22 72Z" />
            <path fill={markAccent} d="M63.4 6.6L58.9 20.4L49.6 11.1Z" />
          </g>
        </svg>
      </span>
      <span className="flex flex-col justify-center">
        <span
          className="text-[1.3rem] font-extrabold leading-none tracking-[-0.03em]"
          style={{ color: wordInk }}
        >
          DIGIMARK
        </span>
        <span
          className="mt-[4px] text-[0.44rem] font-bold leading-none tracking-[0.34em]"
          style={{ color: sub }}
        >
          TECHNOLOGIES
        </span>
      </span>
    </Link>
  );
}
