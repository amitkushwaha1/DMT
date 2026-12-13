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
  { from: "#1e7a6e", to: "#11564d" },
  { from: "#3d5c8c", to: "#2a4163" },
  { from: "#c9892d", to: "#94601a" },
  { from: "#7c4a63", to: "#5a3447" },
  { from: "#e24706", to: "#a62f0b" },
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
            className="group relative flex w-full flex-col overflow-hidden rounded-3xl border border-line bg-[linear-gradient(180deg,#FFFFFF_0%,#F8FAFC_34%)] p-5 transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-1 hover:border-[#C9D4E2] hover:shadow-[0_28px_60px_-38px_rgba(17, 17, 17,0.5)] sm:w-[calc(50%-0.5rem)] lg:w-[calc(33.333%-0.667rem)] xl:w-[calc(20%-0.8rem)]"
          >
            <span
              className="absolute inset-x-0 top-0 h-[3px] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              style={{ background: `linear-gradient(90deg, ${tone.from}, ${tone.to})` }}
              aria-hidden="true"
            />

            <Link
              href={href}
              aria-label={`${page.name} — view pricing`}
              className="absolute inset-0 z-10 rounded-3xl outline-none focus-visible:ring-2 focus-visible:ring-[#B8340C] focus-visible:ring-offset-2"
            />

            <div className="flex items-start justify-between gap-2">
              <span
                className="flex h-11 w-11 items-center justify-center rounded-xl text-white shadow-[0_10px_22px_-14px_rgba(17, 17, 17,0.8)]"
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
                <li key={item} className="flex items-start gap-2 text-[0.78rem] leading-snug text-[#111111]">
                  <Icon name="check" size={13} className="mt-0.5 shrink-0 text-[#B8340C]" />
                  {item}
                </li>
              ))}
            </ul>

            <span className="mt-5 inline-flex items-center gap-1.5 text-[0.78rem] font-semibold text-[#111111] transition-colors group-hover:text-[#B8340C]">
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
