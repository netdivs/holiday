import Link from "next/link";
import { ArrowUpRight, Check, Upload } from "lucide-react";
import { getProperties, isUploadedProperty } from "@/lib/content/queries";

export const instant = false;

export default async function AdminPropertiesPage({
  searchParams,
}: {
  searchParams: Promise<{ deleted?: string }>;
}) {
  const { deleted } = await searchParams;
  const properties = getProperties();

  return (
    <div>
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[0.58rem] font-semibold uppercase tracking-[0.18em] text-gold-deep">
            Residences
          </p>
          <h1 className="mt-2 font-serif text-4xl tracking-[-0.02em] text-navy">The collection</h1>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-navy/60">
            Edit facts, rates, descriptions and amenities. Empty fields stay blank on the website
            rather than showing invented details.
          </p>
        </div>
        <div className="flex shrink-0 flex-col items-start gap-3 sm:items-end">
          <Link
            href="/admin/properties/new"
            className="inline-flex h-10 items-center justify-center gap-2 bg-navy px-4 text-[0.6rem] font-semibold uppercase tracking-[0.16em] text-ivory transition-colors hover:bg-gold-deep hover:text-navy-deep"
          >
            <Upload className="size-3.5" aria-hidden="true" />
            Upload residence
          </Link>
          <p className="text-[0.6rem] font-semibold uppercase tracking-[0.16em] text-navy/45">
            {properties.length} residences
          </p>
        </div>
      </div>

      {deleted ? (
        <p
          role="status"
          className="mt-5 inline-flex items-center gap-2 border border-emerald-600/25 bg-emerald-50 px-3 py-2 text-xs text-emerald-800"
        >
          <Check className="size-3.5" aria-hidden="true" />
          Residence deleted. The website has been revalidated.
        </p>
      ) : null}

      <div className="mt-6 overflow-x-auto border border-navy/10 bg-ivory">
        <table className="w-full min-w-[52rem] text-left text-sm">
          <thead>
            <tr className="border-b border-navy/10 text-[0.55rem] font-semibold uppercase tracking-[0.14em] text-navy/45">
              <th className="px-4 py-3 font-semibold">Residence</th>
              <th className="px-4 py-3 font-semibold">Area</th>
              <th className="px-4 py-3 font-semibold">Beds</th>
              <th className="px-4 py-3 font-semibold">Baths</th>
              <th className="px-4 py-3 font-semibold">Guests</th>
              <th className="px-4 py-3 font-semibold">Nightly</th>
              <th className="px-4 py-3 font-semibold">Featured</th>
              <th className="px-4 py-3 font-semibold">
                <span className="sr-only">Edit</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {properties.map((property) => (
              <tr key={property.slug} className="border-b border-navy/6 last:border-0">
                <td className="px-4 py-3">
                  <Link
                    href={`/admin/properties/${property.slug}`}
                    className="font-medium text-navy transition-colors hover:text-gold-deep"
                  >
                    {property.title}
                  </Link>
                  <p className="mt-0.5 flex flex-wrap items-center gap-2 text-[0.68rem] text-navy/45">
                    {property.slug}
                    {isUploadedProperty(property.slug) ? (
                      <span className="border border-gold-deep/30 bg-gold/10 px-1.5 py-0.5 text-[0.5rem] font-semibold uppercase tracking-[0.12em] text-gold-deep">
                        Uploaded
                      </span>
                    ) : null}
                  </p>
                </td>
                <td className="px-4 py-3 text-navy/55">{property.areaName}</td>
                <td className="px-4 py-3 text-navy/55">{property.bedrooms ?? "—"}</td>
                <td className="px-4 py-3 text-navy/55">{property.bathrooms ?? "—"}</td>
                <td className="px-4 py-3 text-navy/55">{property.maxGuests ?? "—"}</td>
                <td className="px-4 py-3 text-navy/55">
                  {property.nightlyPrice === null
                    ? "On request"
                    : `${property.currency} ${property.nightlyPrice}`}
                </td>
                <td className="px-4 py-3">
                  <span
                    className={
                      property.featured
                        ? "border border-gold-deep/30 bg-gold/10 px-2 py-0.5 text-[0.55rem] font-semibold uppercase tracking-[0.12em] text-gold-deep"
                        : "text-[0.55rem] font-semibold uppercase tracking-[0.12em] text-navy/35"
                    }
                  >
                    {property.featured ? "Yes" : "No"}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <Link
                    href={`/admin/properties/${property.slug}`}
                    className="inline-flex items-center gap-1 text-[0.58rem] font-semibold uppercase tracking-[0.14em] text-navy/60 transition-colors hover:text-gold-deep"
                  >
                    Edit
                    <ArrowUpRight className="size-3" aria-hidden="true" />
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
