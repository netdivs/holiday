# PROJECT AUDIT — Qamar Holiday Homes (Dubai Property Portal)

**Audit date:** 9 December 2026
**Project:** `qamar-holiday-homes` v0.1.0
**Location audited:** `/Users/muddasarali/Documents/Dubai Home`
**Framework:** Next.js 16.5.1 (App Router, Turbopack, Cache Components), React 19.3.1, TypeScript 5, Tailwind CSS 4.3.3, shadcn/ui primitives
**Reference benchmark:** Frank Porter (primary), BNBme Homes and Blueground (secondary)
**Build status:** `npm run build` passes (46 routes generated); `npm run lint` fails with 2 errors and 19 warnings.

> **Critical framing note.** The brief assumes an existing database-backed property portal with an admin CRUD dashboard, sub-areas, image uploads, duplicate workflows and a large set of existing property records. The audited codebase is **not that application yet**. It is a complete, high-quality public website backed by local seed data plus a JSON file CMS, with a small admin panel that edits that JSON. There is no relational database, no Supabase schema, no upload pipeline and no create/delete/duplicate property workflow. The findings below separate what genuinely exists from what the brief expects but is absent. Nothing was modified during this audit.

---

## 1. Executive summary

The existing site is already a strong, premium, responsive public website. It is visibly closer to Frank Porter than to a generic template: editorial serif headings, ivory/navy/gold palette, full-bleed property photography, generous spacing, restrained motion, a real filterable residence index, dynamic area pages, property detail pages, enquiry capture, sitemap/robots and metadata.

The gap is not visual polish. The gap is **operational depth and data completeness**:

1. **No database.** Content is 12 TypeScript seed records + `.data/cms.json` overrides. Supabase is only used for optional enquiry inserts.
2. **No verified property facts.** Every residence has `bedrooms`, `bathrooms`, `maxGuests`, `sizeSqft` and all prices set to `null`. The public filters for those dimensions are deliberately hidden, and every card says “Price on request”.
3. **Only 7 area/collection records.** The brief's example areas (Palm Jumeirah, JBR, JVC, Dubai Hills, Bluewaters, DIFC, Al Barsha) do not exist in the data and cannot be invented.
4. **Admin is an editor, not a CMS.** It can edit overrides for title, facts, prices, descriptions, amenities, area copy, hero copy, FAQs and testimonials. It cannot create/delete/duplicate properties, change area assignment, manage gallery order, upload images or edit SEO fields.
5. **No version control.** The project is not a Git repository, so there is no rollback safety net before a multi-phase redesign.

Recommendation: **keep the existing architecture and visual language**, complete the public-experience refinements, harden the admin/content layer incrementally, and make filters, facts, galleries and SEO fully data-driven as verified content arrives. Do **not** replace the site with a new stack or a new database.

---

## 2. Current architecture

### 2.1 Application structure

```
src/
  app/
    (site)/                  public routes (shared header/footer layout)
    admin/                   password-gated content editor
    layout.tsx               fonts, metadata, providers, toaster
    globals.css              Tailwind 4 theme + design tokens + utilities
    sitemap.ts, robots.ts    SEO endpoints
  components/
    home/                    hero, find-stay search, homepage sections
    site/                    header, footer, cards, filters, forms, reveal
    admin/                   FAQ and testimonial JSON editors
    ui/                      shadcn/radix primitives
    providers/               Lenis smooth-scroll provider
  lib/
    content/seed.ts          source of truth: 12 properties, 7 areas, types, amenities, FAQ
    content/queries.ts       merge + filter + paginate + related queries
    content/types.ts         domain model
    content/generated-properties.json  image manifest (121 images)
    cms/overrides.ts         JSON file CMS (.data/cms.json)
    cms/auth.ts              cookie-based admin session
    actions/admin.ts         server actions for saving overrides
    actions/inquiry.ts       Supabase insert OR .data/inquiries.jsonl fallback
    site.ts                  brand, contact, nav, SEO base
    format.ts, validation.ts, utils.ts
```

