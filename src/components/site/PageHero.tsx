import { Eyebrow } from "@/components/site/Eyebrow";
import Link from "next/link";
import { Icon } from "@/components/Icon";
import { JsonLd } from "@/components/site/JsonLd";
import { Sparkles } from "@/components/site/Sparkles";
import { site } from "@/lib/site";
import { absoluteUrl } from "@/lib/schema";

export function PageHero({
  eyebrow,
  title,
  lead,
  crumbs,
  children,
  meta,
  visual,
}: {
  eyebrow: string;
  title: React.ReactNode;
  lead?: string;
  crumbs?: { label: string; href?: string }[];
  children?: React.ReactNode;
  meta?: string;
  visual?: React.ReactNode;
}) {
  const breadcrumbSchema = crumbs?.length
    ? {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${site.url}/` },
          ...crumbs.map((c, i) => ({
            "@type": "ListItem",
            position: i + 2,
            name: c.label,
            ...(c.href ? { item: absoluteUrl(c.href) } : {}),
          })),
        ],
      }
    : null;

  return (
    <>
      <section className="relative overflow-hidden border-b border-line bg-cloud-100">
      <div className="hairline-grid-light absolute inset-0" aria-hidden="true" />
      <Sparkles variant="section" />
      <div
        className="pointer-events-none absolute -right-32 -top-40 h-[460px] w-[460px] rounded-full bg-gold-500/[0.07] blur-[100px]"
        aria-hidden="true"
      />

      <div className="shell relative py-10 md:py-14">
        {visual ? (
          <div className="grid gap-8 lg:grid-cols-[1.08fr_0.92fr] lg:items-center lg:gap-12">
            <div>
              <Eyebrow>{eyebrow}</Eyebrow>
              <h1 className="display mt-5 text-navy-900">{title}</h1>
              {meta && (
                <p className="mt-6 font-mono text-[0.56rem] tracking-[0.14em] text-muted uppercase">
                  {meta}
                </p>
              )}
              {lead && <p className="lead mt-5 max-w-xl">{lead}</p>}
              {children && <div className="mt-7">{children}</div>}
            </div>
            <div className="reveal relative">{visual}</div>
          </div>
        ) : (
          <div className="grid gap-8 lg:grid-cols-[1.22fr_0.78fr] lg:items-end lg:gap-16">
            <div>
              <Eyebrow>{eyebrow}</Eyebrow>
              <h1 className="display mt-5 text-navy-900">{title}</h1>
              {meta && (
                <p className="mt-6 font-mono text-[0.56rem] tracking-[0.14em] text-muted uppercase">
                  {meta}
                </p>
              )}
            </div>

            {(lead || children) && (
              <div className="lg:pb-2">
                {lead && <p className="lead">{lead}</p>}
                {children && <div className="mt-6">{children}</div>}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
      {breadcrumbSchema && <JsonLd data={breadcrumbSchema} />}
    </>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  lead,
  link,
  align = "left",
  className = "",
}: {
  eyebrow?: string;
  title: React.ReactNode;
  lead?: string;
  link?: { label: string; href: string };
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <div
      className={`${align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl"} ${className}`}
    >
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <h2 className="h2 mt-4 text-navy-900">{title}</h2>
      {lead && <p className="lead mt-4">{lead}</p>}
      {link && (
        <Link href={link.href} className="link-arrow mt-6" prefetch={false}>
          {link.label} <Icon name="arrow-right" size={13} />
        </Link>
      )}
    </div>
  );
}
