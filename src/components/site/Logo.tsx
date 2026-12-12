import Image from "next/image";
import Link from "next/link";

/**
 * Brand lockup. The artwork is the supplied logo, unmodified, presented on a
 * white plate so the black wordmark stays legible on the dark header and footer.
 */
export function Logo({
  variant = "light",
  size = "md",
}: {
  variant?: "light" | "dark";
  size?: "md" | "lg";
}) {
  const height = size === "lg" ? "h-10 sm:h-11" : "h-8 sm:h-9";
  const ring = variant === "dark" ? "ring-white/10" : "ring-black/5";

  return (
    <Link
      href="/"
      prefetch={false}
      aria-label="Digimark Technologies — home"
      className="flex shrink-0 items-center"
    >
      <span
        className={`flex items-center rounded-xl bg-white px-3 py-1.5 ring-1 ${ring} shadow-[0_12px_28px_-18px_rgba(0,0,0,0.85)]`}
      >
        <Image
          src="/brand/digimark-logo.png"
          alt="Digimark Technologies"
          width={1200}
          height={264}
          priority
          className={`${height} w-auto`}
        />
      </span>
    </Link>
  );
}
