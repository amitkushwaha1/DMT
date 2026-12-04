# Neutral launch build — status & information needed

**Preview only:** `PREVIEW_MODE = true` in `src/lib/preview.ts` keeps `noindex, nofollow` and the
preview banner on. Indexing must not be enabled until the owner verifies the information below.

## What was removed (fabricated or unverifiable)

- Client names, logo strip and “trusted by” marquee
- Testimonials, quotes, review rating and performance metrics
- Case studies, client results and “average lift” statistics
- Leadership names, bios, credentials, team photos and author personas
- Awards, award years, certifications and partner badges
- Office addresses, phone numbers, WhatsApp number, email and map
- Social profiles and newsletter/company claims that could not be verified
- Company history claims (founding year, team size, client counts)
- 20 city landing pages and 20 area pages with invented local market claims
- 32 industry × solution pages that were thin template combinations
- Fabricated newsroom items, open job listings and career perks

## What remains and is safe to publish

- Services (15) with method, deliverables, process and FAQs
- Industries (8) with sector context, problems and approach (no invented statistics)
- Pricing (5 channel pages + hub) using the published reference tiers
- White label (9), hire pages (2), FAQ topics (10), blog (4 articles)
- AI/GEO pages, schema generator, editorial policy, standards page
- Contact form and its validation/API
- Original design system, header, footer, navigation, sitemap and schema

## Pages retired with permanent redirects

- `/areas/:city` → `/areas`
- `/:city-seo-company` → `/areas`
- `/industries/:slug/:service` → `/industries/:slug`
- `/locations` → `/areas`

## Still required before go-live

1. **Legal identity:** registered company name, registration number, registered address.
2. **Contact:** business email, phone, WhatsApp (if used), support hours.
3. **Domain:** final domain for canonical URLs (`site.url`).
4. **People:** named owners/authors with roles, bios and credentials — only if they consent.
5. **Proof:** client names, testimonials and case studies with written permission and source data.
6. **Certifications:** issuer, certificate ID, holder and expiry.
7. **Service areas:** the regions the business can genuinely serve, plus local research if city
   pages are wanted.
8. **Imagery:** owned team/office photography (current photos are licensed stock, credited in
   `public/images/CREDITS.md`).
9. **Legal review:** privacy policy, terms, DPA and cookie/consent wording.
10. **Integrations:** CRM/email destination for the contact form, analytics/consent setup.

## How to publish

1. Replace the remaining placeholders and add the verified facts above.
2. Set `PREVIEW_MODE = false` in `src/lib/preview.ts`.
3. Set `NEXT_PUBLIC_SITE_URL` to the production domain.
4. Rebuild, redeploy, verify robots/canonicals on the live domain, then request indexing.
