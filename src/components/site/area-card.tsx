import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { countLabel } from "@/lib/format";
import type { Area } from "@/lib/content/types";
import { cn } from "@/lib/utils";

interface AreaCardProps {
  area: Area;
  priority?: boolean;
  className?: string;
  tall?: boolean;
  wide?: boolean;
}

export function AreaCard({
  area,
  priority = false,
  className,
  tall = false,
  wide = false,
}: AreaCardProps) {
  return (
    <Link
      href={`/areas/${area.slug}`}
      className={cn(
        "group relative block overflow-hidden bg-navy",
        tall && "md:h-full",
        className,
      )}
      aria-label={`${area.name} — ${countLabel(area.propertyCount, "residence")}`}
    >
      <div
        className={cn(
          "relative overflow-hidden",
          tall && "aspect-[3/4] md:aspect-auto md:h-full",
          wide && "aspect-[16/10]",
          !tall && !wide && "aspect-[4/5]",
        )}
      >
        <Image
          src={area.cover.src}
          alt={area.cover.alt}
          fill
          priority={priority}
          placeholder="blur"
          blurDataURL={area.cover.blurDataURL}
          sizes={
            tall
              ? "(min-width: 1024px) 50vw, 100vw"
              : wide
                ? "(min-width: 1024px) 50vw, 100vw"
                : "(min-width: 1024px) 25vw, 100vw"
          }
          className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,0.61,0.36,1)] group-hover:scale-[1.05]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/90 via-navy-deep/20 to-transparent" />
      </div>

      <div className="absolute inset-x-0 bottom-0 p-4 text-ivory transition-transform duration-500 ease-[cubic-bezier(0.22,0.61,0.36,1)] group-hover:-translate-y-1 sm:p-5 md:p-6">
        <p className="text-[0.52rem] font-medium uppercase tracking-[0.16em] text-gold sm:text-[0.58rem]">
          {area.kind === "collection"
            ? "Curated collection"
            : countLabel(area.propertyCount, "residence")}
        </p>
        <div className="mt-2 flex items-end justify-between gap-3">
          <h3 className="line-clamp-2 font-serif text-[1.35rem] leading-[1.05] tracking-[-0.01em] sm:text-[1.7rem] md:text-[2rem]">
            {area.name}
          </h3>
          <ArrowUpRight
            className="mb-0.5 size-4 shrink-0 text-ivory/60 transition-all duration-500 ease-[cubic-bezier(0.22,0.61,0.36,1)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-gold"
            aria-hidden="true"
          />
        </div>
        <p className="mt-2 hidden line-clamp-2 max-w-sm text-xs leading-relaxed text-ivory/55 sm:block">
          {area.shortDescription}
        </p>
      </div>
    </Link>
  );
}
