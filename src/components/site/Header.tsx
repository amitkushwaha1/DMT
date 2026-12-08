"use client";

import Link from "next/link";
import Image from "next/image";

import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/Icon";
import { Logo } from "@/components/site/Logo";
import { MegaMenu, PricingMenu } from "@/components/site/MegaMenu";
import { megaSections } from "@/lib/megaMenu";

const megaKey: Record<string, keyof typeof megaSections> = {
  "Our Services": "services",
  "White Label Partnership": "white-label",
  Company: "company",
  "AI & Technology": "technology",
  "Our Work": "work",
};

import { navServices, navWhiteLabel } from "@/lib/nav-data";
import { pricingPath, servicePath, whiteLabelPath } from "@/lib/paths";
import { site } from "@/lib/site";

type Item = { label: string; href: string };

const telHref = (phone: string) => `tel:${phone.replace(/[^\d+]/g, "")}`;

const company: Item[] = [
  { label: "About Us", href: "/about-us" },
  { label: "Careers", href: "/careers" },
  { label: "Locations", href: "/locations" },
];

const technology: Item[] = [
  { label: "AI Marketing", href: "/ai-marketing" },
  { label: "AI Receptionist", href: "/ai-receptionist" },
  { label: "GEO & AEO Services", href: "/geo-aeo-services" },
  { label: "Signal AI System", href: "/signal-ai-system" },
  { label: "Web Development", href: "/web-development-services" },
  { label: "Analytics & GA4", href: "/analytics-services" },
  { label: "Free Schema Generator", href: "/tools/schema-generator" },
];

const work: Item[] = [
  { label: "Case Studies", href: "/case-studies" },
  { label: "Our Clients", href: "/case-studies" },
  { label: "Testimonials", href: "/case-studies" },
  { label: "Industries", href: "/industries" },
  { label: "Service Areas", href: "/areas" },
];

