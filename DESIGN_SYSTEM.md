# DESIGN SYSTEM — Qamar Holiday Homes

**Version:** 1.0 · December 2026
**Benchmark:** Frank Porter (primary), BNBme Homes + Blueground (secondary)
**Implementation:** Tailwind CSS 4 tokens in `src/app/globals.css`; fonts loaded in `src/app/layout.tsx`.

This document is the single source of truth for visual decisions. If a page needs a new pattern, add it here first.

---

## 1. Design principles

1. **Editorial, not templated.** One display serif, one functional sans. Photography carries the emotion; type carries the hierarchy.
2. **Quiet luxury.** Ivory space, navy structure, gold used as an accent — never as a background wash.
3. **Address first.** Every card, page and section should make the Dubai location legible before anything else.
4. **Restraint over decoration.** Hairlines, generous margins and one accent do more than gradients, badges and shadows.
5. **Honest content.** Never invent prices, facts, amenities or reviews. Omit or say “on request”.
6. **Motion answers action.** Page-load and hover motion stay subtle; reduced-motion users get the final state immediately.

---

## 2. Colour

| Token | Hex | Use |
| --- | --- | --- |
| `--ivory` | `#faf8f5` | Page background, light surfaces |
| `--paper` | `#f5f2ed` | Alternating sections, inset panels |
| `--navy` | `#0f1722` | Primary text, dark buttons, footer |
| `--navy-deep` | `#090e14` | Hero overlays, footer base |
| `--ink` | `#1a1f26` | Rare deep text |
| `--gold` | `#c9a86c` | Accent text on dark, focus ring, small highlights |
| `--gold-deep` | `#9d7d4a` | Accessible accent on light (WCAG AA for small text) |
| `--gold-muted` | `#d4b87a` | Decorative accent only |
| `--sand` | `#e8e1d7` | Image placeholders, muted surfaces |
| `--hairline` | `rgba(15,23,34,0.08)` | Default 1px borders |
| `--border-subtle` | `rgba(15,23,34,0.05)` | Soft dividers |

**Rules**
- Never put `--gold` small text on ivory; use `--gold-deep` for contrast.
- No gradients except photographic overlays and the single hairline divider.
- No more than three visible colours in one section.
- Dark sections use ivory text at `70–90%` opacity, not pure white everywhere.

---

## 3. Typography

| Role | Family | Weight | Tracking | Line height |
| --- | --- | --- | --- | --- |
| Display / H1 | Instrument Serif | 400 | `-0.025em` | `1.0–1.04` |
| Section / H2 | Instrument Serif | 400 | `-0.025em` | `1.05–1.1` |
| Card / H3 | Instrument Serif | 400 | `-0.01em` | `1.15–1.25` |
| Body | Manrope | 400–500 | `0` | `1.6–1.7` |
| UI label | Manrope | 600 | `0.14–0.18em` uppercase | `1.4` |
| Overline / eyebrow | Manrope | 600 | `0.18em` uppercase | `1.4` |

**Type scale (fluid, `clamp`)**

| Token | Size | Use |
| --- | --- | --- |
| `--text-display` | `clamp(2.5rem, 6vw, 4.5rem)` | Hero, page titles |
| `--text-h2` | `clamp(2rem, 4vw, 3.25rem)` | Section headings |
| `--text-h3` | `clamp(1.5rem, 2.2vw, 2rem)` | Card titles, sub-sections |
| `--text-h4` | `1.25rem` | Small headings |
| `--text-body` | `1rem` | Body copy |
| `--text-sm` | `0.875rem` | Card descriptions, UI copy |
| `--text-xs` | `0.75rem` | Metadata |
| `--text-label` | `0.625rem` | Eyebrows, buttons |

**Rules**
- Display headings use `text-wrap: balance`; body uses `text-wrap: pretty`.
- Body line length maximum: `68ch` (serif can stretch to `76ch`).
- Never use uppercase for sentences; only for short labels and buttons.
- Eyebrows are optional. If a section already has a clear heading, do not add one.

---

