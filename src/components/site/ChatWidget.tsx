"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/Icon";

type Row = { label: string; value?: string };
type BotMsg = {
  role: "bot";
  text?: string;
  rows?: Row[];
  options?: string[];
  link?: { label: string; href: string };
};
type UserMsg = { role: "user"; text: string };
type Msg = BotMsg | UserMsg;

type Answer = Omit<BotMsg, "role">;

const greeting: BotMsg = {
  role: "bot",
  text: "Hi! I'm the Digimark assistant. What can I help you with today?",
  options: ["Pricing", "Services", "AI SEO", "Talk to a human"],
};

const kb: { test: RegExp; answer: Answer }[] = [
  {
    test: /\b(hi|hello|hey|namaste)\b/i,
    answer: {
      text: "Hello! I can help with pricing, services, timelines or booking a free audit.",
      options: ["Pricing", "Services", "AI SEO", "Free audit"],
    },
  },
  {
    test: /\b(thanks|thank you|great|perfect|awesome)\b/i,
    answer: {
      text: "Glad that helped. If you'd like a specialist to look at your site, the audit is free and there's no obligation.",
      link: { label: "Request a free audit", href: "/#get-started" },
    },
  },
  {
    test: /\bseo\b/i,
    answer: {
      text: "Here are our SEO plans. Gold is the most popular.",
      rows: [
        { label: "Basic", value: "$499 / month" },
        { label: "Silver", value: "$699 / month" },
        { label: "Gold — most popular", value: "$999 / month" },
        { label: "Premium", value: "$1,799 / month" },
      ],
      link: { label: "See full SEO pricing", href: "/seo-pricing" },
      options: ["What's included?", "PPC pricing", "Free audit"],
    },
  },
  {
    test: /\b(ppc|google ads|paid search|adwords)\b/i,
    answer: {
      text: "PPC management, without a percentage of ad spend:",
      rows: [
        { label: "PPC Basic — setup $200", value: "$299 / month" },
        { label: "PPC Silver — setup $350", value: "$399 / month" },
        { label: "PPC Gold — setup $500", value: "$599 / month" },
        { label: "PPC Premium — setup $750", value: "$799 / month" },
      ],
      link: { label: "See full PPC pricing", href: "/ppc-pricing" },
      options: ["Meta ads", "Social pricing", "Free audit"],
    },
  },
  {
    test: /\b(meta ads|facebook ads|instagram ads|paid social)\b/i,
    answer: {
      text: "Meta and paid social are managed inside our paid media plans, with creative, audience research and retargeting included.",
      rows: [
        { label: "PPC Basic", value: "from $299 / month" },
        { label: "PPC Gold", value: "$599 / month" },
        { label: "Social Media Basic", value: "$899 / month" },
        { label: "Social Media Premium", value: "$2,499 / month" },
      ],
      link: { label: "See paid media pricing", href: "/ppc-pricing" },
      options: ["Social pricing", "PPC pricing", "Free audit"],
    },
  },
  {
    test: /\b(social media|instagram|linkedin|content plan)\b/i,
    answer: {
      text: "Social media management, including content production and paid social:",
      rows: [
        { label: "Basic — 2 platforms, 4 posts/week", value: "$899 / month" },
        { label: "Silver — 4 platforms, 5 posts/week", value: "$1,299 / month" },
        { label: "Gold — 5 platforms, daily posts", value: "$1,599 / month" },
        { label: "Premium — all platforms, 12 posts/week", value: "$2,499 / month" },
      ],
      link: { label: "See full social pricing", href: "/social-media-pricing" },
      options: ["Meta ads", "Free audit"],
    },
  },
  {
    test: /\b(website|web design|web development|wordpress|ecommerce site|landing page)\b/i,
    answer: {
      text: "Web development is one-time project pricing, and you own the source code:",
      rows: [
        { label: "Landing Page — 1–3 pages", value: "$799" },
        { label: "Business Site — 5–10 pages", value: "$2,499" },
        { label: "E-Commerce — unlimited pages", value: "$4,999" },
        { label: "Custom App — custom scope", value: "$9,999" },
      ],
      link: { label: "See web development pricing", href: "/web-development-pricing" },
      options: ["Mobile app pricing", "Free audit"],
    },
  },
  {
    test: /\b(app|ios|android|mobile application)\b/i,
    answer: {
      text: "Mobile app packages, milestone-based with full source code ownership:",
      rows: [
        { label: "MVP App — iOS or Android", value: "$4,999" },
        { label: "Standard App — iOS + Android", value: "$9,999" },
        { label: "Full-Featured", value: "$19,999" },
        { label: "Enterprise", value: "Custom pricing" },
      ],
      link: { label: "See mobile app pricing", href: "/mobile-app-pricing" },
      options: ["Web design pricing", "Free audit"],
    },
  },
  {
    test: /\b(included|includes?|features|what do i get|deliverables)\b/i,
    answer: {
      text: "Every SEO plan includes the same core deliverables, scaled by tier:",
      rows: [
        { label: "Keywords targeted", value: "30 – 100" },
        { label: "Backlinks per month", value: "40 – 200" },
        { label: "Pages optimised", value: "10 – 40" },
        { label: "G.E.O + A.E.O strategy", value: "Included" },
        { label: "AI compatibility audit", value: "Included" },
        { label: "AI visibility report", value: "2 – 8 pages" },
      ],
      link: { label: "See full SEO pricing", href: "/seo-pricing" },
      options: ["SEO pricing", "PPC pricing", "Free audit"],
    },
  },
  {
    test: /\b(pricing|price|prices|cost|costs|plans?|packages?|budget)\b/i,
    answer: {
      text: "Sure — which service do you need pricing for?",
      options: ["SEO", "PPC / Google Ads", "Meta ads", "Social media", "Website design", "Mobile app"],
      link: { label: "Compare all plans", href: "/pricing" },
    },
  },
  {
    test: /\b(ai seo|geo|aeo|answer engine|chatgpt|perplexity|llm|ai search|ai visibility)\b/i,
    answer: {
      text: "AI search is one of our strongest areas. We work across:",
      rows: [
        { label: "Engines tracked", value: "ChatGPT, Gemini, Perplexity" },
        { label: "Also covered", value: "Claude, Copilot, Grok" },
        { label: "Included", value: "AEO, GEO, entity work" },
        { label: "Reporting", value: "Monthly AI visibility" },
      ],
      link: { label: "Explore AI search services", href: "/geo-aeo-services" },
      options: ["SEO pricing", "Free audit"],
    },
  },
  {
    test: /\b(local seo|map pack|google business|near me|location|areas?|cities)\b/i,
    answer: {
      text: "We run local programmes across 20 North American markets:",
      rows: [
        { label: "United States", value: "Austin, Boston, Chicago, Dallas…" },
        { label: "West coast", value: "LA, San Diego, San Francisco, Seattle" },
        { label: "Canada", value: "Toronto" },
        { label: "Delivery", value: "Remote-first, your hours" },
      ],
      link: { label: "See all locations", href: "/locations" },
      options: ["SEO pricing", "Free audit"],
    },
  },
  {
    test: /\b(contact|call|email|phone|reach|talk to|speak)\b/i,
    answer: {
      text: "You can reach the team directly — we reply within one business day:",
      rows: [
        { label: "Email", value: "info@digimarktechnologies.com" },
        { label: "India", value: "+91 9220235718" },
        { label: "United States", value: "+1 (202) 101 2930" },
      ],
      link: { label: "Open the contact page", href: "/contact" },
      options: ["Talk to a human", "Free audit"],
    },
  },
  {
    test: /\b(audit|review|check my site|free)\b/i,
    answer: {
      text: "The free audit reviews your site, rankings and AI citations, then we send the three changes we'd make first. No obligation, no sales sequence.",
      link: { label: "Request the free audit", href: "/#get-started" },
      options: ["Pricing", "Services"],
    },
  },
  {
    test: /\b(process|how do you work|how it works|steps|timeline|how long)\b/i,
    answer: {
      text: "A typical engagement runs in four stages:",
      rows: [
        { label: "Weeks 1–4", value: "Audit and scoping" },
        { label: "Months 2–3", value: "Foundation built" },
        { label: "Months 4–6", value: "Content and links" },
        { label: "Month 6+", value: "Iterate on what ranks" },
      ],
      options: ["Pricing", "Free audit"],
    },
  },
  {
    test: /\b(guarantee|refund|contract|lock-in|cancel)\b/i,
    answer: {
      text: "The first term is 90 days — enough for a baseline, a build and an honest review. After that it is month to month, and you keep access to every account and asset.",
      options: ["Pricing", "Free audit"],
    },
  },
  {
    test: /\b(industr|sector|niche|vertical)\b/i,
    answer: {
      text: "We work across sectors, with published playbooks for:",
      rows: [
        { label: "Ecommerce & D2C", value: "Shopify, marketplace" },
        { label: "B2B & SaaS", value: "Comparison, integration pages" },
        { label: "Regulated", value: "Healthcare, finance, legal" },
        { label: "Local services", value: "Home, trades, clinics" },
      ],
      link: { label: "See industry playbooks", href: "/industries" },
    },
  },
  {
    test: /\b(white label|reseller|resell|partner)\b/i,
    answer: {
      text: "Yes — we deliver white-label SEO, PPC, social, content, link building, web development, AI services and virtual assistants under your brand, with an NDA in place.",
      link: { label: "See the partner programme", href: "/white-label" },
    },
  },
  {
    test: /\b(service|what do you do|offer|help with)\b/i,
    answer: {
      text: "We cover the full search and growth stack:",
      rows: [
        { label: "Search", value: "SEO, local SEO, enterprise SEO" },
        { label: "AI search", value: "GEO, AEO, LLM visibility" },
        { label: "Paid media", value: "Google, Meta, retargeting" },
        { label: "Build", value: "Web, apps, CRO, analytics" },
      ],
      link: { label: "Explore all services", href: "/services" },
      options: ["Pricing", "Free audit"],
    },
  },
  {
    test: /\b(job|career|hiring|work for you)\b/i,
    answer: {
      text: "We're always glad to hear from good strategists, editors and engineers.",
      link: { label: "See open roles", href: "/careers" },
    },
  },
];

