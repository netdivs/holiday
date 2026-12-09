# Qamar Holiday Homes

A premium public website for **Qamar Holiday Homes** — considered holiday homes in Dubai.

The current build is a complete public-facing website using local content and image derivatives. Supabase, the admin dashboard, confirmed contact details, legal copy and full residence fact sheets are the next integration layer.

## Stack

- Next.js 16 (App Router, TypeScript, Cache Components)
- React 19
- Tailwind CSS 4 with shadcn/ui primitives
- Motion for restrained reveal animations
- React Hook Form + Zod for enquiries
- Supabase JS for the production enquiry path
- Lucide icons
- `sharp` image pipeline

## Local development

```bash
npm install
npm run dev
```

Then open the local URL printed by Next.js (usually `http://localhost:3000`). If port 3000 is occupied, Next will use the next available port.

Useful commands:

```bash
npm run build     # production build + type check
npm run start     # run the production build
npm run lint      # ESLint
```

## Routes

| Route | Purpose |
| --- | --- |
| `/` | Homepage — hero, search, featured residences, areas, collection, FAQ, enquiry |
| `/properties` | Searchable residence index with area/type/sort filters and pagination |
| `/property/[slug]` | Residence detail, photo gallery, facts, area link and enquiry |
| `/areas` | All areas and curated collections |
| `/areas/[slug]` | Area or collection guide with its residences |
| `/property-type/[slug]` | Residences by property type |
| `/about` | Brand approach and how enquiries work |
| `/contact` | Contact details and enquiry form |
| `/faq` | Full FAQ |
| `/privacy`, `/terms` | Indexable-off legal working drafts |
| `/sitemap.xml`, `/robots.txt` | SEO endpoints |

The mandated area labels are preserved exactly:

- Burj Khalifa Properties (curated collection, not an official community)
- Business Bay
- City Walk
- Creek Harbour
- Downtown Dubai
- Jumeirah
- Marina

`Burj Khalifa Properties` is a collection. Properties in it have `Downtown Dubai` as their primary area and a collection membership. Area counts are intentionally overlapping (12 unique properties; Downtown counts 3, the Burj collection counts 2).

## Content and images

The site is currently backed by local seed data. The main source of truth is:

- `src/lib/content/seed.ts` — areas, properties, collections, FAQ and editorial copy
- `src/lib/content/types.ts` — domain model
- `src/lib/content/queries.ts` — filtering, pagination, featured/area/type/collection queries
- `src/lib/content/generated-properties.json` — generated image manifest (covers, galleries, blur placeholders)

Source photography lives in the top-level `PROPERTIES/` folder. It is intentionally not committed because of its size. To regenerate the web derivatives and manifest:

```bash
node scripts/prepare-images.mjs
```

This writes WebP files to `public/images/properties/{area}/{property}/` and refreshes `src/lib/content/generated-properties.json`. `PROPERTIES/JUMERIAH` maps to the `jumeirah` area slug.

### Facts and rates

All imported residences currently have unknown prices, bedroom/bathroom counts, guest capacity and size. The UI therefore shows **“Price on request”** and omits unknown facts. Do not add placeholder facts to the seed file — add real values when the client fact sheets arrive.

## Enquiries

`src/lib/actions/inquiry.ts` supports two paths:

1. **Production/Supabase** — when `NEXT_PUBLIC_SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` are set, enquiries are inserted into the `inquiries` table.
2. **Local preview** — without those variables, enquiries are appended to `.data/inquiries.jsonl` so the flow can be tested. `.data/` is git-ignored.

Copy `.env.example` to `.env.local` and fill in the values when available:

```bash
cp .env.example .env.local
```

| Variable | Use |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical URL, sitemap and metadata |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Browser/client Supabase access |
| `SUPABASE_SERVICE_ROLE_KEY` | Server-only enquiry inserts until RLS policies are configured |

The Supabase schema, migrations and admin dashboard are not part of this preview yet.

## What still needs real client input

- Supabase project URL, anon key and service role key
- Confirmed email address and WhatsApp number
- Legal entity name, address and reviewed privacy/terms copy
- Residence fact sheets: rates, bedrooms, bathrooms, guest capacity, size and amenities
- Confirmed preferred cover images for each residence
- Admin authentication and dashboard requirements

Until those arrive:

- WhatsApp and phone links stay hidden when unconfigured.
- Legal pages are marked `noindex` and clearly labelled as working drafts.
- Bedroom, guest and price filters are not exposed in the public filter bar because every residence currently has null facts. The query layer already supports them.
- No online booking or payment is implemented.

## Design tokens

Defined in `src/app/globals.css`:

- Navy `#182A3A`
- Charcoal `#20262D`
- Ivory `#F5F1EA`
- Gold `#B99A65`
- Gold deep `#7D5F33` (accessible small-text variant)
- Manrope for sans text; Instrument Serif for editorial display

The design intentionally favours generous whitespace, minimal rounding, restrained motion and an editorial image-led layout.
