import type { Metadata } from "next";
import { Check } from "lucide-react";
import { saveHeroAction } from "@/lib/actions/admin";
import { readCms } from "@/lib/cms/overrides";
import { getHeroContent, getProperties } from "@/lib/content/queries";

export const metadata: Metadata = {
  title: "Homepage content",
  robots: { index: false, follow: false },
};

const labelClass =
  "text-[0.56rem] font-semibold uppercase tracking-[0.16em] text-navy/55";
const inputClass =
  "mt-1.5 h-11 w-full border border-navy/15 bg-white px-3 text-sm text-navy outline-none transition-colors focus:border-gold-deep";
const areaClass =
  "mt-1.5 min-h-32 w-full resize-y border border-navy/15 bg-white px-3 py-2.5 text-sm leading-relaxed text-navy outline-none transition-colors focus:border-gold-deep";

export default async function AdminContentPage({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string }>;
}) {
  const { saved } = await searchParams;
  const hero = getHeroContent();
  const properties = getProperties();
  const cms = readCms();

  return (
    <div>
      <p className="text-[0.58rem] font-semibold uppercase tracking-[0.18em] text-gold-deep">
        Homepage
      </p>
      <h1 className="mt-2 font-serif text-4xl tracking-[-0.02em] text-navy">Hero content</h1>
      <p className="mt-2 max-w-xl text-sm leading-relaxed text-navy/60">
        The headline, introduction and image at the top of the homepage. Section titles elsewhere
        are drawn from the collection and area content.
      </p>

      {saved ? (
        <p
          role="status"
          className="mt-5 inline-flex items-center gap-2 border border-emerald-600/25 bg-emerald-50 px-3 py-2 text-xs text-emerald-800"
        >
          <Check className="size-3.5" aria-hidden="true" />
          Saved. The homepage has been revalidated.
        </p>
      ) : null}

      <form action={saveHeroAction} className="mt-6 border border-navy/10 bg-ivory p-5 md:p-6">
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block">
            <span className={labelClass}>Eyebrow</span>
            <input
              name="eyebrow"
              defaultValue={hero.eyebrow}
              placeholder="Dubai · Holiday homes"
              className={inputClass}
            />
          </label>
          <label className="block">
            <span className={labelClass}>Hero image</span>
            <select
              name="imagePropertySlug"
              defaultValue={cms.hero?.imagePropertySlug ?? ""}
              className={inputClass}
            >
              <option value="">Default Qamar hero image</option>
              {properties.map((property) => (
                <option key={property.slug} value={property.slug}>
                  {property.title} — {property.areaName}
                </option>
              ))}
            </select>
          </label>
        </div>

        <label className="mt-4 block">
          <span className={labelClass}>Headline</span>
          <input name="title" defaultValue={hero.title} className={inputClass} />
        </label>

        <label className="mt-4 block">
          <span className={labelClass}>Introduction</span>
          <textarea name="body" defaultValue={hero.body} className={areaClass} />
        </label>

        <div className="mt-6 flex items-center justify-between gap-4">
          <p className="max-w-md text-[0.68rem] leading-relaxed text-navy/45">
            Keep the headline short enough to sit over the photograph on mobile and desktop.
          </p>
          <button
            type="submit"
            className="inline-flex h-11 shrink-0 items-center justify-center bg-navy px-6 text-[0.6rem] font-semibold uppercase tracking-[0.16em] text-ivory transition-colors hover:bg-gold-deep hover:text-navy-deep"
          >
            Save hero
          </button>
        </div>
      </form>
    </div>
  );
}
