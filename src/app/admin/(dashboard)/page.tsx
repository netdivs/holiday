import Link from "next/link";
import { ArrowUpRight, CheckCircle2, CircleDashed, Upload } from "lucide-react";
import { getAreas, getFaqItems, getProperties, getTestimonials } from "@/lib/content/queries";

export default function AdminDashboard() {
  const properties = getProperties();
  const areas = getAreas();
  const faqs = getFaqItems();
  const testimonials = getTestimonials();

  const missingBedrooms = properties.filter((property) => property.bedrooms === null).length;
  const missingGuests = properties.filter((property) => property.maxGuests === null).length;
  const missingPrices = properties.filter((property) => property.nightlyPrice === null).length;
  const missingAmenities = properties.filter((property) => property.amenitySlugs.length === 0).length;
  const missingFacts =
    missingBedrooms + missingGuests + missingPrices + missingAmenities;

  const cards = [
    { label: "Residences", value: properties.length, href: "/admin/properties" },
    { label: "Areas", value: areas.length, href: "/admin/areas" },
    { label: "Published FAQs", value: faqs.length, href: "/admin/faqs" },
    { label: "Published guest notes", value: testimonials.length, href: "/admin/testimonials" },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[0.58rem] font-semibold uppercase tracking-[0.18em] text-gold-deep">
            Overview
          </p>
          <h1 className="mt-2 font-serif text-4xl tracking-[-0.02em] text-navy">Dashboard</h1>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-navy/60">
            Changes save to the content store immediately and revalidate the public website.
          </p>
        </div>
        <div className="flex shrink-0 flex-wrap items-center gap-2">
          <Link
            href="/admin/properties"
            className="inline-flex h-10 shrink-0 items-center gap-2 border border-navy/15 px-4 text-[0.6rem] font-semibold uppercase tracking-[0.16em] text-navy/70 transition-colors hover:border-navy hover:text-navy"
          >
            Manage residences
            <ArrowUpRight className="size-3.5" aria-hidden="true" />
          </Link>
          <Link
            href="/admin/properties/new"
            className="inline-flex h-10 shrink-0 items-center gap-2 bg-navy px-4 text-[0.6rem] font-semibold uppercase tracking-[0.16em] text-ivory transition-colors hover:bg-gold-deep hover:text-navy-deep"
          >
            <Upload className="size-3.5" aria-hidden="true" />
            Upload residence
          </Link>
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((card) => (
          <Link
            key={card.label}
            href={card.href}
            className="group border border-navy/10 bg-ivory p-5 transition-colors hover:border-gold-deep"
          >
            <p className="font-serif text-4xl leading-none text-navy">{card.value}</p>
            <p className="mt-2 text-[0.58rem] font-semibold uppercase tracking-[0.16em] text-navy/50">
              {card.label}
            </p>
            <span className="mt-4 inline-flex items-center gap-1.5 text-[0.58rem] font-semibold uppercase tracking-[0.16em] text-gold-deep">
              Manage
              <ArrowUpRight className="size-3 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </span>
          </Link>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-[1.25fr_0.75fr]">
        <section className="border border-navy/10 bg-ivory p-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-[0.58rem] font-semibold uppercase tracking-[0.18em] text-gold-deep">
                Content health
              </p>
              <h2 className="mt-2 font-serif text-2xl text-navy">Residence fact sheets</h2>
            </div>
            <span
              className={
                missingFacts === 0
                  ? "inline-flex items-center gap-1.5 border border-emerald-600/25 px-2.5 py-1 text-[0.55rem] font-semibold uppercase tracking-[0.14em] text-emerald-700"
                  : "inline-flex items-center gap-1.5 border border-amber-600/30 px-2.5 py-1 text-[0.55rem] font-semibold uppercase tracking-[0.14em] text-amber-700"
              }
            >
              {missingFacts === 0 ? (
                <CheckCircle2 className="size-3" aria-hidden="true" />
              ) : (
                <CircleDashed className="size-3" aria-hidden="true" />
              )}
              {missingFacts === 0 ? "Complete" : `${missingFacts} fields to add`}
            </span>
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {[
              {
                label: "Bedrooms missing",
                value: missingBedrooms,
                hint: "Enables the bedroom filter.",
              },
              {
                label: "Max guests missing",
                value: missingGuests,
                hint: "Enables the guest search.",
              },
              {
                label: "Nightly rate missing",
                value: missingPrices,
                hint: "Enables price filters and rate display.",
              },
              {
                label: "Amenities missing",
                value: missingAmenities,
                hint: "Enables the amenity filter.",
              },
            ].map((row) => (
              <div key={row.label} className="border border-navy/8 bg-paper px-4 py-3">
                <p className="text-sm font-medium text-navy">{row.label}</p>
                <p className="mt-0.5 font-serif text-2xl text-navy">{row.value}</p>
                <p className="mt-1 text-[0.68rem] leading-relaxed text-navy/50">{row.hint}</p>
              </div>
            ))}
          </div>

          <p className="mt-5 text-xs leading-relaxed text-navy/55">
            We do not invent residence facts. Add verified details from the owner&apos;s fact sheet
            and the public filters will start using them automatically.
          </p>
        </section>

        <section className="border border-navy/10 bg-ivory p-6">
          <p className="text-[0.58rem] font-semibold uppercase tracking-[0.18em] text-gold-deep">
            Quick links
          </p>
          <h2 className="mt-2 font-serif text-2xl text-navy">Where to edit</h2>
          <ul className="mt-5 divide-y divide-navy/8 text-sm">
            {[
              { label: "Upload a new residence", href: "/admin/properties/new" },
              { label: "Homepage headline and hero image", href: "/admin/content" },
              { label: "Residence rates and facts", href: "/admin/properties" },
              { label: "Area descriptions", href: "/admin/areas" },
              { label: "FAQs", href: "/admin/faqs" },
              { label: "Guest notes", href: "/admin/testimonials" },
            ].map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="group flex items-center justify-between gap-4 py-3 text-navy/70 transition-colors hover:text-gold-deep"
                >
                  {item.label}
                  <ArrowUpRight className="size-3.5 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <section className="border border-navy/10 bg-ivory p-6">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-[0.58rem] font-semibold uppercase tracking-[0.18em] text-gold-deep">
              Residences
            </p>
            <h2 className="mt-2 font-serif text-2xl text-navy">Fact sheet status</h2>
          </div>
          <Link
            href="/admin/properties"
            className="text-[0.58rem] font-semibold uppercase tracking-[0.16em] text-navy/60 transition-colors hover:text-gold-deep"
          >
            View all
          </Link>
        </div>
        <div className="mt-5 overflow-x-auto">
          <table className="w-full min-w-[40rem] text-left text-sm">
            <thead>
              <tr className="border-b border-navy/10 text-[0.55rem] font-semibold uppercase tracking-[0.14em] text-navy/45">
                <th className="pb-2 pr-4 font-semibold">Residence</th>
                <th className="pb-2 pr-4 font-semibold">Area</th>
                <th className="pb-2 pr-4 font-semibold">Beds</th>
                <th className="pb-2 pr-4 font-semibold">Guests</th>
                <th className="pb-2 pr-4 font-semibold">Rate</th>
                <th className="pb-2 font-semibold">Amenities</th>
              </tr>
            </thead>
            <tbody>
              {properties.slice(0, 6).map((property) => (
                <tr key={property.slug} className="border-b border-navy/6 last:border-0">
                  <td className="py-3 pr-4">
                    <Link
                      href={`/admin/properties/${property.slug}`}
                      className="text-navy transition-colors hover:text-gold-deep"
                    >
                      {property.title}
                    </Link>
                  </td>
                  <td className="py-3 pr-4 text-navy/55">{property.areaName}</td>
                  <td className="py-3 pr-4 text-navy/55">{property.bedrooms ?? "—"}</td>
                  <td className="py-3 pr-4 text-navy/55">{property.maxGuests ?? "—"}</td>
                  <td className="py-3 pr-4 text-navy/55">
                    {property.nightlyPrice === null
                      ? "On request"
                      : `${property.currency} ${property.nightlyPrice}`}
                  </td>
                  <td className="py-3 text-navy/55">{property.amenitySlugs.length}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
