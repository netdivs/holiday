"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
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
  const label = property.collectionSlugs.includes("burj-khalifa-properties")
    ? "Burj Khalifa Properties"
    : property.areaName;
  const cardRef = useRef<HTMLAnchorElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useRef(false);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    gsap.registerPlugin(ScrollTrigger);
    prefersReducedMotion.current = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
  }, []);

  useEffect(() => {
    const card = cardRef.current;
    const image = imageRef.current;
    const overlay = overlayRef.current;
    
    if (!card || !image || prefersReducedMotion.current) return;

    const ctx = gsap.context(() => {
      gsap.set(image, { scale: 1 });
      gsap.set(overlay, { scaleX: 1, transformOrigin: "left center" });

      const tl = gsap.timeline({ paused: true, defaults: { ease: "expo.out", duration: 0.8 } });
      
      tl.to(image, { scale: 1.05 }, 0)
        .to(overlay, { scaleX: 0, transformOrigin: "right center", duration: 0.6, ease: "expo.inOut" }, 0)
        .to(card.querySelector(".card-content"), { y: -8 }, 0);

      card.addEventListener("mouseenter", () => tl.play());
      card.addEventListener("mouseleave", () => tl.reverse());

      return () => {
        card.removeEventListener("mouseenter", () => tl.play());
        card.removeEventListener("mouseleave", () => tl.reverse());
        tl.kill();
      };
    }, card);

    return () => ctx.revert();
  }, []);

  return (
    <Link
      ref={cardRef}
      href={`/property/${property.slug}`}
      className={cn("group block min-w-0", className)}
      aria-label={`${property.title}, ${property.areaName}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative overflow-hidden bg-sand">
        <div
          ref={imageRef}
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
            className="object-cover"
          />
          <div
            ref={overlayRef}
            className="absolute inset-0 bg-gradient-to-t from-navy/40 via-navy/10 to-transparent opacity-60"
            aria-hidden="true"
          />
        </div>

        <span className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm px-3 py-1.5 text-[0.55rem] font-semibold uppercase tracking-[0.16em] text-navy">
          {label}
        </span>
        <span className="absolute right-4 bottom-4 text-[0.6rem] font-medium tracking-[0.12em] text-ivory/90">
          {formatPrice(property)}
        </span>
      </div>

      <div className="card-content pt-5">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <p className="eyebrow">{property.areaName}</p>
            <h3 className="mt-2 font-serif text-[1.55rem] leading-tight tracking-[-0.01em] text-navy transition-colors group-hover:text-gold-deep">
              {property.title}
            </h3>
          </div>
          <ArrowUpRight className="mt-1 size-4 shrink-0 text-navy/70 transition-all duration-500 ease-[cubic-bezier(0.22,0.61,0.36,1)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-gold-deep" aria-hidden="true" />
        </div>

        <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-navy/70">
          {property.shortDescription}
        </p>

        <div className="mt-5 flex items-center justify-between gap-4 border-t border-navy/12 pt-3 text-[0.62rem] font-medium uppercase tracking-[0.13em] text-navy/70">
          <span className="truncate">
            {facts.length > 0 ? facts.join(" · ") : property.propertyTypeName}
          </span>
          <span className="shrink-0 text-gold-deep">Enquire for details</span>
        </div>
      </div>
    </Link>
  );
}