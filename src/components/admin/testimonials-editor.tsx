"use client";

import { useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { saveTestimonialsAction } from "@/lib/actions/admin";
import type { Testimonial } from "@/lib/cms/overrides";

const inputClass =
  "mt-1.5 h-11 w-full border border-navy/15 bg-white px-3 text-sm text-navy outline-none transition-colors focus:border-gold-deep";
const areaClass =
  "mt-1.5 min-h-24 w-full resize-y border border-navy/15 bg-white px-3 py-2.5 text-sm leading-relaxed text-navy outline-none transition-colors focus:border-gold-deep";
const labelClass = "text-[0.55rem] font-semibold uppercase tracking-[0.16em] text-navy/50";

function blank(order: number): Testimonial {
  return {
    id: `testimonial-${Date.now()}-${order}`,
    quote: "",
    name: "",
    detail: "",
    rating: 5,
    published: true,
    order,
  };
}

export function TestimonialsEditor({ initial }: { initial: Testimonial[] }) {
  const [items, setItems] = useState<Testimonial[]>(initial);

  function update<K extends keyof Testimonial>(index: number, key: K, value: Testimonial[K]) {
    setItems((current) =>
      current.map((item, itemIndex) =>
        itemIndex === index ? { ...item, [key]: value } : item,
      ),
    );
  }

  function add() {
    setItems((current) => [...current, blank(current.length + 1)]);
  }

  function remove(index: number) {
    setItems((current) => current.filter((_, itemIndex) => itemIndex !== index));
  }

  const payload = JSON.stringify(
    items.filter((item) => item.quote.trim() && item.name.trim()),
  );

  return (
    <form action={saveTestimonialsAction} className="mt-6 space-y-3">
      <input type="hidden" name="payload" value={payload} />

      {items.length === 0 ? (
        <p className="border border-dashed border-navy/20 bg-ivory px-4 py-8 text-center text-sm text-navy/50">
          No guest notes yet. Add one only when you have a real, permissioned quote.
        </p>
      ) : null}

      {items.map((item, index) => (
        <div key={item.id} className="border border-navy/10 bg-ivory p-4 md:p-5">
          <div className="flex items-center justify-between">
            <p className="text-[0.55rem] font-semibold uppercase tracking-[0.16em] text-navy/40">
              Guest note {index + 1}
            </p>
            <button
              type="button"
              onClick={() => remove(index)}
              className="inline-flex items-center gap-1 text-[0.55rem] font-semibold uppercase tracking-[0.14em] text-navy/40 transition-colors hover:text-red-700"
            >
              <Trash2 className="size-3" aria-hidden="true" />
              Remove
            </button>
          </div>

          <label className="mt-3 block">
            <span className={labelClass}>Quote</span>
            <textarea
              value={item.quote}
              onChange={(event) => update(index, "quote", event.target.value)}
              className={areaClass}
            />
          </label>

          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <label className="block">
              <span className={labelClass}>Guest name</span>
              <input
                value={item.name}
                onChange={(event) => update(index, "name", event.target.value)}
                className={inputClass}
              />
            </label>
            <label className="block">
              <span className={labelClass}>Detail (optional)</span>
              <input
                value={item.detail ?? ""}
                onChange={(event) => update(index, "detail", event.target.value)}
                placeholder="e.g. Stayed in Marina, March 2026"
                className={inputClass}
              />
            </label>
            <label className="block">
              <span className={labelClass}>Rating</span>
              <select
                value={item.rating ?? 5}
                onChange={(event) => update(index, "rating", Number(event.target.value))}
                className={inputClass}
              >
                {[5, 4, 3, 2, 1].map((rating) => (
                  <option key={rating} value={rating}>
                    {rating} star{rating === 1 ? "" : "s"}
                  </option>
                ))}
              </select>
            </label>
            <label className="block">
              <span className={labelClass}>Display order</span>
              <input
                type="number"
                min={1}
                value={item.order}
                onChange={(event) => update(index, "order", Number(event.target.value))}
                className={inputClass}
              />
            </label>
          </div>

          <label className="mt-3 flex items-center gap-3">
            <input
              type="checkbox"
              checked={item.published}
              onChange={(event) => update(index, "published", event.target.checked)}
              className="size-4 accent-[#9d7d4a]"
            />
            <span className="text-sm text-navy/70">Published on the website</span>
          </label>
        </div>
      ))}

      <button
        type="button"
        onClick={add}
        className="inline-flex h-10 items-center gap-1.5 border border-navy/15 px-4 text-[0.58rem] font-semibold uppercase tracking-[0.16em] text-navy/60 transition-colors hover:border-navy hover:text-navy"
      >
        <Plus className="size-3.5" aria-hidden="true" />
        Add guest note
      </button>

      <div className="flex items-center justify-between gap-4 border-t border-navy/10 pt-5">
        <p className="text-[0.68rem] leading-relaxed text-navy/45">
          The guest notes section is hidden on the homepage until at least one note is published.
        </p>
        <button
          type="submit"
          className="inline-flex h-11 shrink-0 items-center justify-center bg-navy px-6 text-[0.6rem] font-semibold uppercase tracking-[0.16em] text-ivory transition-colors hover:bg-gold-deep hover:text-navy-deep"
        >
          Save guest notes
        </button>
      </div>
    </form>
  );
}
