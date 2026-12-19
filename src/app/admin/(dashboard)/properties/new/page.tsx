import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, CircleAlert } from "lucide-react";
import { PropertyImageUploader } from "@/components/admin/property-image-uploader";
import { createPropertyAction } from "@/lib/actions/admin";
import {
  ACCEPTED_IMAGE_TYPES,
  MAX_IMAGE_BYTES,
  MAX_PROPERTY_IMAGES,
} from "@/lib/cms/uploads";
import { getAmenities, getAreas, getPropertyTypes } from "@/lib/content/queries";

export const metadata: Metadata = {
  title: "Upload residence",
  robots: { index: false, follow: false },
};

export const instant = false;

const inputClass =
  "mt-1.5 h-11 w-full border border-navy/15 bg-white px-3 text-sm text-navy outline-none transition-colors focus:border-gold-deep";
const labelClass =
  "text-[0.56rem] font-semibold uppercase tracking-[0.16em] text-navy/55";
const areaClass =
  "mt-1.5 min-h-24 w-full resize-y border border-navy/15 bg-white px-3 py-2.5 text-sm leading-relaxed text-navy outline-none transition-colors focus:border-gold-deep";

const errorMessages: Record<string, string> = {
  title: "Add a residence title.",
  area: "Choose an area for the residence.",
  type: "Choose a property type.",
  details: "Add a short description so cards and search results read properly.",
  images: `Add between 1 and ${MAX_PROPERTY_IMAGES} photographs, each under ${Math.round(MAX_IMAGE_BYTES / (1024 * 1024))} MB.`,
  slug: "Enter a valid address slug using letters, numbers and hyphens.",
  upload: "The photographs could not be processed. Use JPEG, PNG, WebP or AVIF images.",
};

