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
  "404",
  "about-us",
  "ai-audit",
  "ai-marketing",
  "ai-receptionist",
  "api",
  "areas",
  "badges",
  "blog",
  "brand",
  "case-studies",
  "certs",
  "cities",
  "contact",
  "content-status",
  "digimark-technologies",
  "flags",
  "geo-aeo-services",
  "hire",
  "images",
  "industries",
  "locations",
  "logos",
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

function passThrough() {
  const response = NextResponse.next();
  response.headers.append("Vary", "Accept");
  return response;
}

function notFoundResponse(request: NextRequest) {
  const url = request.nextUrl.clone();
  url.pathname = "/404";
  url.search = "";
  return NextResponse.rewrite(url, {
    status: 404,
    headers: {
      "Cache-Control": "public, max-age=0, must-revalidate",
      "X-Robots-Tag": "noindex",
      Vary: "Accept",
    },
  });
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

  // WordPress blog and its required runtime paths are handled by the
  // Next.js beforeFiles rewrites in next.config.mjs.
  const isWordPressPath =
    pathname === "/blog" ||
    pathname.startsWith("/blog/") ||
    pathname === "/wp-admin" ||
    pathname.startsWith("/wp-admin/") ||
    pathname === "/wp-content" ||
    pathname.startsWith("/wp-content/") ||
    pathname === "/wp-includes" ||
    pathname.startsWith("/wp-includes/") ||
    pathname === "/wp-json" ||
    pathname.startsWith("/wp-json/") ||
    pathname === "/wp-login.php";
  if (isWordPressPath) {
    return passThrough();
  }

  const segments = pathname.split("/").filter(Boolean);
  const first = segments[0] ?? "";
  const unknownFirst =
    Boolean(first) &&
    !knownFirst.has(first) &&
    !first.startsWith(".") &&
    !first.includes(".");
  const unknownSlug =
    segments.length === 2 && isKnownSlug(segments[0], segments[1]) === false;
  // Serve the branded 404 page with a real 404 status.
  if (unknownFirst || unknownSlug) {
    return notFoundResponse(request);
  }

  const accept = request.headers.get("accept") ?? "";
  const canRewrite =
    request.method === "GET" &&
    !request.headers.has("rsc") &&
    !request.headers.has("next-router-prefetch") &&
    !request.nextUrl.searchParams.has("_rsc") &&
    !request.headers.get("x-lean-fetch") &&
    !MARKDOWN_SKIP.some((prefix) => pathname.startsWith(prefix)) &&
    !/\.[a-z0-9]{2,5}$/i.test(pathname);

  const wantsMarkdown =
    canRewrite && /text\/markdown|\btext\/x-markdown\b/i.test(accept);

  if (wantsMarkdown) {
    const url = request.nextUrl.clone();
    url.pathname = pathname === "/" ? "/api/markdown" : `/api/markdown${pathname}`;
    url.search = "";
    return NextResponse.rewrite(url, {
      headers: { Vary: "Accept" },
    });
  }

  return passThrough();
}

export const config = {
  matcher: "/((?!_next/static|_next/image|favicon.ico).*)",
};
