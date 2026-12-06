import Link from "next/link";

export function Logo({ variant = "light" }: { variant?: "light" | "dark" }) {
  const wordInk = variant === "light" ? "#112D4E" : "#F9F7F7";
  const sub = variant === "light" ? "#112D4E" : "#DBE2EF";

  return (
    <Link href="/" className="flex shrink-0 items-center gap-2.5">
      <span className="flex h-10 w-10 items-center justify-center rounded-[13px] bg-[linear-gradient(145deg,#112D4E_0%,#112D4E_60%,#112D4E_100%)] shadow-[0_10px_24px_-14px_rgba(17,45,78,0.75)] ring-1 ring-[#DBE2EF]/70">
        <svg viewBox="0 0 96 96" className="h-6 w-6" aria-hidden="true" focusable="false">
          <g transform="translate(13.5 .6)">
            <path fill="#F9F7F7" fillRule="evenodd" d="M4 6H22A42 42 0 0 1 22 90H4Z M22 24A24 24 0 0 1 22 72Z" />
            <path fill="#DBE2EF" d="M63.4 6.6L58.9 20.4L49.6 11.1Z" />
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
