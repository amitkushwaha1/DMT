# Digimark Technologies — website

A complete marketing site for **Digimark Technologies**, a search and AI-visibility agency.
Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS 4.

**Visual direction.** Warm, premium AI agency: cream paper surfaces, terracotta accents, near-black
Inter headlines, soft rounded cards, a copper AI orb hero and real photography. The structure follows
what buyers expect from a top-tier agency, but every word, layout and component is original. No copy
is taken from another website.

Navigation uses four dropdown menus (Services, White Label, Company, Pricing) plus direct links to
AI Marketing, the free schema generator and the blog.

---

## Design system

Built with the installed **ui-ux-pro-max** skill (`~/.agents/skills/ui-ux-pro-max`). The generated
master reference is at `design-system/digimark-technologies/MASTER.md`:

- Soft UI Evolution + Bento Box Grid + restrained Aurora gradients
- Space Grotesk display / DM Sans body / JetBrains Mono labels
- Navy `#0A1F44`, electric blue `#1F6BFF`, mist `#F5F8FD`
- Motion 5/10, density 4/10, accessible focus and contrast targets

## Quick start

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm start        # serve the production build
npm run lint
```

Node 20+ recommended.

---

## URL structure

Public URLs are flat, Wildrank-style. Internal routes stay nested and are mapped with rewrites and
redirects in `next.config.ts`, so the sitemap and canonicals use the clean paths.

| Public URL | Internal route |
|---|---|
| `/search-engine-optimization-services` | `/services/seo-services` |
| `/geo-aeo-services` | static page (AI search service) |
| `/local-seo-services` | `/services/local-seo` |
| `/ppc-services` | `/services/ppc-services` |
| `/white-label-seo-services` | `/white-label/seo` |
| `/seo-pricing` | `/pricing/seo` |
| `/hire-seo-expert` | `/hire/seo-expert` |
| `/austin-seo-company` | `/areas/austin` |

Old nested URLs 301 to the flat equivalent. `/locations` redirects to `/areas`.

---

## Page inventory

**Core (23)**
`/` · `/about` · `/services` · `/case-studies` · `/industries` · `/areas` · `/pricing` ·
`/white-label` · `/awards` · `/news` · `/careers` · `/contact` · `/faq` · `/blog` ·
`/tools/schema-generator` · `/privacy-policy` · `/terms-of-service` · `/ai-audit` ·
`/ai-marketing` · `/ai-receptionist` · `/geo-aeo-services` · `/signal-ai-system`

**Services (15 flat URLs)**
SEO · Local SEO · Ecommerce SEO · Enterprise SEO · PPC · Social · Content · Digital PR ·
CRO · Web development · Analytics · Email · Mobile · Digital marketing · GEO & AEO.

**White label (9 flat URLs)**
SEO · PPC · Social · Digital marketing · Link building · Guest posts · Web development ·
Virtual assistant · AI services.

**Pricing (5 flat URLs)**
`/seo-pricing` · `/ppc-pricing` · `/social-media-pricing` · `/web-development-pricing` ·
`/mobile-app-pricing`.

**Service areas (20)**
`/areas/[city]` plus the `/city-seo-company` landing URLs — Austin, Boston, Charlotte, Chicago,
Columbus, Dallas, Denver, Houston, Indianapolis, Jacksonville, Los Angeles, Miami, New York,
Philadelphia, Phoenix, San Antonio, San Diego, San Francisco, Seattle, Toronto.

**Industries (8 + 32 solution pages)**
Ecommerce, SaaS, healthcare, finance, manufacturing, education, travel, real estate. Each has
four sector solutions: AI receptionist, GEO & AEO, Signal system, white label.

**FAQ (10 topics)**
`/faq/[topic]` — SEO, local SEO, digital marketing, content, PPC, social, AI SEO & GEO, white
label, web development, agency pricing.

**Hire (2)** · **Blog** (4 articles) · **Legal** (privacy, terms).

Total: **177 static pages**, statically prerendered except the two API routes.

---

## Structure

```
src/
  app/
    page.tsx                    # home
    services/[slug]/            # 15 service pages (flat URLs via rewrites)
    white-label/[slug]/         # 9 partner pages
    pricing/[slug]/             # 5 channel pricing pages
    areas/[city]/               # 20 markets + /city-seo-company rewrites
    industries/[slug]/          # 8 sector pages
    industries/[slug]/[service] # 32 sector × solution pages
    faq/[slug]/                 # 10 FAQ topics
    ai-marketing, ai-receptionist, geo-aeo-services, signal-ai-system
    ...                         # core pages, api routes, sitemap, robots, og image
  components/site/
    Header.tsx, Footer.tsx, Logo.tsx, FloatingContact.tsx
    PageHero.tsx, SubPage.tsx, CityView.tsx, ProductView.tsx
    ServiceIndex.tsx, AnswerConsole.tsx, CitationLedger.tsx
    Accordion.tsx, Counter.tsx, CtaBand.tsx, TestimonialSlider.tsx, QuoteCarousel.tsx
    ContactForm.tsx, SchemaGenerator.tsx, Newsletter.tsx, ScrollReveal.tsx
  lib/
    site.ts, services.ts, whiteLabel.ts, areas.ts, channelPricing.ts, hire.ts
    industryPages.ts, products.ts, faqTopics.ts, pricing.ts, content.ts, paths.ts