export default async function AdminNewPropertyPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;
  const areas = getAreas();
  const collections = areas.filter((area) => area.kind === "collection");
  const propertyTypes = getPropertyTypes();
  const amenityList = getAmenities();
  const errorMessage = error
    ? (errorMessages[error] ?? "Something went wrong. Please try again.")
    : null;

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
            Upload a residence
          </h1>
          <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-navy/55">
            Publish a new holiday home with its photographs, facts, rates and amenities. Only enter
            verified details — blank fields stay blank on the public website.
          </p>
        </div>
      </div>

      {errorMessage ? (
        <p
          role="alert"
          className="mt-5 inline-flex items-center gap-2 border border-red-800/25 bg-red-50 px-3 py-2 text-xs text-red-800"
        >
          <CircleAlert className="size-3.5 shrink-0" aria-hidden="true" />
          {errorMessage}
        </p>
      ) : null}

      <form action={createPropertyAction} className="mt-6 space-y-6">
        <section className="border border-navy/10 bg-ivory p-5 md:p-6">
          <PropertyImageUploader
            maxImages={MAX_PROPERTY_IMAGES}
            maxImageBytes={MAX_IMAGE_BYTES}
            accept={ACCEPTED_IMAGE_TYPES.join(",")}
          />
        </section>

        <section className="border border-navy/10 bg-ivory p-5 md:p-6">
          <h2 className="font-serif text-xl text-navy">Identity</h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <label className="block sm:col-span-2">
              <span className={labelClass}>Title</span>
              <input
                name="title"
                required
                maxLength={160}
                placeholder="e.g. Marina Skyline Residence"
                className={inputClass}
              />
            </label>
            <label className="block">
              <span className={labelClass}>Area</span>
              <select name="areaSlug" required defaultValue="" className={inputClass}>
                <option value="" disabled>
                  Select an area
                </option>
                {areas.map((area) => (
                  <option key={area.slug} value={area.slug}>
                    {area.name}
                    {area.kind === "collection" ? " (collection)" : ""}
                  </option>
                ))}
              </select>
            </label>
            <label className="block">
              <span className={labelClass}>Property type</span>
              <select name="propertyTypeSlug" defaultValue={propertyTypes[0]?.slug ?? "apartments"} className={inputClass}>
                {propertyTypes.map((type) => (
                  <option key={type.slug} value={type.slug}>
                    {type.name}
                  </option>
                ))}
              </select>
            </label>
            <label className="block">
              <span className={labelClass}>Building name</span>
              <input
                name="buildingName"
                placeholder="Optional, e.g. La Voile"
                className={inputClass}
              />
            </label>
            <label className="block">
              <span className={labelClass}>Published date</span>
              <input name="publishedAt" type="date" className={inputClass} />
              <span className="mt-1.5 block text-[0.68rem] leading-relaxed text-navy/45">
                Defaults to today if left blank.
              </span>
            </label>
            <label className="block sm:col-span-2">
              <span className={labelClass}>Address slug</span>
              <input
                name="slug"
                placeholder="Generated from the title if left blank"
                pattern="[a-zA-Z0-9\s-]*"
                className={inputClass}
              />
              <span className="mt-1.5 block text-[0.68rem] leading-relaxed text-navy/45">
                Appears in the page address, for example /property/marina-skyline-residence.
                Letters, numbers and hyphens only.
              </span>
            </label>
            <label className="flex items-center gap-3 sm:col-span-2">
              <input
                type="checkbox"
                name="featured"
                className="size-4 accent-[#9d7d4a]"
              />
              <span className="text-sm text-navy/70">Feature on the homepage</span>
            </label>
            {collections.length > 0 ? (
              <div className="border-t border-navy/8 pt-4 sm:col-span-2">
                <p className={labelClass}>Also list in a collection</p>
                <div className="mt-3 flex flex-wrap gap-x-6 gap-y-3">
                  {collections.map((collection) => (
                    <label
                      key={collection.slug}
                      className="inline-flex items-center gap-2.5 text-sm text-navy/70"
                    >
                      <input
                        type="checkbox"
                        name="collectionSlugs"
                        value={collection.slug}
                        className="size-4 accent-[#9d7d4a]"
                      />
                      {collection.name}
                    </label>
                  ))}
                </div>
                <p className="mt-2 text-[0.68rem] leading-relaxed text-navy/45">
                  Optional. Collection members also appear on the collection&apos;s area page.
                </p>
              </div>
            ) : null}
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
              <input name="bedrooms" type="number" min={0} className={inputClass} />
            </label>
            <label className="block">
              <span className={labelClass}>Bathrooms</span>
              <input name="bathrooms" type="number" min={0} className={inputClass} />
            </label>
            <label className="block">
              <span className={labelClass}>Max guests</span>
              <input name="maxGuests" type="number" min={0} className={inputClass} />
            </label>
            <label className="block">
              <span className={labelClass}>Size (sq ft)</span>
              <input name="sizeSqft" type="number" min={0} className={inputClass} />
            </label>
            <label className="block">
              <span className={labelClass}>Currency</span>
              <input name="currency" defaultValue="AED" className={inputClass} />
            </label>
            <label className="block">
              <span className={labelClass}>Nightly rate</span>
              <input
                name="nightlyPrice"
                type="number"
                min={0}
                placeholder="Leave blank for on request"
                className={inputClass}
              />
            </label>
            <label className="block">
              <span className={labelClass}>Weekly rate</span>
              <input name="weeklyPrice" type="number" min={0} className={inputClass} />
            </label>
            <label className="block">
              <span className={labelClass}>Monthly rate</span>
              <input name="monthlyPrice" type="number" min={0} className={inputClass} />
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
                required
                placeholder="One or two sentences shown on cards, search results and previews."
                className={areaClass}
              />
            </label>
            <label className="block">
              <span className={labelClass}>Full description (markdown)</span>
              <textarea
                name="description"
                placeholder="Optional. Markdown is supported. Leave blank to use the short description."
                className={`${areaClass} min-h-56`}
              />
            </label>
          </div>
        </section>

        <section className="border border-navy/10 bg-ivory p-5 md:p-6">
          <h2 className="font-serif text-xl text-navy">Search appearance</h2>
          <p className="mt-1.5 text-xs text-navy/50">
            Used for the page title, meta description and social preview. Leave blank to use the
            generated defaults.
          </p>
          <div className="mt-5 space-y-4">
            <label className="block">
              <span className={labelClass}>SEO title</span>
              <input
                name="seoTitle"
                maxLength={120}
                placeholder="Generated from the title and area if left blank"
                className={inputClass}
              />
            </label>
            <label className="block">
              <span className={labelClass}>Meta description</span>
              <textarea
                name="seoDescription"
                maxLength={320}
                placeholder="Uses the short description if left blank"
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
            {amenityList.map((amenity) => (
              <label
                key={amenity.slug}
                className="inline-flex items-center gap-2.5 text-sm text-navy/70"
              >
                <input
                  type="checkbox"
                  name="amenitySlugs"
                  value={amenity.slug}
                  className="size-4 accent-[#9d7d4a]"
                />
                {amenity.name}
              </label>
            ))}
          </div>
        </section>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[0.68rem] leading-relaxed text-navy/45">
            Publishing saves the residence to the content store, revalidates the homepage, listings
            and area pages, and makes the public page live immediately.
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
              Publish residence
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
