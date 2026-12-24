import Link from "next/link";
import { Icon } from "@/components/Icon";

export function FloatingContact() {
  return (
    <>
      <div className="fixed bottom-7 right-7 z-40 hidden flex-col items-end gap-2.5 md:flex">
        <Link
          href="/contact"
          aria-label="Contact us"
          className="flex h-12 items-center gap-2 rounded-full border border-line bg-navy-900 px-4 text-[0.78rem] font-medium text-white shadow-[0_16px_40px_-24px_rgba(17, 17, 17,0.55)] transition-colors hover:bg-blue-600"
         prefetch={false}>
          <Icon name="mail" size={16} />
          Contact
        </Link>
        <a
          href="#top"
          aria-label="Back to top"
          className="flex h-9 w-9 items-center justify-center rounded-full border border-line bg-cloud-50/90 text-muted backdrop-blur transition-colors hover:border-navy-900 hover:text-navy-900"
        >
          <Icon name="arrow-up" size={15} />
        </a>
      </div>

      <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 border-t border-white/10 bg-navy-900/95 text-cloud-50 backdrop-blur md:hidden">
        <Link
          href="/contact"
          className="flex items-center justify-center gap-2 py-3.5 font-mono text-[0.62rem] tracking-[0.12em] uppercase"
         prefetch={false}>
          <Icon name="mail" size={15} className="text-gold-400" />
          Contact
        </Link>
        <Link
          href="/contact"
          className="flex items-center justify-center gap-2 border-l border-white/10 bg-blue-500 py-3.5 font-mono text-[0.62rem] tracking-[0.12em] uppercase"
         prefetch={false}>
          Free audit
          <Icon name="arrow-right" size={14} />
        </Link>
      </div>
    </>
  );
}
