"use client";

import { useState } from "react";
import { Icon } from "@/components/Icon";

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "loading" | "done" | "error">("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      setState("error");
      setMessage("Enter a valid work email.");
      return;
    }
    setState("loading");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      if (!res.ok) throw new Error("Request failed");
      setState("done");
      setMessage("You're on the list. One useful email a month, no filler.");
      setEmail("");
    } catch {
      setState("error");
      setMessage("Something went wrong. Please try again.");
    }
  }

  return (
    <form onSubmit={onSubmit} noValidate>
      <label htmlFor="newsletter-email" className="sr-only">
        Work email
      </label>
      <div className="flex gap-2">
        <input
          id="newsletter-email"
          type="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (state !== "idle") setState("idle");
          }}
          placeholder="Enter your email"
          className="h-12 w-full rounded-xl border border-line bg-white px-4 text-[0.88rem] text-ink placeholder:text-[#9c8b76] focus:border-blue-500 focus:outline-none"
          aria-invalid={state === "error"}
        />
        <button type="submit" disabled={state === "loading" || state === "done"} className="btn btn-primary h-12 shrink-0">
          {state === "done" ? "Subscribed" : "Subscribe"}
          <Icon name={state === "done" ? "check" : "arrow-right"} size={15} />
        </button>
      </div>
      <p
        className={`mt-2 min-h-[1.1rem] text-[0.72rem] ${
          state === "error" ? "text-red-600" : "text-muted"
        }`}
        role="status"
      >
        {message || "Weekly-ish notes on search, AI answers and what is actually working."}
      </p>
    </form>
  );
}
