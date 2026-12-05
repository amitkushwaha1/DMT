"use client";

import { useState } from "react";
import { Icon } from "@/components/Icon";

export function NewsletterForm() {
  const [newsletter, setNewsletter] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function onSubscribe(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!newsletter) return;
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: "Newsletter subscriber",
          email: newsletter,
          service: "Newsletter",
          message: "Requested the weekly SEO and digital marketing insights newsletter.",
          consent: true,
        }),
      });
      if (!res.ok) throw new Error("failed");
      setStatus("sent");
      setNewsletter("");
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <p className="flex items-center gap-2 text-[0.85rem] text-gold-600">
        <Icon name="check" size={14} /> You are subscribed.
      </p>
    );
  }

  return (
    <form
      onSubmit={onSubscribe}
      className="flex w-full max-w-md gap-2"
      {...({
        toolname: "newsletter_signup",
        tooldescription: "Subscribe an email address to the Digimark newsletter.",
      } as Record<string, string>)}
    >
      <input
        type="email"
        required
        value={newsletter}
        onChange={(e) => setNewsletter(e.target.value)}
        placeholder="Enter your email"
        className="h-10 flex-1 rounded-lg border border-line bg-cloud-50 px-3 text-[0.84rem] outline-none transition-colors placeholder:text-muted/60 focus:border-blue-400 focus:bg-white"
      />
      <button
        type="submit"
        disabled={status === "sending"}
        className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-navy-900 px-4 text-[0.8rem] font-semibold text-white transition-colors hover:bg-navy-800 disabled:opacity-60"
      >
        Subscribe
      </button>
    </form>
  );
}
