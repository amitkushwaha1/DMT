import { site } from "@/lib/site";
import { services } from "@/lib/services";
import { servicePath, whiteLabelPath, pricingPath, locationPath } from "@/lib/paths";
import { whiteLabelPages } from "@/lib/whiteLabel";
import { planPages } from "@/lib/planPages";
import { areaPages } from "@/lib/areas";
import { industryPages } from "@/lib/industryPages";
import { homeFaqs, posts } from "@/lib/content";

const contact = {
  email: site.email,
  phoneUS: site.phoneUS,
  phoneIN: site.phoneIN,
  contactUrl: `${site.url}/contact`,
};

function footer() {
  return [
    "## Contact",
    `- Email: ${contact.email}`,
    `- US phone: ${contact.phoneUS}`,
    `- India phone: ${contact.phoneIN}`,
    `- Contact form: ${contact.contactUrl}`,
    "",
    `Canonical site: ${site.url}`,
  ].join("\n");
}

function servicesList() {
  return [
    "## Services",
    ...services.map(
      (service) =>
        `- [${service.name}](${site.url}${servicePath(service.slug)}) — ${service.short}`,
    ),
  ].join("\n");
}

function pricingList() {
  return [
    "## Pricing",
    "Fixed monthly plans. Prices are published, not quoted on request.",
    ...Object.values(planPages).flatMap((page) => [
      "",
      `### ${page.heroTitle}`,
      ...page.plans.map(
        (plan) =>
          `- ${plan.name}: ${plan.price}${plan.cadence ? ` ${plan.cadence}` : ""}${
            plan.summary ? ` — ${plan.summary}` : ""
          }`,
      ),
      `- Full detail: ${site.url}${pricingPath(page.slug)}`,
    ]),
  ].join("\n");
}

function locationList() {
  return [
    "## Service areas",
    ...areaPages.map(
      (area) =>
        `- ${area.city}, ${area.region} — ${site.url}${locationPath(area.slug)}`,
    ),
  ].join("\n");
}

function industryList() {
  return [
    "## Industries",
    ...industryPages.map(
      (industry) =>
        `- [${industry.name}](${site.url}/industries/${industry.slug}) — ${industry.lead}`,
    ),
  ].join("\n");
}

function faqList(items: { q: string; a?: string }[]) {
  return [
    "## FAQs",
    ...items.flatMap((faq) => [`### ${faq.q}`, faq.a ?? "", ""]),
  ].join("\n");
}

function homeMarkdown() {
  return [
    `# ${site.name}`,
    `> ${site.tagline}. ${site.description}`,
    "",
    "Digimark Technologies is an AI-first digital marketing agency working with brands across the United States and Canada. One senior team runs technical SEO, editorial content, digital PR, paid media and AI search visibility (GEO and AEO) as a single programme.",
    "",
    servicesList(),
    "",
    "## Why Digimark",
    "- One programme for Google rankings and AI answers, not two disconnected retainers.",
    "- Named senior pod: the strategist, editor and engineer in the pitch do the work.",
    "- Fixed monthly pricing with no percentage of media spend.",
    "- Reporting reconciled with your CRM, focused on pipeline and revenue.",
    "- Month-to-month after the first 90 days.",
    "",
    "## How we work",
    "1. Diagnose: technical audit, demand map, AI-answer baseline.",
    "2. Build: page architecture, content and technical fixes.",
    "3. Earn: digital PR, citations and entity corroboration.",
    "4. Measure: rankings, AI citations, assisted conversions and revenue.",
    "",
    pricingList(),
    "",
    locationList(),
    "",
    industryList(),
    "",
    faqList(homeFaqs),
    "",
    footer(),
  ].join("\n");
}

function serviceMarkdown(slug: string) {
  const service = services.find((s) => s.slug === slug);
  if (!service) return null;
  return [
    `# ${service.name} — ${site.name}`,
    `> ${service.short}`,
    "",
    service.intro,
    "",
    `## ${service.hero}`,
    ...service.highlights.map((h) => `- ${h.value} ${h.label}`),
    "",
    "## What is included",
    ...service.deliverables.flatMap((d) => [`### ${d.title}`, d.body, ""]),
    "## Process",
    ...service.process.flatMap((p, i) => [`${i + 1}. **${p.title}** — ${p.body}`]),
    "",
    faqList(service.faqs),
    "",
    footer(),
  ].join("\n");
}

