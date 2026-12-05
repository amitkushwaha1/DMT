import { markdownForPath } from "@/lib/markdown";

export function GET() {
  return new Response(markdownForPath("/") ?? "", {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
