import { SubPage } from "@/components/site/SubPage";
import type { HeroScene } from "@/components/site/AiHeroVisual";
import type { ProductPage } from "@/lib/products";

const heroScenes: Record<string, HeroScene> = {
  "ai-marketing": "inbox",
  "ai-receptionist": "mobile",
  "signal-ai-system": "analytics",
  "geo-aeo-services": "chat",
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
      heroArt={{
        seed: product.slug,
        type: heroScenes[product.slug] ?? "chat",
        label: product.eyebrow,
        context: {
          title: product.eyebrow,
          items: product.features.slice(0, 3).map((f) => f.title),
          points: product.features.slice(0, 3).map((f) => ({
            title: f.title,
            detail: f.body.split(". ")[0],
          })),
          stats: product.facts.slice(0, 2).map((f) => ({
            value: f.value,
            label: f.label,
          })),
        },
      }}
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
