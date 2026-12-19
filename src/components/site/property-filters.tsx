import Link from "next/link";
import { SlidersHorizontal, X } from "lucide-react";
import { getAmenities, getAreas, getFilterCapabilities, getPropertyTypes } from "@/lib/content/queries";

type Params = Record<string, string | string[] | undefined>;

function single(value: string | string[] | undefined): string {
  if (Array.isArray(value)) return value[0] ?? "";
  return value ?? "";
}

function asArray(value: string | string[] | undefined): string[] {
  if (!value) return [];
  return Array.isArray(value) ? value : [value];
}

const fieldClass =
  "h-11 w-full appearance-none border-0 border-b border-navy/18 bg-transparent pb-2 text-base text-navy outline-none transition-colors focus:border-gold-deep sm:text-sm";
const labelClass =
  "text-[0.55rem] font-semibold uppercase tracking-[0.18em] text-navy/70";

export function PropertyFilters({ params }: { params: Params }) {
  const areas = getAreas();
  const types = getPropertyTypes();
  const amenities = getAmenities();
  const capabilities = getFilterCapabilities();

  const area = single(params.area);
  const type = single(params.type);
  const sort = single(params.sort) || "featured";
  const guests = single(params.guests);
  const beds = single(params.beds);
  const baths = single(params.baths);
  const minPrice = single(params.minPrice);
  const maxPrice = single(params.maxPrice);
  const selectedAmenities = asArray(params.amenity);

  const hasFilters = Boolean(
    area ||
      type ||
      params.sort ||
      guests ||
      beds ||
      baths ||
      minPrice ||
      maxPrice ||
      selectedAmenities.length > 0,
  );

  const hasMoreFilters =
    capabilities.guests ||
    capabilities.bedrooms ||
    capabilities.bathrooms ||
    capabilities.price ||
    capabilities.amenities;

  return (
    <form
      id="property-search"
      action="/properties"
      method="get"
      className="scroll-mt-28 border-y border-navy/12 py-5"
    >
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end">
        <div className="flex items-center gap-2 text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-navy/70 lg:mr-4 lg:pb-2.5">
          <SlidersHorizontal className="size-3.5" aria-hidden="true" />
          Refine
        </div>

        <label className="flex flex-1 flex-col gap-2 lg:max-w-[13rem]">
          <span className={labelClass}>Area</span>
          <select name="area" defaultValue={area} className={fieldClass}>
            <option value="">All areas</option>
            {areas.map((entry) => (
              <option key={entry.slug} value={entry.slug}>
                {entry.name} ({entry.propertyCount})
              </option>
            ))}
          </select>
        </label>

        <label className="flex flex-1 flex-col gap-2 lg:max-w-[13rem]">
          <span className={labelClass}>Type</span>
          <select name="type" defaultValue={type} className={fieldClass}>
            <option value="">All residences</option>
            {types.map((entry) => (
              <option key={entry.slug} value={entry.slug}>
                {entry.name}
              </option>
            ))}
          </select>
        </label>

        <label className="flex flex-1 flex-col gap-2 lg:max-w-[12rem]">
          <span className={labelClass}>Sort</span>
          <select name="sort" defaultValue={sort} className={fieldClass}>
            <option value="featured">Featured first</option>
            <option value="newest">Newest</option>
            <option value="price-asc">Rate: low to high</option>
            <option value="price-desc">Rate: high to low</option>
          </select>
        </label>

        <div className="flex items-center gap-3 lg:ml-auto">
          <button
            type="submit"
            className="inline-flex h-11 items-center justify-center bg-navy px-6 text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-ivory transition-colors hover:bg-gold-deep hover:text-navy-deep"
          >
            Apply
          </button>
          {hasFilters ? (
            <Link
              href="/properties"
              className="inline-flex h-11 items-center gap-1.5 px-2 text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-navy/70 transition-colors hover:text-gold-deep"
            >
              <X className="size-3.5" aria-hidden="true" />
              Clear
            </Link>
          ) : null}
        </div>
      </div>

      <details className="group mt-5 border-t border-navy/10 pt-4">
        <summary className="flex min-h-11 w-fit cursor-pointer list-none items-center gap-2 text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-navy/70 transition-colors hover:text-gold-deep [&::-webkit-details-marker]:hidden">
          <span className="inline-block transition-transform group-open:rotate-45">+</span>
          More filters
        </summary>

        <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {capabilities.guests ? (
            <label className="flex flex-col gap-2">
              <span className={labelClass}>Guests</span>
              <select name="guests" defaultValue={guests} className={fieldClass}>
                <option value="">Any number</option>
                {[1, 2, 3, 4, 5, 6, 8, 10].map((value) => (
                  <option key={value} value={value}>
                    {value}+
                  </option>
                ))}
              </select>
            </label>
          ) : null}

          {capabilities.bedrooms ? (
            <label className="flex flex-col gap-2">
              <span className={labelClass}>Bedrooms</span>
              <select name="beds" defaultValue={beds} className={fieldClass}>
                <option value="">Any number</option>
                {[1, 2, 3, 4, 5].map((value) => (
                  <option key={value} value={value}>
                    {value}+
                  </option>
                ))}
              </select>
            </label>
          ) : null}

          {capabilities.bathrooms ? (
            <label className="flex flex-col gap-2">
              <span className={labelClass}>Bathrooms</span>
              <select name="baths" defaultValue={baths} className={fieldClass}>
                <option value="">Any number</option>
                {[1, 2, 3, 4, 5].map((value) => (
                  <option key={value} value={value}>
                    {value}+
                  </option>
                ))}
              </select>
            </label>
          ) : null}

          {capabilities.price ? (
            <div className="grid grid-cols-2 gap-3">
              <label className="flex flex-col gap-2">
                <span className={labelClass}>Min rate (AED)</span>
                <input
                  type="number"
                  min={0}
                  name="minPrice"
                  defaultValue={minPrice}
                  placeholder="Any"
                  className={fieldClass}
                />
              </label>
              <label className="flex flex-col gap-2">
                <span className={labelClass}>Max rate (AED)</span>
                <input
                  type="number"
                  min={0}
                  name="maxPrice"
                  defaultValue={maxPrice}
                  placeholder="Any"
                  className={fieldClass}
                />
              </label>
            </div>
          ) : null}

          {capabilities.amenities ? (
            <fieldset className="sm:col-span-2 lg:col-span-3">
              <legend className={labelClass}>Amenities</legend>
              <div className="mt-3 flex flex-wrap gap-x-5 gap-y-3">
                {amenities.map((amenity) => (
                  <label
                    key={amenity.slug}
                    className="inline-flex min-h-11 items-center gap-2 text-xs text-navy/70"
                  >
                    <input
                      type="checkbox"
                      name="amenity"
                      value={amenity.slug}
                      defaultChecked={selectedAmenities.includes(amenity.slug)}
                      className="size-4 accent-[#9d7d4a]"
                    />
                    {amenity.name}
                  </label>
                ))}
              </div>
            </fieldset>
          ) : null}

          {!hasMoreFilters ? (
            <p className="text-xs leading-relaxed text-navy/55 sm:col-span-2 lg:col-span-3">
              Bedroom, guest, bathroom, rate and amenity filters become available as residence
              fact sheets are published. In the meantime, tell us what you need and we will
              recommend the closest fit.
            </p>
          ) : null}
        </div>
      </details>
    </form>
  );
}
