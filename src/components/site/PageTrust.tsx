import Link from "next/link";
import { Icon } from "@/components/Icon";

const checks = [
  "Platform documentation, read at the source",
  "First-party audit data from live accounts",
  "Client work, described only where permission exists",
  "A dated corrections log for anything we get wrong",
];

export function PageTrust({ updated = "December 2026" }: { updated?: string }) {
  return (
    <section className="border-t border-line bg-white py-12 md:py-14">
      <div className="shell">
        <div className="grid gap-8 md:grid-cols-3 md:gap-10">
          <div>
            <p className="font-mono text-[0.58rem] font-medium uppercase tracking-[0.16em] text-muted">
              How this page was written
            </p>
            <p className="mt-3 text-[0.83rem] leading-relaxed text-muted">
              Drafted by the team that runs these programmes, using our own audit templates,
              platform documentation and client work. Where something cannot be verified, we say so
              instead of rounding it up.
            </p>
            <Link href="/content-status" className="link-arrow mt-3 text-[0.8rem]" prefetch={false}>
              Content standards
              <Icon name="arrow-right" size={13} />
            </Link>
          </div>

          <div>
            <p className="font-mono text-[0.58rem] font-medium uppercase tracking-[0.16em] text-muted">
              Reviewed by
            </p>
            <p className="mt-3 text-[0.83rem] leading-relaxed text-muted">
              The Digimark search team — strategists, editors and engineers who deliver this work.
              Every page is re-checked when the platforms change, and corrections go through the
              same route as new content.
            </p>
            <Link href="/contact" className="link-arrow mt-3 text-[0.8rem]" prefetch={false}>
              Report an error
              <Icon name="arrow-right" size={13} />
            </Link>
          </div>

          <div>
            <p className="font-mono text-[0.58rem] font-medium uppercase tracking-[0.16em] text-muted">
              What we check before publishing
            </p>
            <ul className="mt-3 space-y-1.5">
              {checks.map((c) => (
                <li key={c} className="flex items-start gap-2 text-[0.8rem] text-muted">
                  <Icon name="check" size={12} className="mt-[3px] shrink-0 text-gold-600" />
                  {c}
                </li>
              ))}
            </ul>
            <p className="mt-3 text-[0.74rem] leading-relaxed text-muted">
              No paid placements, sponsored links or affiliate links appear on this page.
            </p>
          </div>
        </div>

        <p className="mt-8 flex flex-wrap items-center gap-x-2 gap-y-1 border-t border-line pt-4 text-[0.72rem] text-muted">
          <Icon name="clock" size={12} />
          Last updated {updated}
          <span className="text-line">·</span>
          Written and reviewed by the Digimark search team
        </p>
      </div>
    </section>
  );
}
