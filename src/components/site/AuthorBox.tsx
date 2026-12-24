import Link from "next/link";
import { Icon } from "@/components/Icon";
import { authors, CONTENT_UPDATED } from "@/lib/authors";

export function AuthorBox({
  authorSlug,
  label = "Reviewed by",
  updated = CONTENT_UPDATED,
}: {
  authorSlug: string;
  label?: string;
  updated?: string;
}) {
  const author = authors[authorSlug];
  if (!author) return null;

  return (
    <div className="rounded-2xl border border-line bg-cloud-50 p-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-navy-900 to-blue-500 text-[0.9rem] font-semibold text-white">
          {author.name
            .split(" ")
            .map((n) => n[0])
            .join("")}
        </span>
        <div className="min-w-0">
          <p className="text-[0.64rem] font-semibold uppercase tracking-[0.14em] text-blue-600">
            {label}
          </p>
          <p className="mt-1 text-[0.96rem] font-semibold text-ink">
            {author.name}
            <span className="ml-2 text-[0.78rem] font-normal text-muted">{author.role}</span>
          </p>
          <p className="mt-1 text-[0.72rem] text-muted">{author.credentials}</p>
          <p className="mt-2 text-[0.82rem] leading-relaxed text-[#111111]">{author.bio}</p>
          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-[0.7rem] text-muted">
            <span className="flex items-center gap-1.5">
              <Icon name="check" size={12} className="text-blue-500" />
              Reviewed against our editorial standards
            </span>
            <span>Last updated {updated}</span>
            <Link href="/content-status" className="text-blue-600 hover:underline" prefetch={false}>
              How we research
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