## 4. Spacing and layout

| Token | Value | Use |
| --- | --- | --- |
| `--space-1` | 4px | Icon gaps |
| `--space-2` | 8px | Tight inline spacing |
| `--space-3` | 12px | Label gap |
| `--space-4` | 16px | Base gap |
| `--space-6` | 24px | Card padding (mobile) |
| `--space-8` | 32px | Card padding (desktop), grid gap |
| `--space-12` | 48px | Section inner gap |
| `--space-16` | 64px | Section spacing (mobile) |
| `--space-20` | 80px | Section spacing |
| `--space-28` | 112px | Large section spacing (desktop) |

**Containers**
- Editorial: `max-width: 90rem` (1440px), padding `clamp(1rem, 3vw, 3rem)`.
- Narrow: `max-width: 56rem` (896px).
- Wide: `max-width: 104rem` (1664px).

**Grid**
- Mobile: 1 column, 24px gap.
- Tablet (`md`, 768px): 2 columns, 24px gap.
- Desktop (`lg`, 1024px): 3 columns, 24–32px gap.
- Never let a card grid exceed 3 columns at 1440px.

**Section rhythm**
- Light section: `py-20 md:py-28`.
- Dark CTA: `py-20 md:py-28`.
- Page intro: `pt-32 md:pt-40`, `pb-14 md:pb-20`.
- Use one hairline between consecutive sections; do not stack borders.

---

## 5. Radii, borders and shadows

| Token | Value | Use |
| --- | --- | --- |
| `--radius` | `0.25rem` | Buttons, inputs, badges — near-square |
| Cards | `0` | Editorial cards stay square |
| Pills | `9999px` | Avatars, icon buttons only |

- Borders: `1px solid var(--hairline)`. On dark: `rgba(250,248,245,0.15)`.
- Shadows: avoid on cards. Use one soft shadow only for floating search panels and modals:
  `0 30px 80px -45px rgba(15,23,34,0.4)`.
- No glow, no coloured shadows, no layered drop shadows.

---

## 6. Components

### Buttons

| Variant | Background | Text | Border | Height | Padding |
| --- | --- | --- | --- | --- | --- |
| Primary | navy | ivory | none | 44–48px | `0 24px` |
| Primary on dark | ivory or gold | navy-deep | none | 44–48px | `0 24px` |
| Secondary | transparent | navy | `1px navy/20` | 44–48px | `0 24px` |
| Ghost / text link | none | navy | bottom border | auto | 0 |

- Type: `0.62–0.66rem`, 600, uppercase, `0.16–0.18em`.
- Hover: background shifts to `--gold-deep`, text to `--navy-deep`; 300–500ms.
- Never animate layout properties. Never scale the whole button.
- Minimum touch target: 44×44px.

### Inputs

- Height 44px; transparent background; bottom border only on editorial forms.
- Label above the field, visible, `0.58rem` uppercase.
- Focus: border `--gold-deep`, no glow; keep the browser focus ring for keyboard users.
- Error: text `#9c3d2e` on light, `#e6a596` on dark; message directly below the field.

### Property card

- Image ratio: `4/5` portrait at every breakpoint.
- Area badge: top-left, white 95% background, navy text.
- Price: bottom-right on the image, ivory text with a dark gradient scrim.
- Body: area eyebrow, title (2 lines max), short description (2 lines max), footer with type/facts + “View residence”.
- Hover: image scale `1.04`, scrim deepen; 600ms; no layout shift.
- One area label only.

### Area card

- Image ratio: `4/5`; gradient scrim from bottom.
- Overlay content: kind/count label, area name, short description, arrow.
- Hover: image scale `1.06`, content lifts 4px.

### Search panel

- White surface, `1px hairline`, one soft shadow.
- Fields separated by hairlines; label above value.
- Desktop: inline row with a dark submit block.
- Mobile: stacked fields; submit full width; no horizontal scroll.
- Always include a visible “Clear” when any filter is active.

### Gallery

