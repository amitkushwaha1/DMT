/**
 * Renders a third-party logo as a single-colour mask so the page stays inside
 * the palette. Decorative only — the platform name is always written next to it.
 */
export function MonoLogo({
  src,
  className = "",
}: {
  src: string;
  className?: string;
}) {
  const mask = {
    WebkitMaskImage: `url(${src})`,
    maskImage: `url(${src})`,
    WebkitMaskRepeat: "no-repeat",
    maskRepeat: "no-repeat",
    WebkitMaskPosition: "center",
    maskPosition: "center",
    WebkitMaskSize: "contain",
    maskSize: "contain",
  } as React.CSSProperties;

  return (
    <span
      aria-hidden="true"
      className={`block shrink-0 bg-[#112D4E] ${className}`}
      style={mask}
    />
  );
}
