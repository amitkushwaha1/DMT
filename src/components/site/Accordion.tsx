"use client";

import { useId, useState } from "react";
import { Icon } from "@/components/Icon";

export type FaqItem = { q: string; a: string };

export function Accordion({
  items,
  defaultOpen = 0,
}: {
  items: FaqItem[];
  defaultOpen?: number | null;
}) {
  const [open, setOpen] = useState<number | null>(defaultOpen);
  const baseId = useId();

  return (
    <div className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-white shadow-[0_24px_60px_-48px_rgba(17, 17, 17,0.5)]">
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={item.q} className={isOpen ? "bg-cloud-50/60" : "bg-white"}>
            <h3>
              <button
                type="button"
                className="group flex w-full items-start gap-4 px-5 py-4 text-left transition-colors hover:bg-cloud-50/70 sm:px-6 sm:py-5"
                aria-expanded={isOpen}
                aria-controls={`${baseId}-panel-${i}`}
                id={`${baseId}-btn-${i}`}
                onClick={() => setOpen(isOpen ? null : i)}
              >
                <span className="mt-0.5 font-mono text-[0.62rem] text-blue-600">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span
                  className={`flex-1 text-[0.95rem] font-semibold leading-snug transition-colors ${
                    isOpen ? "text-navy-900" : "text-[#111111] group-hover:text-blue-600"
                  }`}
                >
                  {item.q}
                </span>
                <span
                  className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-all ${
                    isOpen
                      ? "rotate-180 border-blue-500 bg-blue-500 text-white"
                      : "border-line bg-white text-navy-900 group-hover:border-blue-300"
                  }`}
                >
                  <Icon name={isOpen ? "minus" : "plus"} size={13} />
                </span>
              </button>
            </h3>
            <div
              className="acc-panel"
              data-open={isOpen}
              id={`${baseId}-panel-${i}`}
              role="region"
              aria-labelledby={`${baseId}-btn-${i}`}
            >
              <div>
                <p className="max-w-3xl px-5 pb-5 pl-[3.4rem] text-[0.88rem] leading-relaxed text-muted sm:px-6 sm:pl-[3.9rem]">
                  {item.a}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