function whiteLabelMarkdown(slug?: string) {
  if (!slug) {
    return [
      `# White label partnership — ${site.name}`,
      "> Delivery under your brand, with a senior pod behind it.",
      "",
      "Agencies and consultants use Digimark to deliver search, content, paid media and web work without hiring a delivery team. You keep the client relationship and the margin.",
      "",
      "## White label services",
      ...whiteLabelPages.map(
        (page) => `- [${page.name}](${site.url}${whiteLabelPath(page.slug)}) — ${page.lead}`,
      ),
      "",
      footer(),
    ].join("\n");
  }
  const page = whiteLabelPages.find((p) => p.slug === slug);
  if (!page) return null;
  return [
    `# ${page.name} — ${site.name}`,
    `> ${page.lead}`,
    "",
    ...page.intro,
    "",
    "## What partners get",
    ...page.features.flatMap((f) => [`### ${f.title}`, f.body, ""]),
    faqList(page.faqs),
    "",
    footer(),
  ].join("\n");
}

function pricingMarkdown(slug?: string) {
  if (!slug) {
    return [
      `# Pricing — ${site.name}`,
      "> Published, fixed pricing. No percentage of ad spend.",
      "",
      pricingList(),
      "",
      "## What every engagement includes",
      "- A named strategist, editor and technical specialist.",
      "- A shared workspace and live dashboard.",
      "- Monthly written review with next actions.",
      "- Month-to-month after the first 90 days.",
      "",
      footer(),
    ].join("\n");
  }
  const page = planPages[slug];
  if (!page) return null;
  return [
    `# ${page.heroTitle} — ${site.name}`,
    `> ${page.heroLead}`,
    "",
    "## Plans",
    ...page.plans.flatMap((plan) => [
      `### ${plan.name} — ${plan.price}${plan.cadence ? ` ${plan.cadence}` : ""}`,
      plan.summary ?? "",
      ...plan.features.map((f) => `- ${f.label}${f.value ? `: ${f.value}` : ""}`),
      "",
    ]),
    page.faqs ? faqList(page.faqs) : "",
    "",
    footer(),
  ].join("\n");
}

function industryMarkdown(slug?: string) {
  if (!slug) {
    return [
      `# Industries — ${site.name}`,
      "> Every sector gets its own search and AI-answer playbook.",
      "",
      industryList(),
      "",
      footer(),
    ].join("\n");
  }
  const page = industryPages.find((p) => p.slug === slug);
  if (!page) return null;
  return [
    `# ${page.name} — ${site.name}`,
    `> ${page.lead}`,
    "",
    ...page.intro,
    "",
    "## Challenges",
    ...page.challenges.flatMap((c) => [`### ${c.title}`, c.body, ""]),
    "## Approach",
    ...page.approach.flatMap((a) => [`### ${a.title}`, a.body, ""]),
    faqList(page.faqs),
    "",
    footer(),
  ].join("\n");
}

function cityMarkdown(slug: string) {
  const area = areaPages.find((a) => a.slug === slug);
  if (!area) return null;
  return [
    `# Digital marketing in ${area.city}, ${area.region} — ${site.name}`,
    `> ${area.angle}`,
    "",
    `Sectors we serve in ${area.city}: ${area.sectors}.`,
    "",
    `Neighbourhoods covered: ${area.neighbourhoods.join(", ")}.`,
    "",
    "## Local challenges",
    ...area.pains.flatMap((p) => [`### ${p.title}`, p.body, ""]),
    "",
    "## Services in " + area.city,
    ...services.map(
      (s) => `- [${s.name}](${site.url}${servicePath(s.slug)}) — ${s.short}`,
    ),
    "",
    footer(),
  ].join("\n");
}

function blogMarkdown() {
  return [
    `# Insights — ${site.name}`,
    "> Practical notes on SEO, AI search visibility, content and paid media.",
    "",
    ...posts.flatMap((post) => [
      `## ${post.title}`,
      `${post.date} · ${post.category} · ${post.read}`,
      "",
      post.excerpt,
      "",
      `Read: ${site.url}/blog/${post.slug}`,
      "",
    ]),
    footer(),
  ].join("\n");
}

/**
 * Resolve a pathname to a Markdown representation for agents.
 * Unknown paths still get a useful site summary, never HTML.
 */
