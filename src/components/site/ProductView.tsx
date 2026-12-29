import { SubPage } from "@/components/site/SubPage";
import type { HeroScene } from "@/components/site/AiHeroVisual";
import type { ProductPage } from "@/lib/products";
import { usDeliveryFaq } from "@/lib/faq";

const heroScenes: Record<string, HeroScene> = {
  "ai-marketing": "inbox",
  "ai-receptionist": "mobile",
  "signal-ai-system": "analytics",
  "geo-aeo-services": "chat",
};

const heroHeadings: Record<string, string> = {
  "ai-marketing": "AI marketing agency: marketing that responds while the lead is still interested.",
  "ai-receptionist": "AI receptionist: every missed call is lost revenue.",
  "signal-ai-system": "Signal AI system — the operating system behind every programme.",
  "geo-aeo-services": "GEO & AEO services that make you the source the answer engine trusts.",
};

const serviceNames: Record<string, string> = {
  "ai-marketing": "AI marketing agency services",
  "ai-receptionist": "AI receptionist & missed-call recovery",
  "signal-ai-system": "Signal AI search operating system",
  "geo-aeo-services": "GEO & AEO services",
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
      title={heroHeadings[product.slug] ?? product.title}
      lead={product.lead}
      path={`/${product.slug}`}
      serviceName={serviceNames[product.slug] ?? product.eyebrow}
      crumbs={[{ label: product.eyebrow }]}
      meta={product.meta}
      primary={{ label: "Request product details", href: "/contact" }}
      facts={product.facts}
      intro={product.intro}
      features={product.features}
      featuresHeading={product.featuresHeading}
      steps={product.steps}
      stepsHeading={product.stepsHeading}
      faqs={[...product.faqs, usDeliveryFaq(product.eyebrow)]}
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
        },
      }}
      cta={{
        title: "See it working on your own numbers.",
        body: "We will map the current setup, show you where leads or citations are being lost, and scope the fix.",
        primary: { label: "Request product details", href: "/contact" },
      }}
    >
      {children}
    </SubPage>
  );
}
