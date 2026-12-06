"use client";

import { useRef, useState } from "react";
import { Icon } from "@/components/Icon";
import { testimonials } from "@/lib/site";

export function TestimonialSlider() {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  const scrollByCard = (dir: 1 | -1) => {
    const el = ref.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>("[data-card]");
    const amount = (card?.offsetWidth ?? el.clientWidth * 0.8) + 20;
    el.scrollBy({ left: dir * amount, behavior: "smooth" });
  };

  const onScroll = () => {
    const el = ref.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>("[data-card]");
    const amount = (card?.offsetWidth ?? el.clientWidth) + 20;
    setActive(Math.round(el.scrollLeft / amount));
  };

  return (
    <div>
      <div className="mb-6 flex items-center justify-between gap-4">
        <p className="font-mono text-[0.56rem] tracking-[0.16em] text-muted uppercase">
          {String(Math.min(active + 1, testimonials.length)).padStart(2, "0")} /{" "}
          {String(testimonials.length).padStart(2, "0")}
        </p>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => scrollByCard(-1)}
            aria-label="Previous testimonial"
            className="flex h-10 w-10 items-center justify-center border border-line bg-transparent text-navy-900 transition-colors hover:border-navy-900"
          >
            <Icon name="chevron-left" size={16} />
          </button>
          <button
            type="button"
            onClick={() => scrollByCard(1)}
            aria-label="Next testimonial"
            className="flex h-10 w-10 items-center justify-center border border-line bg-transparent text-navy-900 transition-colors hover:border-navy-900"
          >
            <Icon name="chevron-right" size={16} />
          </button>
        </div>
      </div>

      <div
        ref={ref}
        onScroll={onScroll}
        className="no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto pb-2"
      >
        {testimonials.map((t) => (
          <figure
            key={t.name}
            data-card
            className="flex w-[86%] shrink-0 snap-start flex-col justify-between border border-line bg-[#F9F7F7] p-6 sm:w-[62%] lg:w-[calc((100%-40px)/3)]"
          >
            <div>
              <div className="flex items-start justify-between gap-4 border-b border-line pb-4">
                <span className="font-mono text-[0.52rem] tracking-[0.12em] text-gold-600 uppercase">
                  {t.tag}
                </span>
                <span className="font-serif text-[1.4rem] leading-none text-gold-500">“</span>
              </div>
              <blockquote className="mt-4 font-serif text-[1.02rem] leading-[1.45] text-[#112D4E]">
                {t.quote}
              </blockquote>
            </div>

            <figcaption className="mt-6 border-t border-line pt-5">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-gold-500/40 font-mono text-[0.58rem] text-gold-600">
                  {t.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </span>
                <div>
                  <p className="text-[0.84rem] font-medium text-navy-900">{t.name}</p>
                  <p className="text-[0.74rem] text-muted">
                    {t.role}, {t.company}
                  </p>
                </div>
              </div>
              <p className="mt-4 font-mono text-[0.54rem] tracking-[0.1em] text-gold-600 uppercase">
                {t.metric}
              </p>
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}
