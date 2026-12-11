/**
 * Decorative star fields were removed in the design pass. The component stays
 * so pages keep their existing markup and spacing without any extra DOM.
 */
export function Starfield(props: { tone?: "light" | "dark"; className?: string }) {
  void props;
  return null;
}
