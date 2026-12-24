import Link from "next/link";
import { Icon } from "@/components/Icon";
import { channelPricing } from "@/lib/channelPricing";
import { pricingPath } from "@/lib/paths";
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

const accentTile =
  "bg-blue-50 text-blue-600";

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
      className={`mega-panel w-full overflow-hidden rounded-2xl border border-line bg-white shadow-[0_40px_90px_-40px_rgba(17, 17, 17,0.55)] ${width}`}
    >
      <div className={`grid gap-3 p-3 ${cols}`}>
        {data.categories.map((cat) => (
          <div
            key={cat.name}
            className="rounded-xl border border-line bg-white p-3.5 transition-colors hover:border-blue-200"
          >
            <div className="flex items-center gap-2">
              <span
                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg ${accentTile}`}
              >
                <Icon name={cat.icon} size={14} />
              </span>
              <p className="text-[0.8rem] font-bold leading-tight text-navy-900">{cat.name}</p>
            </div>
            <div className="mt-2 h-px w-full bg-gradient-to-r from-blue-200 via-line to-transparent" />

            <ul className="mt-2">
              {cat.links.map((link) => (
                <li key={`${cat.name}-${link.label}`}>
                  <Link
                    href={link.href}
                    onClick={onNavigate}
                    className="group flex items-center gap-1.5 rounded-md px-1.5 py-[5px] text-[0.755rem] leading-snug text-[#111111] transition-colors hover:bg-cloud-50 hover:text-blue-600"
                   prefetch={false}>
                    <Icon
                      name="chevron-right"
                      size={10}
                      strokeWidth={3}
                      className="shrink-0 text-blue-500 transition-transform group-hover:translate-x-0.5"
                    />
                    <span className="transition-colors group-hover:font-semibold">{link.label}</span>
                    <Icon
                      name="arrow-up-right"
                      size={11}
                      className="ml-auto shrink-0 text-line opacity-0 transition-opacity group-hover:text-blue-500 group-hover:opacity-100"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}

        {/* promo */}
        <div className="flex flex-col rounded-xl border border-line bg-[linear-gradient(180deg,#F3F5F8_0%,#F3F5F8_70%)] p-4">
          <div className="flex items-center justify-between gap-2">
            <span
              className={`flex h-8 w-8 items-center justify-center rounded-lg border border-line shadow-[var(--shadow-soft)] ${accentTile}`}
            >
              <Icon name={data.promo.icon} size={15} />
            </span>
            <span className="font-mono text-[0.55rem] font-semibold uppercase tracking-[0.14em] text-blue-600">
              {data.promo.tag}
            </span>
          </div>

          <p className="mt-3 text-[0.92rem] font-semibold leading-snug text-navy-900">
            {data.promo.title}
          </p>
          <p className="mt-1.5 text-[0.73rem] leading-relaxed text-muted">{data.promo.body}</p>

          <ul className="mt-3 space-y-1.5">
            {data.promo.facts.map((fact) => (
              <li key={fact} className="flex items-start gap-2 text-[0.7rem] text-[#111111]">
                <Icon name="check" size={11} className="mt-[3px] shrink-0 text-blue-500" />
                {fact}
              </li>
            ))}
          </ul>

          <Link
            href={data.promo.cta.href}
            onClick={onNavigate}
            className="mt-auto inline-flex items-center gap-1.5 pt-4 text-[0.75rem] font-semibold text-blue-600 transition-colors hover:text-navy-900"
           prefetch={false}>
            {data.promo.cta.label}
            <Icon name="arrow-right" size={12} />
          </Link>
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
             prefetch={false}>
              View pricing
            </Link>
            <Link
              href="/contact"
              onClick={onNavigate}
              className="inline-flex items-center gap-1 text-[0.7rem] font-semibold text-navy-900 hover:text-blue-600"
             prefetch={false}>
              Request a proposal
              <Icon name="arrow-right" size={11} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

const planIcons: Record<string, "search" | "target" | "share" | "code" | "bolt"> = {
  seo: "search",
  ppc: "target",
  "social-media": "share",
  "web-development": "code",
  "mobile-app": "bolt",
};

const pricingLinks = channelPricing.map((page) => ({
  label: page.name,
  price: `from ${page.tiers[0].price}`,
  note: page.tiers[0].summary,
  href: pricingPath(page.slug),
  icon: planIcons[page.slug] ?? ("chart" as const),
}));

export function PricingMenu({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <div className="mega-panel w-full max-w-[1040px] overflow-hidden rounded-2xl border border-line bg-white shadow-[0_40px_90px_-40px_rgba(17, 17, 17,0.55)]">
      <div className="grid gap-3 p-3 sm:grid-cols-2 xl:grid-cols-5">
        {pricingLinks.map((p) => (
          <Link
            key={p.href}
            href={p.href}
            onClick={onNavigate}
            className="group flex flex-col rounded-xl border border-line bg-white p-3.5 transition-colors hover:border-blue-200 hover:bg-cloud-50"
           prefetch={false}>
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-50 text-blue-600 transition-colors group-hover:bg-blue-500 group-hover:text-white">
              <Icon name={p.icon} size={14} />
            </span>
            <span className="mt-2.5 text-[0.78rem] font-semibold leading-tight text-navy-900 group-hover:text-blue-600">
              {p.label}
            </span>
            <span className="mt-1 text-[0.8rem] font-semibold text-navy-900">{p.price}</span>
            <span className="mt-1 text-[0.7rem] leading-snug text-muted">{p.note}</span>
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
           prefetch={false}>
            Compare all plans
          </Link>
          <Link
            href="/contact"
            onClick={onNavigate}
            className="inline-flex items-center gap-1 text-[0.7rem] font-semibold text-navy-900 hover:text-blue-600"
           prefetch={false}>
            Request a proposal
            <Icon name="arrow-right" size={11} />
          </Link>
        </div>
      </div>
    </div>
  );
}
