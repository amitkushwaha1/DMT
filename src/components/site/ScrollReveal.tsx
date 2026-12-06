"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Progressive reveal. Styles are applied imperatively (not via React className/style)
 * so React never has to reconcile values it does not own.
 * With JS disabled, or reduced motion, everything simply stays visible.
 */
export function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    let io: IntersectionObserver | null = null;

    const start = () => {
      const els = Array.from(document.querySelectorAll<HTMLElement>(".reveal"));
      if (!els.length) return;
      if (!("IntersectionObserver" in window)) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const el = entry.target as HTMLElement;
            el.style.opacity = "1";
            el.style.transform = "none";
            io?.unobserve(el);
          });
        },
        { rootMargin: "0px 0px -6% 0px", threshold: 0.06 }
      );

      // Read every rect before writing any style. Interleaving reads and writes
      // forces the browser to recalculate layout once per element.
      const viewport = window.innerHeight * 0.95;
      const rects = els.map((el) => el.getBoundingClientRect());

      els.forEach((el, i) => {
        const rect = rects[i];
        if (rect.top < viewport && rect.bottom > 0) return;

        const delay = Number(el.dataset.delay ?? 0);
        el.style.opacity = "0";
        el.style.transform = "translateY(22px)";
        el.style.transition = `opacity .7s cubic-bezier(.22,.61,.36,1) ${delay}ms, transform .7s cubic-bezier(.22,.61,.36,1) ${delay}ms`;
        io?.observe(el);
      });
    };

    // Run after hydration settles so React never sees attributes it did not render.
    const timer = window.setTimeout(start, 320);
    return () => {
      window.clearTimeout(timer);
      io?.disconnect();
    };
  }, [pathname]);

  return null;
}
