/**
 * Decorative sparkles were removed in the design pass. The component stays so
 * pages keep their existing markup without any extra DOM.
 */
export function Sparkles(props: { variant?: "hero" | "section" | "cta"; className?: string }) {
  void props;
  return null;
}
