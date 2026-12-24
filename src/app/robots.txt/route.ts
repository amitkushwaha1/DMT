import { site } from "@/lib/site";

/**
 * Served as a route (not Next's metadata file) so we can declare
 * Content-Signals alongside the crawler rules.
 */
const crawlers = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-Web",
  "Anthropic-ai",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
  "Applebot-Extended",
  "Bingbot",
  "CCBot",
];

export function GET() {
  const body = [
    "# Digimark Technologies - robots.txt",
    "# Content may be indexed and used to answer questions; it may not be used for model training.",
    "",
    "Content-Signal: search=yes, ai-input=yes, ai-train=no",
    "",
    "User-agent: *",
    "Allow: /",
    "Disallow: /api/",
    "Disallow: /*?_rsc=",
    "",
    "# AI crawlers and answer engines are explicitly welcome.",
    ...crawlers.flatMap((agent) => [`User-agent: ${agent}`, "Allow: /", ""]),
    `Sitemap: ${site.url}/sitemap.xml`,
    `Host: ${site.url}`,
    "",
  ].join("\n");

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
