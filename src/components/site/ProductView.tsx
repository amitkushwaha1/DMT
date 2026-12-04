import { SubPage } from "@/components/site/SubPage";
import type { ProductPage } from "@/lib/products";

export function ProductView({
  product,
  children,
}: {
  product: ProductPage;
  children?: React.ReactNode;
}) {
  const images: Record<string, { src: string; alt: string; caption?: string }> = {
    "ai-marketing": {
      src: "/images/workspace.jpg",
      alt: "Strategist reviewing marketing performance on a laptop",
      caption: "The response system is built around the tools your team already uses.",
    },
    "geo-aeo-services": {
      src: "/images/tech.jpg",
      alt: "Server infrastructure representing AI retrieval systems",
      caption: "Answer engines read, reconcile and cite — the work is making that easy.",
    },
    "signal-ai-system": {
      src: "/images/tech.jpg",
      alt: "Infrastructure visual representing the Signal data layer",
      caption: "One workspace for rankings, citations, content and pipeline.",
    },
  };

  return (
    <SubPage
      eyebrow={product.eyebrow}
      title={product.title}
      lead={product.lead}
      crumbs={[{ label: product.eyebrow }]}
      meta={product.meta}
      primary={{ label: "Book a walkthrough", href: "/contact" }}
      facts={product.facts}
      intro={product.intro}
      features={product.features}
      featuresHeading={product.featuresHeading}
      steps={product.steps}
      stepsHeading={product.stepsHeading}
      faqs={product.faqs}
      related={product.related}
      image={images[product.slug]}
      cta={{
        title: "See it working on your own numbers.",
        body: "We will map the current setup, show you where leads or citations are being lost, and scope the fix.",
        primary: { label: "Book a walkthrough", href: "/contact" },
      }}
    >
      {children}
    </SubPage>
  );
}
