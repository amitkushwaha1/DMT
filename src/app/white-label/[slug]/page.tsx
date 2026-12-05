import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SubPage } from "@/components/site/SubPage";
import type { IconName } from "@/components/Icon";
import { whiteLabelBySlug, whiteLabelPages } from "@/lib/whiteLabel";
import { whiteLabelPath } from "@/lib/paths";

type Params = { slug: string };

const heroArt: Record<string, IconName> = {
  seo: "search",
  ppc: "target",
  "social-media": "share",
  "digital-marketing": "compass",
  "link-building": "link",
  "guest-posts": "pen",
  "web-development": "code",
  "virtual-assistant": "users",
  "ai-services": "sparkles",
};

export const instant = false;

export function generateStaticParams(): Params[] {
  return whiteLabelPages.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const page = whiteLabelBySlug[slug];
  if (!page) return {};
  return {
    title: page.name,
    description: page.lead,
    alternates: { canonical: whiteLabelPath(page.slug) },
  };
}

export default async function WhiteLabelServicePage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const page = whiteLabelBySlug[slug];
  if (!page) notFound();

  return (
    <SubPage
      eyebrow="White label"
      title={page.title}
      lead={page.lead}
      crumbs={[{ label: "White label", href: "/white-label" }, { label: page.name }]}
      primary={{ label: "Request partner pricing", href: "/contact" }}
      facts={page.facts}
      intro={page.intro}
      heroArt={{ seed: `wl-${page.slug}`, icon: heroArt[page.slug] ?? "share", label: page.name, kind: "white-label" }}
      features={page.features}
      featuresHeading={{
        eyebrow: "Deliverables",
        title: "What the pod handles.",
        lead: "Everything ships with your logo, your tone and your account team in front of the client.",
      }}
      steps={[
        { title: "Send the brief", body: "Share the client context, scope and timeline. A short call is enough if the brief is still forming." },
        { title: "Scope in 48 hours", body: "You get a delivery plan, pod structure and fixed pricing - no open-ended hours." },
        { title: "Deliver under your brand", body: "Named specialists execute, QA and report as your team." },
        { title: "Review monthly", body: "Performance and workload reviewed alongside your account plan." },
      ]}
      stepsHeading={{ eyebrow: "How it works", title: "Brief to delivery, without the procurement maze." }}
      faqs={page.faqs}
      related={[
        { label: "All white label services", href: "/white-label" },
        { label: "Partner pricing", href: "/pricing" },
        { label: "Talk to us", href: "/contact" },
      ]}
      cta={{
        title: `Add ${page.name.toLowerCase()} to your stack.`,
        body: "Send one live opportunity and we will scope it at partner rates. You will see the quality before committing to a pod.",
        primary: { label: "Become a partner", href: "/contact" },
      }}
    />
  );
}
