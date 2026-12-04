export function Starfield({
  tone = "light",
  className = "",
}: {
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <div className={`starfield ${tone === "dark" ? "starfield--dark" : ""} ${className}`} aria-hidden="true">
      <span className="star-layer star-layer--1" />
      <span className="star-layer star-layer--2" />
      <span className="star-layer star-layer--3" />
    </div>
  );
}