- Mosaic: one large image + three supporting images on desktop; one image + three thumbnails on mobile.
- All images use `next/image` with blur placeholders and explicit `sizes`.
- Lightbox: full-screen navy backdrop, image centred, counter, prev/next, close, thumbnail strip, keyboard arrows/Escape, focus trap.

### Empty states

- Paper background, hairline border, centred content.
- Heading explains the situation; one primary action and one clear-filters action.
- Never leave a blank grid.

---

## 7. Imagery

- All property photography is WebP, served through `next/image`.
- Ratios: cards `4/5`; gallery hero `4/3`; gallery tiles `4/3`; area hero `16/9` on mobile, full-bleed on desktop.
- Always provide meaningful alt text from the manifest.
- Use `priority` only for the first above-the-fold image per page.
- Use `quality={85}` for hero/detail, default for cards.
- Avoid text over busy images unless a scrim of at least `55%` navy is applied.

---

## 8. Motion

- Durations: 200ms for state, 500–700ms for image hover, 900–1200ms for reveals.
- Easing: `cubic-bezier(0.22, 0.61, 0.36, 1)`.
- Reveal: opacity + 24–40px translate; once only; never re-hide on scroll up.
- Hover: image scale, colour shift, arrow translate. No bounce.
- Respect `prefers-reduced-motion`: disable Lenis, GSAP reveals and CSS transitions.
- Never leave content at `opacity: 0` when JavaScript is disabled or reduced motion is on.

---

## 9. Responsive rules

| Breakpoint | Width | Behaviour |
| --- | --- | --- |
| Base | 320–639 | Single column; header 80px; search stacked; footer stacked |
| `sm` | 640 | Two-column form fields; inline buttons |
| `md` | 768 | Two-column cards; utility strip appears; page intro splits |
| `lg` | 1024 | Three-column cards; desktop nav; sticky enquiry card |
| `xl` | 1280 | Wider gutters; no more columns |
| `2xl` | 1536 | Max container 1440px |

**Checks**
- No horizontal scroll at 320, 375, 390, 768, 1024, 1440.
- Tap targets ≥ 44px.
- Sticky elements offset by the 120px desktop header / 80px mobile header.
- Long area/property names truncate or wrap without overlapping arrows.

---

## 10. Accessibility

- Colour contrast: body text ≥ 4.5:1; large display ≥ 3:1.
- Visible `:focus-visible` ring: `2px solid var(--gold-deep)`, offset 3px.
- All images have alt text; decorative images use `alt=""`.
- All form fields have visible labels; errors use `role="alert"` and `aria-describedby`.
- Mobile menu traps focus, closes on Escape and restores focus.
- Lightbox traps focus, supports arrow keys and Escape.
- Skip link is the first focusable element.
- Reduced motion is respected in CSS and JS.

---

## 11. Content rules

- Sentence case for headings and body; uppercase only for short labels.
- Avoid “luxury”, “stunning”, “unparalleled” unless the client uses them.
- Prices: `AED 1,200 / night`; unknown: `Price on request`.
- Facts: `2 bedrooms · 2 bathrooms · Up to 4 guests`; omit unknown facts.
- CTAs say what happens: “View residence”, “Send enquiry”, “Explore area”.
- No fake urgency, countdowns or review counts.
- Dates: `12 December 2026`.

---

## 12. File map

| Concern | File |
| --- | --- |
| Tokens, base styles, utilities, buttons | `src/app/globals.css` |
| Fonts, global metadata | `src/app/layout.tsx` |
| Header / footer | `src/components/site/header.tsx`, `footer.tsx` |
| Cards | `src/components/site/property-card.tsx`, `area-card.tsx` |
| Search | `src/components/site/property-filters.tsx`, `src/components/home/find-stay.tsx` |
| Gallery | `src/components/site/property-gallery.tsx` |
| Page intro / breadcrumbs | `src/components/site/page-intro.tsx` |
| Section heading | `src/components/site/section-heading.tsx` |
| Reveal motion | `src/components/site/reveal.tsx` |
| Tokens reference | `design-system/qamar/tokens.json`, `tokens.css` (legacy) |
