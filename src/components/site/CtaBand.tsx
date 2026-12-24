import { Eyebrow } from "@/components/site/Eyebrow";
import Link from "next/link";
import { Icon } from "@/components/Icon";
import { Sparkles } from "@/components/site/Sparkles";
import { PlanVisual } from "@/components/site/PlanVisual";

const accents = [
  { bg: "rgba(207, 59, 15,0.14)", fg: "#9C2B08" },
  { bg: "rgba(17, 17, 17,0.10)", fg: "#111111" },
  { bg: "rgba(207, 59, 15,0.08)", fg: "#B8340C" },
];

export function CtaBand({
  eyebrow = "Start with clarity",
  title = "Find out what is actually holding your growth back.",
  body = "A clear read on your search and AI visibility, plus a plan you keep whether or not you work with us.",
  primary = { label: "Request a free audit", href: "/contact" },
  secondary = { label: "How we work", href: "/about-us" },
  points = ["Written scope", "Plan you keep", "No lock-in"],
}: {
  eyebrow?: string;
  title?: string;
  body?: string;
  primary?: { label: string; href: string };
  secondary?: { label: string; href: string };
  points?: string[];
}) {
  return (
    <section className="shell pb-16 md:pb-24">
      <div className="reveal relative overflow-hidden rounded-[32px] border border-line bg-[linear-gradient(145deg,#FFFFFF_0%,#E9EDF3_52%,#F3F5F8_100%)] px-6 py-12 md:px-12 md:py-16">
        <div className="hairline-grid-light absolute inset-0 opacity-60" aria-hidden="true" />
        <Sparkles variant="cta" />
        <div
          className="pointer-events-none absolute -left-28 -top-28 h-[300px] w-[300px] rounded-full bg-blue-300/25 blur-[90px]"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-32 -right-24 h-[320px] w-[320px] rounded-full bg-blue-300/25 blur-[90px]"
          aria-hidden="true"
        />

        <div className="relative grid items-center gap-10 lg:grid-cols-[1.02fr_0.98fr] lg:gap-14">
          <div>
            <Eyebrow>{eyebrow}</Eyebrow>

            <h2 className="h2 mt-4 max-w-[560px] text-navy-900">{title}</h2>

            <p className="lead mt-4 max-w-[540px]">{body}</p>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link href={primary.href} className="btn btn-primary" prefetch={false}>
                {primary.label}
                <Icon name="arrow-right" size={15} />
              </Link>
              <Link href={secondary.href} className="btn btn-outline" prefetch={false}>
                {secondary.label}
              </Link>
            </div>

            {points.length > 0 && (
              <ul className="mt-8 grid gap-2.5 sm:grid-cols-3">
                {points.slice(0, 3).map((point, i) => {
                  const accent = accents[i % accents.length];
                  return (
                    <li
                      key={point}
                      className="flex items-center gap-2 rounded-xl border border-line bg-white/80 px-3 py-2.5 text-[0.78rem] font-medium text-navy-900 shadow-[0_10px_22px_-18px_rgba(17, 17, 17,0.55)]"
                    >
                      <span
                        className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full"
                        style={{ background: accent.bg, color: accent.fg }}
                      >
                        <Icon name="check" size={11} />
                      </span>
                      {point}
                    </li>
                  );
                })}
              </ul>
            )}
          </div>

          <div className="relative mx-auto w-full max-w-[470px]">
            <PlanVisual className="h-auto w-full" />
          </div>
        </div>
      </div>
    </section>
  );
}
