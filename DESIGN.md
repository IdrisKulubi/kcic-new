---
name: KCIC Public Website
description: Warm, people-first climate entrepreneurship brand with committed green, cyan, and orange surfaces
colors:
  brand-green: "#80c738"
  brand-green-dark: "#4d7822"
  brand-blue: "#00addd"
  brand-blue-dark: "#006885"
  brand-gray: "#8b8d90"
  brand-orange: "#e97451"
  brand-orange-dark: "#d05a35"
  section-dark: "#1a1f2e"
  section-green: "#1b3a1a"
  section-teal: "#0a2a33"
  page-warm: "#faf8f5"
  section-warm: "#faf6f0"
  section-green-tint: "#f0f9e8"
  section-cyan-tint: "#e8f8fd"
  text-primary: "#1c1c1d"
  text-body: "#535556"
  text-on-green: "#10220a"
  white: "#ffffff"
typography:
  display:
    fontFamily: "Geist, system-ui, sans-serif"
    fontSize: "clamp(3rem, 8vw, 6rem)"
    fontWeight: 600
    lineHeight: 0.98
    letterSpacing: "normal"
  headline:
    fontFamily: "Geist, system-ui, sans-serif"
    fontSize: "clamp(2.25rem, 5vw, 3.75rem)"
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: "normal"
  title:
    fontFamily: "Geist, system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 600
    lineHeight: 1.35
    letterSpacing: "normal"
  body:
    fontFamily: "Geist, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.75
    letterSpacing: "normal"
  label:
    fontFamily: "Geist, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: "0.24em"
rounded:
  sm: "6px"
  md: "8px"
  lg: "10px"
  full: "9999px"
spacing:
  xs: "8px"
  sm: "16px"
  md: "24px"
  lg: "32px"
  xl: "48px"
  section-y: "96px"
components:
  button-primary:
    backgroundColor: "{colors.brand-green}"
    textColor: "{colors.text-on-green}"
    rounded: "{rounded.lg}"
    padding: "12px 20px"
    typography: "{typography.title}"
  button-primary-hover:
    backgroundColor: "{colors.brand-green}"
    textColor: "{colors.text-on-green}"
    rounded: "{rounded.lg}"
    padding: "12px 20px"
  button-dark:
    backgroundColor: "{colors.section-dark}"
    textColor: "{colors.white}"
    rounded: "{rounded.lg}"
    padding: "12px 20px"
  button-ghost-light:
    backgroundColor: "rgba(255,255,255,0.1)"
    textColor: "{colors.white}"
    rounded: "{rounded.lg}"
    padding: "12px 20px"
  nav-scrolled:
    backgroundColor: "rgba(26,31,46,0.95)"
    textColor: "{colors.white}"
    rounded: "{rounded.lg}"
    padding: "12px 16px"
  card-light:
    backgroundColor: "{colors.white}"
    textColor: "{colors.text-primary}"
    rounded: "{rounded.lg}"
    padding: "24px"
  card-dark-glass:
    backgroundColor: "rgba(255,255,255,0.09)"
    textColor: "{colors.white}"
    rounded: "{rounded.lg}"
    padding: "24px"
---

# Design System: KCIC Public Website

## 1. Overview

**Creative North Star: "The Warm Proof"**

KCIC's visual system proves climate entrepreneurship through people, enterprises, and evidence, not decorative climate metaphors. The interface feels like a confident African institution that has opened its doors: warm cream and tinted section bands carry human photography and stories; committed green, cyan, and orange surfaces mark action and impact; dark charcoal bands anchor hero, impact, and footer moments.

This is a **committed** color strategy: brand hues carry 30–60% of surface area on key sections. It is **light-first** with deliberate dark bands, not dark mode by default. Depth comes from section colour rhythm and subtle texture overlays, not nested card stacks or glassmorphism as decoration.

The system explicitly rejects generic NGO templates, SaaS startup clichés, dense government portal IA, and the current too-white flat homepage where brand colours appear only as faint tints.

**Key Characteristics:**

- Alternating warm cream (`#faf6f0`), tinted greens/cyans, and charcoal (`#1a1f2e`) section bands
- Geist Sans throughout; hierarchy via scale and weight, not decorative type tricks
- GSAP scroll-linked nav and staggered entrances; ease-out curves; `prefers-reduced-motion` respected
- Body copy always on accessible neutrals (`#535556`, `#1c1c1d`); brand green/cyan reserved for large type, accents, and buttons
- CTAs use solid brand green on dark text (`#10220a`), never gradient text

## 2. Colors

The palette is anchored on KCIC's official green, cyan, and orange, with warm neutrals and charcoal section depths.

### Primary

