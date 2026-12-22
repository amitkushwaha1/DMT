import Image from "next/image";
import Link from "next/link";

/**
 * Brand lockup with a transparent background.
 * - `light` = for light surfaces (ink wordmark, ember accent)
 * - `dark`  = for dark surfaces (cream wordmark, ember accent)
 */
export function Logo({
  variant = "light",
  size = "md",
}: {
  variant?: "light" | "dark";
  size?: "md" | "lg";
}) {
  const height = size === "lg" ? "h-11 sm:h-12" : "h-9 sm:h-10";
  const src =
    variant === "dark"
      ? "/brand/digimark-logo-light.png"
      : "/brand/digimark-logo-ink.png";

  return (
    <Link
      href="/"
      prefetch={false}
      aria-label="Digimark Technologies — home"
      className="flex shrink-0 items-center"
    >
      <Image
        src={src}
        alt="Digimark Technologies"
        width={1200}
        height={264}
        priority
        className={`${height} w-auto`}
      />
    </Link>
  );
}