### 2.2 Rendering model

- App Router server components by default.
- `cacheComponents: true` and `partialPrefetching: true` in `next.config.ts`.
- Public content pages are prerendered/partial-prerendered; admin routes are dynamic.
- `revalidatePath("/", "layout")` after admin saves.
- `next/image` with local WebP derivatives and blur placeholders.
- Fonts: Instrument Serif (display) + Manrope (body), via `next/font/google`.
- Motion: Motion (React), GSAP ScrollTrigger, Lenis smooth scrolling.
- Forms: React Hook Form + Zod; enquiries via server action.

### 2.3 Data flow

```
generated-properties.json ─┐
                           ├─► seed.ts ─► queries.ts ─► server components
.data/cms.json overrides ──┘                     │
                                                 └─► admin pages (read/write)
inquiry form ─► zod ─► Supabase `inquiries` (if env) OR .data/inquiries.jsonl
```

There is **no SQL, ORM, migration folder or database client** for properties/areas.

---

## 3. Feature status

### 3.1 Completed and working

| Feature | Detail |
| --- | --- |
| Premium visual system | Ivory `#faf8f5`, navy `#0f1722`, gold `#c9a86c`; Instrument Serif + Manrope; hairline borders; minimal radius |
| Responsive header | Sticky header, utility strip, desktop dropdown for areas, focus-trapped mobile menu, `inert` background, ESC/Tab handling |
| Homepage | Hero, overlapping search panel, intro stats, featured residences, areas grid, “Why Qamar”, services, process, FAQ, conditional testimonials, enquiry CTA, footer |
| Hero | Full-bleed image from a real property, overlay treatment, priority loading, blur placeholder, headline/body/CTAs |
| Homepage search | Area + conditional guests/bedrooms, posts to `/properties` |
| Residence index | Server-side filtering by area, type, guests, bedrooms, bathrooms, price range, amenities; sorting (featured/newest/price); pagination (9/page); empty state |
| Dynamic property cards | Real cover image, area label, title, short description, facts when present, price or “Price on request” |
| Area discovery | Dynamic area cards with counts, images and descriptions |
| Dynamic area pages | `/areas/[slug]`, area SEO metadata, canonical, OG image, description markdown, area residences, related areas, CTA |
| Property type pages | `/property-type/[slug]` dynamic (currently one type: Apartments) |
| Property detail | Breadcrumbs, 1+3 image mosaic, full gallery, title, area/collection links, type/building/facts/price, markdown description, detail table, area block, sticky enquiry card, email/WhatsApp conditional, similar properties, enquiry form |
| Enquiry flow | Zod validation, server action, Supabase when configured, JSONL fallback, reference ID, success state |
| Admin auth | HttpOnly cookie session, password from `ADMIN_PASSWORD`, default `qamar-admin`, 12-hour expiry |
| Admin dashboard | Counts, fact-sheet completeness warnings, shortcuts, property status table |
| Admin property editing | Title, building, date, featured, beds, baths, guests, size, currency, nightly/weekly/monthly rates, descriptions, amenities |
| Admin area editing | Short/full description, featured toggle |
| Admin content editing | Hero eyebrow/title/body/image property, FAQs (JSON editor), testimonials (JSON editor) |
| SEO | `metadataBase`, title template, global description, OG/Twitter, canonical per route, dynamic property/area metadata, sitemap, robots, admin noindex |
| Accessibility basics | Skip link, semantic landmarks, labelled form fields, focus-visible outline, reduced-motion CSS, screen-reader labels |
| Performance basics | WebP images, `next/image` sizing, blur placeholders, priority only above the fold, font `display: swap` |
| Design tokens | Tailwind 4 `@theme inline`, spacing scale, typography, buttons, inputs, cards, reveal utilities |
| Content safety | Unknown facts are omitted rather than invented; WhatsApp link hidden until configured; legal pages noindex/working drafts |

