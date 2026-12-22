import Image from "next/image";

export function LogoBadge({
  name,
  logo,
  size = "md",
}: {
  name: string;
  logo?: string;
  size?: "md" | "lg";
}) {
  const box = size === "lg" ? "h-14 w-14 rounded-2xl" : "h-7 w-7 rounded-md";
  const img = size === "lg" ? "h-8 w-8" : "h-4 w-4";

  if (logo) {
    return (
      <span
        className={`flex ${box} shrink-0 items-center justify-center bg-white ring-1 ring-line shadow-[0_6px_16px_-12px_rgba(17, 17, 17,0.7)]`}
      >
        <Image
          src={logo}
          alt={`${name} logo`}
          width={size === "lg" ? 36 : 22}
          height={size === "lg" ? 36 : 22}
          unoptimized
          className={`${img} object-contain`}
        />
      </span>
    );
  }

  const initials = name
    .replace(/[^A-Za-z0-9 ]/g, "")
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();

  return (
    <span
      className={`flex ${box} shrink-0 items-center justify-center bg-white font-mono text-[0.52rem] font-semibold text-navy-700 ring-1 ring-line`}
    >
      {initials}
    </span>
  );
}
