import Link from "next/link";
import { Icon, type IconName } from "@/components/Icon";
import { channelPricing } from "@/lib/channelPricing";
import { pricingPath } from "@/lib/paths";

const icons: Record<string, IconName> = {
  seo: "search",
  ppc: "target",
  "social-media": "share",
  "web-development": "code",
  "mobile-app": "bolt",
};

/**
 * Five service-pricing cards. Every value comes from channelPricing, which is
 * the same source the dedicated pricing pages render, so the cards cannot drift
 * from the pages they link to.
 */
const tones = [
  { from: "#1E4DB7", to: "#0A2540" },
  { from: "#1E4DB7", to: "#071A2E" },
];

export function ServicePricingCards() {
  return (
    <div className="flex flex-wrap justify-center gap-4">
      {channelPricing.map((page, index) => {
        const entry = page.tiers[0];
        const href = pricingPath(page.slug);
        const tone = tones[index % tones.length];

        return (
          <article
            key={page.slug}
            className="group relative flex w-full flex-col overflow-hidden rounded-3xl border border-line bg-[linear-gradient(180deg,#FFFFFF_0%,#FFFFFF_34%)] p-5 transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-1 hover:border-[#F5F7FA] hover:shadow-[0_28px_60px_-38px_rgba(10, 37, 64,0.5)] sm:w-[calc(50%-0.5rem)] lg:w-[calc(33.333%-0.667rem)] xl:w-[calc(20%-0.8rem)]"
          >
            <span
              className="absolute inset-x-0 top-0 h-[3px] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              style={{ background: `linear-gradient(90deg, ${tone.from}, ${tone.to})` }}
              aria-hidden="true"
            />

            <Link
              href={href}
              aria-label={`${page.name} — view pricing`}
              className="absolute inset-0 z-10 rounded-3xl outline-none focus-visible:ring-2 focus-visible:ring-[#1E4DB7] focus-visible:ring-offset-2"
            />

            <div className="flex items-start justify-between gap-2">
              <span
                className="flex h-11 w-11 items-center justify-center rounded-xl text-white shadow-[0_10px_22px_-14px_rgba(10, 37, 64,0.8)]"
                style={{ backgroundImage: `linear-gradient(150deg, ${tone.from}, ${tone.to})` }}
                aria-hidden="true"
              >
                <Icon name={icons[page.slug] ?? "chart"} size={18} />
              </span>
              <span className="rounded-full border border-line bg-white/80 px-2.5 py-1 text-[0.66rem] font-medium text-muted">
                {page.tiers.length} tiers
              </span>
            </div>

            <h3 className="mt-4 text-[1.02rem] font-semibold leading-tight tracking-[-0.01em] text-ink sm:min-h-[2.6rem]">
              {page.name}
            </h3>
            <p className="mt-1.5 text-[0.8rem] leading-relaxed text-muted sm:min-h-[3.9rem]">
              {entry.summary}
            </p>

            <div className="mt-4 border-t border-line pt-4 sm:min-h-[3.6rem]">
              <p className="text-[0.65rem] leading-none text-muted">from</p>
              <p className="mt-1 text-[1.55rem] font-bold leading-none tracking-[-0.03em] text-ink">
                {entry.price}
              </p>
              <p className="mt-1 text-[0.65rem] leading-none text-muted">{entry.cadence}</p>
            </div>

            <ul className="mt-4 flex-1 space-y-2">
              {entry.includes.slice(0, 3).map((item) => (
                <li key={item} className="flex items-start gap-2 text-[0.78rem] leading-snug text-[#0A2540]">
                  <Icon name="check" size={13} className="mt-0.5 shrink-0 text-[#1E4DB7]" />
                  {item}
                </li>
              ))}
            </ul>

            <span className="mt-5 inline-flex items-center gap-1.5 text-[0.78rem] font-semibold text-[#0A2540] transition-colors group-hover:text-[#1E4DB7]">
              View pricing
              <Icon
                name="arrow-right"
                size={13}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </span>
          </article>
        );
      })}
    </div>
  );
}
