"use client";

import { useDeferredValue, useMemo, useState } from "react";
import { Icon } from "@/components/Icon";
import { PostCard } from "@/components/blog/PostCard";
import { BLOG_CATEGORIES, sortByNewest, type PostSummary } from "@/lib/blog";

export function BlogLibrary({ posts }: { posts: PostSummary[] }) {
  const [category, setCategory] = useState<string>("All");
  const [query, setQuery] = useState("");
  const deferredQuery = useDeferredValue(query);

  const sorted = useMemo(() => sortByNewest(posts), [posts]);

  const categories = useMemo(() => {
    const counts = new Map<string, number>();
    sorted.forEach((post) => counts.set(post.category, (counts.get(post.category) ?? 0) + 1));
    const ordered = BLOG_CATEGORIES.filter((name) => counts.has(name));
    const extras = [...counts.keys()].filter(
      (name) => !(BLOG_CATEGORIES as readonly string[]).includes(name),
    );
    return ["All", ...ordered, ...extras].map((name) => ({
      name,
      count: name === "All" ? sorted.length : (counts.get(name) ?? 0),
    }));
  }, [sorted]);

  const filtered = useMemo(() => {
    const needle = deferredQuery.trim().toLowerCase();
    return sorted.filter((post) => {
      const matchesCategory = category === "All" || post.category === category;
      if (!matchesCategory) return false;
      if (!needle) return true;
      return `${post.title} ${post.excerpt} ${post.category}`.toLowerCase().includes(needle);
    });
  }, [sorted, category, deferredQuery]);

  const reset = () => {
    setCategory("All");
    setQuery("");
  };

  return (
    <div className="mt-8">
      <div className="flex flex-col gap-4 border-b border-line pb-6 lg:flex-row lg:items-center lg:justify-between">
        <div
          role="group"
          aria-label="Filter articles by topic"
          className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 pb-1 lg:flex-wrap lg:overflow-visible lg:pb-0"
        >
          {categories.map((item) => {
            const active = category === item.name;
            return (
              <button
                key={item.name}
                type="button"
                aria-pressed={active}
                onClick={() => setCategory(item.name)}
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-4 py-2 text-[0.8rem] font-medium transition-colors ${
                  active
                    ? "border-navy-900 bg-navy-900 text-white"
                    : "border-line bg-white text-navy-900 hover:border-blue-300 hover:text-blue-600"
                }`}
              >
                {item.name}
                <span className={`text-[0.68rem] ${active ? "text-white/60" : "text-muted"}`}>
                  {item.count}
                </span>
              </button>
            );
          })}
        </div>

        <div className="relative w-full lg:w-[300px] lg:shrink-0">
          <label htmlFor="blog-library-search" className="sr-only">
            Search articles
          </label>
          <Icon
            name="search"
            size={15}
            className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted"
          />
          <input
            id="blog-library-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search essays, topics, ideas"
            autoComplete="off"
            className="h-11 w-full rounded-full border border-line bg-white pl-10 pr-10 text-[0.84rem] text-navy-900 shadow-[inset_0_1px_2px_rgba(17,17,17,0.04)] transition-colors placeholder:text-muted focus:border-blue-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/25 [&::-webkit-search-cancel-button]:appearance-none"
          />
          {query.length > 0 && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full text-muted transition-colors hover:bg-cloud-100 hover:text-navy-900"
            >
              <Icon name="close" size={13} />
            </button>
          )}
        </div>
      </div>

      <div className="mt-5 flex items-center justify-between gap-4">
        <p className="text-[0.78rem] text-muted" aria-live="polite">
          Showing {filtered.length} of {sorted.length} articles
          {category !== "All" ? ` in ${category}` : ""}
          {query.trim() ? ` matching "${query.trim()}"` : ""}
        </p>
        {(category !== "All" || query.trim()) && (
          <button
            type="button"
            onClick={reset}
            className="text-[0.78rem] font-semibold text-blue-600 underline-offset-4 hover:underline"
          >
            Reset filters
          </button>
        )}
      </div>

      {filtered.length > 0 ? (
        <div className="mt-6 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {filtered.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      ) : (
        <div className="mt-8 rounded-[22px] border border-dashed border-line bg-white px-6 py-14 text-center">
          <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-cloud-100 text-blue-600">
            <Icon name="search" size={18} />
          </span>
          <p className="mt-4 text-[1.02rem] font-semibold text-navy-900">
            No articles match that search
          </p>
          <p className="mx-auto mt-2 max-w-[380px] text-[0.86rem] leading-relaxed text-muted">
            Try a broader phrase, or clear the filters to browse every essay in the library.
          </p>
          <button type="button" onClick={reset} className="btn btn-primary btn-sm mt-6">
            Clear filters
          </button>
        </div>
      )}
    </div>
  );
}
