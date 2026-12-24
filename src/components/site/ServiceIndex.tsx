"use client";

import { Eyebrow } from "@/components/site/Eyebrow";
import Link from "next/link";
import { useState } from "react";
import { Icon } from "@/components/Icon";
import { serviceCategories, services } from "@/lib/services";
import { servicePath } from "@/lib/paths";

export function ServiceIndex() {
  const [activeSlug, setActiveSlug] = useState(services[0].slug);
  const active = services.find((s) => s.slug === activeSlug) ?? services[0];

  return (
    <div className="grid gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:gap-16">
      {/* Left: intro + live preview */}
      <div className="lg:sticky lg:top-32 lg:self-start">
        <Eyebrow>Capabilities</Eyebrow>
        <h2 className="h2 mt-5 text-navy-900">
          Fifteen disciplines.
          <br />
          <span className="italic text-blue-600">One standard</span>
        </h2>
        <p className="lead mt-5 max-w-md">
          Search, demand and engineering are one system here. Choose a discipline to see what the
          work actually involves.
        </p>

        <div className="mt-8 hidden border border-line bg-navy-900 p-6 text-cloud-50 lg:block">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[0.56rem] tracking-[0.18em] text-gold-400 uppercase">
              {active.category}
            </span>
            <Icon name={active.icon as never} size={18} className="text-gold-400" />
          </div>
          <p className="mt-4 font-serif text-[1.65rem] leading-[1.1]">{active.name}</p>
          <p className="mt-3 min-h-[4.2rem] text-[0.83rem] leading-relaxed text-steel-300">
            {active.short}
          </p>
          <ul className="mt-4 space-y-2 border-t border-white/10 pt-4">
            {active.deliverables.slice(0, 3).map((d) => (
              <li key={d.title} className="flex items-start gap-2 text-[0.76rem] text-steel-300">
                <span className="mt-2 h-px w-3 shrink-0 bg-gold-500" />
                {d.title}
              </li>
            ))}
          </ul>
          <Link
            href={`${servicePath(active.slug)}`}
            className="mt-5 inline-flex items-center gap-2 font-mono text-[0.58rem] tracking-[0.14em] text-cloud-50 uppercase hover:text-gold-400"
           prefetch={false}>
            Explore {active.navName}
            <Icon name="arrow-right" size={13} />
          </Link>
        </div>

        <Link href="/services" className="link-arrow mt-7" prefetch={false}>
          All services
          <Icon name="arrow-right" size={14} />
        </Link>
      </div>

      {/* Right: index list */}
      <div>
        {serviceCategories.map((cat) => (
          <div key={cat.name} className="mb-9 last:mb-0">
            <div className="flex items-baseline justify-between border-b border-line pb-2">
              <p className="font-mono text-[0.56rem] tracking-[0.18em] text-gold-600 uppercase">
                {cat.name}
              </p>
              <p className="hidden font-mono text-[0.56rem] tracking-[0.1em] text-muted uppercase sm:block">
                {cat.blurb}
              </p>
            </div>

            <ul>
              {services
                .filter((s) => s.category === cat.name)
                .map((s, idx) => {
                  const index = idx + 1;
                  const isActive = s.slug === activeSlug;
                  return (
                    <li key={s.slug}>
                      <Link
                        href={`${servicePath(s.slug)}`}
                        onMouseEnter={() => setActiveSlug(s.slug)}
                        onFocus={() => setActiveSlug(s.slug)}
                        className={`group flex items-start justify-between gap-6 border-b border-line py-4 transition-colors ${
                          isActive ? "bg-cloud-100/70" : "hover:bg-cloud-100/50"
                        }`}
                       prefetch={false}>
                        <span className="flex min-w-0 items-baseline gap-4 pl-0 sm:gap-6">
                          <span
                            className={`font-mono text-[0.6rem] transition-colors ${
                              isActive ? "text-gold-600" : "text-muted"
                            }`}
                          >
                            {String(index).padStart(2, "0")}
                          </span>
                          <span className="min-w-0">
                            <span
                              className={`block font-serif text-[1.45rem] leading-tight transition-colors sm:text-[1.7rem] ${
                                isActive ? "text-blue-600" : "text-navy-900"
                              }`}
                            >
                              {s.navName}
                            </span>
                            <span className="mt-1 block max-w-md text-[0.78rem] leading-snug text-muted lg:hidden">
                              {s.short}
                            </span>
                          </span>
                        </span>
                        <Icon
                          name="arrow-up-right"
                          size={16}
                          className={`mt-1.5 shrink-0 transition-all ${
                            isActive
                              ? "-translate-y-0.5 text-blue-600"
                              : "text-line group-hover:text-gold-500"
                          }`}
                        />
                      </Link>
                    </li>
                  );
                })}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
