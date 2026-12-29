import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SubPage } from "@/components/site/SubPage";
import { hireBySlug, hirePages } from "@/lib/hire";
import { hirePath } from "@/lib/paths";
import { usOfficeFaq } from "@/lib/faq";
import { share } from "@/lib/metadata";

type Params = { slug: string };

export const instant = false;

export function generateStaticParams(): Params[] {
  return hirePages.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const page = hireBySlug[slug];
  if (!page) notFound();
  return {
    title: page.name,
    description: page.lead,
    alternates: { canonical: hirePath(page.slug) },
    ...share({
      title: page.name,
      description: page.lead,
      path: hirePath(page.slug),
    }),
  };
}

export default async function HirePage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const page = hireBySlug[slug];
  if (!page) notFound();

  return (
    <SubPage
      eyebrow={page.eyebrow}
      title={`${page.name}: ${page.title}`}
      path={hirePath(page.slug)}
      serviceName={page.name}
      lead={page.lead}
      crumbs={[{ label: "Hire", href: "/hire-seo-expert" }, { label: page.name }]}
      meta={page.meta}
      primary={{ label: "Request a profile", href: "/contact" }}
      facts={page.facts}
      intro={page.intro}
      features={page.features}
      featuresHeading={{
        eyebrow: "Responsibilities",
        title: "What they own.",
        lead: "One accountable expert, with a delivery pod behind them for execution.",
      }}
      steps={page.steps}
      stepsHeading={{ eyebrow: "Onboarding", title: "From brief to embedded in a week." }}
      faqs={[...page.faqs, usOfficeFaq]}
      related={page.related}
      cta={{
        title: "Need the seat filled this month?",
        body: "Send the account context and we will propose a named expert within 48 hours, with a 30-day fit guarantee.",
        primary: { label: "Request a profile", href: "/contact" },
      }}
    />
  );
}
