export type PostSource = { label: string; url: string };

const SEARCH_AI =
  "https://developers.google.com/search/docs/fundamentals/ai-optimization-guide";
const HELPFUL_CONTENT =
  "https://developers.google.com/search/docs/fundamentals/creating-helpful-content";
const SEARCH_ESSENTIALS = "https://developers.google.com/search/docs/essentials";
const SEO_STARTER =
  "https://developers.google.com/search/docs/fundamentals/seo-starter-guide";
const CORE_VITALS = "https://web.dev/articles/vitals";
const OPTIMIZE_LCP = "https://web.dev/articles/optimize-lcp";
const STRUCTURED_DATA_INTRO =
  "https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data";

/**
 * Official primary sources and further reading for each article. Links are
 * limited to first-party platform documentation, standards bodies and
 * regulators so every citation can be verified by a reader.
 */
export const postSources: Record<string, PostSource[]> = {
  "geo-vs-seo": [
    { label: "Google Search Central — AI optimization guide", url: SEARCH_AI },
    {
      label: "Google Search Central — Creating helpful, reliable, people-first content",
      url: HELPFUL_CONTENT,
    },
    { label: "Schema.org — Organization", url: "https://schema.org/Organization" },
  ],
  "technical-seo-checklist-2026": [
    { label: "Google Search Central — SEO starter guide", url: SEO_STARTER },
    {
      label: "Google Search Central — JavaScript SEO basics",
      url: "https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics",
    },
    {
      label: "Google Search Central — Sitemaps overview",
      url: "https://developers.google.com/search/docs/crawling-indexing/sitemaps/overview",
    },
    { label: "web.dev — Core Web Vitals", url: CORE_VITALS },
  ],
  "content-briefs-that-work": [
    { label: "Google Search Central — Creating helpful content", url: HELPFUL_CONTENT },
    { label: "Google Search Central — Search Essentials", url: SEARCH_ESSENTIALS },
  ],
  "ppc-landing-page-teardown": [
    { label: "Google Ads Help — About Quality Score", url: "https://support.google.com/google-ads/answer/6167118" },
    { label: "web.dev — Optimize Largest Contentful Paint", url: OPTIMIZE_LCP },
  ],
  "how-llms-choose-sources": [
    { label: "Google Search Central — AI optimization guide", url: SEARCH_AI },
    { label: "OpenAI — Overview of OpenAI crawlers", url: "https://developers.openai.com/api/docs/bots" },
    {
      label: "Perplexity — Perplexity crawlers",
      url: "https://docs.perplexity.ai/docs/resources/perplexity-crawlers",
    },
    {
      label: "Bing Webmaster Guidelines",
      url: "https://www.bing.com/webmasters/help/webmaster-guidelines-30fba23a",
    },
  ],
  "answer-first-page-structure": [
    {
      label: "Google Search Central — Featured snippets and your website",
      url: "https://developers.google.com/search/docs/appearance/featured-snippets",
    },
    { label: "Schema.org — FAQPage", url: "https://schema.org/FAQPage" },
  ],
  "local-search-signals-2026": [
    {
      label: "Google Business Profile Help — Guidelines for representing your business on Google",
      url: "https://support.google.com/business/answer/3038177",
    },
    {
      label: "Google Search Central — Local business structured data",
      url: "https://developers.google.com/search/docs/appearance/structured-data/local-business",
    },
  ],
  "paid-and-organic-one-model": [
    { label: "Google Ads Help — About attribution", url: "https://support.google.com/google-ads/answer/6259715" },
    {
      label: "Google Analytics Help — Attribution reports",
      url: "https://support.google.com/analytics/answer/10596866",
    },
    {
      label: "Google Search Console Help — Performance report",
      url: "https://support.google.com/webmasters/answer/7576553",
    },
  ],
  "service-page-rebuild-notes": [
    { label: "Google Search Central — Creating helpful content", url: HELPFUL_CONTENT },
    { label: "Google Search Central — Introduction to structured data", url: STRUCTURED_DATA_INTRO },
  ],
  "social-proof-in-ai-answers": [
    { label: "Google Search Central — AI optimization guide", url: SEARCH_AI },
    {
      label: "US FTC — Endorsement Guides: What People Are Asking",
      url: "https://www.ftc.gov/business-guidance/resources/ftcs-endorsement-guides-what-people-are-asking",
    },
    { label: "Google Search Central — Creating helpful content", url: HELPFUL_CONTENT },
  ],
  "core-web-vitals-content-sites": [
    { label: "web.dev — Core Web Vitals", url: CORE_VITALS },
    {
      label: "Google Search Central — Core Web Vitals",
      url: "https://developers.google.com/search/docs/appearance/core-web-vitals",
    },
    { label: "web.dev — Optimize Largest Contentful Paint", url: OPTIMIZE_LCP },
  ],
};
