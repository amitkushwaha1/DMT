import Link from "next/link";
import { Icon } from "@/components/Icon";

export default function NotFound() {
  return (
    <section className="relative overflow-hidden bg-navy-900 py-24 text-white md:py-32">
      <div className="hairline-grid absolute inset-0 opacity-70" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -right-24 top-0 h-[420px] w-[420px] rounded-full bg-blue-500/20 blur-[110px]"
        aria-hidden="true"
      />
      <div className="shell relative max-w-2xl">
        <p className="font-mono text-[0.7rem] tracking-[0.2em] text-cloud-100 uppercase">Error 404</p>
        <h1 className="display mt-5">This page did not make the index</h1>
        <p className="mt-5 max-w-lg text-[1rem] leading-relaxed text-steel-300">
          The link is broken, the page moved, or it never existed. The useful pages are one click
          away.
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
    </section>
  );
}