- **Growth Green** (`#80c738` / `--brand-green`): Primary CTAs, stat highlights, active nav indicators, icon accents on dark sections. Never normal body text on white.
- **Growth Green Deep** (`#4d7822` / `--brand-green-dark`): Accessible green for text links and emphasis on light backgrounds.

### Secondary

- **Innovation Cyan** (`#00addd` / `--brand-blue`): Links, info accents, secondary highlights, footer contact icons. Never normal body text on white.
- **Innovation Cyan Deep** (`#006885` / `--brand-blue-dark`): Section labels, link text on warm backgrounds, accessible cyan emphasis.

### Tertiary

- **Community Orange** (`#e97451` / `--brand-orange`): Events, warmth accents, footer gradient stripe, tertiary category chips. Use sparingly for energy, not alarm.
- **Community Orange Deep** (`#d05a35` / `--brand-orange-dark`): Hover states and stronger orange emphasis.

### Neutral

- **Warm Page** (`#faf8f5` / `--background`): Global page canvas with subtle green/cyan radial washes.
- **Warm Section** (`#faf6f0` / `--section-bg-warm`): Light content sections (beliefs, newsroom).
- **Green Tint** (`#f0f9e8` / `--section-bg-green-tint`): Alternate light band for section rhythm.
- **Cyan Tint** (`#e8f8fd` / `--section-bg-cyan-tint`): Alternate light band for section rhythm.
- **Charcoal Depth** (`#1a1f2e` / `--section-bg-dark`): Hero, navbar scrolled state, footer, dark impact sections.
- **Forest Band** (`#1b3a1a` / `--section-bg-green`): Green-tinted dark sections (awards, programme highlights).
- **Teal Depth** (`#0a2a33` / `--section-bg-teal`): Teal-tinted dark accents and media placeholders.
- **Body Gray** (`#535556`): Body copy on light backgrounds. WCAG AA safe.
- **Ink** (`#1c1c1d`): Headings and high-contrast text on light backgrounds.
- **Brand Gray** (`#8b8d90`): Borders, subtle UI, captions only. Not body text.

### Named Rules

**The Contrast Rule.** Brand green and cyan fail WCAG AA for normal-sized text on white. Use `#535556` or `#1c1c1d` for body copy; use `#4d7822` or `#006885` for coloured text on light surfaces.

**The Section Rhythm Rule.** No more than two consecutive sections may share the same background family. Alternate warm cream, tinted light, and charcoal/green dark bands.

**The No Faint Tint Rule.** Brand colours on light sections must be visible (borders, labels, solid chips, section backgrounds). Faint 5–15% opacity washes alone are prohibited.

## 3. Typography

**Display Font:** Geist (with system-ui, sans-serif fallback)
**Body Font:** Geist (with system-ui, sans-serif fallback)
**Label/Mono Font:** Geist Mono available via `--font-mono` for code or data only

**Character:** Humanist-geometric sans that reads modern and institutional without feeling like a SaaS dashboard. Warm through photography and spacing, not through playful type.

### Hierarchy

- **Display** (600, clamp 3rem–6rem, line-height 0.98): Hero headlines only. White on dark hero; `#1c1c1d` on light sections.
- **Headline** (600, clamp 2.25rem–3.75rem, line-height 1.1): Section titles (beliefs, impact, newsroom).
- **Title** (600, 1.5rem, line-height 1.35): Card titles, footer form headings, subsection headers.
- **Body** (400, 1.125rem, line-height 1.75): Paragraphs and descriptions. Max 65–75ch. Colour `#535556` on light; `white/76` on dark.
- **Label** (600, 0.875rem, letter-spacing 0.24em, uppercase): Section eyebrows ("Our impact", "News & insights"). Use `#006885` on light; `#80c738` on dark.

### Named Rules

**The Scale Rule.** Maintain at least 1.25 ratio between hierarchy steps. Do not flatten display and headline to the same visual weight.

**The Sentence Case Rule.** Headings use sentence case except proper nouns (KCIC, programme names, country names).

## 4. Elevation

This system is predominantly **flat with tonal layering**. Depth is conveyed by section background shifts (warm cream → white card → charcoal band), not stacked shadows. Cards on light sections use a single soft ambient shadow (`0 18px 55px rgba(26,31,46,0.08)`). Cards on dark sections use border plus `bg-white/9` glass tint, never invisible glass on white.

### Shadow Vocabulary

- **Ambient card** (`0 18px 55px rgba(26,31,46,0.08)`): Light-section content cards at rest.
- **Elevated card hover** (`0 26px 90px rgba(128,199,56,0.16)`): Dark-section award cards on hover; includes `-translate-y-1`.
- **CTA glow** (`0 14px 35px rgba(128,199,56,0.28)`): Primary green buttons.
- **Nav depth** (`shadow-2xl shadow-black/15`): Scrolled sticky navbar.

