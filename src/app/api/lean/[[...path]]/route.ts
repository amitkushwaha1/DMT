const cache = new Map<string, { html: string; at: number }>();
const TTL = 5 * 60 * 1000;

/**
 * Agent-lite HTML: the same server-rendered page with hydration scripts removed.
 * JSON-LD is preserved. Used only for crawler/agent user agents that read HTML
 * as text and do not execute JavaScript.
 */
export async function GET(
  request: Request,
  { params }: { params: Promise<{ path?: string[] }> },
) {
  const { path } = await params;
  const pathname = `/${(path ?? []).join("/")}`.replace(/\/+$/, "") || "/";

  const cached = cache.get(pathname);
  if (cached && Date.now() - cached.at < TTL) {
    return respond(cached.html);
  }

  const host = request.headers.get("host") ?? "www.digimarktechnologies.com";
  const proto = request.headers.get("x-forwarded-proto") ?? "https";

  const response = await fetch(`${proto}://${host}${pathname}`, {
    headers: {
      "x-lean-fetch": "1",
      "user-agent": "Digimark-Lite-Renderer/1.0",
      accept: "text/html",
    },
  });

  let html = await response.text();
  html = html.replace(
    /<script(?![^>]*(?:application\/ld\+json|data-webmcp))[^>]*>[\s\S]*?<\/script>/gi,
    "",
  );
  html = html.replace(/<link[^>]+rel=["']preload["'][^>]+as=["']script["'][^>]*>/gi, "");

  if (response.ok) {
    cache.set(pathname, { html, at: Date.now() });
  }

  return respond(html, response.status);
}

function respond(html: string, status = 200) {
  return new Response(html, {
    status,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "public, max-age=300, stale-while-revalidate=86400",
      Vary: "User-Agent, Accept",
    },
  });
}
