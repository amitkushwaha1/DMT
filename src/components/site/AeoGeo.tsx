import Link from "next/link";
import { Icon } from "@/components/Icon";
import { Eyebrow } from "@/components/site/Eyebrow";
import { Sparkles } from "@/components/site/Sparkles";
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
      <Sparkles variant="section" />
      <div className="shell grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:gap-16">
        {/* copy */}
        <div className="reveal">
          <Eyebrow>Full-service agency</Eyebrow>

          <h2 className="h2 mt-5 text-navy-900">
            A full-service digital marketing company,{" "}
            <span className="text-blue-600">
              accountable at every stage
            </span>
          </h2>

          <p className="lead mt-4 max-w-xl">
            Digimark Technologies plans and delivers search, AI visibility, content, paid media,
            web and analytics as one programme — with senior specialists, transparent pricing and
            reporting your leadership team can act on.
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

          <Link href="/contact" className="btn btn-primary mt-8" prefetch={false}>
            Request a proposal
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