```

### Editing content

- Brand, contact, nav, stats, leadership, news → `src/lib/site.ts`
- Services → `src/lib/services.ts` (new entry appears in nav, hub and sitemap)
- Flat URL mapping → `src/lib/paths.ts` + `next.config.ts`
- Colours, typography, buttons → `src/app/globals.css` (`@theme`)
- Logo → `src/components/site/Logo.tsx` (inline SVG)

---

## Images

Photography lives in `public/images` and is rendered through `next/image`:

| File | Used on |
|---|---|
| `team-meeting.jpg` | About, careers, home case study, white label |
| `workspace.jpg` | Services hub, AI marketing, case study |
| `tech.jpg` | GEO/AEO, Signal, blog, case study |
| `city-banner.svg` | Areas hub and every city page (original artwork) |
| `office.jpg` | Contact office card |

These are **free-license placeholder photographs** (CC0 / CC BY / CC BY-SA), warm-graded in CSS, with attribution in
`public/images/CREDITS.md`. Replace them with owned or commissioned photography before launch.

---

## Content quality, E-E-A-T & AI search

- **Named expertise:** author and reviewer profiles in `src/lib/authors.ts`; service pages show
  "Reviewed by" with credentials, review date and a link to the editorial policy.
- **Editorial standards:** `/editorial-policy` documents sourcing, review cadence, AI use,
  commercial disclosure and corrections.
- **Answer-first structure:** service pages open with key takeaways (what it is, timeline, core
  deliverables) before the long-form detail.
- **Schema:** Organization/ProfessionalService site-wide, BreadcrumbList on every page with crumbs,
  Service on service pages, Service + OfferCatalog with per-tier Offers on pricing pages,
  FAQPage on FAQs, Article with dateModified and reviewedBy on posts.
- **Crawlable architecture:** flat URLs, generated sitemap, internal linking between services,
  pricing, industries, locations and case studies, plus `/llms.txt` for AI systems.
- **Pricing transparency:** public tiers and inclusions are the source of truth for both users and
  answer engines.

### Published pricing (USD)

| Channel | Tiers |
|---|---|
| SEO | Basic $499 · Silver $699 · Gold $999 · Premium $1,799 / month |
| PPC | Basic $299 · Silver $399 · Gold $599 · Premium $799 / month (+ setup fee) |
| Social | Basic $899 · Silver $1,299 · Gold $1,599 · Premium $2,499 / month |
| Web | Landing $799 · Business $2,499 · E-commerce $4,999 · Custom App $9,999 (one-time) |
| Apps | MVP $4,999 · Standard $9,999 · Full-Featured $19,999 · Enterprise custom |

---

## Design tokens

| Token | Value | Use |
|---|---|---|
| Navy | `#0A1F44` | Headlines, dark sections |
| Electric blue | `#1F6BFF` | CTAs, links, accents |
| Violet | `#6C4CF1` | Gradient partner |
| White / mist | `#FFFFFF` / `#F5F8FD` | Page and section backgrounds |
| Line | `#E4EAF5` | Borders |
| Slate | `#5B6B85` | Body copy |

Inter (800 display / 600 UI / 400 body) · JetBrains Mono for labels and data.

---

## Forms & tools

- `POST /api/contact` — validated enquiry endpoint, honeypot, server-side checks. Logs to console;
  connect your CRM or email provider before launch.
- `POST /api/newsletter` — email capture.
- `/tools/schema-generator` — client-side JSON-LD generator (copy/download, no tracking).

---

## SEO

Per-page metadata and canonicals, Open Graph/Twitter cards with a generated 1200×630 image,
JSON-LD (`ProfessionalService`, `FAQPage`, `Article`), generated sitemap (180+ URLs) and robots
(AI crawlers allowed), breadcrumbs, semantic headings, labelled forms, skip link and reduced motion.

---

## Before launch

Client names, testimonials, metrics, leadership bios, awards, certifications, news items, pricing,
phone numbers, addresses and images are placeholders. Only publish what is true. The privacy policy
and terms are drafts and need legal review. Set the production domain in `site.url`.

---

## Deployment

**Vercel** — import the repo; build `npm run build`. Rewrites/redirects work out of the box.

**Node host** — `npm run build && npm start` behind a reverse proxy.
