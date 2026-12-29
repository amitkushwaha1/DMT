import Link from "next/link";

import { Icon } from "@/components/Icon";
import { Logo } from "@/components/site/Logo";
import { Starfield } from "@/components/site/Starfield";
import { site } from "@/lib/site";
import { industries } from "@/lib/content";
import { areaPages } from "@/lib/areas";
import { whiteLabelPages } from "@/lib/whiteLabel";
import { whiteLabelPath, locationPath } from "@/lib/paths";

const serviceLinks = [
  { label: "Digital Marketing Agency", href: "/digital-marketing-services" },
  { label: "AI Marketing Agency", href: "/ai-marketing" },
  { label: "SEO Services", href: "/search-engine-optimization-services" },
  { label: "PPC Advertising", href: "/ppc-services" },
  { label: "Social Media Marketing", href: "/social-media-marketing-services" },
  { label: "Web Development", href: "/web-development-services" },
  { label: "Mobile Marketing Services", href: "/mobile-marketing-services" },
  { label: "AI Search & GEO Services", href: "/geo-aeo-services" },
  { label: "Local SEO Services", href: "/local-seo-services" },
  { label: "Guest Post Service", href: "/white-label-guest-post-services" },
  { label: "Analytics & GA4", href: "/analytics-services" },
  { label: "AI Receptionist", href: "/ai-receptionist" },
];

const companyLinks = [
  { label: "About Us", href: "/about-us" },
  { label: "Company profile", href: "/digimark-technologies" },
  { label: "Locations", href: "/locations" },
  { label: "Free Schema Generator", href: "/tools/schema-generator" },
  { label: "Hire SEO Expert", href: "/hire-seo-expert" },
  { label: "Hire PPC Expert", href: "/hire-ppc-expert" },
];

const workLinks = [
  { label: "Blogs", href: "/blog" },
];

