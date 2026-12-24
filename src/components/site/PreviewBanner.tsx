import Link from "next/link";
import { PREVIEW_MODE } from "@/lib/preview";

export function PreviewBanner() {
  if (!PREVIEW_MODE) return null;

  return (
    <div className="bg-navy-900 px-4 py-2 text-center text-[0.72rem] leading-relaxed text-white">
      <span className="font-semibold">Preview build.</span>{" "}
      <span className="text-steel-300">
        Final proof, case studies and office details are still being prepared; the site stays
        noindexed until they are approved.
      </span>{" "}
      <Link href="/content-status" className="underline decoration-blue-400 underline-offset-2" prefetch={false}>
        See the content checklist
      </Link>
    </div>
  );
}