### 3.2 Partially completed

| Feature | What exists | What is missing |
| --- | --- | --- |
| Property search | Full query engine supports area, type, beds, baths, guests, min/max price, amenities, sort, pagination | UI hides all fact filters when **all** records are null; no active-filter chips; no filter counts per option; no date availability search; homepage search omits type and price |
| Admin property management | Edit override fields | No create, delete, duplicate, publish/unpublish, area reassignment, type assignment, SEO fields, gallery management, cover selection |
| Area management | Edit copy + featured flag | No create/rename/delete, no parent/child (sub-area) model, no area SEO editing, no coordinates/map, no dedicated area image management |
| Image management | Generator script produces WebP + manifest from `PROPERTIES/` | No upload UI, no ordering, no cover selection, no alt-text editing, no per-image captions |
| SEO management | Global + derived property/area metadata | SEO title/description are generated in seed and not editable; no structured data (JSON-LD); no per-page OG override; sitemap omits `/services`; no `Organization` schema; no manifest |
| Testimonials | JSON editor + conditional homepage section | No initial content, so the section never renders |
| Property details | Full page | No lightbox, no thumbnail strip, no share control, no amenities section when none exist, no map, no floor plans, no availability/calendar |
| Similar properties | Area/type fallback | No weighting, no fallback when collection empty |
| Contact | Email, phone, address, form | `whatsappNumber` is empty, so all WhatsApp CTAs are hidden; phone/email are unverified placeholders per README |
| Legal pages | Privacy/terms drafts | `noindex`, draft copy, require client review |
| Performance | Good baseline | No bundle analysis, no `sizes` audit across all images, GSAP + Lenis + Motion all shipped; no Lighthouse/CWV evidence |
| Testing | Manual QA screenshots + ad-hoc CDP scripts in `.data/qa` | No automated tests, no Playwright/Vitest, no CI |

### 3.3 Not implemented

- Relational database for properties/areas (no Supabase tables or migrations).
- Sub-areas / parent-child locations.
- Property create/delete/duplicate workflow.
- Image upload and media library.
- Admin-editable SEO fields.
- Structured data (JSON-LD).
- Area map / coordinates / nearby places.
- Availability calendar, booking engine or payments (intentionally out of scope in README).
- Saved favourites, accounts, guest login.
- Multi-language / RTL.
- Automated accessibility, unit, integration or E2E tests.
- Git repository / deployment configuration (`.vercel` absent; no CI).
- XML sitemap coverage for `/services`, `/privacy`, `/terms` (the latter are noindex by design).
- 404 analytics / error monitoring.
- Open Graph image generation.
- Image CDN or responsive AVIF derivatives.

---

## 4. Existing routes

| Route | Type | Purpose |
| --- | --- | --- |
| `/` | Static | Homepage |
| `/properties` | Partial prerender | Searchable index + filters + sort + pagination |
| `/property/[slug]` | Static per property | 12 residence detail pages |
| `/areas` | Static | Area index |
| `/areas/[slug]` | Static per area | 7 area/collection pages |
| `/property-type/[slug]` | Static per type | 1 type page (Apartments) |
| `/about` | Static | Brand approach |
| `/services` | Static | Service pillars and process |
| `/contact` | Static | Contact details + enquiry form |
| `/faq` | Static | FAQ accordion |
| `/privacy`, `/terms` | Static, noindex | Legal working drafts |
| `/sitemap.xml` | Static | XML sitemap |
| `/robots.txt` | Static | Robots + sitemap reference |
| `/admin/login` | Dynamic | Password sign-in |
| `/admin` | Dynamic | Dashboard |
| `/admin/properties` | Dynamic | Residence list |
| `/admin/properties/[slug]` | Dynamic | Edit residence overrides |
| `/admin/areas` | Dynamic | Area list |
| `/admin/areas/[slug]` | Dynamic | Edit area copy |
| `/admin/content` | Dynamic | Hero editing |
| `/admin/faqs` | Dynamic | FAQ JSON editor |
| `/admin/testimonials` | Dynamic | Testimonial JSON editor |

