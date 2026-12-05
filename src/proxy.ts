import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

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
