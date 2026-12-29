import { site } from "@/lib/site";

export const absoluteUrl = (path: string) => {
  const clean = path.startsWith("/") ? path : `/${path}`;
  const withSlash = clean.endsWith("/") ? clean : `${clean}/`;
  return `${site.url}${withSlash}`;
};

type Faq = { q: string; a?: string };

export function faqPageSchema(items: Faq[]) {
  const mainEntity = items
    .filter((item): item is { q: string; a: string } => Boolean(item.a))
    .map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    }));

  if (!mainEntity.length) return null;

  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity,
  };
}

export function serviceSchema({
  name,
  description,
  path,
  serviceType,
  areaServed = ["United States", "India", "United Kingdom", "United Arab Emirates", "Canada"],
}: {
  name: string;
  description: string;
  path: string;
  serviceType?: string;
  areaServed?: string[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    serviceType: serviceType ?? name,
    url: absoluteUrl(path),
    // Reference the single sitewide Organization node instead of repeating
    // a partial ProfessionalService object with the same @id.
    provider: { "@id": `${site.url}/#organization` },
    areaServed,
  };
}

/** "$1,799" -> "1799"; anything without a number (Custom / from) -> null. */
export function priceValue(price: string): string | null {
  const digits = price.replace(/[^0-9.]/g, "");
  if (!digits || Number.isNaN(Number(digits))) return null;
  return digits;
}

export function offerCatalogSchema({
  name,
  path,
  services,
}: {
  name: string;
  path: string;
  services: {
    name: string;
    description?: string;
    path: string;
    plans: { name: string; price: string }[];
  }[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "OfferCatalog",
    name,
    url: absoluteUrl(path),
    itemListElement: services.map((service) => ({
      "@type": "Service",
      name: service.name,
      ...(service.description ? { description: service.description } : {}),
      url: absoluteUrl(service.path),
      offers: service.plans
        .map((plan) => {
          const price = priceValue(plan.price);
          if (!price) return null;
          return {
            "@type": "Offer",
            name: plan.name,
            price,
            priceCurrency: "USD",
            url: absoluteUrl(service.path),
            availability: "https://schema.org/InStock",
          };
        })
        .filter(Boolean),
    })),
  };
}

export function itemListSchema({
  name,
  path,
  items,
}: {
  name: string;
  path: string;
  items: { name: string; path: string }[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name,
    url: absoluteUrl(path),
    numberOfItems: items.length,
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      url: absoluteUrl(item.path),
    })),
  };
}

export function breadcrumbSchema(crumbs: { name: string; path?: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "/" }, ...crumbs].map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      ...(crumb.path ? { item: absoluteUrl(crumb.path) } : {}),
    })),
  };
}

export function webPageSchema({
  type = "WebPage",
  name,
  description,
  path,
  mainEntity,
}: {
  type?: "WebPage" | "AboutPage" | "ContactPage" | "CollectionPage";
  name: string;
  description: string;
  path: string;
  mainEntity?: { "@id": string };
}) {
  const url = absoluteUrl(path);
  return {
    "@context": "https://schema.org",
    "@type": type,
    "@id": `${url}#webpage`,
    name,
    description,
    url,
    isPartOf: { "@id": `${site.url}/#website` },
    about: { "@id": `${site.url}/#organization` },
    publisher: { "@id": `${site.url}/#organization` },
    ...(mainEntity ? { mainEntity } : {}),
    inLanguage: "en-US",
  };
}
