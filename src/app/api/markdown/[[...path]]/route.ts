import { markdownForPath } from "@/lib/markdown";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ path?: string[] }> },
) {
  const { path } = await params;
  const markdownPath = `/${(path ?? []).join("/")}`.replace(/\/+$/, "") || "/";
  const body = markdownForPath(markdownPath);

  return new Response(body, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Content-Location": markdownPath,
      "Vary": "Accept",
      "Cache-Control": "public, max-age=300, stale-while-revalidate=86400",
    },
  });
}
