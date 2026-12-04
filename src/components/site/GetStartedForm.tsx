import { Eyebrow } from "@/components/site/Eyebrow";
import { Icon } from "@/components/Icon";
import { site } from "@/lib/site";
import { Starfield } from "@/components/site/Starfield";
import { Sparkles } from "@/components/site/Sparkles";
import { LazyMount } from "@/components/site/LazyMount";
import { AuditFormCard } from "@/components/site/AuditFormCard";
import { NewsletterForm } from "@/components/site/NewsletterForm";

const checks = [
  "Full SEO and AI visibility read",
  "Prioritised actions, not a generic report",
  "Reply within one business day",
  "No long-term contracts",
];

const telHref = (phone: string) => `tel:${phone.replace(/[^\d+]/g, "")}`;

export function GetStartedForm() {
  return (
    <section id="get-started" className="relative overflow-hidden border-y border-line bg-cloud-100 py-16 md:py-24">
      <Starfield />
      <Sparkles variant="cta" />
      <div className="hairline-grid-light absolute inset-0 opacity-70" aria-hidden="true" />

      <div className="shell relative grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:gap-16">
        <div className="reveal">
          <Eyebrow>Free audit</Eyebrow>

          <h2 className="h2 mt-4 max-w-[520px] text-navy-900">
            Get a clear read on your search and AI visibility
          </h2>

          <p className="lead mt-4 max-w-[500px]">
            We review your site, rankings and AI citations, then send the three changes we would make
            first. No obligation and no sales sequence.
          </p>

          <ul className="mt-7 grid gap-2.5 sm:grid-cols-2">
            {checks.map((c) => (
              <li key={c} className="flex items-start gap-2 text-[0.85rem] text-[#33425c]">
                <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                  <Icon name="check" size={10} />
                </span>
                {c}
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-line pt-6">
            <a
              href={telHref(site.phoneUS)}
              className="flex items-center gap-2 text-[0.85rem] font-medium text-navy-900 transition-colors hover:text-blue-600"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white text-blue-600 shadow-[var(--shadow-soft)]">
                <Icon name="phone" size={14} />
              </span>
              {site.phoneUS}
            </a>
            <a
              href={`mailto:${site.email}`}
              className="flex items-center gap-2 text-[0.85rem] font-medium text-navy-900 transition-colors hover:text-blue-600"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white text-blue-600 shadow-[var(--shadow-soft)]">
                <Icon name="mail" size={14} />
              </span>
              {site.email}
            </a>
          </div>
        </div>

        <div className="reveal" data-delay="80">
          <LazyMount minHeight={560}>
            <AuditFormCard />
          </LazyMount>
        </div>
      </div>

      <div className="shell relative mt-10">
        <div className="reveal flex flex-col gap-4 rounded-2xl border border-line bg-white p-5 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-[0.95rem] font-semibold text-navy-900">Stay ahead of the algorithm</p>
            <p className="mt-1 text-[0.8rem] text-muted">
              Weekly SEO and AI-search notes. No filler, unsubscribe anytime.
            </p>
          </div>
          <LazyMount minHeight={40}>
            <NewsletterForm />
          </LazyMount>
        </div>
      </div>
    </section>
  );
}