const whiteLabel: Item[] = [
  ...navWhiteLabel.map((p) => ({ label: p.label, href: whiteLabelPath(p.slug) })),
  { label: "All White Label", href: "/white-label" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState<string | null>(null);
  const [mobileCat, setMobileCat] = useState<string | null>(null);
  const [barHidden, setBarHidden] = useState(false);
  const closeTimer = useRef<number | null>(null);

  const openMenu = (name: string) => {
    if (closeTimer.current) {
      window.clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
    setOpen(name);
  };

  const scheduleClose = () => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => {
      setOpen(null);
      closeTimer.current = null;
    }, 90);
  };

  const cancelClose = () => {
    if (closeTimer.current) {
      window.clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  };

  useEffect(() => {
    return () => {
      if (closeTimer.current) window.clearTimeout(closeTimer.current);
    };
  }, []);

  useEffect(() => {
    // A fixed threshold avoids reading the hero's geometry on mount, which
    // would force a full-document layout right after hydration.
    const threshold = 360;
    let ticking = false;
    const update = () => {
      const y = window.scrollY;
      setScrolled(y > 16);
      setBarHidden(y > threshold);
      ticking = false;
    };
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(null);
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const caret = (name: string) => (
    <Icon
      name="chevron-down"
      size={11}
      className={`transition-transform ${open === name ? "rotate-180" : ""}`}
    />
  );

  return (
    <>
      <header
        className="sticky top-0 z-50 bg-white"
        onMouseLeave={scheduleClose}
        onMouseEnter={cancelClose}
      >
        {/* utility bar */}
        <div
          className={`hidden overflow-hidden border-b border-line/70 bg-[linear-gradient(90deg,#F9F7F7_0%,#F9F7F7_55%,#F9F7F7_100%)] transition-all duration-300 md:block ${
            barHidden ? "max-h-0 border-transparent opacity-0" : "max-h-12 opacity-100"
          }`}
        >
          <div className="mx-auto flex h-10 max-w-[1400px] items-center justify-between gap-4 px-4 text-[0.74rem] text-[#112D4E] sm:px-6">
          <a
            href={`mailto:${site.email}`}
            className="group flex items-center gap-2 font-semibold text-navy-900 transition-colors hover:text-blue-600"
          >
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-blue-50 text-blue-600 transition-colors group-hover:bg-blue-500 group-hover:text-white">
              <Icon name="mail" size={11} />
            </span>
            {site.email}
          </a>

          <div className="flex items-center gap-4">
            <a
              href={telHref(site.phoneIN)}
              className="flex items-center gap-1.5 transition-colors hover:text-blue-600"
            >
              <Image
                src="/images/flags/in.png"
                alt="India"
                width={18}
                height={12}
                className="rounded-[2px]"
              />
              {site.phoneIN}
            </a>
            <span className="h-3 w-px bg-line" />
            <a
              href={telHref(site.phoneUS)}
              className="flex items-center gap-1.5 transition-colors hover:text-blue-600"
            >
              <Image
                src="/images/flags/us.png"
                alt="United States"
                width={18}
                height={12}
                className="rounded-[2px]"
              />
              {site.phoneUS}
            </a>
          </div>
        </div>
      </div>

        {/* floating nav bar */}
        <div className="relative px-2 pb-2 pt-2 sm:px-4 sm:pb-3">
          <div
            onMouseEnter={cancelClose}
            onMouseLeave={scheduleClose}
            className={`mx-auto flex h-[58px] max-w-[1400px] items-center justify-between gap-3 rounded-xl bg-[#112D4E] px-3 ring-1 ring-white/15 sm:px-5 ${
              scrolled
                ? "shadow-[0_18px_44px_-22px_rgba(17,45,78,0.6)]"
                : "shadow-[0_12px_34px_-24px_rgba(17,45,78,0.5)]"
            }`}
          >
            <Logo variant="dark" />

            <nav className="hidden items-center gap-1 xl:flex" aria-label="Main">
              <Link
                href="/"
                prefetch={false}
                onMouseEnter={() => setOpen(null)}
                className="rounded px-2.5 py-2 text-[0.8rem] font-medium text-white/85 transition-colors hover:text-white"
              >
                Home
              </Link>

              {[
                "Our Services",
                "White Label Partnership",
                "Company",
                "AI & Technology",
                "Our Work",
              ].map((name) => {
                const isOpen = open === name;
                return (
                  <button
                    key={name}
                    type="button"
                    onMouseEnter={() => openMenu(name)}
                    onClick={() => setOpen(isOpen ? null : name)}
                    aria-expanded={isOpen}
                    className="flex items-center gap-1.5 rounded px-2.5 py-2 text-[0.8rem] font-medium text-white/85 transition-colors hover:text-white"
                  >
                    {name}
                    {caret(name)}
                  </button>
                );
              })}

              <div className="relative" onMouseEnter={() => openMenu("Pricing")}>
                <button
                  type="button"
                  onClick={() => setOpen(open === "Pricing" ? null : "Pricing")}
                  aria-expanded={open === "Pricing"}
                  className="flex items-center gap-1.5 rounded px-2.5 py-2 text-[0.8rem] font-medium text-white/85 transition-colors hover:text-white"
                >
                  Pricing
                  {caret("Pricing")}
                </button>
              </div>
              <Link
                href="/blog"
                prefetch={false}
                onMouseEnter={() => setOpen(null)}
                className="rounded px-2.5 py-2 text-[0.8rem] font-medium text-white/85 transition-colors hover:text-white"
              >
                Blogs
              </Link>
            </nav>

            <div className="flex items-center gap-2">
              <Link
                href="/contact"
                prefetch={false}
                className="inline-flex h-9 items-center justify-center rounded-lg bg-[linear-gradient(135deg,#F9C24A_0%,#F5A623_55%,#E08A1E_100%)] px-3 text-[0.74rem] font-semibold text-[#112D4E] ring-1 ring-[#FFDF9B]/80 shadow-[0_10px_24px_-14px_rgba(224,138,30,0.85)] transition-[filter] hover:brightness-105 sm:h-10 sm:px-4 sm:text-[0.8rem]"
              >
                Contact Us
              </Link>
              <button
                type="button"
                aria-label="Open menu"
                aria-expanded={mobileOpen}
                onClick={() => setMobileOpen(true)}
                className="flex h-10 w-10 items-center justify-center rounded border border-white/30 text-white transition-colors hover:bg-white/10 xl:hidden"
              >
                <Icon name="menu" size={20} />
              </button>
            </div>
          </div>

          {open === "Pricing" ? (
            <div className="pointer-events-none absolute inset-x-2 top-full z-50 mt-1 flex justify-center sm:inset-x-4">
              <div className="pointer-events-auto" onMouseEnter={cancelClose} onMouseLeave={scheduleClose}>
                <PricingMenu onNavigate={() => setOpen(null)} />
              </div>
            </div>
          ) : open && megaKey[open] ? (
            <div className="pointer-events-none absolute inset-x-2 top-full z-50 mt-1 flex justify-center sm:inset-x-4">
              <div className="pointer-events-auto" onMouseEnter={cancelClose} onMouseLeave={scheduleClose}>
                <MegaMenu section={megaKey[open]} onNavigate={() => setOpen(null)} />
              </div>
            </div>
          ) : null}
        </div>
      </header>

      {/* mobile drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-[70] overflow-y-auto bg-white">
          <div className="flex h-[64px] items-center justify-between border-b border-line px-4">
            <Logo />
            <button
              type="button"
              aria-label="Close menu"
              onClick={() => setMobileOpen(false)}
              className="flex h-10 w-10 items-center justify-center rounded border border-line text-navy-900"
            >
              <Icon name="close" size={20} />
            </button>
          </div>

          <div className="px-4 pb-24 pt-2">
            <Link
              href="/"
              onClick={() => setMobileOpen(false)}
              className="block border-b border-line py-4 text-[0.95rem] font-medium text-navy-900"
            >
              Home
            </Link>

            {[
              { name: "Our Services", items: navServices.map((s) => ({ label: s.label, href: servicePath(s.slug) })) },
              { name: "White Label Partnership", items: whiteLabel },
              { name: "Company", items: company },
              { name: "AI & Technology", items: technology },
              { name: "Our Work", items: work },
              {
                name: "Pricing",
                items: [
                  { label: "SEO Pricing", href: pricingPath("seo") },
                  { label: "PPC Pricing", href: pricingPath("ppc") },
                  { label: "Social Media Pricing", href: pricingPath("social-media") },
                  { label: "Web Development Pricing", href: pricingPath("web-development") },
                  { label: "Mobile App Pricing", href: pricingPath("mobile-app") },
                ],
              },
            ].map((section) => {
              const isOpen = mobileSection === section.name;
              return (
                <div key={section.name} className="border-b border-line">
                  <button
                    type="button"
                    onClick={() => setMobileSection(isOpen ? null : section.name)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between py-4 text-left text-[0.95rem] font-medium text-navy-900"
                  >
                    {section.name}
                    <Icon
                      name="chevron-down"
                      size={16}
                      className={`text-muted transition-transform ${isOpen ? "rotate-180" : ""}`}
                    />
                  </button>
                  {isOpen && (
                    <div className="pb-3 pl-3">
                      {megaKey[section.name] ? (
                        <div>
                          {megaSections[megaKey[section.name]].categories.map((cat) => {
                            const catOpen = mobileCat === cat.name;
                            return (
                              <div key={cat.name} className="border-b border-line/60 last:border-0">
                                <button
                                  type="button"
                                  onClick={() => setMobileCat(catOpen ? null : cat.name)}
                                  aria-expanded={catOpen}
                                  className="flex w-full items-center justify-between py-2.5 text-left text-[0.86rem] font-medium text-navy-900"
                                >
                                  <span className="flex items-center gap-2">
                                    <Icon name={cat.icon} size={14} className="text-blue-600" />
                                    {cat.name}
                                  </span>
                                  <Icon
                                    name="chevron-down"
                                    size={14}
                                    className={`text-muted transition-transform ${catOpen ? "rotate-180" : ""}`}
                                  />
                                </button>
                                {catOpen && (
                                  <ul className="pb-2 pl-6">
                                    {cat.links.map((l) => (
                                      <li key={`${cat.name}-${l.label}`}>
                                        <Link
                                          href={l.href}
                                          onClick={() => setMobileOpen(false)}
                                          className="block py-1.5 text-[0.82rem] text-[#112D4E]"
                                        >
                                          {l.label}
                                        </Link>
                                      </li>
                                    ))}
                                  </ul>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      ) : (
                        section.items.map((l) => (
                          <Link
                            key={`${l.label}-${l.href}`}
                            href={l.href}
                            onClick={() => setMobileOpen(false)}
                            className="block border-b border-line/60 py-2.5 text-[0.86rem] text-[#112D4E] last:border-0"
                          >
                            {l.label}
                          </Link>
                        ))
                      )}
                    </div>
                  )}
                </div>
              );
            })}

            <Link
              href="/blog"
              onClick={() => setMobileOpen(false)}
              className="block border-b border-line py-4 text-[0.95rem] font-medium text-navy-900"
            >
              Blogs
            </Link>

            <Link
              href="/contact"
              onClick={() => setMobileOpen(false)}
              className="mt-6 flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-[linear-gradient(135deg,#F9C24A_0%,#F5A623_55%,#E08A1E_100%)] text-[0.9rem] font-semibold text-[#112D4E] ring-1 ring-[#FFDF9B]/80 shadow-[0_12px_26px_-16px_rgba(224,138,30,0.8)]"
            >
              Contact Us
              <Icon name="arrow-right" size={16} />
            </Link>

            <div className="mt-6 space-y-2 rounded-lg border border-line bg-cloud-50 p-4 text-[0.8rem] text-[#112D4E]">
              <a href={`tel:${site.phoneIN.replace(/[^\d+]/g, "")}`} className="flex items-center gap-2">
                <Icon name="phone" size={14} className="text-blue-600" />
                {site.phoneIN}
              </a>
              <a href={`mailto:${site.email}`} className="flex items-center gap-2 break-all">
                <Icon name="mail" size={14} className="text-blue-600" />
                {site.email}
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
