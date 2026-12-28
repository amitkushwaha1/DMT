export const BLOG_CATEGORIES = [
  "AI search",
  "LLM optimisation",
  "AEO",
  "Local SEO",
  "Technical SEO",
  "Content",
  "Paid media",
  "Strategy",
  "Case notes",
  "Social media",
  "Web & CRO",
] as const;

export type BlogCategory = (typeof BLOG_CATEGORIES)[number];

export type PostSummary = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  read: string;
  author: string;
  featured?: boolean;
};

const dateFormatter = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

const monthFormatter = new Intl.DateTimeFormat("en-GB", {
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

/** Format a YYYY-MM-DD post date in UTC so server and client renders match. */
export function formatPostDate(date: string): string {
  return dateFormatter.format(new Date(`${date}T00:00:00Z`));
}

export function formatPostMonth(date: string): string {
  return monthFormatter.format(new Date(`${date}T00:00:00Z`));
}

/** Stable 1-based desk number used on covers and editorial labels. */
export function categoryNumber(category: string): number {
  const index = (BLOG_CATEGORIES as readonly string[]).indexOf(category);
  return index >= 0 ? index + 1 : 1;
}

/** Turn a heading into a URL-safe anchor id. */
export function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/** Sort posts newest first without mutating the source array. */
export function sortByNewest<T extends { date: string }>(items: T[]): T[] {
  return [...items].sort((a, b) => b.date.localeCompare(a.date));
}
