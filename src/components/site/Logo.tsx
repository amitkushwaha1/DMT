import Link from "next/link";

export function Logo({ variant = "light" }: { variant?: "light" | "dark" }) {
  const onDark = variant === "dark";
  const wordInk = onDark ? "#FFFFFF" : "#0A2540";
  const sub = onDark ? "#F5F7FA" : "#0A2540";
  const badgeBg = onDark ? "#FFFFFF" : "#0A2540";
  const markInk = onDark ? "#0A2540" : "#FFFFFF";
  const markAccent = onDark ? "#1E4DB7" : "#F5F7FA";
  const badgeRing = onDark ? "rgba(245, 124, 0,0.75)" : "rgba(245, 247, 250,0.7)";
  const badgeShadow = onDark
    ? "0 10px 24px -14px rgba(0,0,0,0.65)"
    : "0 10px 24px -14px rgba(10, 37, 64,0.75)";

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
