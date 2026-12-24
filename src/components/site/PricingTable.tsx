import Link from "next/link";
import { Icon } from "@/components/Icon";
import type { ComparisonRow } from "@/lib/pricingDetails";

export function PricingTable({
  tiers,
  rows,
  ctaHref = "/contact",
}: {
  tiers: { name: string; price: string; cadence?: string; featured?: boolean }[];
  rows: ComparisonRow[];
  ctaHref?: string;
}) {
  return (
    <div className="overflow-x-auto rounded-2xl border border-line bg-white">
      <table className="w-full min-w-[900px] border-collapse text-left">
        <thead>
          <tr className="border-b border-line">
            <th className="w-[36%] px-5 py-5 text-[0.72rem] font-semibold uppercase tracking-[0.12em] text-muted">
              Compare plans
            </th>
            {tiers.map((t) => (
              <th
                key={t.name}
                className={`px-5 py-5 align-top ${t.featured ? "bg-blue-50/60" : ""}`}
              >
                <span className="flex items-center gap-2">
                  <span className="text-[0.92rem] font-semibold text-ink">{t.name}</span>
                  {t.featured && (
                    <span className="rounded-full bg-blue-500 px-2 py-0.5 text-[0.55rem] font-semibold uppercase tracking-wide text-white">
                      Popular
                    </span>
                  )}
                </span>
                <span className="mt-1 block text-[1.15rem] font-bold tracking-tight text-ink">
                  {t.price}
                </span>
                {t.cadence && (
                  <span className="mt-0.5 block text-[0.68rem] text-muted">{t.cadence}</span>
                )}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={row.label} className={i % 2 === 1 ? "bg-cloud-50/60" : ""}>
              <th className="px-5 py-3.5 text-left text-[0.83rem] font-medium text-[#111111]">
                {row.label}
              </th>
              {row.values.map((value, j) => (
                <td
                  key={j}
                  className={`px-5 py-3.5 text-[0.82rem] text-[#111111] ${
                    tiers[j]?.featured ? "bg-blue-50/40" : ""
                  }`}
                >
                  {value === true ? (
                    <Icon name="check" size={16} className="text-blue-600" />
                  ) : value === false ? (
                    <Icon name="minus" size={14} className="text-[#DDE3EC]" />
                  ) : (
                    value
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr className="border-t border-line">
            <td className="px-5 py-4" />
            {tiers.map((t) => (
              <td key={t.name} className={`px-5 py-4 ${t.featured ? "bg-blue-50/40" : ""}`}>
                <Link
                  href={ctaHref}
                  className={`inline-flex items-center gap-1.5 text-[0.8rem] font-semibold ${
                    t.featured ? "text-blue-600" : "text-ink hover:text-blue-600"
                  }`}
                 prefetch={false}>
                  Choose {t.name}
                  <Icon name="arrow-right" size={13} />
                </Link>
              </td>
            ))}
          </tr>
        </tfoot>
      </table>
    </div>
  );
}
