"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { ArrowRight, ChevronDown, Search } from "lucide-react";

type Option = { name: string; slug: string };

export function FindStay({
  areas,
  types,
  total,
  capabilities,
}: {
  areas: Option[];
  types: Option[];
  total: number;
  capabilities: { guests: boolean; bedrooms: boolean; price: boolean };
}) {
  const router = useRouter();
  const [area, setArea] = useState("");
  const [type, setType] = useState("");
  const [guests, setGuests] = useState("");
  const [beds, setBeds] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");

  const hasValues = Boolean(area || type || guests || beds || minPrice || maxPrice);

  function reset() {
    setArea("");
    setType("");
    setGuests("");
    setBeds("");
    setMinPrice("");
    setMaxPrice("");
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const params = new URLSearchParams();
    if (area) params.set("area", area);
    if (type) params.set("type", type);
    if (guests) params.set("guests", guests);
    if (beds) params.set("beds", beds);
    if (minPrice) params.set("minPrice", minPrice);
    if (maxPrice) params.set("maxPrice", maxPrice);
    router.push(`/properties${params.size ? `?${params.toString()}` : ""}`);
  }

  const fieldClass =
    "min-h-11 w-full appearance-none border-0 bg-transparent py-1 text-base text-navy outline-none sm:text-sm";
  const labelClass =
    "text-[0.56rem] font-semibold uppercase tracking-[0.18em] text-navy/55";
  const fieldWrapper =
    "flex flex-col gap-1.5 border-b border-navy/10 px-5 py-4 sm:border-b-0 sm:border-r";

  return (
    <form
      onSubmit={onSubmit}
      className="border border-t-gold/80 border-navy/10 bg-ivory shadow-[0_34px_90px_-52px_rgba(15,23,34,0.5)]"
      aria-label="Find a residence"
    >
      <div className="grid lg:grid-cols-[minmax(0,13.5rem)_1fr_auto]">
        <div className="hidden flex-col justify-center border-b border-navy/10 px-6 py-5 lg:flex lg:border-b-0 lg:border-r">
          <p className="font-serif text-2xl leading-tight tracking-[-0.01em] text-navy">
            Find your stay.
          </p>
          <p className="mt-1.5 text-xs leading-relaxed text-navy/55">
            {total} residences across {areas.length} Dubai addresses.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[repeat(auto-fit,minmax(9rem,1fr))]">
          <label className={fieldWrapper}>
            <span className={labelClass}>Area</span>
            <span className="relative">
              <select
                value={area}
                onChange={(event) => setArea(event.target.value)}
                className={`${fieldClass} pr-6`}
              >
                <option value="">Any area</option>
                {areas.map((option) => (
                  <option key={option.slug} value={option.slug}>
                    {option.name}
                  </option>
                ))}
              </select>
              <ChevronDown
                className="pointer-events-none absolute top-1/2 right-0 size-3.5 -translate-y-1/2 text-navy/35"
                aria-hidden="true"
              />
            </span>
          </label>

          <label className={fieldWrapper}>
            <span className={labelClass}>Property type</span>
            <span className="relative">
              <select
                value={type}
                onChange={(event) => setType(event.target.value)}
                className={`${fieldClass} pr-6`}
              >
                <option value="">Any type</option>
                {types.map((option) => (
                  <option key={option.slug} value={option.slug}>
                    {option.name}
                  </option>
                ))}
              </select>
              <ChevronDown
                className="pointer-events-none absolute top-1/2 right-0 size-3.5 -translate-y-1/2 text-navy/35"
                aria-hidden="true"
              />
            </span>
          </label>

          {capabilities.guests ? (
            <label className={fieldWrapper}>
              <span className={labelClass}>Guests</span>
              <span className="relative">
                <select
                  value={guests}
                  onChange={(event) => setGuests(event.target.value)}
                  className={`${fieldClass} pr-6`}
                >
                  <option value="">Any number</option>
                  {[1, 2, 3, 4, 5, 6, 8, 10].map((value) => (
                    <option key={value} value={value}>
                      {value} {value === 1 ? "guest" : "guests"}+
                    </option>
                  ))}
                </select>
                <ChevronDown
                  className="pointer-events-none absolute top-1/2 right-0 size-3.5 -translate-y-1/2 text-navy/35"
                  aria-hidden="true"
                />
              </span>
            </label>
          ) : null}

          {capabilities.bedrooms ? (
            <label className={fieldWrapper}>
              <span className={labelClass}>Bedrooms</span>
              <span className="relative">
                <select
                  value={beds}
                  onChange={(event) => setBeds(event.target.value)}
                  className={`${fieldClass} pr-6`}
                >
                  <option value="">Any number</option>
                  {[1, 2, 3, 4, 5].map((value) => (
                    <option key={value} value={value}>
                      {value}+ {value === 1 ? "bedroom" : "bedrooms"}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  className="pointer-events-none absolute top-1/2 right-0 size-3.5 -translate-y-1/2 text-navy/35"
                  aria-hidden="true"
                />
              </span>
            </label>
          ) : null}

          {capabilities.price ? (
            <>
              <label className={fieldWrapper}>
                <span className={labelClass}>Min rate (AED)</span>
                <input
                  type="number"
                  min={0}
                  inputMode="numeric"
                  value={minPrice}
                  onChange={(event) => setMinPrice(event.target.value)}
                  placeholder="Any"
                  className={fieldClass}
                />
              </label>
              <label className={fieldWrapper}>
                <span className={labelClass}>Max rate (AED)</span>
                <input
                  type="number"
                  min={0}
                  inputMode="numeric"
                  value={maxPrice}
                  onChange={(event) => setMaxPrice(event.target.value)}
                  placeholder="Any"
                  className={fieldClass}
                />
              </label>
            </>
          ) : null}
        </div>

        <div className="flex items-stretch border-t border-navy/10 lg:border-t-0 lg:border-l">
          <button
            type="submit"
            className="group flex min-h-16 w-full items-center justify-center gap-2.5 bg-navy px-8 py-4 text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-ivory transition-colors hover:bg-gold-deep hover:text-navy-deep"
          >
            <Search className="size-3.5" aria-hidden="true" />
            Search residences
            <ArrowRight
              className="size-3.5 transition-transform duration-300 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </button>
        </div>
      </div>

      <div className="flex flex-col gap-1 border-t border-navy/10 px-5 py-3.5 text-[0.62rem] tracking-wide text-navy/55 sm:flex-row sm:items-center sm:justify-between">
        <p>Rates, availability and residence details are confirmed directly.</p>
        {hasValues ? (
          <button
            type="button"
            onClick={reset}
            className="inline-flex min-h-8 items-center text-[0.58rem] font-semibold uppercase tracking-[0.14em] text-navy/60 underline-offset-4 transition-colors hover:text-gold-deep hover:underline"
          >
            Clear search
          </button>
        ) : null}
      </div>
    </form>
  );
}
