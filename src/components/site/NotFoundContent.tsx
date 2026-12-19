import Link from "next/link";
import { Eyebrow } from "@/components/site/Eyebrow";
import { Icon, type IconName } from "@/components/Icon";

const quickLinks: { label: string; href: string; note: string; icon: IconName }[] = [
  { label: "Services", href: "/services", note: "15 digital marketing and AI search services", icon: "grid" },
  { label: "AI search (GEO & AEO)", href: "/geo-aeo-services", note: "Get cited in ChatGPT, Gemini and Perplexity", icon: "sparkles" },
  { label: "Pricing", href: "/pricing", note: "Retainers and single-service plans", icon: "tag" },
  { label: "Industries", href: "/industries", note: "Sector playbooks for your market", icon: "building" },
  { label: "Insights", href: "/blog", note: "Practical SEO, AI search and paid media notes", icon: "book" },
  { label: "Contact", href: "/contact", note: "Talk to the team or request a free audit", icon: "mail" },
];

export function NotFoundContent() {
  return (
    <>
      <section className="relative overflow-hidden bg-navy-900 text-white">
        <div className="hairline-grid absolute inset-0 opacity-80" aria-hidden="true" />
        <div
          className="pointer-events-none absolute -right-24 top-0 h-[460px] w-[460px] rounded-full bg-blue-500/25 blur-[120px]"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-36 left-1/4 h-[360px] w-[360px] rounded-full bg-gold-500/15 blur-[110px]"
          aria-hidden="true"
        />

        <div className="shell relative py-20 md:py-28">
          <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
            <div>
              <Eyebrow light>Error 404</Eyebrow>
              <h1 className="display mt-5 max-w-[620px]">We couldn&apos;t find that page.</h1>
              <p className="mt-5 max-w-[540px] text-[1rem] leading-relaxed text-steel-300">
                The link may be broken, the page may have moved, or it may never have existed. Use
                the shortcuts below to get back to the right place.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/" className="btn btn-light">
                  Back to home
                  <Icon name="arrow-right" size={16} />
                </Link>
                <Link href="/services" className="btn btn-ghost-dark">
                  Browse services
                </Link>
                <Link href="/contact" className="btn btn-ghost-dark">
                  Contact us
                </Link>
              </div>
            </div>

            <div className="relative hidden justify-center lg:flex" aria-hidden="true">
              <div className="relative flex h-[280px] w-[280px] items-center justify-center rounded-[2rem] border border-white/10 bg-white/[0.04] shadow-[0_40px_90px_-50px_rgba(226,71,6,0.55)] backdrop-blur-sm">
                <span className="font-display text-[7.5rem] font-extrabold leading-none tracking-[-0.08em] text-white/90">
                  404
                </span>
                <span className="absolute -bottom-5 left-1/2 -translate-x-1/2 rounded-full border border-white/10 bg-navy-900 px-4 py-2 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-cloud-100">
                  Page not found
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="shell py-14 md:py-20">
        <div className="reveal max-w-2xl">
          <Eyebrow>Useful places</Eyebrow>
          <h2 className="h2 mt-4 text-navy-900">Where would you like to go next?</h2>
          <p className="lead mt-4">
            The most-visited pages are one click away. If you followed a link and expected
            something else, tell us where you came from and we will fix it.
          </p>
        </div>

        <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {quickLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="group flex flex-col rounded-2xl border border-line bg-white p-5 transition-colors hover:border-blue-300"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                <Icon name={l.icon} size={17} />
              </span>
              <span className="mt-4 flex items-center gap-1.5 text-[0.95rem] font-semibold text-navy-900 group-hover:text-blue-600">
                {l.label}
                <Icon name="arrow-up-right" size={13} />
              </span>
              <span className="mt-1.5 text-[0.82rem] leading-relaxed text-muted">{l.note}</span>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
