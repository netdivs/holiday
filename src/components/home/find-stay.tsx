"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { ArrowRight, Search } from "lucide-react";

type Option = { name: string; slug: string };

export function FindStay({
  areas,
  total,
  capabilities,
}: {
  areas: Option[];
  total: number;
  capabilities: { guests: boolean; bedrooms: boolean };
}) {
  const router = useRouter();
  const [area, setArea] = useState("");
  const [guests, setGuests] = useState("");
  const [beds, setBeds] = useState("");

  const fieldCount = 1 + (capabilities.guests ? 1 : 0) + (capabilities.bedrooms ? 1 : 0);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const params = new URLSearchParams();
    if (area) params.set("area", area);
    if (guests) params.set("guests", guests);
    if (beds) params.set("beds", beds);
    router.push(`/properties${params.size ? `?${params.toString()}` : ""}`);
  }

  return (
    <form
      onSubmit={onSubmit}
      className="border border-navy/12 bg-white shadow-[0_30px_80px_-45px_rgba(15,23,34,0.4)]"
      aria-label="Find a residence"
    >
      <div className="grid lg:grid-cols-[auto_1fr_auto]">
        <div className="hidden max-w-[13rem] flex-col justify-center border-b border-navy/10 px-6 py-5 lg:flex lg:border-b-0 lg:border-r">
          <p className="eyebrow">Find your stay</p>
          <p className="mt-1.5 text-xs leading-relaxed text-navy/60">
            {total} residences across seven Dubai addresses.
          </p>
        </div>

        <div
          className={
            fieldCount === 1
              ? "grid grid-cols-1"
              : fieldCount === 2
                ? "grid grid-cols-1 sm:grid-cols-2"
                : "grid grid-cols-1 sm:grid-cols-3"
          }
        >
          <label className="flex flex-col gap-1.5 border-b border-navy/10 px-5 py-4 sm:border-b-0 sm:border-r">
            <span className="text-[0.56rem] font-semibold uppercase tracking-[0.18em] text-navy/60">
              Area
            </span>
            <select
              value={area}
              onChange={(event) => setArea(event.target.value)}
              className="w-full appearance-none bg-transparent py-1 text-sm text-navy outline-none"
            >
              <option value="">Any area</option>
              {areas.map((option) => (
                <option key={option.slug} value={option.slug}>
                  {option.name}
                </option>
              ))}
            </select>
          </label>

          {capabilities.guests ? (
            <label className="flex flex-col gap-1.5 border-b border-navy/10 px-5 py-4 sm:border-b-0 sm:border-r">
              <span className="text-[0.56rem] font-semibold uppercase tracking-[0.18em] text-navy/60">
                Guests
              </span>
              <select
                value={guests}
                onChange={(event) => setGuests(event.target.value)}
                className="w-full appearance-none bg-transparent py-1 text-sm text-navy outline-none"
              >
                <option value="">Any number</option>
                {[1, 2, 3, 4, 5, 6, 8, 10].map((value) => (
                  <option key={value} value={value}>
                    {value} {value === 1 ? "guest" : "guests"}+
                  </option>
                ))}
              </select>
            </label>
          ) : null}

          {capabilities.bedrooms ? (
            <label className="flex flex-col gap-1.5 px-5 py-4">
              <span className="text-[0.56rem] font-semibold uppercase tracking-[0.18em] text-navy/60">
                Bedrooms
              </span>
              <select
                value={beds}
                onChange={(event) => setBeds(event.target.value)}
                className="w-full appearance-none bg-transparent py-1 text-sm text-navy outline-none"
              >
                <option value="">Any number</option>
                {[1, 2, 3, 4, 5].map((value) => (
                  <option key={value} value={value}>
                    {value}+ {value === 1 ? "bedroom" : "bedrooms"}
                  </option>
                ))}
              </select>
            </label>
          ) : null}
        </div>

        <div className="flex items-stretch border-t border-navy/10 lg:border-t-0 lg:border-l">
          <button
            type="submit"
            className="group flex w-full items-center justify-center gap-2 bg-navy px-8 py-4 text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-ivory transition-colors hover:bg-gold-deep hover:text-navy-deep"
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

      <div className="flex flex-col gap-1 border-t border-navy/10 px-5 py-3 text-[0.62rem] tracking-wide text-navy/55 sm:flex-row sm:items-center sm:justify-between">
        <p>Rates, availability and residence details are confirmed directly.</p>
        <p className="hidden sm:block">No online booking or payment is taken on this site.</p>
      </div>
    </form>
  );
}
