import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { formatPrice, propertyFacts } from "@/lib/format";
import type { Property } from "@/lib/content/types";
import { cn } from "@/lib/utils";

interface PropertyCardProps {
  property: Property;
  priority?: boolean;
  className?: string;
  aspect?: "portrait" | "landscape" | "square";
  sizes?: string;
}

export function PropertyCard({
  property,
  priority = false,
  className,
  aspect = "portrait",
  sizes = "(min-width: 1280px) 30vw, (min-width: 768px) 45vw, 100vw",
}: PropertyCardProps) {
  const facts = propertyFacts(property);
  const collection = property.collectionSlugs.includes("burj-khalifa-properties")
    ? "Burj Khalifa collection"
    : property.propertyTypeName;

  return (
    <Link
      href={`/property/${property.slug}`}
      className={cn("group flex h-full min-w-0 flex-col", className)}
      aria-label={`${property.title}, ${property.areaName}`}
    >
      <div className="relative overflow-hidden bg-sand">
        <div
          className={cn(
            "relative overflow-hidden",
            aspect === "portrait" && "aspect-[4/5]",
            aspect === "landscape" && "aspect-[4/3]",
            aspect === "square" && "aspect-square",
          )}
        >
          <Image
            src={property.cover.src}
            alt={property.cover.alt}
            fill
            priority={priority}
            placeholder="blur"
            blurDataURL={property.cover.blurDataURL}
            sizes={sizes}
            className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,0.61,0.36,1)] group-hover:scale-[1.04] group-focus-visible:scale-[1.04]"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-navy/55 via-navy/10 to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-90 group-focus-visible:opacity-90"
            aria-hidden="true"
          />
        </div>

        <span className="absolute top-4 left-4 bg-white/95 px-3 py-1.5 text-[0.55rem] font-semibold uppercase tracking-[0.16em] text-navy backdrop-blur-sm">
          {property.areaName}
        </span>
        <span className="tabular absolute right-4 bottom-4 text-[0.6rem] font-medium tracking-[0.12em] text-ivory">
          {formatPrice(property)}
        </span>
      </div>

      <div className="flex flex-1 flex-col pt-5 transition-transform duration-500 ease-[cubic-bezier(0.22,0.61,0.36,1)] group-hover:-translate-y-1 group-focus-visible:-translate-y-1">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <p className="eyebrow">{collection}</p>
            <h3 className="mt-2 line-clamp-2 font-serif text-[1.55rem] leading-tight tracking-[-0.01em] text-navy transition-colors group-hover:text-gold-deep group-focus-visible:text-gold-deep">
              {property.title}
            </h3>
          </div>
          <ArrowUpRight
            className="mt-1 size-4 shrink-0 text-navy/70 transition-all duration-500 ease-[cubic-bezier(0.22,0.61,0.36,1)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-gold-deep group-focus-visible:-translate-y-0.5 group-focus-visible:translate-x-0.5 group-focus-visible:text-gold-deep"
            aria-hidden="true"
          />
        </div>

        <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-navy/70">
          {property.shortDescription}
        </p>

        <div className="mt-auto flex items-center justify-between gap-4 border-t border-navy/12 pt-3 text-[0.62rem] font-medium uppercase tracking-[0.13em] text-navy/70">
          <span className="truncate">
            {facts.length > 0 ? facts.join(" · ") : property.propertyTypeName}
          </span>
          <span className="shrink-0 text-gold-deep">View residence</span>
        </div>
      </div>
    </Link>
  );
}
