# Shape brief: KCIC homepage (full HOMEPAGE.md)

**Status:** Confirmed 20 June 2026  
**Created:** 20 June 2026  
**Scope:** Full [`HOMEPAGE.md`](./HOMEPAGE.md) at production fidelity  
**Registers:** brand (PRODUCT.md)  
**North star:** The Warm Proof (DESIGN.md)

## Visual direction probes

| # | Lane | File | Notes |
|---|------|------|-------|
| 1 | **Warm Proof** (recommended) | `probe-1-warm-proof.png` | Dark hero + human photography, cream bands, green CTAs, FSD-style story card |
| 2 | Institutional rhythm | `probe-2-institutional-rhythm.png` | Stronger band alternation, typography-led, less glass |
| 3 | Community editorial | `probe-3-community-editorial.png` | Asymmetric story-first, fewer stat blocks |
| 4 | Programme-forward | `probe-4-programme-forward.png` | Programmes band prominent mid-scroll |

**Confirmed direction:** Synthesis — Probe 1 (Warm Proof) as base + Probe 4 programme band placement + Probe 3 featured story scale.

---

## 1. Feature summary

Rebuild KCIC's public homepage and navigation system so visitors immediately understand the ecosystem-catalyst mission, discover programmes with honest status labels, see evidence-backed impact, and reach the right conversion path (apply, partner, subscribe, contact). The surface serves entrepreneurs, funders, policymakers, journalists, and job seekers on mobile and desktop in a professional, trust-seeking context.

## 2. Primary user action

**Understand KCIC's role, then explore work or programmes.**

- **Primary CTA:** Explore our work (SITE-IA; replaces current "Explore our impact")
- **Secondary CTA:** Partner with us / contact for funders

## 3. Design direction

| Dimension | Decision |
|-----------|----------|
| Color strategy | **Committed** — green/cyan/orange on meaningful surface area |
| Theme scene | Programme manager or entrepreneur reviews KCIC on a laptop in a bright Nairobi afternoon; warm cream feels open, charcoal feels authoritative, photography carries warmth |
| Anchor references | FSD Africa (impact story cards), Root Capital (enterprise photography), GOGLA (sector clarity) — rhythm only, not copies |
| Winning probe | **Synthesis** — Warm Proof + programme-forward + editorial story scale |

### HOMEPAGE.md overrides (do not ship as-is)

- No `border-l-4` coloured stripes on news cards — use category pills + full border + image hover tint
- No elastic/bounce on MagneticButton — `power3.out` only; honour `prefers-reduced-motion`
- No gradient text, hero-metric template, or decorative glass on white

## 4. Scope

- **Fidelity:** Production-ready (WCAG 2.1 AA, 320–1440px, semantic HTML, labelled forms)
- **Breadth:** Full HOMEPAGE.md — scroll homepage + mega-menu nav + all tab sub-surfaces
- **Interactivity:** GSAP per spec; static/degraded under reduced motion
- **Delivery:** Four craft phases (see handoff below)

## 5. Layout strategy

### Homepage scroll rhythm

```
Hero (#1a1f2e)
→ Climate Challenge (dark)
→ Beliefs + six pillars (#faf6f0 / #f0f9e8)
→ Featured programmes (warm, status chips)
→ Sector explorer (#0a2a33)
→ Featured enterprise story (FSD pattern)
→ Impact Journey (dark gradient)
→ Awards (#1b3a1a)
→ News (#faf6f0)
→ Partner strip (#e8f8fd)
→ Footer (#1a1f2e)
```

### Emphasis hierarchy

Hero mission → challenge urgency → values/pillars → programmes (conversion) → sectors → story → impact proof → recognition → news → partners → subscribe.

### Navigation

- Sticky; transparent-at-top on dark hero; scrolled `#1a1f2e/95`
- Mega-menu per tab (About, Our Work, Programmes, Impact, Newsroom, Get involved/FAQs)
- Mobile drawer with same IA
- Routes: `/about/*`, `/our-work/*`, `/programmes/*`, `/impact/*`, `/newsroom/*`, `/get-involved`, `/contact`

## 6. Key states

| State | Requirement |
|-------|-------------|
| Default | Approved copy and images from company profile |
| Programme Open | Green Apply CTA; external link marked |
| Programme Closed | Register interest or Contact programme team |
| Empty news | Honest empty state + link to newsroom |
| Loading | Optional page loader G.6; carousel image skeletons |
| Reduced motion | No ScrollTrigger choreography; opacity-only |
| Mobile nav | Drawer; touch targets ≥44px |
| Newsletter | Validation, success, error inline |
| Stats | Reporting period label on every figure |

## 7. Interaction model

- Scroll section band rhythm; optional SVG dividers (G.1)
- Nav scroll-linked background tween (G.2); green active underline (ScrollTrigger)
- Hero Ken Burns carousel; char-stagger headline; scroll cue (no bounce if reduced motion)
- Magnetic CTAs desktop only
- Impact counters with 13 Years On / 2030 Targets toggle
- Card hovers: awards lift, news image tint, partners grayscale→color
- Mega-menu: hover/focus open; Escape closes; focus trap in mobile drawer

## 8. Content requirements

Source: [`COMPANY-PROFILE-SOURCE-OF-TRUTH.md`](./COMPANY-PROFILE-SOURCE-OF-TRUTH.md)

- Hero: "Turning climate challenges into enterprise, innovation and resilient communities across Africa."
- Impact: 57,517 jobs, 3,500+ SMEs, USD 63M leveraged, etc. with "Cumulative impact, 2025 company profile"
- Programmes: GreenBiz, AgriBiz, PUSE, SWIFT with status placeholders
- Six value pillars + six values
- Contact: +254 703 034 701, info@kenyacic.org, Strathmore address
- News: minimum 3 cards; categories News / Insight / Event
- No invented figures or partner logos

## 9. Recommended craft references

- `reference/brand.md`, `reference/craft.md`
- Post-build: `layout`, `animate`, `adapt`, `harden`, `audit`
- Quality gate: [`WEBSITE-DELIVERY-CHECKLIST.md`](./WEBSITE-DELIVERY-CHECKLIST.md)

## 10. Open questions (resolve in craft)

1. Hero headline: profile anchor message vs current carousel headline — **default: profile message**
2. Page loader G.6: **defer to phase 4** to protect LCP
3. Awards confetti: **quieten to subtle card entrance** (warm people-first)
4. Content source: **static TS data files** shaped for future CMS (CONTENT-AND-CMS-REQUIREMENTS)
5. Routes: **build real routes in phase 2** alongside mega-menu

---

## Craft handoff (after brief confirmed)

Run: **`/impeccable craft homepage`**

### Phase 1 — Homepage core (HOMEPAGE steps 1–3, 5–10)

- Tokens in `globals.css`; migrate hex → `var(--brand-*)`
- Section rhythm in `components/home/index.tsx`
- Hero stats bar, climate challenge dark fix, footer compact
- Add: pillars, programmes, sector explorer, featured story, partners
- Files: `components/home/*`, `lib/content/*`

### Phase 2 — Nav + routes (step 4)

- `lib/navigation.ts`, `components/layout/site-navbar.tsx`, mega-menu
- App routes per SITE-IA

### Phase 3 — Tab surfaces (steps 11–17)

- About (6), Our Work (4), Programmes (3), Impact (5), Newsroom (5), FAQs

### Phase 4 — Motion + a11y (step 18, G.1–G.6)

- Scroll-linked nav, matchMedia, reduced motion, audit pass
