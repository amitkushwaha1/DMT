"use client";

import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/Icon";

type Variant = "dark" | "light";

export function ShareActions({
  url,
  title,
  variant = "light",
}: {
  url: string;
  title: string;
  variant?: Variant;
}) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current) window.clearTimeout(timer.current);
    };
  }, []);

  const encodedUrl = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(title);

  const buttonClass =
    variant === "dark"
      ? "border-white/15 bg-white/[0.06] text-white hover:border-white/40 hover:bg-white/[0.14]"
      : "border-line bg-white text-navy-900 hover:border-blue-300 hover:text-blue-600";

  const copyLink = async () => {
    let ok = false;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(url);
        ok = true;
      }
    } catch {
      ok = false;
    }
    if (!ok) {
      try {
        const input = document.createElement("textarea");
        input.value = url;
        input.setAttribute("readonly", "");
        input.style.position = "fixed";
        input.style.opacity = "0";
        document.body.appendChild(input);
        input.select();
        ok = document.execCommand("copy");
        document.body.removeChild(input);
      } catch {
        ok = false;
      }
    }
    if (ok) {
      setCopied(true);
      if (timer.current) window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setCopied(false), 2200);
    }
  };

  return (
    <div className="flex items-center gap-2">
      <a
        href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Share on LinkedIn"
        title="Share on LinkedIn"
        className={`flex h-10 w-10 items-center justify-center rounded-full border transition-colors ${buttonClass}`}
      >
        <Icon name="linkedin" size={15} />
      </a>
      <a
        href={`https://x.com/intent/post?text=${encodedTitle}&url=${encodedUrl}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Share on X"
        title="Share on X"
        className={`flex h-10 w-10 items-center justify-center rounded-full border transition-colors ${buttonClass}`}
      >
        <Icon name="x" size={14} />
      </a>
      <a
        href={`mailto:?subject=${encodedTitle}&body=${encodedUrl}`}
        aria-label="Share by email"
        title="Share by email"
        className={`flex h-10 w-10 items-center justify-center rounded-full border transition-colors ${buttonClass}`}
      >
        <Icon name="mail" size={15} />
      </a>
      <button
        type="button"
        onClick={copyLink}
        aria-label={copied ? "Link copied" : "Copy link"}
        title={copied ? "Link copied" : "Copy link"}
        className={`flex h-10 w-10 items-center justify-center rounded-full border transition-colors ${buttonClass}`}
      >
        <Icon name={copied ? "check" : "link"} size={15} />
      </button>
      <span aria-live="polite" className="sr-only">
        {copied ? "Link copied to clipboard" : ""}
      </span>
    </div>
  );
}
