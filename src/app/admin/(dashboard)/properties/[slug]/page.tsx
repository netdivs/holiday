import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Check, ExternalLink } from "lucide-react";
import { DeletePropertyButton } from "@/components/admin/delete-property-button";
import { savePropertyAction } from "@/lib/actions/admin";
import { readCms } from "@/lib/cms/overrides";
import { getAmenities, getPropertyBySlug, isUploadedProperty } from "@/lib/content/queries";

export const metadata: Metadata = {
  title: "Edit residence",
  robots: { index: false, follow: false },
};

export const instant = false;

const inputClass =
  "mt-1.5 h-11 w-full border border-navy/15 bg-white px-3 text-sm text-navy outline-none transition-colors focus:border-gold-deep";
const labelClass =
  "text-[0.56rem] font-semibold uppercase tracking-[0.16em] text-navy/55";
const areaClass =
  "mt-1.5 min-h-24 w-full resize-y border border-navy/15 bg-white px-3 py-2.5 text-sm leading-relaxed text-navy outline-none transition-colors focus:border-gold-deep";

export default async function AdminPropertyPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ saved?: string; created?: string }>;
}) {
  const { slug } = await params;
  const { saved, created } = await searchParams;
  const property = getPropertyBySlug(slug);
  if (!property) notFound();
  const amenities = getAmenities();
  const override = readCms().properties?.[slug];
  const uploaded = isUploadedProperty(slug);

  return (
    <div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <Link
            href="/admin/properties"
            className="text-[0.58rem] font-semibold uppercase tracking-[0.16em] text-navy/50 transition-colors hover:text-gold-deep"
          >
            ← Residences
          </Link>
          <h1 className="mt-3 font-serif text-3xl tracking-[-0.02em] text-navy md:text-4xl">
            {property.title}
          </h1>
          <p className="mt-1.5 text-sm text-navy/55">
            {property.areaName} · {property.images.length} photographs · {property.slug}
          </p>
        </div>
        <div className="flex shrink-0 flex-wrap items-center gap-2">
          {uploaded ? (
            <DeletePropertyButton slug={property.slug} title={property.title} />
          ) : null}
          <Link
            href={`/property/${property.slug}`}
            target="_blank"
            className="inline-flex h-9 shrink-0 items-center gap-1.5 border border-navy/15 px-3 text-[0.58rem] font-semibold uppercase tracking-[0.16em] text-navy/70 transition-colors hover:border-navy hover:text-navy"
          >
            View public page
            <ExternalLink className="size-3" aria-hidden="true" />
          </Link>
        </div>
      </div>

      {created ? (
        <p
          role="status"
          className="mt-5 inline-flex items-center gap-2 border border-emerald-600/25 bg-emerald-50 px-3 py-2 text-xs text-emerald-800"
        >
          <Check className="size-3.5" aria-hidden="true" />
          Residence published. It is now live on the website.
        </p>
      ) : null}

      {saved ? (
        <p
          role="status"
          className="mt-5 inline-flex items-center gap-2 border border-emerald-600/25 bg-emerald-50 px-3 py-2 text-xs text-emerald-800"
        >
          <Check className="size-3.5" aria-hidden="true" />
          Saved. The public website has been revalidated.
        </p>
      ) : null}

      <form action={savePropertyAction} className="mt-6 space-y-6">
        <input type="hidden" name="slug" value={property.slug} />

        <section className="border border-navy/10 bg-ivory p-5 md:p-6">
          <h2 className="font-serif text-xl text-navy">Identity</h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <label className="block">
              <span className={labelClass}>Title</span>
              <input name="title" defaultValue={property.title} className={inputClass} />
            </label>
            <label className="block">
              <span className={labelClass}>Building name</span>
              <input
                name="buildingName"
                defaultValue={property.buildingName ?? ""}
                placeholder="e.g. La Voile"
                className={inputClass}
              />
            </label>
            <label className="block">
              <span className={labelClass}>Published date</span>
              <input
                name="publishedAt"
                type="date"
                defaultValue={property.publishedAt}
                className={inputClass}
              />
            </label>
            <label className="flex items-center gap-3 pt-6">
              <input
                type="checkbox"
                name="featured"
                defaultChecked={property.featured}
                className="size-4 accent-[#9d7d4a]"
              />
              <span className="text-sm text-navy/70">Feature on the homepage</span>
            </label>
            <label className="block sm:col-span-2">
              <span className={labelClass}>Cover photograph</span>
              <select
                name="coverSrc"
                defaultValue={override?.coverSrc ?? property.cover.src}
                className={inputClass}
              >
                {property.images.map((image) => {
                  const filename = image.src.split("/").pop() ?? image.src;
                  return (
                    <option key={image.src} value={image.src}>
                      {filename} — {image.alt}
                    </option>
                  );
                })}
              </select>
              <span className="mt-1.5 block text-[0.68rem] leading-relaxed text-navy/45">
                Used on cards, the homepage and social previews. Gallery order follows the source
                folder.
              </span>
            </label>
          </div>
        </section>

        <section className="border border-navy/10 bg-ivory p-5 md:p-6">
          <div className="flex items-start justify-between gap-4">
            <h2 className="font-serif text-xl text-navy">Residence facts</h2>
            <p className="max-w-sm text-right text-[0.68rem] leading-relaxed text-navy/45">
              Only enter verified details. Blank fields stay blank on the public site.
            </p>
          </div>
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <label className="block">
              <span className={labelClass}>Bedrooms</span>
              <input
                name="bedrooms"
                type="number"
                min={0}
                defaultValue={property.bedrooms ?? ""}
                className={inputClass}
              />
            </label>
            <label className="block">
              <span className={labelClass}>Bathrooms</span>
              <input
                name="bathrooms"
                type="number"
                min={0}
                defaultValue={property.bathrooms ?? ""}
                className={inputClass}
              />
            </label>
            <label className="block">
              <span className={labelClass}>Max guests</span>
              <input
                name="maxGuests"
                type="number"
                min={0}
                defaultValue={property.maxGuests ?? ""}
                className={inputClass}
              />
            </label>
            <label className="block">
              <span className={labelClass}>Size (sq ft)</span>
              <input
                name="sizeSqft"
                type="number"
                min={0}
                defaultValue={property.sizeSqft ?? ""}
                className={inputClass}
              />
            </label>
            <label className="block">
              <span className={labelClass}>Currency</span>
              <input name="currency" defaultValue={property.currency} className={inputClass} />
            </label>
            <label className="block">
              <span className={labelClass}>Nightly rate</span>
              <input
                name="nightlyPrice"
                type="number"
                min={0}
                defaultValue={property.nightlyPrice ?? ""}
                placeholder="Leave blank for on request"
                className={inputClass}
              />
            </label>
            <label className="block">
              <span className={labelClass}>Weekly rate</span>
              <input
                name="weeklyPrice"
                type="number"
                min={0}
                defaultValue={property.weeklyPrice ?? ""}
                className={inputClass}
              />
            </label>
            <label className="block">
              <span className={labelClass}>Monthly rate</span>
              <input
                name="monthlyPrice"
                type="number"
                min={0}
                defaultValue={property.monthlyPrice ?? ""}
                className={inputClass}
              />
            </label>
          </div>
        </section>

        <section className="border border-navy/10 bg-ivory p-5 md:p-6">
          <h2 className="font-serif text-xl text-navy">Description</h2>
          <div className="mt-5 space-y-4">
            <label className="block">
              <span className={labelClass}>Short description</span>
              <textarea
                name="shortDescription"
                defaultValue={property.shortDescription}
                className={areaClass}
              />
            </label>
            <label className="block">
              <span className={labelClass}>Full description (markdown)</span>
              <textarea
                name="description"
                defaultValue={property.description}
                className={`${areaClass} min-h-56`}
              />
            </label>
          </div>
        </section>

        <section className="border border-navy/10 bg-ivory p-5 md:p-6">
          <h2 className="font-serif text-xl text-navy">Search appearance</h2>
          <p className="mt-1.5 text-xs text-navy/50">
            These values are used for the page title, meta description and social preview. Leave
            blank to use the generated defaults.
          </p>
          <div className="mt-5 space-y-4">
            <label className="block">
              <span className={labelClass}>SEO title</span>
              <input
                name="seoTitle"
                defaultValue={override?.seoTitle ?? ""}
                placeholder={property.seoTitle}
                maxLength={120}
                className={inputClass}
              />
            </label>
            <label className="block">
              <span className={labelClass}>Meta description</span>
              <textarea
                name="seoDescription"
                defaultValue={override?.seoDescription ?? ""}
                placeholder={property.seoDescription}
                maxLength={320}
                className={areaClass}
              />
            </label>
          </div>
        </section>

        <section className="border border-navy/10 bg-ivory p-5 md:p-6">
          <h2 className="font-serif text-xl text-navy">Amenities</h2>
          <p className="mt-1.5 text-xs text-navy/50">
            Selected amenities enable the amenity filter and appear on the residence page.
          </p>
          <div className="mt-5 grid gap-x-5 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
            {amenities.map((amenity) => (
              <label key={amenity.slug} className="inline-flex items-center gap-2.5 text-sm text-navy/70">
                <input
                  type="checkbox"
                  name="amenitySlugs"
                  value={amenity.slug}
                  defaultChecked={property.amenitySlugs.includes(amenity.slug)}
                  className="size-4 accent-[#9d7d4a]"
                />
                {amenity.name}
              </label>
            ))}
          </div>
        </section>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[0.68rem] leading-relaxed text-navy/45">
            Saving revalidates the homepage, listings, area pages and this residence page.
          </p>
          <div className="flex gap-2">
            <Link
              href="/admin/properties"
              className="inline-flex h-11 items-center justify-center border border-navy/15 px-5 text-[0.6rem] font-semibold uppercase tracking-[0.16em] text-navy/70 transition-colors hover:border-navy hover:text-navy"
            >
              Cancel
            </Link>
            <button
              type="submit"
              className="inline-flex h-11 items-center justify-center gap-2 bg-navy px-6 text-[0.6rem] font-semibold uppercase tracking-[0.16em] text-ivory transition-colors hover:bg-gold-deep hover:text-navy-deep"
            >
              Save residence
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