const fallback: Answer = {
  text: "Great question — the quickest, most accurate answer comes from the team. Share your site and goal and a strategist will reply within one business day with a specific recommendation.",
  link: { label: "Request a free audit", href: "/#get-started" },
  options: ["Pricing", "Services", "AI SEO"],
};

function getAnswer(input: string): Answer {
  const match = kb.find((k) => k.test.test(input));
  return match ? match.answer : fallback;
}

export function ChatWidget({ defaultOpen = false }: { defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen);
  const [messages, setMessages] = useState<Msg[]>([greeting]);
  const [value, setValue] = useState("");
  const [typing, setTyping] = useState(false);
  const [lead, setLead] = useState<{
    step: "name" | "phone" | "website" | null;
    data: { name?: string; phone?: string; website?: string };
  }>({ step: null, data: {} });
  const endRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const timer = useRef<number | null>(null);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ block: "end", behavior: "smooth" });
  }, [messages, typing]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    return () => {
      if (timer.current) window.clearTimeout(timer.current);
    };
  }, []);

  function botSay(answer: Answer, delay = 600) {
    setTyping(true);
    timer.current = window.setTimeout(() => {
      setMessages((m) => [...m, { role: "bot", ...answer }]);
      setTyping(false);
    }, delay);
  }

  async function submitLead(data: { name: string; phone: string; website?: string }) {
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.name,
          phone: data.phone,
          company: data.website ?? "",
          service: "Chat enquiry",
          message: `Website chat enquiry${data.website ? ` — ${data.website}` : ""}`,
          consent: true,
          channel: "chat",
        }),
      });
      if (!res.ok) throw new Error("failed");
      botSay({
        text: `Thank you, ${data.name}. Your details are with the team — a strategist will reply by email within one business day.`,
        link: { label: "Prefer the full audit form?", href: "/#get-started" },
        options: ["Pricing", "Services"],
      });
    } catch {
      botSay({
        text: "I couldn't send that just now. Please email info@digimarktechnologies.com and we'll pick it up today.",
        link: { label: "Open the contact page", href: "/contact" },
      });
    }
  }

  function handleLead(text: string) {
    const cancel = /^(cancel|stop|never mind|no thanks)$/i.test(text);
    if (cancel) {
      setLead({ step: null, data: {} });
      botSay({ text: "No problem. What else can I help you with?", options: ["Pricing", "Services", "Free audit"] });
      return;
    }

    const step = lead.step;
    if (!step) return;

    if (step === "name") {
      if (text.length < 2) {
        botSay({ text: "Could you share your name so the team knows who to contact?" });
        return;
      }
      setLead({ step: "phone", data: { ...lead.data, name: text } });
      botSay({
        text: `Thanks, ${text}. What's the best phone number to reach you on? Please include the country code, e.g. +91 98765 43210.`,
      });
      return;
    }

    if (step === "phone") {
      const digits = text.replace(/\D/g, "");
      if (digits.length < 8 || !text.trim().startsWith("+")) {
        botSay({
          text: "Please add the country code too — for example +91 98765 43210 or +1 202 101 2930.",
        });
        return;
      }
      setLead({ step: "website", data: { ...lead.data, phone: text } });
      botSay({ text: "Got it. Last one — your website URL? Type “skip” if you don't have one yet." });
      return;
    }

    if (step === "website") {
      const website = /^skip$/i.test(text) ? "" : text;
      const data = { ...lead.data, website };
      setLead({ step: null, data: {} });
      submitLead({
        name: data.name ?? "",
        phone: data.phone ?? "",
        website,
      });
    }
  }

  const HUMAN = /\b(talk to|speak to|human|call me|quote|consult|book a call|expert|get in touch|enquiry|inquiry)\b/i;

  function send(text: string) {
    const clean = text.trim();
    if (!clean) return;
    setMessages((m) => [...m, { role: "user", text: clean }]);
    setValue("");

    if (lead.step) {
      handleLead(clean);
      return;
    }

    if (HUMAN.test(clean)) {
      setLead({ step: "name", data: {} });
      botSay({
        text: "Happy to connect you with a strategist. I'll take three quick details so they can reply by email — starting with your name.",
      });
      return;
    }

    botSay(getAnswer(clean));
  }

  return (
    <>
      {!open && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Chat with Digimark"
          aria-expanded={false}
          className="fixed bottom-5 right-5 z-[80] flex h-14 w-14 items-center justify-center rounded-full bg-navy-900 text-white shadow-[0_18px_40px_-18px_rgba(10,31,68,0.7)] transition-colors hover:bg-blue-600"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M21 11.5a8.4 8.4 0 0 1-9 8.4 9.4 9.4 0 0 1-3.3-.6L4 21l1.7-4.3A8.4 8.4 0 0 1 12 3.1a8.4 8.4 0 0 1 9 8.4Z"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="8.6" cy="11.5" r="1" fill="currentColor" />
            <circle cx="12" cy="11.5" r="1" fill="currentColor" />
            <circle cx="15.4" cy="11.5" r="1" fill="currentColor" />
          </svg>
        </button>
      )}

      {open && (
        <div
          role="dialog"
          aria-label="Digimark assistant"
          className="fixed inset-x-4 bottom-24 z-[80] flex h-[540px] max-h-[74vh] flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-[0_40px_90px_-30px_rgba(10,31,68,0.55)] sm:inset-x-auto sm:right-5 sm:w-[380px]"
        >
          <div className="flex items-center justify-between gap-3 bg-navy-900 px-4 py-3.5 text-white">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-[0.8rem] font-semibold">
                D
              </span>
              <div>
                <p className="text-[0.86rem] font-semibold leading-tight">Digimark Assistant</p>
                <p className="flex items-center gap-1.5 text-[0.66rem] text-blue-200">
                  <span className="h-1.5 w-1.5 rounded-full bg-gold-500" />
                  Online · replies instantly
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close chat"
              className="flex h-8 w-8 items-center justify-center rounded-full text-white/70 transition-colors hover:bg-white/10 hover:text-white"
            >
              <Icon name="close" size={16} />
            </button>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto bg-cloud-50 p-4" aria-live="polite">
            {messages.map((m, i) =>
              m.role === "user" ? (
                <div
                  key={`u-${i}`}
                  className="ml-auto max-w-[85%] rounded-2xl rounded-tr-sm bg-blue-500 px-3.5 py-2.5 text-[0.82rem] leading-relaxed text-white"
                >
                  {m.text}
                </div>
              ) : (
                <div key={`b-${i}`} className="space-y-2">
                  <div className="max-w-[92%] rounded-2xl rounded-tl-sm bg-white px-3.5 py-3 text-[0.82rem] leading-relaxed text-[#33425c] shadow-[0_8px_20px_-16px_rgba(10,31,68,0.5)]">
                    {m.text && <p>{m.text}</p>}

                    {m.rows && (
                      <div className="mt-2.5 space-y-0">
                        {m.rows.map((r) => (
                          <div
                            key={r.label}
                            className="flex items-baseline justify-between gap-3 border-b border-line/70 py-1.5 last:border-0"
                          >
                            <span className="text-[0.78rem] text-[#33425c]">{r.label}</span>
                            {r.value && (
                              <span className="shrink-0 text-right text-[0.78rem] font-semibold text-navy-900">
                                {r.value}
                              </span>
                            )}
                          </div>
                        ))}
                      </div>
                    )}

                    {m.link && (
                      <Link
                        href={m.link.href}
                        onClick={() => setOpen(false)}
                        className="mt-2.5 inline-flex items-center gap-1 text-[0.78rem] font-semibold text-blue-600 hover:underline"
                      >
                        {m.link.label}
                        <Icon name="arrow-right" size={11} />
                      </Link>
                    )}
                  </div>

                  {m.options && (
                    <div className="flex flex-wrap gap-1.5">
                      {m.options.map((o) => (
                        <button
                          key={o}
                          type="button"
                          onClick={() => send(o)}
                          className="rounded-full border border-line bg-white px-2.5 py-1 text-[0.72rem] font-medium text-[#33425c] transition-colors hover:border-blue-300 hover:text-blue-600"
                        >
                          {o}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )
            )}

            {typing && (
              <div className="flex w-14 items-center justify-center gap-1 rounded-2xl rounded-tl-sm bg-white px-3 py-3">
                <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-muted [animation-delay:-0.2s]" />
                <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-muted [animation-delay:-0.1s]" />
                <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-muted" />
              </div>
            )}
            <div ref={endRef} />
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              send(value);
            }}
            className="flex items-center gap-2 border-t border-line bg-white px-3 py-2.5"
          >
            <input
              ref={inputRef}
              value={value}
              onChange={(e) => setValue(e.target.value)}
              placeholder="Ask about services or pricing…"
              aria-label="Your message"
              className="h-10 flex-1 rounded-full border border-line bg-cloud-50 px-3.5 text-[0.82rem] outline-none transition-colors placeholder:text-muted/60 focus:border-blue-400 focus:bg-white"
            />
            <button
              type="submit"
              aria-label="Send message"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-500 text-white transition-colors hover:bg-blue-600"
            >
              <Icon name="arrow-right" size={16} />
            </button>
          </form>

          <p className="bg-white pb-2 text-center text-[0.6rem] text-muted/70">
            Answers based on digimarktechnologies.com
          </p>
        </div>
      )}
    </>
  );
}
