import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SubPage } from "@/components/site/SubPage";
import type { HeroScene } from "@/components/site/AiHeroVisual";
import { whiteLabelBySlug, whiteLabelPages } from "@/lib/whiteLabel";
import { whiteLabelPath } from "@/lib/paths";
import { usDeliveryFaq } from "@/lib/faq";
import { share } from "@/lib/metadata";

type Params = { slug: string };

const heroScenes: Record<string, HeroScene> = {
  seo: "serp",
  ppc: "ads",
  "social-media": "social",
  "digital-marketing": "funnel",
  "link-building": "links",
  "guest-posts": "article",
  "web-development": "device",
  "virtual-assistant": "inbox",
  "ai-services": "chat",
};

export const instant = false;

export function generateStaticParams(): Params[] {
  return whiteLabelPages.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const page = whiteLabelBySlug[slug];
  if (!page) notFound();
  return {
    title: page.name,
    description: page.lead,
    alternates: { canonical: whiteLabelPath(page.slug) },
    ...share({
      title: page.name,
      description: page.lead,
      path: whiteLabelPath(page.slug),
    }),
  };
}

export default async function WhiteLabelServicePage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const page = whiteLabelBySlug[slug];
  if (!page) notFound();

  return (
    <SubPage
      eyebrow="White label"
      title={`${page.name}: ${page.title}`}
      path={whiteLabelPath(page.slug)}
      serviceName={page.name}
      lead={page.lead}
      crumbs={[{ label: "White label", href: "/white-label" }, { label: page.name }]}
      primary={{ label: "Request partner pricing", href: "/contact" }}
      facts={page.facts}
      intro={page.intro}
      heroArt={{
        seed: `wl-${page.slug}`,
        type: heroScenes[page.slug] ?? "report",
        label: page.name,
        context: {
          title: page.name,
          items: page.features.slice(0, 3).map((f) => f.title),
          points: page.features.slice(0, 3).map((f) => ({
            title: f.title,
            detail: f.body.split(". ")[0],
          })),
        },
        whiteLabel: true,
      }}
      features={page.features}
      featuresHeading={{
        eyebrow: "Deliverables",
        title: "What the pod handles.",
        lead: "Everything ships with your logo, your tone and your account team in front of the client.",
      }}
      steps={[
        { title: "Send the brief", body: "Share the client context, scope and timeline. A short brief is enough if the brief is still forming." },
        { title: "Scope in 48 hours", body: "You get a delivery plan, pod structure and fixed pricing - no open-ended hours." },
        { title: "Deliver under your brand", body: "Named specialists execute, QA and report as your team." },
        { title: "Review monthly", body: "Performance and workload reviewed alongside your account plan." },
      ]}
      stepsHeading={{ eyebrow: "How it works", title: "Brief to delivery, without the procurement maze." }}
      faqs={[...page.faqs, usDeliveryFaq(`${page.name} delivery`)]}
      related={[
        { label: "All white label services", href: "/white-label" },
        { label: "Partner pricing", href: "/pricing" },
        { label: "Contact us", href: "/contact" },
      ]}
      cta={{
        title: `Add ${page.name.toLowerCase()} to your stack.`,
        body: "Send one live opportunity and we will scope it at partner rates. You will see the quality before committing to a pod.",
        primary: { label: "Become a partner", href: "/contact" },
      }}
    />
  );
}
