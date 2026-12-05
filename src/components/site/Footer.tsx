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
  { label: "Digital Marketing", href: "/digital-marketing-services" },
  { label: "SEO Services", href: "/search-engine-optimization-services" },
  { label: "AI Search & GEO", href: "/geo-aeo-services" },
  { label: "Guest Post Service", href: "/white-label-guest-post-services" },
  { label: "Local SEO Services", href: "/local-seo-services" },
  { label: "PPC Services", href: "/ppc-services" },
  { label: "Design & Development", href: "/web-development-services" },
  { label: "Social Media Services", href: "/social-media-marketing-services" },
  { label: "Analytics & GA4", href: "/analytics-services" },
];

const companyLinks = [
  { label: "About Us", href: "/about-us" },
  { label: "Careers", href: "/careers" },
  { label: "Locations", href: "/locations" },
];

const workLinks = [
  { label: "Engagement Patterns", href: "/case-studies" },
  { label: "Blogs", href: "/blog" },
  { label: "Service Areas", href: "/areas" },
];

export function Footer() {
  return (
    <footer className="bg-white px-2 pb-2 sm:px-4 sm:pb-4">
      <div className="relative mx-auto max-w-[1400px] overflow-hidden rounded-2xl bg-navy-900 px-5 pb-5 pt-10 text-white sm:px-8 lg:px-10">
        <Starfield tone="dark" className="opacity-50" />
        <div className="grid gap-9 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-[1.3fr_0.95fr_1fr_1.3fr_0.95fr_1.1fr]">
          {/* brand */}
          <div>
            <Logo variant="dark" />
            <p className="mt-4 max-w-[300px] text-[0.82rem] leading-relaxed text-[#C3D0E6]">
              Digimark Technologies is an AI-first digital marketing agency helping brands earn
              visibility on Google and inside AI answers. We combine technical search, editorial
              content, performance media and web engineering to turn visibility into revenue.
            </p>

            <div className="mt-4 space-y-1.5 text-[0.8rem] text-[#C3D0E6]">
              <a
                href={`mailto:${site.email}`}
                className="flex items-center gap-2 transition-colors hover:text-[#F5B942]"
              >
                <Icon name="mail" size={13} className="text-[#F5B942]" />
                {site.email}
              </a>
              <a
                href={`tel:${site.phoneIN.replace(/[^\d+]/g, "")}`}
                className="flex items-center gap-2 transition-colors hover:text-[#F5B942]"
              >
                <Icon name="phone" size={13} className="text-[#F5B942]" />
                {site.phoneIN}
              </a>
            </div>

            <form
              action="/api/newsletter"
              method="post"
              className="mt-5 flex gap-2"
              {...({
                toolname: "newsletter_signup",
                tooldescription:
                  "Subscribe an email address to the Digimark newsletter for SEO and AI search insights.",
              } as Record<string, string>)}
            >
              <input
                type="email"
                name="email"
                required
                placeholder="Email for insights"
                className="h-9 min-w-0 flex-1 rounded border border-white/15 bg-white/[0.06] px-2.5 text-[0.76rem] text-white outline-none placeholder:text-[#C3D0E6]/60 focus:border-[#F5B942]"
              />
              <button
                type="submit"
                className="h-9 shrink-0 rounded bg-[#F5A623] px-3 text-[0.72rem] font-semibold text-navy-900 transition-colors hover:bg-[#FFBE4D]"
              >
                Subscribe
              </button>
            </form>
            <p className="mt-1.5 text-[0.66rem] text-[#C3D0E6]/80">
              One short email a month. Unsubscribe anytime.
            </p>

            <div className="mt-5 rounded-lg border border-white/12 bg-white/[0.06] p-4">
              <p className="text-[0.82rem] font-medium leading-snug text-white">
                Grow faster with Digimark&apos;s SEO services
              </p>
              <Link
                href="/contact"
                className="mt-3 inline-flex h-9 items-center justify-center rounded bg-[#F5A623] px-4 text-[0.76rem] font-semibold text-navy-900 transition-colors hover:bg-[#FFBE4D]"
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
                    className="text-[0.79rem] leading-snug text-[#C3D0E6] transition-colors hover:text-[#F5B942]"
                  >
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
                    className="text-[0.79rem] leading-snug text-[#C3D0E6] transition-colors hover:text-[#F5B942]"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
              {workLinks.map((l) => (
                <li key={l.label}>
                  <Link
                    href={l.href}
                    className="text-[0.79rem] leading-snug text-[#C3D0E6] transition-colors hover:text-[#F5B942]"
                  >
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
                        className="text-[0.76rem] leading-snug text-[#C3D0E6] transition-colors hover:text-[#F5B942]"
                      >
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
                    className="text-[0.79rem] leading-snug text-[#C3D0E6] transition-colors hover:text-[#F5B942]"
                  >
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
                    className="text-[0.79rem] leading-snug text-[#C3D0E6] transition-colors hover:text-[#F5B942]"
                  >
                    {p.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* bottom */}
        <div className="mt-9 flex flex-col gap-5 border-t border-white/12 pt-5 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap items-center gap-3 text-[0.78rem] text-[#C3D0E6]">
            <Link href="/privacy-policy" className="transition-colors hover:text-[#F5B942]">
              Privacy Policy
            </Link>
            <span className="text-white/25">|</span>
            <Link href="/contact" className="transition-colors hover:text-[#F5B942]">
              Newsletter
            </Link>
            <span className="text-white/25">|</span>
            <Link href="/terms-of-service" className="transition-colors hover:text-[#F5B942]">
              Terms of Service
            </Link>
          </div>



          <div className="flex items-center gap-4">
            {(["linkedin", "x", "instagram", "youtube"] as const).map((icon) => (
              <span
                key={icon}
                title={`${icon} profile pending verification`}
                className="cursor-default text-[#F5B942]/60 transition-colors hover:text-[#F5B942]"
              >
                <Icon name={icon} size={17} />
              </span>
            ))}
          </div>
          <p className="text-[0.76rem] text-[#C3D0E6] md:pr-16">
            {site.legalName} · AI-first digital marketing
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
                <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.62" />
                <stop offset="0.35" stopColor="#FFFFFF" stopOpacity="0.5" />
                <stop offset="0.65" stopColor="#FFFFFF" stopOpacity="0.3" />
                <stop offset="0.85" stopColor="#FFFFFF" stopOpacity="0.14" />
                <stop offset="1" stopColor="#FFFFFF" stopOpacity="0.05" />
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
