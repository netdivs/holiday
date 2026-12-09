"use client";

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { cn } from "@/lib/utils";

export function FaqAccordion({
  items,
  tone = "dark",
}: {
  items: { question: string; answer: string }[];
  tone?: "dark" | "light";
}) {
  return (
    <Accordion
      type="single"
      collapsible
      className={cn(
        "border-t",
        tone === "dark" ? "border-navy/15" : "border-ivory/18",
      )}
    >
      {items.map((item, index) => (
        <AccordionItem
          key={item.question}
          value={`item-${index}`}
          className={cn(
            "border-b",
            tone === "dark" ? "border-navy/15" : "border-ivory/18",
          )}
        >
          <AccordionTrigger
            className={cn(
              "py-5 text-left font-serif text-xl leading-snug tracking-[-0.01em] hover:no-underline md:text-2xl",
              tone === "dark" ? "text-navy hover:text-gold-deep" : "text-ivory hover:text-gold",
            )}
          >
            {item.question}
          </AccordionTrigger>
          <AccordionContent
            className={cn(
              "max-w-2xl pb-6 text-sm leading-relaxed",
              tone === "dark" ? "text-navy/70" : "text-ivory/60",
            )}
          >
            {item.answer}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
