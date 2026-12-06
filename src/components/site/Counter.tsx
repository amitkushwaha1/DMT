export function Counter({
  value,
  suffix = "",
  className = "",
}: {
  value: number;
  suffix?: string;
  className?: string;
}) {
  return (
    <span className={`tabular ${className}`}>
      {value}
      {suffix}
    </span>
  );
}
