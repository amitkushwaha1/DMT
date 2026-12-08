import chatgpt from "@/assets/logos/chatgpt.svg";
import claude from "@/assets/logos/claude.svg";
import copilot from "@/assets/logos/copilot.svg";
import deepseek from "@/assets/logos/deepseek.svg";
import gemini from "@/assets/logos/gemini.svg";
import grok from "@/assets/logos/grok-official.webp";
import perplexity from "@/assets/logos/perplexity.svg";

/**
 * Fingerprinted platform marks. Importing them through the bundler puts the
 * files under /_next/static/media with immutable caching instead of the public
 * folder, which the host only caches for seven days.
 */
export const platformLogos = {
  chatgpt,
  gemini,
  perplexity,
  claude,
  deepseek,
  grok,
  copilot,
};
