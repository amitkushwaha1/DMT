import { SubPage } from "@/components/site/SubPage";
import type { IconName } from "@/components/Icon";
import type { ProductPage } from "@/lib/products";

const heroArt: Record<string, IconName> = {
  "ai-marketing": "bolt",
  "ai-receptionist": "chat",
  "signal-ai-system": "gauge",
  "geo-aeo-services": "sparkles",
};

export function ProductView({
  product,
  children,
}: {
  product: ProductPage;
  children?: React.ReactNode;
}) {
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
      heroArt={{ seed: product.slug, icon: heroArt[product.slug] ?? "sparkles", label: product.eyebrow, kind: "ai" }}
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