There are **no API route handlers**. All mutations are Next.js server actions.

---

## 5. Database and relationships

### 5.1 What actually exists

There is no database schema. The effective model is:

```
Area (7, hardcoded in seed)
  id, name, slug, kind ("community" | "collection"),
  shortDescription, description, cover (ImageAsset),
  propertyCount (derived), featured, seoTitle, seoDescription

Property (12, hardcoded in seed)
  id, slug, title, areaSlug (FK by slug), areaName (denormalised),
  collectionSlugs (many-to-many by slug), buildingName,
  propertyTypeName, propertyTypeSlug (always "apartments"),
  bedrooms, bathrooms, maxGuests, sizeSqft (all null),
  nightlyPrice, weeklyPrice, monthlyPrice (all null), currency,
  shortDescription, description, amenitySlugs (all empty),
  images[], cover, featured, publishedAt, seoTitle, seoDescription

PropertyType (1: Apartments)
Amenity (14 definitions, none assigned)
FAQ (6 seed entries, overridable)
Testimonial (0)
Inquiry (append-only JSONL locally; optional Supabase `inquiries` table)
```

Relationships are resolved in memory by slug. `collectionSlugs` allows a property to appear in both its primary community and the Burj Khalifa Properties collection. Area counts intentionally overlap.

### 5.2 Planned but absent

The README describes a future Supabase layer. Only the enquiry insert client exists. No `properties`, `areas`, `property_images`, `amenities`, `property_amenities`, `property_types`, `seo`, `users` or `admin` tables exist.

### 5.3 Data integrity observations

- `areaName` and `propertyTypeName` are denormalised and stale if an area/type is renamed.
- Adding a new property requires editing `seed.ts`, `propertyMeta`, `propertyCovers` and running the image script. It is not an admin operation.
- Property slug is the primary key in the CMS override map. Renaming a slug would orphan overrides.
- `savePropertyAction` writes `undefined` for blank text fields; `JSON.stringify` drops them, so clearing an override back to the seed value works, but clearing a field to an empty string is not possible.
- CMS writes are direct `writeFileSync` calls with no locking or atomic rename. Concurrent admin saves can lose data.
- `.data/cms.json` is git-ignored and not backed up.
- No audit trail for admin changes.

---

## 6. Admin assessment

**What works:** password gate, cookie session, server-action guards, revalidation, property fact editing, area copy editing, hero copy/image selection, FAQ/testimonial JSON editing.

**What is missing versus the brief:** property CRUD (create/duplicate/delete), area CRUD, sub-areas, image upload/reorder/cover, SEO field editing, bulk publish, enquiry inbox, media library, role permissions.

**Risks:**

