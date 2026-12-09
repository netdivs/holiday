"use client";

import { useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { saveFaqsAction } from "@/lib/actions/admin";

type Faq = { question: string; answer: string };

const inputClass =
  "mt-1.5 h-11 w-full border border-navy/15 bg-white px-3 text-sm text-navy outline-none transition-colors focus:border-gold-deep";
const areaClass =
  "mt-1.5 min-h-24 w-full resize-y border border-navy/15 bg-white px-3 py-2.5 text-sm leading-relaxed text-navy outline-none transition-colors focus:border-gold-deep";
const labelClass = "text-[0.55rem] font-semibold uppercase tracking-[0.16em] text-navy/50";

export function FaqEditor({ initial }: { initial: Faq[] }) {
  const [items, setItems] = useState<Faq[]>(
    initial.length > 0 ? initial : [{ question: "", answer: "" }],
  );

  function update(index: number, key: keyof Faq, value: string) {
    setItems((current) =>
      current.map((item, itemIndex) =>
        itemIndex === index ? { ...item, [key]: value } : item,
      ),
    );
  }

  function add() {
    setItems((current) => [...current, { question: "", answer: "" }]);
  }

  function remove(index: number) {
    setItems((current) => current.filter((_, itemIndex) => itemIndex !== index));
  }

  const payload = JSON.stringify(
    items.filter((item) => item.question.trim() && item.answer.trim()),
  );

  return (
    <form action={saveFaqsAction} className="mt-6 space-y-3">
      <input type="hidden" name="payload" value={payload} />

      {items.map((item, index) => (
        <div key={index} className="border border-navy/10 bg-ivory p-4 md:p-5">
          <div className="flex items-center justify-between">
            <p className="text-[0.55rem] font-semibold uppercase tracking-[0.16em] text-navy/40">
              Question {index + 1}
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
            <span className={labelClass}>Question</span>
            <input
              value={item.question}
              onChange={(event) => update(index, "question", event.target.value)}
              className={inputClass}
            />
          </label>
          <label className="mt-3 block">
            <span className={labelClass}>Answer</span>
            <textarea
              value={item.answer}
              onChange={(event) => update(index, "answer", event.target.value)}
              className={areaClass}
            />
          </label>
        </div>
      ))}

      <button
        type="button"
        onClick={add}
        className="inline-flex h-10 items-center gap-1.5 border border-navy/15 px-4 text-[0.58rem] font-semibold uppercase tracking-[0.16em] text-navy/60 transition-colors hover:border-navy hover:text-navy"
      >
        <Plus className="size-3.5" aria-hidden="true" />
        Add question
      </button>

      <div className="flex items-center justify-between gap-4 border-t border-navy/10 pt-5">
        <p className="text-[0.68rem] leading-relaxed text-navy/45">
          Empty rows are ignored. These questions appear on the homepage and the FAQ page.
        </p>
        <button
          type="submit"
          className="inline-flex h-11 shrink-0 items-center justify-center bg-navy px-6 text-[0.6rem] font-semibold uppercase tracking-[0.16em] text-ivory transition-colors hover:bg-gold-deep hover:text-navy-deep"
        >
          Save FAQs
        </button>
      </div>
    </form>
  );
}
