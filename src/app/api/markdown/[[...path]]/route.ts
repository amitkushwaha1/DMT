import { markdownForPath } from "@/lib/markdown";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ path?: string[] }> },
) {
  const { path } = await params;
  const markdownPath = `/${(path ?? []).join("/")}`.replace(/\/+$/, "") || "/";
  const body = markdownForPath(markdownPath);

  if (!body) {
    return new Response(`# Page not found\n\nNo page exists at ${markdownPath}. See ${"https://www.digimarktechnologies.com/llms.txt"} for the site overview.`, {
      status: 404,
      headers: {
        "Content-Type": "text/markdown; charset=utf-8",
        "Cache-Control": "public, max-age=300",
        Vary: "Accept",
      },
    });
  }

  return new Response(body, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Content-Location": markdownPath,
      "Vary": "Accept",
      "Cache-Control": "public, max-age=300, stale-while-revalidate=86400",
    },
  });
}