export function markdownForPath(rawPath: string): string {
  const path = decodeURIComponent(rawPath.split("?")[0]).replace(/\/+$/, "") || "/";

  if (path === "/") return homeMarkdown();

  if (path === "/services") {
    return [
      `# Services — ${site.name}`,
      "> Fifteen services, one senior delivery team.",
      "",
      servicesList(),
      "",
      footer(),
    ].join("\n");
  }

  const serviceSlug = path.startsWith("/services/")
    ? path.split("/").pop()
    : services.map((s) => ({ slug: s.slug, path: servicePath(s.slug) })).find((s) => s.path === path)?.slug;
  if (serviceSlug) {
    const md = serviceMarkdown(serviceSlug);
    if (md) return md;
  }

  if (path === "/pricing") return pricingMarkdown() ?? "";
  const pricingSlug = path.startsWith("/pricing/")
    ? path.split("/").pop()
    : Object.keys(planPages).map((slug) => ({ slug, path: pricingPath(slug) })).find((p) => p.path === path)?.slug;
  if (pricingSlug) {
    const md = pricingMarkdown(pricingSlug);
    if (md) return md;
  }

  if (path === "/white-label") return whiteLabelMarkdown() ?? "";
  const wlSlug = path.startsWith("/white-label/")
    ? path.split("/").pop()
    : whiteLabelPages.map((p) => ({ slug: p.slug, path: whiteLabelPath(p.slug) })).find((p) => p.path === path)?.slug;
  if (wlSlug) {
    const md = whiteLabelMarkdown(wlSlug);
    if (md) return md;
  }

  if (path === "/industries") return industryMarkdown() ?? "";
  const industryMatch = path.match(/^\/industries\/([^/]+)$/);
  if (industryMatch) {
    const md = industryMarkdown(industryMatch[1]);
    if (md) return md;
  }

  if (path === "/locations" || path === "/areas") {
    return [
      `# Service areas — ${site.name}`,
      "> Local search programmes across the United States and Canada.",
      "",
      locationList(),
      "",
      footer(),
    ].join("\n");
  }

  const cityMatch = path.match(/^\/([^/]+)-digital-marketing-agency$/);
  if (cityMatch) {
    const md = cityMarkdown(cityMatch[1]);
    if (md) return md;
  }

  if (path === "/blog") return blogMarkdown();

  if (path === "/about-us") {
    return [
      `# About ${site.name}`,
      `> ${site.description}`,
      "",
      "Digimark is an AI-first digital marketing agency. We combine technical search, editorial content, performance media and web engineering to turn visibility into revenue.",
      "",
      "## How we operate",
      "- A named senior pod on every account.",
      "- Fixed monthly pricing with no media-spend percentage.",
      "- Reporting reconciled with your CRM.",
      "- Month-to-month after the first 90 days.",
      "",
      servicesList(),
      "",
      footer(),
    ].join("\n");
  }

  if (path === "/contact") {
    return [
      `# Contact ${site.name}`,
      `> Book a 30-minute strategy call.`,
      "",
      `- Email: ${site.email}`,
      `- US phone: ${site.phoneUS}`,
      `- India phone: ${site.phoneIN}`,
      `- Form: ${site.url}/contact`,
      "",
      "The call covers your market, current visibility, priorities and whether we are the right team for the work.",
    ].join("\n");
  }

  if (path === "/case-studies") {
    return [
      `# Engagement patterns — ${site.name}`,
      "> How our engagements are shaped.",
      "",
      "We publish engagement shapes rather than unverifiable client logos: retainers, project work, white-label pods and enterprise programmes.",
      "",
      `Details: ${site.url}/case-studies`,
      "",
      footer(),
    ].join("\n");
  }

  if (path === "/content-status" || path === "/privacy-policy" || path === "/terms-of-service") {
    return [
      `# ${path === "/content-status" ? "Content status" : path === "/privacy-policy" ? "Privacy policy" : "Terms of service"} — ${site.name}`,
      "",
      `This page is available in full at ${site.url}${path}.`,
      "",
      footer(),
    ].join("\n");
  }

  return [
    `# ${site.name}`,
    `> ${site.description}`,
    "",
    `The page you requested (${path}) is part of the Digimark website. Here is the site overview instead.`,
    "",
    servicesList(),
    "",
    "## Key pages",
    `- Pricing: ${site.url}/pricing`,
    `- Service areas: ${site.url}/locations`,
    `- About: ${site.url}/about-us`,
    `- Contact: ${site.url}/contact`,
    "",
    footer(),
  ].join("\n");
}
