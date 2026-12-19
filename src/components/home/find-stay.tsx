"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { ChevronDown, Search } from "lucide-react";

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
  const [error, setError] = useState<string | null>(null);

  const hasValues = Boolean(area || type || guests || beds || minPrice || maxPrice);
  const guestCount = guests ? Number(guests) : 0;

  function reset() {
    setArea("");
    setType("");
    setGuests("");
    setBeds("");
    setMinPrice("");
    setMaxPrice("");
    setError(null);
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (minPrice && maxPrice && Number(minPrice) > Number(maxPrice)) {
      setError("The minimum rate must be lower than the maximum rate.");
      return;
    }

    setError(null);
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
    "min-h-12 w-full appearance-none bg-transparent pr-8 text-[0.98rem] text-navy outline-none placeholder:text-navy/45";
  const labelClass =
    "block text-[0.56rem] font-semibold uppercase tracking-[0.16em] text-navy/45";
  const cellClass =
    "group relative flex min-w-0 items-center border-b border-navy/10 px-4 py-3 transition-colors hover:bg-paper/50 focus-within:bg-paper/50 md:border-b-0 md:border-r md:px-6";

  return (
    <div className="mx-auto w-full max-w-5xl">
      <form
        onSubmit={onSubmit}
        aria-label="Find a residence"
        className="border border-ivory/70 bg-ivory shadow-[0_28px_80px_-40px_rgba(15,23,34,0.65)]"
      >
        <div className="grid md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)_auto]">
          <label className={cellClass}>
            <span className="min-w-0 flex-1">
              <span className={labelClass}>Area</span>
              <select
                name="area"
                value={area}
                onChange={(event) => setArea(event.target.value)}
                className={fieldClass}
              >
                <option value="">Any area in Dubai</option>
                {areas.map((option) => (
                  <option key={option.slug} value={option.slug}>
                    {option.name}
                  </option>
                ))}
              </select>
            </span>
            <ChevronDown
              className="pointer-events-none absolute right-4 top-1/2 mt-2 size-4 -translate-y-1/2 text-navy/35 md:right-6"
              aria-hidden="true"
            />
          </label>

          {capabilities.guests ? (
            <label className={cellClass}>
              <span className="min-w-0 flex-1">
                <span className={labelClass}>Guests</span>
                <select
                  name="guests"
                  value={guests}
                  onChange={(event) => setGuests(event.target.value)}
                  className={fieldClass}
                >
                  <option value="">Any guests</option>
                  {[1, 2, 3, 4, 5, 6, 8, 10].map((value) => (
                    <option key={value} value={value}>
                      {value} {value === 1 ? "guest" : "guests"}
                    </option>
                  ))}
                </select>
              </span>
              <ChevronDown
                className="pointer-events-none absolute right-4 top-1/2 mt-2 size-4 -translate-y-1/2 text-navy/35 md:right-6"
                aria-hidden="true"
              />
            </label>
          ) : (
            <label className={cellClass}>
              <span className="min-w-0 flex-1">
                <span className={labelClass}>Residence type</span>
                <select
                  name="type"
                  value={type}
                  onChange={(event) => setType(event.target.value)}
                  className={fieldClass}
                >
                  <option value="">Any residence</option>
                  {types.map((option) => (
                    <option key={option.slug} value={option.slug}>
                      {option.name}
                    </option>
                  ))}
                </select>
              </span>
              <ChevronDown
                className="pointer-events-none absolute right-4 top-1/2 mt-2 size-4 -translate-y-1/2 text-navy/35 md:right-6"
                aria-hidden="true"
              />
            </label>
          )}

          <div className="p-2 md:p-2.5">
            <button
              type="submit"
              className="group flex min-h-14 w-full items-center justify-center gap-2.5 bg-navy px-8 text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-ivory transition-colors hover:bg-gold-deep hover:text-navy-deep md:min-w-[11.5rem]"
            >
              <Search className="size-4" aria-hidden="true" />
              Search
            </button>
          </div>
        </div>

        {capabilities.bedrooms || capabilities.price ? (
          <details className="group border-t border-navy/10">
            <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 px-4 py-3 text-[0.6rem] font-semibold uppercase tracking-[0.16em] text-navy/55 transition-colors hover:text-gold-deep md:px-6 [&::-webkit-details-marker]:hidden">
              <span>More options</span>
              <span className="inline-block transition-transform group-open:rotate-45" aria-hidden="true">
                +
              </span>
            </summary>
            <div className="grid gap-4 border-t border-navy/10 px-4 py-5 sm:grid-cols-2 md:px-6 lg:grid-cols-4">
              {capabilities.guests ? (
                <label className="flex flex-col gap-2">
                  <span className={labelClass}>Residence type</span>
                  <span className="relative border-b border-navy/15">
                    <select
                      name="type"
                      value={type}
                      onChange={(event) => setType(event.target.value)}
                      className={`${fieldClass} min-h-10 text-sm`}
                    >
                      <option value="">Any residence</option>
                      {types.map((option) => (
                        <option key={option.slug} value={option.slug}>
                          {option.name}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="pointer-events-none absolute right-0 top-1/2 size-3.5 -translate-y-1/2 text-navy/35" aria-hidden="true" />
                  </span>
                </label>
              ) : null}

              {capabilities.bedrooms ? (
                <label className="flex flex-col gap-2">
                  <span className={labelClass}>Bedrooms</span>
                  <span className="relative border-b border-navy/15">
                    <select
                      name="beds"
                      value={beds}
                      onChange={(event) => setBeds(event.target.value)}
                      className={`${fieldClass} min-h-10 text-sm`}
                    >
                      <option value="">Any number</option>
                      {[1, 2, 3, 4, 5].map((value) => (
                        <option key={value} value={value}>
                          {value}+ {value === 1 ? "bedroom" : "bedrooms"}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="pointer-events-none absolute right-0 top-1/2 size-3.5 -translate-y-1/2 text-navy/35" aria-hidden="true" />
                  </span>
                </label>
              ) : null}

              {capabilities.price ? (
                <>
                  <label className="flex flex-col gap-2">
                    <span className={labelClass}>Min rate (AED)</span>
                    <input
                      name="minPrice"
                      type="number"
                      min={0}
                      inputMode="numeric"
                      value={minPrice}
                      onChange={(event) => setMinPrice(event.target.value)}
                      placeholder="Any"
                      className="min-h-10 border-b border-navy/15 bg-transparent text-sm text-navy outline-none placeholder:text-navy/45"
                    />
                  </label>
                  <label className="flex flex-col gap-2">
                    <span className={labelClass}>Max rate (AED)</span>
                    <input
                      name="maxPrice"
                      type="number"
                      min={0}
                      inputMode="numeric"
                      value={maxPrice}
                      onChange={(event) => setMaxPrice(event.target.value)}
                      placeholder="Any"
                      className="min-h-10 border-b border-navy/15 bg-transparent text-sm text-navy outline-none placeholder:text-navy/45"
                    />
                  </label>
                </>
              ) : null}
            </div>
          </details>
        ) : null}
      </form>

      <div className="mt-4 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-center text-[0.6rem] tracking-wide text-ivory/80 [text-shadow:0_1px_14px_rgba(15,23,34,0.55)] sm:mt-3 sm:gap-x-4 sm:text-[0.62rem] sm:text-left">
        <span>{total} residences across {areas.length} Dubai addresses</span>
        <span className="hidden size-1 rounded-full bg-gold/70 sm:block" aria-hidden="true" />
        <Link
          href="/properties"
          className="underline decoration-ivory/30 underline-offset-4 transition-colors hover:text-gold hover:decoration-gold/60"
        >
          Browse all residences
        </Link>
        {hasValues ? (
          <button
            type="button"
            onClick={reset}
            className="underline decoration-ivory/30 underline-offset-4 transition-colors hover:text-gold hover:decoration-gold/60"
          >
            Clear
          </button>
        ) : null}
        {guestCount > 0 ? <span className="sr-only">{guestCount} guests selected</span> : null}
      </div>

      {error ? (
        <p
          role="alert"
          className="mx-auto mt-3 max-w-xl border border-[#e6a596]/25 bg-navy-deep/60 px-4 py-3 text-center text-xs text-[#f0c2b8]"
        >
          {error}
        </p>
      ) : null}
    </div>
  );
}
