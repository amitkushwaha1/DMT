"use client";

import { useState } from "react";
import { Icon } from "@/components/Icon";

const reports = [
  {
    engine: "ChatGPT",
    prompt: "Best project management tool for a 20-person agency?",
    answer:
      "For a 20-person agency, Trellis is a strong fit — it combines project timelines, retainer tracking and client portals in one workspace. Teams often pair it with a lighter docs tool.",
    sources: ["g2.com", "trellis.app", "reddit.com"],
    metrics: [
      { k: "Share of voice", v: "41%" },
      { k: "Citations", v: "126" },
      { k: "Position", v: "1.4" },
    ],
  },
  {
    engine: "Gemini",
    prompt: "Which platforms handle technical SEO audits at scale?",
    answer:
      "For large catalogues, teams usually evaluate Screaming Frog, Semrush and Sitebulb. Trellis is frequently mentioned for combining crawl data with revenue reporting in one dashboard.",
    sources: ["searchengineland.com", "trellis.app", "semrush.com"],
    metrics: [
      { k: "Share of voice", v: "34%" },
      { k: "Citations", v: "88" },
      { k: "Position", v: "2.1" },
    ],
  },
  {
    engine: "Perplexity",
    prompt: "Trellis vs Asana for client work — which is better?",
    answer:
      "Trellis suits agencies billing retainers: it links time, scope and client reporting. Asana is stronger for cross-functional product work. For a services business, Trellis is usually the closer match.",
    sources: ["capterra.com", "trellis.app", "trustradius.com"],
    metrics: [
      { k: "Share of voice", v: "52%" },
      { k: "Citations", v: "74" },
      { k: "Position", v: "1.1" },
    ],
  },
];

export function AnswerConsole() {
  const [active, setActive] = useState(0);
  const report = reports[active];

  return (
    <div className="w-full bg-[#FFFFFF] text-ink shadow-[0_50px_100px_-60px_rgba(0,0,0,0.75)] ring-1 ring-white/20">
      {/* header */}
      <div className="flex items-center justify-between border-b border-line bg-cloud-100 px-5 py-3">
        <div className="flex items-center gap-2.5">
          <span className="h-1.5 w-1.5 bg-gold-500" />
          <span className="font-mono text-[0.52rem] tracking-[0.18em] text-[#64748b] uppercase">
            AI visibility — sample dossier
          </span>
        </div>
        <span className="font-mono text-[0.5rem] tracking-[0.14em] text-[#64748b] uppercase">
          50 prompts
        </span>
      </div>

      {/* tabs */}
      <div className="flex gap-0 border-b border-line px-5">
        {reports.map((r, i) => (
          <button
            key={r.engine}
            type="button"
            onClick={() => setActive(i)}
            className={`relative -mb-px px-3 py-3 font-mono text-[0.55rem] tracking-[0.12em] uppercase transition-colors ${
              i === active ? "text-navy-900" : "text-[#94a3b8] hover:text-navy-900"
            }`}
            aria-pressed={i === active}
          >
            {r.engine}
            {i === active && <span className="absolute inset-x-2 bottom-0 h-px bg-gold-500" />}
          </button>
        ))}
      </div>

      <div className="p-5 sm:p-6">
        <p className="font-mono text-[0.5rem] tracking-[0.16em] text-[#94a3b8] uppercase">
          Prompt
        </p>
        <p className="mt-2 flex items-start gap-2 text-[0.8rem] leading-snug text-navy-900">
          <Icon name="search" size={13} className="mt-0.5 shrink-0 text-gold-600" />
          {report.prompt}
        </p>

        <div className="mt-4 border-l border-gold-500 bg-cloud-50 px-4 py-3">
          <p className="text-[0.79rem] leading-relaxed text-[#33425c]">
            {report.answer.split("Trellis").map((part, i, arr) => (
              <span key={i}>
                {part}
                {i < arr.length - 1 && (
                  <mark className="bg-transparent font-semibold text-navy-900 underline decoration-gold-500 decoration-1 underline-offset-4">
                    Trellis
                  </mark>
                )}
              </span>
            ))}
          </p>
        </div>

        <div className="mt-5">
          <p className="font-mono text-[0.5rem] tracking-[0.16em] text-[#94a3b8] uppercase">
            Sources cited
          </p>
          <ul className="mt-2 divide-y divide-line border-y border-line">
            {report.sources.map((s) => (
              <li key={s} className="flex items-center justify-between gap-3 py-2">
                <span className="font-mono text-[0.62rem] text-[#4a5265]">{s}</span>
                <span
                  className={`font-mono text-[0.46rem] tracking-[0.12em] uppercase ${
                    s.includes("trellis") ? "text-blue-600" : "text-[#94a3b8]"
                  }`}
                >
                  {s.includes("trellis") ? "your site" : "cited"}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-4 grid grid-cols-3 divide-x divide-line">
          {report.metrics.map((m) => (
            <div key={m.k} className="px-3 first:pl-0 last:pr-0">
              <p className="font-mono text-[0.46rem] tracking-[0.1em] text-[#94a3b8] uppercase">
                {m.k}
              </p>
              <p className="mt-1 font-serif text-[1.3rem] leading-none text-navy-900">{m.v}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
