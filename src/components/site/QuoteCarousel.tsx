"use client";

import { useState } from "react";
import { Icon } from "@/components/Icon";
import { testimonials } from "@/lib/site";

export function QuoteCarousel() {
  const [i, setI] = useState(0);
  const t = testimonials[i];
  const go = (dir: 1 | -1) =>
    setI((prev) => (prev + dir + testimonials.length) % testimonials.length);

  return (
    <div>
      <div className="flex items-center justify-between">
        <span className="font-mono text-[0.58rem] tracking-[0.18em] text-gold-400 uppercase">
          {String(i + 1).padStart(2, "0")} / {String(testimonials.length).padStart(2, "0")}
        </span>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label="Previous testimonial"
            className="flex h-10 w-10 items-center justify-center border border-white/20 text-cloud-50 transition-colors hover:border-gold-400 hover:text-gold-400"
          >
            <Icon name="chevron-left" size={16} />
          </button>
          <button
            type="button"
            onClick={() => go(1)}
            aria-label="Next testimonial"
            className="flex h-10 w-10 items-center justify-center border border-white/20 text-cloud-50 transition-colors hover:border-gold-400 hover:text-gold-400"
          >
            <Icon name="chevron-right" size={16} />
          </button>
        </div>
      </div>

      <div className="mt-8 min-h-[220px] sm:min-h-[210px]">
        <blockquote
          key={t.name}
          className="font-serif text-[clamp(1.5rem,2.6vw,2.25rem)] leading-[1.25] text-cloud-50"
        >
          <span className="text-gold-400">“</span>
          {t.quote}
          <span className="text-gold-400">”</span>
        </blockquote>
      </div>

      <div className="mt-8 flex flex-wrap items-end justify-between gap-6 border-t border-white/15 pt-5">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-full border border-gold-500/50 font-mono text-[0.62rem] text-gold-400">
            {t.name
              .split(" ")
              .map((n) => n[0])
              .join("")}
          </span>
          <div>
            <p className="text-[0.86rem] text-cloud-50">{t.name}</p>
            <p className="text-[0.74rem] text-steel-400">
              {t.role}, {t.company}
            </p>
          </div>
        </div>
        <p className="font-mono text-[0.6rem] tracking-[0.1em] text-gold-400 uppercase">
          {t.metric}
        </p>
      </div>
    </div>
  );
}
