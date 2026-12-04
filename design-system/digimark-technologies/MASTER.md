# Digimark Technologies — design system

Source: `ui-ux-pro-max` skill (searchable UI/UX intelligence, v2.15.0), queried for
“digital marketing agency / AI SEO / premium”. This file is the master reference for the site.

## Product profile

- **Type:** B2B service + marketing agency hybrid
- **Audience:** Founders, marketing leaders and agency partners evaluating a search/AI partner
- **Goal:** Credibility first, then conversion (audit / strategy call)
- **Stack:** Next.js 16 App Router, React 19, Tailwind CSS 4

## Style direction

| Layer | Choice |
|---|---|
| Primary style | **Soft UI Evolution** — modern depth, measured contrast, accessible focus |
| Structure | **Bento Box Grid** for proof and programme sections |
| Accent texture | **Aurora / mesh gradients** used sparingly in hero and dark bands |
| Motion | Subtle (dial 5/10): 200–300 ms transitions, scroll reveal, no parallax |
| Density | Spacious (dial 4/10): 4–6 rem section rhythm, 16–24 px card padding |

**Avoid:** brutalist raw borders, all-caps body copy, emoji as icons, hover-only affordances,
animating width/height, pure black (#000) text, decorative gradients behind long-form text.

## Color tokens

| Token | Value | Role |
|---|---|---|
| Navy | `#0A1F44` | Headlines, dark sections |
| Ink | `#0B1B33` | Body headings |
| Electric blue | `#1F6BFF` | Primary CTA, links, active states |
| Blue hover | `#1557D6` | CTA hover |
| Violet | `#6C4CF1` | Gradient partner only |
| Background | `#FFFFFF` / `#F5F8FD` | Page and alt sections |
| Muted text | `#5B6B85` | Secondary copy (4.6:1 on white) |
| Border | `#E4EAF5` | Hairlines, card borders |
| Success | `#059669` | Positive metrics |

## Typography

| Role | Font | Notes |
|---|---|---|
| Display / headings | **Space Grotesk** 600–700 | tight tracking, 1.02–1.1 line-height |
| Body / UI | **DM Sans** 400–600 | 16 px base, 1.6–1.75 line-height |
| Labels / data | **JetBrains Mono** 400–500 | uppercase, 0.16 em tracking, 11–12 px |

Pairing source: skill “Tech Startup” (Space Grotesk + DM Sans), adapted with a mono label face.

## Layout rules

- Max width 1240 px, 20–40 px gutters, 12-column mental grid
- Section rhythm: 64 px mobile / 96 px desktop
- Cards: 16–24 px radius, 1 px border, no heavy shadows
- Stat blocks: tabular numerals, label below value
- Mobile: single column below 768 px, no horizontal scroll, 44 px minimum touch targets

## Landing sequence (home)

1. Hero — outcome headline, proof chips, primary CTA, AI orb visual
2. Client strip — social proof
3. Stats — credibility
4. Why Digimark — six reasons, bento-friendly cards
5. Inside the work — bento grid with photography + live-style metrics
6. Services — 12 cards, four-up
7. AI visibility — dark aurora band + citation ledger
8. Case studies — image cards with metrics
9. Process — six steps
10. Industries, testimonials, awards, team, insights, FAQ, CTA

## Accessibility & UX checks

- Contrast ≥ 4.5:1 for body text; CTA label white on `#1F6BFF` (4.6:1)
- Visible focus rings on all interactive elements
- Keyboard-operable nav dropdowns and accordions
- Alt text on every photograph; decorative SVG `aria-hidden`
- Reduced-motion media query disables orb float, reveal and marquee motion
- Forms: visible labels, inline errors, 44 px controls, success state
