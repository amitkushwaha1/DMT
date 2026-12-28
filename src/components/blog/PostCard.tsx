import Link from "next/link";
import { ArticleCover } from "@/components/blog/ArticleCover";
import { Icon } from "@/components/Icon";
import { formatPostDate, type PostSummary } from "@/lib/blog";

export function PostCard({ post }: { post: PostSummary }) {
  return (
    <Link
      href={`/blog/${post.slug}/`}
      prefetch={false}
      className="group flex h-full flex-col overflow-hidden rounded-[22px] border border-line bg-white transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:border-blue-300 hover:shadow-[var(--shadow-soft)]"
    >
      <ArticleCover category={post.category} className="h-44 w-full sm:h-48" />
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center justify-between gap-3">
          <span className="chip">{post.category}</span>
          <span className="shrink-0 text-[0.72rem] text-muted">{post.read}</span>
        </div>
        <h3 className="mt-4 text-navy-900 transition-colors group-hover:text-blue-600">
          {post.title}
        </h3>
        <p className="mt-2.5 line-clamp-3 text-[0.86rem] leading-relaxed text-muted">
          {post.excerpt}
        </p>
        <div className="mt-auto pt-6">
          <div className="flex items-center justify-between border-t border-line pt-4">
            <span className="text-[0.74rem] text-muted">{formatPostDate(post.date)}</span>
            <span className="inline-flex items-center gap-1.5 text-[0.76rem] font-semibold text-navy-900 transition-colors group-hover:text-blue-600">
              Read
              <Icon
                name="arrow-right"
                size={14}
                className="transition-transform duration-300 group-hover:translate-x-0.5"
              />
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
