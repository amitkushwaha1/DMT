import Link from "next/link";
import { site } from "@/lib/site";

export function Logo({ variant = "light" }: { variant?: "light" | "dark" }) {
  const ink = variant === "light" ? "#0A1F44" : "#FFFFFF";
  const sub = variant === "light" ? "#B45309" : "#F2B45C";

  const mark = (
    <svg
      viewBox="0 0 96 96"
      className={variant === "dark" ? "h-6 w-6" : "h-10 w-10"}
      aria-hidden="true"
      focusable="false"
    >
      <g transform="translate(13.5 .6)">
        <path fill={ink} fillRule="evenodd" d="M4 6H22A42 42 0 0 1 22 90H4Z M22 24A24 24 0 0 1 22 72Z" />
        <path fill="#F5A623" d="M63.4 6.6L58.9 20.4L49.6 11.1Z" />
      </g>
    </svg>
  );

  return (
    <Link href="/" aria-label={`${site.name} - home`} className="flex shrink-0 items-center gap-2.5">
      {variant === "dark" ? (
        <span className="flex h-10 w-10 items-center justify-center rounded-[13px] bg-[linear-gradient(145deg,#be123c_0%,#7f1030_55%,#E08A1E_100%)] shadow-[0_10px_24px_-12px_rgba(190,18,60,0.9)] ring-1 ring-white/20">
          {mark}
        </span>
      ) : (
        mark
      )}
      <span className="flex flex-col justify-center">
        <span
          className="text-[1.3rem] font-extrabold leading-none tracking-[-0.03em]"
          style={{ color: ink }}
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
