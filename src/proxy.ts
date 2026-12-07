import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { services, servicesBySlug } from "@/lib/services";
import { planPages } from "@/lib/planPages";
import { whiteLabelPages, whiteLabelBySlug } from "@/lib/whiteLabel";
import { industryPageBySlug } from "@/lib/industryPages";
import { areaPages, areaBySlug } from "@/lib/areas";
import { hirePages, hireBySlug } from "@/lib/hire";
import { posts } from "@/lib/content";
import { hirePath, pricingPath, servicePath, whiteLabelPath } from "@/lib/paths";

const postSlugs = new Set(posts.map((post) => post.slug));

const knownFirst = new Set<string>([
  "about-us",
  "ai-audit",
  "ai-marketing",
  "ai-receptionist",
  "api",
  "areas",
  "badges",
  "blog",
  "brand",
  "careers",
  "case-studies",
  "certs",
  "cities",
  "contact",
  "content-status",
  "flags",
  "fonts",
  "geo-aeo-services",
  "hire",
  "images",
  "industries",
  "locations",
  "logos",
  "opengraph-image",
  "pricing",
  "privacy-policy",
  "services",
  "signal-ai-system",
  "sitemap.xml",
  "terms-of-service",
  "tools",
  "white-label",
  "_next",
  ...services.map((s) => servicePath(s.slug).split("/")[1]),
  ...whiteLabelPages.map((p) => whiteLabelPath(p.slug).split("/")[1]),
  ...Object.keys(planPages).map((slug) => pricingPath(slug).split("/")[1]),
  ...hirePages.map((p) => hirePath(p.slug).split("/")[1]),
  ...areaPages.flatMap((a) => [
    `${a.slug}-digital-marketing-agency`,
    `${a.slug}-seo-company`,
  ]),
]);

function notFoundPage() {
  return new NextResponse(
    `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Page not found | Digimark Technologies</title></head><body style="font-family:system-ui,sans-serif;background:#112D4E;color:#F9F7F7;margin:0;display:grid;min-height:100vh;place-items:center;text-align:center;padding:2rem"><div><p style="letter-spacing:.18em;text-transform:uppercase;font-size:.7rem;color:#DBE2EF">Error 404</p><h1 style="font-size:clamp(2rem,5vw,3.4rem);margin:.6rem 0">This page did not make the index</h1><p style="max-width:38rem;color:#DBE2EF;line-height:1.6">The link is broken, the page moved, or it never existed.</p><p style="margin-top:1.5rem"><a href="/" style="color:#3F72AF;font-weight:600">Back to home</a></div></body></html>`,
    {
      status: 404,
      headers: {
        "Content-Type": "text/html; charset=utf-8",
        "Cache-Control": "public, max-age=0, must-revalidate",
        "X-Robots-Tag": "noindex",
      },
    },
  );
}

function isKnownSlug(prefix: string, slug: string): boolean | null {
  switch (prefix) {
    case "services":
      return Boolean(servicesBySlug[slug]);
    case "pricing":
      return Boolean(planPages[slug]);
    case "white-label":
      return Boolean(whiteLabelBySlug[slug]);
    case "industries":
      return Boolean(industryPageBySlug[slug]);
    case "locations":
    case "areas":
      return Boolean(areaBySlug[slug]);
    case "hire":
      return Boolean(hireBySlug[slug]);
    case "blog":
      return postSlugs.has(slug);
    default:
      return null;
  }
}

const MARKDOWN_SKIP = [
  "/api/",
  "/_next/",
  "/.well-known/",
  "/sitemap.xml",
  "/robots.txt",
  "/images/",
  "/brand/",
  "/logos/",
  "/badges/",
  "/certs/",
  "/cities/",
  "/flags/",
  "/fonts/",
];

/**
 * - 301 the apex domain to the canonical www host.
 * - Serve Markdown instead of HTML when an agent sends Accept: text/markdown.
 */
export function proxy(request: NextRequest) {
  const host = (request.headers.get("host") ?? "").split(":")[0].toLowerCase();

  if (host === "digimarktechnologies.com") {
    const url = request.nextUrl.clone();
    url.protocol = "https:";
    url.host = `www.${host}`;
    url.port = "";
    return NextResponse.redirect(url, 301);
  }

  const { pathname } = request.nextUrl;
  const segments = pathname.split("/").filter(Boolean);
  const first = segments[0] ?? "";
  if (
    first &&
    !knownFirst.has(first) &&
    !first.startsWith(".") &&
    !first.includes(".")
  ) {
    return notFoundPage();
  }
  if (segments.length === 2 && isKnownSlug(segments[0], segments[1]) === false) {
    return notFoundPage();
  }

  const accept = request.headers.get("accept") ?? "";
  const userAgent = request.headers.get("user-agent") ?? "";
  const isPlainHtml = accept.includes("text/html") || accept === "*/*";
  const isAgent =
    /bot|crawler|spider|agent|gpt|claude|perplexity|anthropic|cohere|bytespider|ccbot|ai2|google-extended|chatgpt-user/i.test(
      userAgent,
    );
  const canRewrite =
    request.method === "GET" &&
    !request.headers.get("x-lean-fetch") &&
    !MARKDOWN_SKIP.some((prefix) => pathname.startsWith(prefix)) &&
    !/\.[a-z0-9]{2,5}$/i.test(pathname);

  if (canRewrite && isAgent && isPlainHtml) {
    const url = request.nextUrl.clone();
    url.pathname = pathname === "/" ? "/api/lean" : `/api/lean${pathname}`;
    url.search = "";
    return NextResponse.rewrite(url, { headers: { Vary: "User-Agent, Accept" } });
  }

  const wantsMarkdown =
    request.method === "GET" &&
    /text\/markdown|\btext\/x-markdown\b/i.test(accept) &&
    canRewrite;

  if (wantsMarkdown) {
    const url = request.nextUrl.clone();
    url.pathname = pathname === "/" ? "/api/markdown" : `/api/markdown${pathname}`;
    url.search = "";
    return NextResponse.rewrite(url, {
      headers: { Vary: "Accept" },
    });
  }

  const response = NextResponse.next();
  response.headers.append("Vary", "Accept");
  return response;
}

export const config = {
  matcher: "/((?!_next/static|_next/image|favicon.ico).*)",
};
