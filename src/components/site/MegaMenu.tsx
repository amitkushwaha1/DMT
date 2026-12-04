import Link from "next/link";
import { Icon } from "@/components/Icon";
import { megaSections, megaTrust } from "@/lib/megaMenu";

const gridCols: Record<number, string> = {
  1: "xl:grid-cols-[minmax(0,1fr)_280px]",
  2: "xl:grid-cols-[repeat(2,minmax(0,1fr))_280px]",
  3: "xl:grid-cols-[repeat(3,minmax(0,1fr))_260px]",
  4: "xl:grid-cols-[repeat(4,minmax(0,1fr))_250px]",
  5: "xl:grid-cols-[repeat(5,minmax(0,1fr))_235px]",
};

const widths: Record<number, string> = {
  1: "max-w-[620px]",
  2: "max-w-[720px]",
  3: "max-w-[880px]",
  4: "max-w-[1010px]",
  5: "max-w-[1180px]",
};

export function MegaMenu({
  section,
  onNavigate,
}: {
  section: keyof typeof megaSections;
  onNavigate?: () => void;
}) {
  const data = megaSections[section];
  if (!data) return null;

  const cols = gridCols[data.categories.length] ?? gridCols[3];
  const width = widths[data.categories.length] ?? widths[3];

  return (
    <div
      className={`mega-panel w-full overflow-hidden rounded-2xl border border-line bg-white shadow-[0_40px_90px_-40px_rgba(10,31,68,0.55)] ${width}`}
    >
      <div className={`grid items-start gap-3 p-3 ${cols}`}>
        {data.categories.map((cat) => (
          <div
            key={cat.name}
            className="rounded-xl border border-line bg-white p-3.5 transition-colors hover:border-blue-200"
          >
            <div className="flex items-center gap-2">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                <Icon name={cat.icon} size={14} />
              </span>
              <p className="text-[0.78rem] font-semibold leading-tight text-navy-900">{cat.name}</p>
            </div>

            <ul className="mt-2.5">
              {cat.links.map((link) => (
                <li key={`${cat.name}-${link.label}`}>
                  <Link
                    href={link.href}
                    onClick={onNavigate}
                    className="group flex items-center justify-between gap-2 rounded-md px-1.5 py-[5px] text-[0.755rem] leading-snug text-[#33425c] transition-colors hover:bg-cloud-50 hover:text-blue-600"
                  >
                    <span>{link.label}</span>
                    <Icon
                      name="arrow-up-right"
                      size={11}
                      className="shrink-0 text-line opacity-0 transition-opacity group-hover:text-blue-500 group-hover:opacity-100"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}

        {/* promo */}
        <div className="relative overflow-hidden rounded-xl bg-[#071733] p-4 text-white">
          <div className="hairline-grid absolute inset-0 opacity-40" aria-hidden="true" />
          <div
            className="pointer-events-none absolute -right-10 -top-12 h-32 w-32 rounded-full bg-blue-500/30 blur-[50px]"
            aria-hidden="true"
          />

          <div className="relative">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-2 py-1 text-[0.58rem] font-semibold uppercase tracking-[0.12em] text-blue-200">
              <span className="h-1 w-1 rounded-full bg-emerald-400" />
              {data.promo.tag}
            </span>

            <p className="mt-3 text-[1rem] font-semibold leading-tight">{data.promo.title}</p>
            <p className="mt-2 text-[0.72rem] leading-relaxed text-blue-100/75">{data.promo.body}</p>

            <div className="mt-4 flex flex-wrap gap-1.5">
              {data.promo.chips.map((t) => (
                <span
                  key={t}
                  className="rounded border border-white/15 bg-white/[0.07] px-1.5 py-0.5 text-[0.6rem] font-medium text-blue-100"
                >
                  {t}
                </span>
              ))}
            </div>

            <Link
              href={data.promo.cta.href}
              onClick={onNavigate}
              className="mt-4 inline-flex h-8 items-center gap-1.5 rounded-md bg-white px-3 text-[0.72rem] font-semibold text-navy-900 transition-colors hover:bg-blue-50"
            >
              {data.promo.cta.label}
              <Icon name="arrow-right" size={12} />
            </Link>
          </div>
        </div>
      </div>

      {/* trust strip */}
      <div className="border-t border-line bg-cloud-50 px-4 py-2.5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-1">
            {megaTrust.map((t) => (
              <p key={t.label} className="flex items-baseline gap-1.5">
                <span className="text-[0.8rem] font-semibold text-navy-900">{t.value}</span>
                <span className="text-[0.68rem] text-muted">{t.label}</span>
              </p>
            ))}
          </div>
          <div className="flex items-center gap-4">
            <Link
              href="/pricing"
              onClick={onNavigate}
              className="text-[0.7rem] font-semibold text-blue-600 hover:underline"
            >
              View pricing
            </Link>
            <Link
              href="/contact"
              onClick={onNavigate}
              className="inline-flex items-center gap-1 text-[0.7rem] font-semibold text-navy-900 hover:text-blue-600"
            >
              Request a proposal
              <Icon name="arrow-right" size={11} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

const pricingLinks = [
  { label: "SEO Pricing", note: "Keywords, backlinks and AI visibility tiers", href: "/seo-pricing", icon: "search" as const },
  { label: "PPC Pricing", note: "Ad budget, targeting and reporting", href: "/ppc-pricing", icon: "target" as const },
  { label: "Social Media Pricing", note: "Content, community and paid social", href: "/social-media-pricing", icon: "share" as const },
  { label: "Web Development Pricing", note: "Landing pages to e-commerce builds", href: "/web-development-pricing", icon: "code" as const },
  { label: "Mobile App Pricing", note: "iOS, Android and cross-platform apps", href: "/mobile-app-pricing", icon: "bolt" as const },
];

export function PricingMenu({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <div className="mega-panel w-full max-w-[980px] overflow-hidden rounded-2xl border border-line bg-white shadow-[0_40px_90px_-40px_rgba(10,31,68,0.55)]">
      <div className="grid gap-3 p-3 sm:grid-cols-2 xl:grid-cols-5">
        {pricingLinks.map((p) => (
          <Link
            key={p.href}
            href={p.href}
            onClick={onNavigate}
            className="group flex flex-col rounded-xl border border-line bg-white p-3.5 transition-colors hover:border-blue-200 hover:bg-cloud-50"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-50 text-blue-600 transition-colors group-hover:bg-blue-500 group-hover:text-white">
              <Icon name={p.icon} size={14} />
            </span>
            <span className="mt-2.5 text-[0.78rem] font-semibold leading-tight text-navy-900 group-hover:text-blue-600">
              {p.label}
            </span>
            <span className="mt-1 text-[0.7rem] text-muted">{p.note}</span>
            <span className="mt-2 inline-flex items-center gap-1 text-[0.68rem] font-semibold text-blue-600">
              View plans
              <Icon
                name="arrow-right"
                size={10}
                className="transition-transform group-hover:translate-x-0.5"
              />
            </span>
          </Link>
        ))}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line bg-cloud-50 px-4 py-2.5">
        <p className="text-[0.72rem] text-muted">Fixed monthly fees. No percentage of ad spend.</p>
        <div className="flex items-center gap-4">
          <Link
            href="/pricing"
            onClick={onNavigate}
            className="text-[0.7rem] font-semibold text-blue-600 hover:underline"
          >
            Compare all plans
          </Link>
          <Link
            href="/contact"
            onClick={onNavigate}
            className="inline-flex items-center gap-1 text-[0.7rem] font-semibold text-navy-900 hover:text-blue-600"
          >
            Request a proposal
            <Icon name="arrow-right" size={11} />
          </Link>
        </div>
      </div>
    </div>
  );
}
