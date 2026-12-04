import { Icon } from "@/components/Icon";

const rows = [
  {
    prompt: "Best technical SEO agency for a B2B SaaS replatform",
    engine: "ChatGPT",
    status: "Cited",
    source: "digimarktechnologies.com",
  },
  {
    prompt: "Who handles GEO and AI visibility in India?",
    engine: "Gemini",
    status: "Cited",
    source: "digimarktechnologies.com",
  },
  {
    prompt: "Enterprise SEO partner with migration experience",
    engine: "Perplexity",
    status: "Cited",
    source: "clutch.co",
  },
  {
    prompt: "Affordable local SEO for multi-location clinics",
    engine: "Google AI",
    status: "Absent",
    source: "competitor.com",
  },
  {
    prompt: "Ecommerce SEO agency for Shopify Plus",
    engine: "Claude",
    status: "Cited",
    source: "digimarktechnologies.com",
  },
];

export function CitationLedger() {
  return (
    <div className="border border-white/12 bg-white/[0.03]">
      <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
        <p className="font-mono text-[0.56rem] tracking-[0.18em] text-gold-400 uppercase">
          Citation ledger — sample
        </p>
        <span className="font-mono text-[0.54rem] tracking-[0.1em] text-steel-400 uppercase">
          50 prompts · 6 engines
        </span>
      </div>

      <div className="divide-y divide-white/10">
        {rows.map((r) => (
          <div key={r.prompt} className="px-5 py-4">
            <div className="flex items-start justify-between gap-4">
              <p className="max-w-[340px] text-[0.82rem] leading-snug text-cloud-50">{r.prompt}</p>
              <span className="shrink-0 font-mono text-[0.52rem] tracking-[0.1em] text-steel-400 uppercase">
                {r.engine}
              </span>
            </div>
            <div className="mt-2 flex items-center justify-between gap-3">
              <span
                className={`inline-flex items-center gap-1.5 font-mono text-[0.52rem] tracking-[0.12em] uppercase ${
                  r.status === "Cited" ? "text-gold-400" : "text-steel-300"
                }`}
              >
                <Icon
                  name={r.status === "Cited" ? "check" : "minus"}
                  size={11}
                  className={r.status === "Cited" ? "text-gold-400" : "text-steel-300"}
                />
                {r.status}
              </span>
              <span className="truncate font-mono text-[0.52rem] tracking-[0.04em] text-steel-400">
                {r.source}
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-3 divide-x divide-white/10 border-t border-white/10">
        {[
          { k: "Share of voice", v: "41%" },
          { k: "Citations", v: "126" },
          { k: "Prompts won", v: "23/50" },
        ].map((m) => (
          <div key={m.k} className="px-5 py-4">
            <p className="font-mono text-[0.5rem] tracking-[0.12em] text-steel-400 uppercase">
              {m.k}
            </p>
            <p className="mt-1 font-serif text-[1.4rem] leading-none text-cloud-50">{m.v}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
