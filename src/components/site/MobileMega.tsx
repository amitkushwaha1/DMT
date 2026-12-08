"use client";

import Link from "next/link";
import { useState } from "react";
import { Icon } from "@/components/Icon";
import { megaSections } from "@/lib/megaMenu";

/**
 * Mobile-only category list. It is code-split away from the header so the
 * full mega-menu dataset is not part of the initial mobile bundle.
 */
export function MobileMega({
  section,
  onNavigate,
}: {
  section: keyof typeof megaSections;
  onNavigate?: () => void;
}) {
  const [openCat, setOpenCat] = useState<string | null>(null);
  const data = megaSections[section];
  if (!data) return null;

  return (
    <div>
      {data.categories.map((cat) => {
        const isOpen = openCat === cat.name;
        return (
          <div key={cat.name} className="border-b border-line/60 last:border-0">
            <button
              type="button"
              onClick={() => setOpenCat(isOpen ? null : cat.name)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between py-2.5 text-left text-[0.86rem] font-medium text-navy-900"
            >
              <span className="flex items-center gap-2">
                <Icon name={cat.icon} size={14} className="text-blue-600" />
                {cat.name}
              </span>
              <Icon
                name="chevron-down"
                size={14}
                className={`text-muted transition-transform ${isOpen ? "rotate-180" : ""}`}
              />
            </button>
            {isOpen && (
              <ul className="pb-2 pl-6">
                {cat.links.map((l) => (
                  <li key={`${cat.name}-${l.label}`}>
                    <Link
                      href={l.href}
                      onClick={onNavigate}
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
  );
}
