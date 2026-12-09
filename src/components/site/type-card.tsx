import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { countLabel } from "@/lib/format";
import type { PropertyType } from "@/lib/content/types";

export function TypeCard({ type }: { type: PropertyType }) {
  if (!type.image) return null;

  return (
    <Link
      href={`/property-type/${type.slug}`}
      className="group grid overflow-hidden border border-navy/12 bg-paper md:grid-cols-[1.15fr_0.85fr]"
    >
      <div className="relative aspect-[16/10] overflow-hidden md:aspect-auto md:min-h-[22rem]">
        <Image
          src={type.image.src}
          alt={type.image.alt}
          fill
          placeholder="blur"
          blurDataURL={type.image.blurDataURL}
          sizes="(min-width: 768px) 55vw, 100vw"
          className="object-cover transition-transform duration-[1000ms] group-hover:scale-[1.035]"
        />
      </div>
      <div className="flex flex-col justify-between p-6 md:p-9">
        <div>
          <p className="eyebrow">{countLabel(type.propertyCount, "residence")}</p>
          <h3 className="mt-4 font-serif text-4xl tracking-[-0.02em] text-navy">{type.name}</h3>
          <p className="mt-4 text-sm leading-relaxed text-navy/70">{type.description}</p>
        </div>
        <div className="mt-8 flex items-center justify-between border-t border-navy/12 pt-4 text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-navy">
          Browse {type.name}
          <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </div>
      </div>
    </Link>
  );
}
