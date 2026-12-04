# Reference inventory & rebuild status

Audit date: 29 November 2026
Sources inspected: wildnettechnologies.com (design/UI reference) and
wildranktechnologies.com (structure/content/pricing reference), plus the local Next.js repo.

## 1. Wildrank URL inventory (live sitemaps)

Two sitemap files, **198 URLs total**:

| Group | Count | Examples |
|---|---|---|
| Core pages | 21 | `/`, `/about`, `/contact`, `/areas`, `/faq`, `/blog`, `/ai-marketing`, `/ai-receptionist`, `/geo-aeo-services`, `/hermes-ai-system`, `/tools/schema-generator` |
| White label | 9 | `/white-label-seo-services`, `/white-label-ppc-services`, … |
| Hire | 2 | `/hire-seo-expert`, `/hire-ppc-expert` |
| Pricing | 5 | `/seo-pricing`, `/ppc-pricing`, `/social-media-pricing`, `/web-development-pricing`, `/mobile-app-pricing` |
| City landing pages | 20 | `/austin-seo-company`, `/boston-seo-company`, … `/toronto-seo-company` |
| Industry × solution | 28 | `/industries/roofing/ai-receptionist`, `/industries/legal/geo-aeo-services`, … (7 verticals × 4 solutions) |
| Blog | 10 | `/blog/how-to-get-cited-by-chatgpt-and-ai-overviews`, … |
| Service areas | ~103 | `/areas/new-york`, `/areas/chicago`, … (large US city set) |

Industry verticals used by the reference: roofing, HVAC & plumbing, legal, dental & medical,
real estate, auto repair, B2B SaaS.

## 2. Current DIGIMARK coverage (local build)

178 statically generated pages:

| Area | Current |
|---|---|
| Services | 15 flat service URLs |
| White label | 9 |
| Pricing | 5 channel pages + hub |
| Hire | 2 |
| City landing pages | 20 (`/austin-seo-company` …) |
| Areas | 20 (`/areas/[city]`) |
| Industry pages | 8 verticals |
| Industry × solution | 32 (8 × 4) |
| FAQ topics | 10 |
| Blog | 4 articles |
| AI / tool pages | 4 + schema generator |
| Legal | Privacy, terms, editorial policy, content status |

## 3. Gaps against the reference

- **~83 additional US area pages** in the reference are not reproduced.
- Reference verticals (roofing, HVAC, legal, dental, auto repair) differ from ours.
- 6 fewer blog articles.
- Reference `/hermes-ai-system` corresponds to our `/signal-ai-system` (renamed deliberately).

## 4. Blocker: verifiable DIGIMARK business facts

The brief requires no fabricated testimonials, clients, case studies, team members, offices,
certifications, achievements, statistics or performance metrics — and requires real contact
details, credentials and imagery. None of the following has been supplied or verified:

1. Legal entity name, registered address, phone numbers, business email, domain.
2. Founding year, team size, named team members, roles, bios, credentials.
3. Partner/certification status and certificate IDs (Google, Meta, Semrush, HubSpot, AWS).
4. Clients willing to be named, testimonials with consent, published case studies and metrics.
5. Service-area list the business can genuinely serve.
6. Social profiles, review profiles (Google/Clutch), company registration details.
7. Owned photography, logo files for client/partner usage, project screenshots.

The current site still contains sample versions of several of these items. They are marked in
`PLACEHOLDERS.md`, listed at `/content-status`, and the whole site is **noindexed** with a visible
preview banner. They must not be published as fact.

## 5. What can be built without new facts

- Complete service pages from professional practice knowledge (no client claims).
- Industry pages using general sector context (no invented local statistics).
- Pricing pages using the published reference tiers (already exact).
- FAQ, white-label, hire, blog articles on method (no fabricated data).
- Design system, navigation, footer, schema, sitemap, internal linking.

## 6. What cannot be built honestly without input

- Testimonials, client logos, case studies, results metrics.
- Team pages and author credentials.
- Office/location claims and phone numbers.
- Certification/award badges.
- 83 city pages with “genuine local market context” — without real local research this becomes
  exactly the thin doorway content the brief prohibits.

## 7. Next step

Supply the facts in section 4 (a short document is enough). Then the rebuild can:
1. Replace every placeholder with verified content.
2. Add the missing reference verticals and blog posts.
3. Decide the real service-area list and build those pages with genuine local input.
4. Remove preview mode, enable indexing, and run the final SEO/performance audit.
