"use client";

import { useState } from "react";
import { Icon } from "@/components/Icon";
import { site } from "@/lib/site";

type FormState = "idle" | "sending" | "sent" | "error";

const serviceOptions = [
  "SEO services",
  "AI search / GEO",
  "Paid media / PPC",
  "Content & editorial",
  "Social media",
  "Digital PR & links",
  "Web design & development",
  "White label partnership",
  "Something else",
];

const budgets = ["Under $2,500 / mo", "$2,500 – $5,000 / mo", "$5,000 – $10,000 / mo", "$10,000+ / mo", "Project based"];

const emptyForm = {
  name: "",
  email: "",
  company: "",
  phone: "",
  service: "",
  budget: "",
  message: "",
  consent: false,
  website: "",
};

export function ContactForm({ compact = false }: { compact?: boolean }) {
  const [state, setState] = useState<FormState>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [form, setForm] = useState({ ...emptyForm });

  const set = <K extends keyof typeof form>(key: K, value: (typeof form)[K]) => {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((e) => {
      if (!e[key as string]) return e;
      const next = { ...e };
      delete next[key as string];
      return next;
    });
  };

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const next: Record<string, string> = {};
    if (form.name.trim().length < 2) next.name = "Please tell us your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email))
      next.email = "Enter a valid email address.";
    if (!form.service) next.service = "Choose the service closest to your need.";
    if (form.message.trim().length < 20) next.message = "A sentence or two about the goal helps us prepare.";
    if (!form.consent) next.consent = "Please accept the privacy notice.";

    if (Object.keys(next).length) {
      setErrors(next);
      const first = Object.keys(next)[0];
      document.getElementById(`cf-${first}`)?.focus();
      return;
    }

    setState("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error("Request failed");
      setState("sent");
    } catch {
      setState("error");
    }
  }

  if (state === "sent") {
    return (
      <div className="rounded-3xl border border-line bg-white p-7 shadow-[var(--shadow-soft)] sm:p-9">
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-gold-100 text-gold-600">
          <Icon name="check" size={24} />
        </span>
        <h3 className="mt-5 text-xl font-semibold tracking-tight text-navy-900">
          Thank you, {form.name.split(" ")[0]}.
        </h3>
        <p className="mt-2 text-[0.9rem] leading-relaxed text-muted">
          Your enquiry is with a strategist. We reply within one business day, usually sooner.
        </p>

        <div className="mt-6 rounded-2xl border border-line bg-cloud-50 p-5">
          <p className="text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-muted">
            What happens next
          </p>
          <ol className="mt-3 space-y-2.5 text-[0.85rem] text-[#33425c]">
            <li className="flex gap-2">
              <span className="font-semibold text-blue-600">01</span>
              We review your site and current visibility before we reply.
            </li>
            <li className="flex gap-2">
              <span className="font-semibold text-blue-600">02</span>
              You get a written review with a senior strategist, not a sales rep.
            </li>
            <li className="flex gap-2">
              <span className="font-semibold text-blue-600">03</span>
              A short written plan follows — yours to keep either way.
            </li>
          </ol>
        </div>

        <button
          type="button"
          onClick={() => {
            setState("idle");
            setForm({ ...emptyForm });
          }}
          className="btn btn-outline mt-6"
        >
          Send another enquiry
        </button>
      </div>
    );
  }

  const fieldClass =
    "h-11 w-full rounded-xl border border-line bg-cloud-50 px-3 text-[0.86rem] text-navy-900 outline-none transition-colors placeholder:text-muted/60 focus:border-blue-400 focus:bg-white";

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      {...({
        toolname: "request_proposal",
        tooldescription:
          "Send Digimark a project enquiry with name, email, phone, website and budget so the team can reply with a scoped proposal.",
      } as Record<string, string>)}
      className={compact ? "" : "rounded-3xl border border-line bg-white p-5 shadow-[var(--shadow-soft)] sm:p-7"}
    >
      <div className="mb-5">
        <p className="text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-blue-600">
          Project enquiry
        </p>
        <p className="mt-1.5 text-[1.05rem] font-semibold tracking-tight text-navy-900">
          Tell us what you want to achieve
        </p>
        <p className="mt-1 text-[0.82rem] text-muted">
          Two minutes now saves a discovery process later.
        </p>
      </div>

      <div className="grid gap-3.5 sm:grid-cols-2">
        <div>
          <label htmlFor="cf-name" className="mb-1 block text-[0.74rem] font-medium text-muted">
            Full name <span className="text-blue-600">*</span>
          </label>
          <input
            id="cf-name"
            className={fieldClass}
            value={form.name}
            onChange={(e) => set("name", e.target.value)}
            placeholder="Your name"
            autoComplete="name"
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? "err-name" : undefined}
          />
          {errors.name && (
            <p id="err-name" className="mt-1 text-[0.72rem] text-red-600">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="cf-email" className="mb-1 block text-[0.74rem] font-medium text-muted">
            Work email <span className="text-blue-600">*</span>
          </label>
          <input
            id="cf-email"
            type="email"
            className={fieldClass}
            value={form.email}
            onChange={(e) => set("email", e.target.value)}
            placeholder="you@company.com"
            autoComplete="email"
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "err-email" : undefined}
          />
          {errors.email && (
            <p id="err-email" className="mt-1 text-[0.72rem] text-red-600">
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="cf-company" className="mb-1 block text-[0.74rem] font-medium text-muted">
            Company or website
          </label>
          <input
            id="cf-company"
            className={fieldClass}
            value={form.company}
            onChange={(e) => set("company", e.target.value)}
            placeholder="company.com"
            autoComplete="organization"
          />
        </div>

        <div>
          <label htmlFor="cf-phone" className="mb-1 block text-[0.74rem] font-medium text-muted">
            Phone or WhatsApp <span className="text-muted/60">(optional)</span>
          </label>
          <input
            id="cf-phone"
            className={fieldClass}
            value={form.phone}
            onChange={(e) => set("phone", e.target.value)}
            placeholder="+1 ..."
            autoComplete="tel"
          />
        </div>

        <div>
          <label htmlFor="cf-service" className="mb-1 block text-[0.74rem] font-medium text-muted">
            Service needed <span className="text-blue-600">*</span>
          </label>
          <select
            id="cf-service"
            className={fieldClass}
            value={form.service}
            onChange={(e) => set("service", e.target.value)}
            aria-invalid={!!errors.service}
          >
            <option value="">Select a service</option>
            {serviceOptions.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
          {errors.service && <p className="mt-1 text-[0.72rem] text-red-600">{errors.service}</p>}
        </div>

        <div>
          <label htmlFor="cf-budget" className="mb-1 block text-[0.74rem] font-medium text-muted">
            Monthly budget <span className="text-muted/60">(optional)</span>
          </label>
          <select
            id="cf-budget"
            className={fieldClass}
            value={form.budget}
            onChange={(e) => set("budget", e.target.value)}
          >
            <option value="">Prefer not to say</option>
            {budgets.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="cf-message" className="mb-1 block text-[0.74rem] font-medium text-muted">
            What are you trying to achieve? <span className="text-blue-600">*</span>
          </label>
          <textarea
            id="cf-message"
            className="min-h-[116px] w-full rounded-xl border border-line bg-cloud-50 px-3 py-2.5 text-[0.86rem] text-navy-900 outline-none transition-colors placeholder:text-muted/60 focus:border-blue-400 focus:bg-white"
            value={form.message}
            onChange={(e) => set("message", e.target.value)}
            placeholder="Current challenge, target markets, timelines — anything that helps us prepare."
            aria-invalid={!!errors.message}
          />
          {errors.message && <p className="mt-1 text-[0.72rem] text-red-600">{errors.message}</p>}
        </div>

        {/* honeypot */}
        <div className="hidden" aria-hidden="true">
          <label htmlFor="cf-website">Website</label>
          <input
            id="cf-website"
            tabIndex={-1}
            autoComplete="off"
            value={form.website}
            onChange={(e) => set("website", e.target.value)}
          />
        </div>

        <div className="sm:col-span-2">
          <label className="flex items-start gap-2.5 text-[0.78rem] leading-relaxed text-muted">
            <input
              id="cf-consent"
              type="checkbox"
              checked={form.consent}
              onChange={(e) => set("consent", e.target.checked)}
              className="mt-0.5 h-4 w-4 rounded border-line accent-blue-500"
              aria-invalid={!!errors.consent}
            />
            <span>
              I agree to be contacted about this enquiry and have read the{" "}
              <a href="/privacy-policy" className="text-blue-600 underline">
                privacy policy
              </a>
              .
            </span>
          </label>
          {errors.consent && <p className="mt-1 text-[0.72rem] text-red-600">{errors.consent}</p>}
        </div>

        <div className="sm:col-span-2">
          {state === "error" && (
            <p className="mb-3 rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-[0.8rem] text-red-700">
              We could not send that. Email{" "}
              <a className="underline" href={`mailto:${site.email}`}>
                {site.email}
              </a>{" "}
              and we will pick it up today.
            </p>
          )}
          <button
            type="submit"
            disabled={state === "sending"}
            className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-blue-500 text-[0.9rem] font-semibold text-white transition-colors hover:bg-blue-600 disabled:opacity-60"
          >
            {state === "sending" ? "Sending..." : "Send enquiry"}
            <Icon name="arrow-right" size={15} />
          </button>
          <p className="mt-3 text-center text-[0.72rem] text-muted">
            We reply within one business day. No sales sequences, and your data is never sold.
          </p>
        </div>
      </div>
    </form>
  );
}