- Default password `qamar-admin` is used when `ADMIN_PASSWORD` is unset. The login page warns, but production could ship insecure.
- Session token is derived from the password (`qamar::${password}`), not a random signed token; changing the password invalidates sessions, but token entropy is weak.
- No rate limiting on login.
- No CSRF token on server actions (Next's same-origin checks help, but explicit origin validation is absent).
- JSON writes are not atomic.
- `signOutAction` and `signInAction` are unguarded by CSRF but low impact.
- No permission model beyond a single shared password.

---

## 7. Design and layout problems

The design is already strong. The following are refinements, not a rebuild:

1. **Typography scale is inconsistent between sections.** Homepage uses `text-[2rem]/[3.4375rem]`, `[2.2rem]/[3.4375rem]`, `[2rem]/[3.125rem]`; about/areas use clamps; property detail uses `[2.5rem]/[4.0625rem]`. Consolidate into a documented display scale.
2. **Hairline rules and uppercase eyebrows are used on nearly every section.** This is a recognisable generated-design tell. Reduce eyebrow usage and let headings carry hierarchy.
3. **Card imagery ratios vary by context** (`4/5`, `4/3`, `16/10`, `3/4`). Cards within a grid should share one ratio.
4. **Homepage is long.** Nine content sections plus hero and CTA. Some sections repeat the same “small collection / personal service” message. Tighten copy and merge or remove one section.
5. **Hardcoded “seven” addresses** in `FindStay`, the properties intro and homepage copy. There are 6 communities + 1 collection. Copy should be generated from data or rephrased.
6. **Hero headline width** is capped at `18ch`, producing a 3–4 line block; Frank Porter's hero is more image-led with a shorter headline. Consider a shorter headline or wider measure.
7. **Search panel** uses a white box with a dark CTA; on mobile it stacks into a tall block. It works but is visually dense. Frank Porter/Blueground use a lighter, more legible filter row.
8. **Property cards** put the area label twice (badge and eyebrow) and “Enquire for details” in every footer. Reduce duplication and surface price/facts more clearly when available.
9. **No visible active filter state** on the listing page beyond the select values. Add chips/clear-all.
10. **No lightbox** on the detail gallery; the 1+3 mosaic is good but the remaining grid is static.
11. **Testimonials never appear** because there is no content. Either seed real approved quotes or remove the section from the page tree (it already returns null).
12. **Footer** is dense: four columns plus three link groups plus legal row. It is professional but can be simplified on mobile.
13. **Empty states** are good on the listing, but area pages with zero properties would render an empty grid with no message.
14. **No dark mode** (intentional; `colorScheme: light`).
15. **No favicon/brand mark asset** beyond `favicon.ico`; logo is text-based.

---

## 8. Bugs, conflicts and technical debt

### Confirmed lint errors

1. `src/app/admin/login/page.tsx:26` — uses `<a href="/">` instead of `next/link`.
2. `src/hooks/useGSAP.ts:201` — synchronous `setPrefersReduced` inside `useEffect` (React 19 lint rule). The hook also appears unused.

### Confirmed code defects

3. **GSAP listener leak in `property-card.tsx` and `area-card.tsx`.** `addEventListener("mouseenter", () => tl.play())` creates an anonymous function; the cleanup `removeEventListener` passes a *different* anonymous function, so listeners are never removed. With client navigation this can accumulate and play timelines on unmounted nodes.
4. **Duplicate `::selection` rule** in `globals.css` (defined twice).
5. **Unused imports/variables** in about, home sections, hero, property card, reveal, useGSAP (19 warnings).
6. **`isHovered` state in `property-card.tsx` is set but never read**, causing unnecessary re-renders on every hover.
7. **`useGSAP.ts`** is dead code with an effect anti-pattern.
8. **`text-gradient-gold` animation** runs infinitely and is unused; `animate-float`, `animate-shimmer`, `perspective-*`, `preserve-3d`, `backface-hidden` are also unused. Remove dead utilities or use them intentionally.
9. **`SmoothScrollProvider` + `html { scroll-behavior: smooth }`** can conflict. Lenis should own scrolling; CSS smooth scroll can fight anchor jumps.
10. **Repeated `readCms()` filesystem reads** per query call (`mergedProperties`, `mergedAreas`, `mergedPropertyTypes` each read the JSON). A single page render can read the file several times. Wrap in React `cache()` for per-request deduplication.
11. **`getSimilarProperties`** uses `!sameArea.includes(candidate)`, which relies on object identity; it works today but is fragile if properties are cloned.
12. **Admin save actions do not validate** field ranges server-side beyond `optionalNumber` (non-negative). No max bounds, no slug validation beyond non-empty, no URL/SEO validation.
13. **No atomic CMS write.** A crash mid-write can corrupt `.data/cms.json`.
14. **`revalidatePath("/", "layout")`** revalidates everything on every save, including unrelated pages. Correct but heavy.
15. **`sitemap.ts` uses a hardcoded `now` date** (`2026-12-08`) for static routes instead of the build date or content update date.
16. **`sitemap.ts` omits `/services`** and includes only some static routes.
17. **No `generateMetadata` for `/properties` filter states**; filtered URLs share one canonical, which is correct for SEO but means no unique titles for area+type combinations on the index. Area pages cover the intent.
18. **Property detail `generateStaticParams` includes all properties**, but no `dynamicParams = false`; new CMS-only properties would 404 until rebuild.
19. **`propertyTypeName` is always "Apartments"**, so the type filter has one option and adds little value.
20. **No 404 analytics**; `not-found.tsx` exists but is generic.
21. **Legal pages are noindex but linked in the footer**, which is acceptable for drafts but should be resolved before launch.
22. **`siteConfig.copyrightYear` is hardcoded to 2026** rather than derived.
23. **`siteConfig.phone`/`email` are placeholders** (README says unconfirmed). All CTAs use them.
24. **No environment validation**; missing Supabase keys silently fall back to local JSONL, which will not work on a read-only/serverless filesystem.
25. **`.env.local` absent**, so the site runs with defaults and local enquiry writes.

### Architectural conflicts with the brief

26. **Brief says “never overwrite the existing database”** — there is no database to preserve. The JSON/seed layer is the source of truth and must not be replaced casually.
27. **Brief says “filters must work together”** — the engine does, but there are no facts/prices to filter. The UI correctly hides unusable filters. Adding dummy values would violate the brief's own “no demo data” rule.
28. **Brief lists 11 areas** — only 7 exist, and only these have photography. Creating the other 4 without properties/images would produce empty, low-quality pages.
29. **Brief says “preserve duplicate property workflow”** — no such workflow exists.
30. **Brief says “image upload and gallery”** — no upload exists; images are generated from `PROPERTIES/` by `scripts/prepare-images.mjs`.
31. **Brief says “SEO management”** — only derived metadata exists; no admin SEO fields.
32. **Brief says “sub-area management”** — the model has `kind: community | collection`, not a parent/child hierarchy.

---

## 9. Content and asset inventory

- **12 properties** across 7 areas/collections:
  - Burj Khalifa Properties (collection): 2
  - Business Bay: 1
  - City Walk: 1
  - Creek Harbour: 3
  - Downtown Dubai: 1
  - Jumeirah: 3
  - Marina: 1
- **121 WebP gallery images** in `public/images/properties/{area}/{property}/`.
- Source JPGs in top-level `PROPERTIES/` (not committed).
- All properties: `bedrooms = bathrooms = maxGuests = sizeSqft = null`; all prices `null`; no amenities.
- One property type: Apartments.
- 6 FAQ entries.
- 0 testimonials.
- 0 published CMS overrides (`.data/cms.json` does not exist).
- 1 enquiry in `.data/inquiries.jsonl`.

---

## 10. SEO and performance audit

### Working

- Unique title/description per area and property.
- Canonicals on all public routes.
- Global OG/Twitter with a real image.
- Dynamic sitemap for properties, areas and types.
- Robots disallows `/admin` and `/api`.
- Admin pages `noindex`.
- Image alt text from the manifest.
- `next/image` sizing, blur placeholders, priority hero.
- Internal linking across areas, types, properties and footer.
- Static generation for most routes.

### Gaps

- No JSON-LD structured data (`Organization`, `WebSite`, `BreadcrumbList`, `Accommodation`/`Product`, `FAQPage`).
- No dynamic OG image generation.
- No per-page `robots` overrides for filtered listing pages.
- Sitemap omits `/services`; legal drafts intentionally excluded.
- Hero image is a large WebP with `quality={90}`; LCP should be measured.
- GSAP + Lenis + Motion are all loaded; some may be unnecessary for the public experience.
- No bundle-size or Core Web Vitals evidence in the repo.
- No `manifest.webmanifest` or app icons beyond favicon.
- No `hreflang` / localisation.
- No canonical handling for pagination (`?page=2` shares the index canonical), which is acceptable but should be deliberate.
- Property pages use `generateStaticParams` but no `dynamicParams = false`; CMS-created properties need a rebuild or dynamic rendering.

---

## 11. Responsive audit

Existing QA captures at 1440 and mobile show no horizontal overflow on home, properties, property and areas. Header is 88px below a 32px utility strip on desktop; mobile header is 80px. The hero uses `100svh` minus header. Known risks:

- Search panel becomes tall on small screens; verify 320–375px.
- Property detail mosaic collapses to a 2-column side grid; verify image heights at 375px.
- Long area names in cards/nav can overflow; `truncate` is used in some places but not all.
- Sticky sidebars use `lg:sticky top-28`; verify against the 120px header offset.
- Mobile menu is full-screen and focus-trapped; test with keyboard and screen reader.
- Footer four-column layout stacks; verify link density and tap targets.
- 44px minimum touch targets are not consistently enforced for small text links.

---

## 12. Recommended implementation order (adapted to this codebase)

The brief's phase order is sound, but two prerequisites must come first: **version control** and **an honest content-completeness gate**.

### Phase 0 — Safety and baseline (must precede all edits)
1. Initialise Git and commit the current working tree as the baseline.
2. Record the baseline build/lint output.
3. Create a rollback branch/tag.
4. Add `.env.local` guidance only; do not invent credentials.

### Phase 1 — Audit (this document)
Complete. Do not modify application code until signed off.

### Phase 2 — Design system consolidation
1. Document the existing tokens (colour, type scale, spacing, radii, buttons, cards, forms).
2. Replace one-off font sizes with a small display/heading/body scale.
3. Reduce eyebrow/uppercase label frequency; establish section rhythm.
4. Standardise card ratios and image treatments.
5. Remove dead CSS utilities and duplicate rules.
6. Define responsive rules at 375/768/1024/1440.

### Phase 3 — Homepage refinement
1. Tighten hero copy and measure; verify LCP image.
2. Improve the search panel and mobile stacking.
3. Reduce repeated messaging; merge or remove one section.
4. Make area/residence counts data-driven (remove “seven”).
5. Refine featured cards and area cards.
6. Keep testimonials conditional; do not invent quotes.

### Phase 4 — Search and listing
1. Add active-filter chips and a true clear-all.
2. Keep fact filters capability-gated; when facts exist, they already work together.
3. Add result count and sort clarity.
4. Add filter option counts where cheap.
5. Add an honest “Price on request” treatment and explain why.
6. Add empty-state handling to area pages.

### Phase 5 — Area pages
1. Improve area hero, stats and internal linking.
2. Add area-specific structured data and breadcrumbs.
3. Add related-area logic based on shared properties.
4. Do **not** create unsupported areas without content and photography.
5. Optional: add `parentSlug` only if real sub-area data arrives.

### Phase 6 — Property details
1. Add accessible lightbox with keyboard navigation and thumbnails.
2. Add a proper amenities section that renders only real amenities.
3. Add JSON-LD for the residence.
4. Improve gallery alt text and captions.
5. Keep the sticky enquiry card; add share/copy-link.
6. Verify similar-property fallback.

### Phase 7 — Navigation, services, trust, footer
1. Keep the current header architecture; fix active states and mobile menu polish.
2. Add structured data for the organisation and site.
3. Refine footer density and legal links.
4. Add real trust content only when approved content exists.

### Phase 8 — Responsive QA
1. Test 375, 390, 768, 1024, 1280, 1440.
2. Fix overflow, tap targets, sticky offsets and menu focus.
3. Capture before/after screenshots.

### Phase 9 — SEO and performance
1. Add JSON-LD (Organization, WebSite, BreadcrumbList, Accommodation, FAQPage).
2. Fix sitemap dates and add `/services`.
3. Add OG image strategy.
4. Measure LCP/CLS/INP; remove unused motion/CSS.
5. Cache CMS reads per request.
6. Add `dynamicParams` policy for CMS-created properties.

### Phase 10 — Admin and data integrity
1. Add admin-editable SEO fields for properties and areas (safe overrides).
2. Add cover-image selection and gallery ordering (manifest-backed).
3. Add duplicate-property flow as an explicit admin action (copy override + new slug; no duplicate seed records).
4. Add create/edit for areas only if a real content workflow exists.
5. Make CMS writes atomic; add validation.
6. Add enquiry inbox (read `.data/inquiries.jsonl` / Supabase).
7. Add automated checks (lint + build + a small Playwright smoke suite).

### Phase 11 — Final QA and handover
1. Full route crawl, console check, form submission, admin save, mobile pass.
2. Confirm no existing seed/property/image was lost.
3. Update README and design-system docs.
4. Tag a release.

---

## 13. Acceptance criteria — adjusted to reality

The brief's criteria are valid, with these clarifications:

| Criterion | Status after audit | How to satisfy |
| --- | --- | --- |
| Premium homepage | Already strong; refine | Phase 2–3 |
| Property search works | Engine works; fact filters hidden | Phase 4; activate when facts exist |
| All property data dynamic | Yes, from seed + CMS JSON | Maintain; do not hardcode |
| Dubai area pages work | Yes, 7 pages | Phase 5 |
| Property detail pages work | Yes, 12 pages | Phase 6 |
| Admin dashboard works | Editing works; CRUD absent | Phase 10 |
| Existing properties/images preserved | Yes | Git baseline + no seed deletion |
| SEO metadata works dynamically | Mostly; no JSON-LD | Phase 9 |
| Mobile/desktop polished | Strong; needs QA | Phase 8 |
| No critical errors | Build passes; lint errors | Phase 0 fixes |
| Existing functionality not broken | No Git safety net yet | Phase 0 |

**Blocked by missing client data (cannot be invented):**
- Real nightly/weekly/monthly rates.
- Verified bedroom/bathroom/guest/size facts.
- Amenities per residence.
- Additional Dubai areas without records/photos.
- Confirmed WhatsApp number, email, phone and legal copy.
- Approved testimonials.

---

## 14. Immediate risks before any redesign

1. **No version control.** A multi-phase redesign without Git is irresponsible. Initialise Git and tag the baseline first.
2. **Working directory mismatch.** This session's workspace is `/Users/muddasarali/Documents/holiday` (empty except `.commandcode`), while the real project is `/Users/muddasarali/Documents/Dubai Home`. All work must target the latter; do not copy or rebuild into `holiday`.
3. **Default admin password.** Set `ADMIN_PASSWORD` and `ADMIN_SESSION_TOKEN` before any deployment.
4. **Local JSON writes on serverless.** The enquiry/CMS fallback will fail on read-only hosts; Supabase must be configured for production.
5. **No backup of `.data/`.** It is git-ignored; back it up before admin testing.
6. **Do not add demo facts.** The brief forbids dummy data, and the current UI is deliberately honest. Adding fake prices/bedrooms would be a regression in trust and would violate the acceptance criteria.

---

## 15. Suggested first implementation slice (low risk, high value)

If the goal is a visible, production-quality improvement without waiting for client content:

1. Initialise Git + baseline tag.
2. Fix the 2 lint errors and the GSAP listener leaks; remove dead code.
3. Consolidate the type scale and card ratios; remove duplicate/dead CSS.
4. Add active-filter chips, clear-all and data-driven counts.
5. Add an accessible gallery lightbox and JSON-LD.
6. Add admin-editable SEO overrides and cover selection.
7. Add a Playwright smoke test for the 8 main routes + admin login + one save.
8. Re-run build, lint, screenshots and accessibility checks.

This preserves every existing feature and every real record while moving the site measurably closer to the Frank Porter benchmark.
