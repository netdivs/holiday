import Link from "next/link";
import { X } from "lucide-react";
import {
  getAmenities,
  getAreas,
  getPropertyTypes,
} from "@/lib/content/queries";

type Params = Record<string, string | string[] | undefined>;

function asArray(value: string | string[] | undefined): string[] {
  if (!value) return [];
  return Array.isArray(value) ? value : [value];
}

function hrefWithout(params: Params, key: string, value?: string): string {
  const search = new URLSearchParams();

  for (const [paramKey, paramValue] of Object.entries(params)) {
    if (paramKey === "page") continue;
    if (paramKey === key) {
      if (value === undefined) continue;
      const remaining = asArray(paramValue).filter((item) => item !== value);
      remaining.forEach((item) => search.append(paramKey, item));
      continue;
    }
    asArray(paramValue).forEach((item) => search.append(paramKey, item));
  }

  const query = search.toString();
  return query ? `/properties?${query}` : "/properties";
}

export function ActiveFilters({ params }: { params: Params }) {
  const areas = getAreas();
  const types = getPropertyTypes();
  const amenities = getAmenities();

  const chips: { label: string; href: string }[] = [];

  for (const slug of asArray(params.area)) {
    const area = areas.find((entry) => entry.slug === slug);
    if (area) chips.push({ label: area.name, href: hrefWithout(params, "area", slug) });
  }

  for (const slug of asArray(params.type)) {
    const type = types.find((entry) => entry.slug === slug);
    if (type) chips.push({ label: type.name, href: hrefWithout(params, "type", slug) });
  }

  if (params.beds) {
    chips.push({
      label: `${params.beds}+ bedrooms`,
      href: hrefWithout(params, "beds"),
    });
  }

  if (params.baths) {
    chips.push({
      label: `${params.baths}+ bathrooms`,
      href: hrefWithout(params, "baths"),
    });
  }

  if (params.guests) {
    chips.push({
      label: `${params.guests}+ guests`,
      href: hrefWithout(params, "guests"),
    });
  }

  if (params.minPrice || params.maxPrice) {
    const label =
      params.minPrice && params.maxPrice
        ? `AED ${params.minPrice}–${params.maxPrice}`
        : params.minPrice
          ? `From AED ${params.minPrice}`
          : `Up to AED ${params.maxPrice}`;
    chips.push({
      label,
      href: params.minPrice
        ? hrefWithout(params, "minPrice")
        : hrefWithout(params, "maxPrice"),
    });
  }

  for (const slug of asArray(params.amenity)) {
    const amenity = amenities.find((entry) => entry.slug === slug);
    if (amenity) {
      chips.push({
        label: amenity.name,
        href: hrefWithout(params, "amenity", slug),
      });
    }
  }

  if (chips.length === 0) return null;

  return (
    <div className="mt-4 flex flex-wrap items-center gap-2" aria-label="Active filters">
      <span className="mr-1 text-[0.55rem] font-semibold uppercase tracking-[0.16em] text-navy/45">
        Active
      </span>
      {chips.map((chip) => (
        <Link
          key={`${chip.label}-${chip.href}`}
          href={chip.href}
          className="group inline-flex min-h-9 items-center gap-1.5 border border-navy/15 bg-ivory px-3 text-[0.6rem] font-medium tracking-[0.04em] text-navy/70 transition-colors hover:border-gold-deep hover:text-gold-deep"
        >
          {chip.label}
          <X className="size-3 opacity-50 transition-opacity group-hover:opacity-100" aria-hidden="true" />
          <span className="sr-only">Remove filter</span>
        </Link>
      ))}
      <Link
        href="/properties"
        className="ml-1 text-[0.58rem] font-semibold uppercase tracking-[0.14em] text-navy/50 underline-offset-4 transition-colors hover:text-gold-deep hover:underline"
      >
        Clear all
      </Link>
    </div>
  );
}
