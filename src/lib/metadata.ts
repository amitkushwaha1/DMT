import { site } from "@/lib/site";

/**
 * One canonical share card for every page. Keep this as the single source of
 * truth so Open Graph and Twitter never point at different images.
 */
export const SHARE_IMAGE = {
  url: "/images/og-cover.png",
  width: 1200,
  height: 630,
  alt: "Digimark Technologies - get found on Google, get quoted by AI",
} as const;

function absolute(path: string) {
  if (path === "/") return "/";
  const withSlash = path.endsWith("/") ? path : `${path}/`;
  return withSlash;
}

/**
 * Page-level Open Graph and Twitter metadata derived from the page's own
 * title and description, so shares match the page instead of the site default.
 */
export function share({
  title,
  description,
  path,
  type = "website",
  publishedTime,
  authors,
}: {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
  publishedTime?: string;
  authors?: string[];
}) {
  const url = absolute(path);
  const ogTitle = title.includes(site.name) ? title : `${title} | ${site.name}`;

  return {
    openGraph: {
      type,
      locale: "en_US",
      url,
      siteName: site.name,
      title: ogTitle,
      description,
      images: [SHARE_IMAGE],
      ...(publishedTime ? { publishedTime } : {}),
      ...(authors ? { authors } : {}),
    },
    twitter: {
      card: "summary_large_image" as const,
      title: ogTitle,
      description,
      images: [SHARE_IMAGE.url],
    },
  };
}
