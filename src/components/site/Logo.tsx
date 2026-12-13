import Image from "next/image";
import Link from "next/link";

/**
 * Brand lockup for dark surfaces: transparent PNG recoloured to the navbar
 * palette (cream wordmark, logo orange accent), so it sits directly on ink.
 */
export function Logo({
  variant = "dark",
  size = "md",
}: {
  variant?: "light" | "dark";
  size?: "md" | "lg";
}) {
  void variant;
  const height = size === "lg" ? "h-11 sm:h-12" : "h-9 sm:h-10";

  return (
    <Link
      href="/"
      prefetch={false}
      aria-label="Digimark Technologies — home"
      className="flex shrink-0 items-center"
    >
      <Image
        src="/brand/digimark-logo-light.png"
        alt="Digimark Technologies"
        width={1200}
        height={264}
        priority
        className={`${height} w-auto`}
      />
    </Link>
  );
}
