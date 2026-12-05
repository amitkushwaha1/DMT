import { Eyebrow } from "@/components/site/Eyebrow";
import Link from "next/link";
import { Icon } from "@/components/Icon";
import { Sparkles } from "@/components/site/Sparkles";

export function CtaBand({
  eyebrow = "Next step",
  title = "Find out what is actually holding your growth back.",
  body = "A 30-minute call, a straight read on your search and AI visibility, and a written plan whether or not you work with us.",
  primary = { label: "Book a free strategy call", href: "/contact" },
  secondary = { label: "See our work", href: "/case-studies" },
  points = ["30-minute call", "Written plan you keep", "No lock-in"],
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
      <div className="reveal relative overflow-hidden rounded-[32px] border border-line bg-[linear-gradient(150deg,#f7f4ff_0%,#ffffff_52%,#effcf8_100%)] px-6 py-14 text-center md:px-14 md:py-20">
        <div className="hairline-grid-light absolute inset-0 opacity-60" aria-hidden="true" />
        <Sparkles variant="cta" />
        <div
          className="pointer-events-none absolute -left-28 -top-28 h-[300px] w-[300px] rounded-full bg-blue-300/25 blur-[90px]"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-32 -right-24 h-[320px] w-[320px] rounded-full bg-violet-300/25 blur-[90px]"
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-3xl">
          <Eyebrow>{eyebrow}</Eyebrow>

          <h2 className="h2 mt-4 text-navy-900">{title}</h2>

          <p className="lead mx-auto mt-4 max-w-xl">{body}</p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link href={primary.href} className="btn btn-primary w-full sm:w-auto">
              {primary.label}
              <Icon name="arrow-right" size={15} />
            </Link>
            <Link href={secondary.href} className="btn btn-outline w-full sm:w-auto">
              {secondary.label}
            </Link>
          </div>

          {points.length > 0 && (
            <ul className="mt-9 flex flex-wrap items-center justify-center gap-x-7 gap-y-2.5 text-[0.8rem] text-muted">
              {points.map((point) => (
                <li key={point} className="flex items-center gap-1.5">
                  <span className="flex h-4 w-4 items-center justify-center rounded-full bg-blue-50 text-blue-600">
                    <Icon name="check" size={10} />
                  </span>
                  {point}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}