export function Footer() {
  return (
    <footer className="bg-white px-2 pb-2 sm:px-4 sm:pb-4">
      <div className="relative mx-auto max-w-[1400px] overflow-hidden rounded-2xl bg-navy-900 px-5 pb-5 pt-10 text-white sm:px-8 lg:px-10">
        <Starfield tone="dark" className="opacity-50" />
        <div className="grid gap-9 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-[1.3fr_0.95fr_1fr_1.3fr_0.95fr_1.1fr]">
          {/* brand */}
          <div>
            <Logo variant="dark" size="lg" />
            <p className="mt-4 max-w-[300px] text-[0.82rem] leading-relaxed text-[#DDE3EC]">
              Digimark Technologies is an AI-first digital marketing agency helping brands earn
              visibility on Google and inside AI answers. We combine technical search, editorial
              content, performance media and web engineering to turn visibility into revenue.
            </p>

            <div className="mt-4 space-y-1.5 text-[0.8rem] text-[#DDE3EC]">
              <a
                href={`mailto:${site.email}`}
                className="flex items-center gap-2 transition-colors hover:text-white"
              >
                <Icon name="mail" size={13} className="text-[#CF3B0F]" />
                {site.email}
              </a>
              <a
                href={`tel:${site.phoneIN.replace(/[^\d+]/g, "")}`}
                className="flex items-center gap-2 transition-colors hover:text-white"
              >
                <Icon name="phone" size={13} className="text-[#CF3B0F]" />
                {site.phoneIN}
              </a>
              <span className="flex items-start gap-2">
                <Icon name="pin" size={13} className="mt-0.5 shrink-0 text-[#CF3B0F]" />
                <span>{site.addressLine}</span>
              </span>
            </div>

            <div className="mt-5 rounded-lg border border-white/12 bg-white/[0.06] p-4">
              <p className="text-[0.82rem] font-medium leading-snug text-white">
                Grow faster with Digimark&apos;s SEO services
              </p>
              <Link
                href="/contact"
                prefetch={false}
                className="mt-3 inline-flex h-9 items-center justify-center rounded-md bg-[#CF3B0F] px-4 text-[0.76rem] font-semibold text-[#FFFFFF] transition-colors hover:bg-[#A62F0B]"
              >
                Contact us
              </Link>
            </div>


          </div>

          {/* services */}
          <div>
            <p className="text-[0.92rem] font-semibold text-white">Our Services</p>
            <ul className="mt-3.5 space-y-2.5">
              {serviceLinks.map((l) => (
                <li key={l.label}>
                  <Link
                    href={l.href}
                    className="text-[0.79rem] leading-snug text-[#DDE3EC] transition-colors hover:text-[#DE6A43]"
                   prefetch={false}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* company */}
          <div>
            <p className="text-[0.92rem] font-semibold text-white">Company</p>
            <ul className="mt-3.5 space-y-2.5">
              {companyLinks.map((l) => (
                <li key={l.label}>
                  <Link
                    href={l.href}
                    className="text-[0.79rem] leading-snug text-[#DDE3EC] transition-colors hover:text-[#DE6A43]"
                   prefetch={false}>
                    {l.label}
                  </Link>
                </li>
              ))}
              {workLinks.map((l) => (
                <li key={l.label}>
                  <Link
                    href={l.href}
                    className="text-[0.79rem] leading-snug text-[#DDE3EC] transition-colors hover:text-[#DE6A43]"
                   prefetch={false}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* locations */}
          <div>
            <p className="text-[0.92rem] font-semibold text-white">Locations</p>
            <div className="mt-3.5 grid grid-cols-2 gap-x-4">
              {[0, 1].map((col) => (
                <ul key={col} className="space-y-2.5">
                  {areaPages.slice(col * 10, col * 10 + 10).map((a) => (
                    <li key={a.slug}>
                      <Link
                        href={locationPath(a.slug)}
                        className="text-[0.76rem] leading-snug text-[#DDE3EC] transition-colors hover:text-[#DE6A43]"
                       prefetch={false}>
                        {a.city}
                      </Link>
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          </div>

          {/* industries */}
          <div>
            <p className="text-[0.92rem] font-semibold text-white">Industries</p>
            <ul className="mt-3.5 space-y-2.5">
              {industries.map((ind) => (
                <li key={ind.slug}>
                  <Link
                    href={`/industries/${ind.slug}`}
                    className="text-[0.79rem] leading-snug text-[#DDE3EC] transition-colors hover:text-[#DE6A43]"
                   prefetch={false}>
                    {ind.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* white label */}
          <div>
            <p className="text-[0.92rem] font-semibold text-white">White Label Partnership</p>
            <ul className="mt-3.5 space-y-2.5">
              {whiteLabelPages.map((p) => (
                <li key={p.slug}>
                  <Link
                    href={whiteLabelPath(p.slug)}
                    className="text-[0.79rem] leading-snug text-[#DDE3EC] transition-colors hover:text-[#DE6A43]"
                   prefetch={false}>
                    {p.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* bottom */}
        <div className="mt-9 grid gap-5 border-t border-white/12 pt-5 md:grid-cols-[1fr_auto_1fr] md:items-center">
          <div className="flex flex-wrap items-center gap-3 text-[0.78rem] text-[#DDE3EC] md:justify-self-start">
            <Link href="/privacy-policy" className="transition-colors hover:text-[#DE6A43]" prefetch={false}>
              Privacy Policy
            </Link>
            <span className="text-white/25">|</span>
            <Link href="/terms-of-service" className="transition-colors hover:text-[#DE6A43]" prefetch={false}>
              Terms of Service
            </Link>
          </div>

          <div
            className="flex items-center gap-4 text-[#DDE3EC]/55 md:justify-self-center"
            aria-hidden="true"
          >
            {(["linkedin", "x", "instagram", "youtube"] as const).map((icon) => (
              <span key={icon} title="Profile link not published yet">
                <Icon name={icon} size={17} />
              </span>
            ))}
          </div>

          <p className="text-center text-[0.7rem] leading-relaxed text-[#DDE3EC] md:justify-self-end md:text-right xl:whitespace-nowrap">
            Copyright © 2026{" "}
            <span className="font-medium text-white">Digimark Technologies®</span> | All Rights
            Reserved | AI Digital Marketing
          </p>
        </div>

        <div className="pointer-events-none -mb-5 mt-6 select-none overflow-hidden" aria-hidden="true">
          <svg
            viewBox="0 0 1142.7 74"
            className="font-display block w-full"
            role="presentation"
            focusable="false"
          >
            <defs>
              <linearGradient
                id="digimark-footer-wordmark"
                x1="0"
                y1="0"
                x2="0"
                y2="74"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0" stopColor="#F3F5F8" stopOpacity="0.62" />
                <stop offset="0.35" stopColor="#F3F5F8" stopOpacity="0.5" />
                <stop offset="0.65" stopColor="#F3F5F8" stopOpacity="0.3" />
                <stop offset="0.85" stopColor="#F3F5F8" stopOpacity="0.14" />
                <stop offset="1" stopColor="#F3F5F8" stopOpacity="0.05" />
              </linearGradient>
            </defs>
            <text
              x="0"
              y="72"
              textLength="1142.7"
              lengthAdjust="spacingAndGlyphs"
              fontSize="100"
              fontWeight="700"
              letterSpacing="-2.5"
              fill="url(#digimark-footer-wordmark)"
            >
              DIGIMARK TECHNOLOGIES
            </text>
          </svg>
        </div>
      </div>
    </footer>
  );
}
