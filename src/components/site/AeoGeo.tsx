import Link from "next/link";
import { Icon } from "@/components/Icon";
import { AiSeoCard } from "@/components/site/AiSeoCard";

const reasons = [
  {
    icon: "users" as const,
    title: "A named senior pod",
    body: "The strategist, editor and engineer in your kickoff are the people doing the work — never handed to a junior.",
  },
  {
    icon: "shield" as const,
    title: "Transparent, fixed pricing",
    body: "Flat monthly fees and no percentage of media spend. You always know exactly what you are paying.",
  },
  {
    icon: "sparkles" as const,
    title: "One programme for Google + AI",
    body: "SEO, GEO and AEO planned together as one system — no bolt-on AI upsell.",
  },
  {
    icon: "chart" as const,
    title: "Revenue reporting, not vanity metrics",
    body: "Numbers reconciled with your CRM so every decision is defensible.",
  },
  {
    icon: "clock" as const,
    title: "No lock-in",
    body: "Month-to-month after the first 90 days — we earn the renewal every cycle.",
  },
];

export function AeoGeo() {
  return (
    <section className="relative overflow-hidden bg-white py-16 md:py-24">
      <div className="shell grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:gap-16">
        {/* copy */}
        <div className="reveal">
          <span className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-3.5 py-1.5 text-[0.66rem] font-semibold uppercase tracking-[0.14em] text-blue-700">
            <Icon name="shield" size={12} />
            Why Digimark
          </span>

          <h2 className="h2 mt-5 text-navy-900">
            The agency you can{" "}
            <span className="bg-gradient-to-r from-blue-500 to-violet-500 bg-clip-text text-transparent">
              hold to account
            </span>
          </h2>

          <p className="lead mt-4 max-w-xl">
            Most agencies optimise one surface and report on it. Digimark is built different —
            senior people, transparent pricing and reporting you can defend.
          </p>

          <ul className="mt-8 space-y-4">
            {reasons.map((r) => (
              <li key={r.title} className="flex gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-line bg-white text-blue-600 shadow-[var(--shadow-soft)]">
                  <Icon name={r.icon} size={17} />
                </span>
                <div>
                  <p className="text-[0.9rem] font-semibold text-navy-900">{r.title}</p>
                  <p className="mt-0.5 text-[0.81rem] leading-relaxed text-muted">{r.body}</p>
                </div>
              </li>
            ))}
          </ul>

          <Link href="/contact" className="btn btn-primary mt-8">
            Book a strategy call
            <Icon name="arrow-right" size={15} />
          </Link>
        </div>

        <div className="reveal relative" data-delay="90">
          <AiSeoCard />
        </div>
      </div>
    </section>
  );
}