### Named Rules

**The Flat Band Rule.** Section backgrounds do the heavy lifting. Do not add card wrappers when a full-width band with internal grid suffices.

**The Visible Glass Rule.** Glass treatments (`bg-white/9`, `backdrop-blur-xl`) are permitted only on dark or photographic backgrounds where contrast is guaranteed.

## 5. Components

### Buttons

- **Shape:** Gently rounded corners (10px / `rounded-lg`).
- **Primary:** Brand green background, dark green text (`#10220a`), semibold 14px, h-12, px-5, green glow shadow. Used for "Explore our impact", "Partner with us", form submit.
- **Dark:** Charcoal background (`#1a1f2e`), white text. Secondary emphasis on light sections.
- **Ghost light:** `border-white/25`, `bg-white/10`, white text, backdrop blur. Secondary CTA on hero.
- **Hover / Focus:** Shadow intensifies on primary; `focus-visible:ring-4 focus:ring-[#80c738]/20` on inputs. MagneticButton uses GSAP `power3.out` for cursor follow; respect reduced motion.

### Chips

- **Style:** Rounded-full pills with solid category colours (green `#80c738`, orange `#e97451`, cyan `#00addd`) and appropriate contrast text.
- **State:** Static labels on news cards; not interactive filters on homepage v1.

### Cards / Containers

- **Corner Style:** 10px (`rounded-lg`).
- **Light cards:** White background, `#dfe0e1` border, ambient shadow. No coloured left stripe borders.
- **Dark glass cards:** `border-white/12–14`, `bg-white/9`, backdrop blur. Used in impact stats and awards.
- **Internal Padding:** 24px (`p-6`) standard; 28px (`p-7`) for stat cards.

### Inputs / Fields

- **Style:** h-12, `rounded-lg`, white background on dark footer forms, `#1c1c1d` text, `border-white/14`.
- **Focus:** `focus:border-[#80c738]`, `focus:ring-4 focus:ring-[#80c738]/20`.
- **Error / Disabled:** Use shadcn destructive tokens for form errors in app surfaces.

### Navigation

- **Default (top):** Fixed, `bg-[#1a1f2e]/20`, white text, backdrop blur.
- **Scrolled:** `bg-[#1a1f2e]/95`, border `white/10`, shadow. GSAP scroll-linked tween planned per HOMEPAGE.md.
- **Nav pill cluster:** `rounded-full border-white/12 bg-white/8`, items `rounded-full px-4 py-2`.
- **Mobile:** Hamburger in `rounded-lg border-white/18 bg-white/10`; full menu TBD.
- **Active indicator:** Green underline via ScrollTrigger (planned).

### Hero

- **Full viewport dark band** with crossfading sector photography, charcoal-to-cyan gradient overlay, texture dots.
- **Subtitle pill:** `rounded-full border-white/18 bg-white/10`, Leaf icon in brand green.
- **Scroll cue:** ChevronDown at section bottom.

### Footer

- **Charcoal band** with 1px gradient stripe (green → cyan → orange).
- **Newsletter card:** Dark glass container with green submit button.

## 6. Do's and Don'ts

### Do:

- **Do** alternate section backgrounds using `--section-bg-warm`, `--section-bg-green-tint`, `--section-bg-cyan-tint`, `--section-bg-dark`, and `--section-bg-green`.
- **Do** use `#535556` or `#1c1c1d` for all body text on light backgrounds.
- **Do** pair every impact statistic with reporting period and source context.
- **Do** use real enterprise and community photography with recorded consent.
- **Do** reference CSS custom properties (`var(--brand-green)`) in new code; migrate hardcoded hex in existing components over time.
- **Do** respect `prefers-reduced-motion` for GSAP ScrollTrigger and entrance animations.

### Don't:

- **Don't** use generic NGO aesthetic: stock leaf-and-globe imagery, vague mission copy, beneficiary-as-prop photography.
- **Don't** use SaaS startup clichés: hero-metric blocks, gradient text, identical icon-plus-heading card grids, glassmorphism as default decoration.
- **Don't** build dense government portal IA: link walls with no visual rhythm.
- **Don't** ship all-white sections where brand colours appear only as faint 5–15% opacity tints.
- **Don't** use `border-left` greater than 1px as a coloured accent stripe on cards or list items.
- **Don't** use brand green (`#80c738`) or cyan (`#00addd`) for normal-sized body text on white.
- **Don't** show Apply CTAs when programme applications are closed.
- **Don't** invent statistics, partner logos, or country coverage not confirmed in the company profile.
