"use client";

import { useState } from "react";
import { Icon } from "@/components/Icon";
import { site } from "@/lib/site";

const services = [
  "SEO",
  "Local SEO",
  "AI search (GEO / AEO)",
  "PPC & paid media",
  "Web design & development",
  "Content & editorial",
  "Something else",
];

export function AuditFormCard() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const website = String(data.get("website") ?? "").trim();
    const service = String(data.get("service") ?? "").trim();
    const goals = String(data.get("goals") ?? "").trim();

    if (!name || !email || !service) {
      setError("Please add your name, email and the service you need.");
      setStatus("error");
      return;
    }
    if (goals.length < 10) {
      setError("A sentence or two about your goals helps us prepare.");
      setStatus("error");
      return;
    }

    setStatus("sending");
    setError("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          company: website,
          service,
          message: goals,
          consent: true,
        }),
      });
      const json = (await res.json()) as { ok?: boolean };
      if (!res.ok || !json.ok) throw new Error("failed");
      setStatus("sent");
      (e.target as HTMLFormElement).reset();
    } catch {
      setStatus("error");
      setError(`Something went wrong. Email ${site.email} and we will pick it up today.`);
    }
  }

  const field =
    "h-11 w-full rounded-xl border border-line bg-cloud-50 px-3 text-[0.86rem] text-navy-900 outline-none transition-colors placeholder:text-muted/60 focus:border-blue-400 focus:bg-white";

  if (status === "sent") {
    return (
      <div className="rounded-3xl border border-line bg-white p-7 text-center shadow-[0_40px_90px_-55px_rgba(10,31,68,0.55)]">
        <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-gold-100 text-gold-600">
          <Icon name="check" size={22} />
        </span>
        <p className="mt-4 text-[1.05rem] font-semibold text-navy-900">Request received</p>
        <p className="mt-2 text-[0.86rem] text-muted">
          A strategist will review your site and reply within one business day with the first findings.
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-3xl border border-line bg-white p-5 shadow-[0_40px_90px_-55px_rgba(10,31,68,0.55)] sm:p-7">
      <form
      onSubmit={onSubmit}
      className="space-y-3.5"
      {...({
        toolname: "request_audit",
        tooldescription: "Request a free AI visibility audit for a website from Digimark Technologies.",
      } as Record<string, string>)}
    >
        <div className="mb-1">
          <p className="text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-blue-600">
            Request an audit
          </p>
          <p className="mt-1.5 text-[1rem] font-semibold text-navy-900">Tell us where to look</p>
        </div>

        <label className="block">
          <span className="mb-1 block text-[0.74rem] font-medium text-muted">Full name</span>
          <input name="name" required placeholder="Your name" className={field} />
        </label>

        <label className="block">
          <span className="mb-1 block text-[0.74rem] font-medium text-muted">Work email</span>
          <input name="email" type="email" required placeholder="you@company.com" className={field} />
        </label>

        <label className="block">
          <span className="mb-1 block text-[0.74rem] font-medium text-muted">
            Website <span className="text-muted/60">(optional)</span>
          </span>
          <input name="website" placeholder="yourwebsite.com" className={field} />
        </label>

        <label className="block">
          <span className="mb-1 block text-[0.74rem] font-medium text-muted">
            What do you need help with?
          </span>
          <select name="service" required defaultValue="" className={field}>
            <option value="" disabled>
              Select a service
            </option>
            {services.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </label>

        <label className="block">
          <span className="mb-1 block text-[0.74rem] font-medium text-muted">
            What are you trying to achieve?
          </span>
          <textarea
            name="goals"
            rows={3}
            placeholder="Markets, competitors, timelines — anything useful."
            className="w-full rounded-xl border border-line bg-cloud-50 px-3 py-2.5 text-[0.86rem] outline-none transition-colors placeholder:text-muted/60 focus:border-blue-400 focus:bg-white"
          />
        </label>

        {status === "error" && <p className="text-[0.78rem] text-red-600">{error}</p>}

        <button
          type="submit"
          disabled={status === "sending"}
          className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-blue-500 text-[0.9rem] font-semibold text-white transition-colors hover:bg-blue-600 disabled:opacity-60"
        >
          {status === "sending" ? "Sending..." : "Request my free audit"}
          <Icon name="arrow-right" size={14} />
        </button>

        <p className="text-center text-[0.72rem] text-muted">
          No spam. No commitment. We respond within one business day.
        </p>
      </form>
    </div>
  );
}
