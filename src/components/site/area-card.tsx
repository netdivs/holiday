"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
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
  const cardRef = useRef<HTMLAnchorElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useRef(false);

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
    
    if (!card || !image || prefersReducedMotion.current) return;

    const ctx = gsap.context(() => {
      gsap.set(image, { scale: 1 });

      const tl = gsap.timeline({ paused: true, defaults: { ease: "expo.out", duration: 0.9 } });
      
      tl.to(image, { scale: 1.06 }, 0)
        .to(card.querySelector(".area-content"), { y: -8 }, 0);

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
      href={`/areas/${area.slug}`}
      className={cn("group relative block overflow-hidden bg-navy", tall && "md:h-full", className)}
      aria-label={`${area.name} — ${countLabel(area.propertyCount, "residence")}`}
    >
      <div
        ref={imageRef}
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
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/90 via-navy-deep/20 to-transparent" />
      </div>

      <div className="area-content absolute inset-x-0 bottom-0 p-5 text-ivory md:p-6">
        <p className="text-[0.58rem] font-medium uppercase tracking-[0.18em] text-gold">
          {area.kind === "collection" ? "Curated collection" : countLabel(area.propertyCount, "residence")}
        </p>
        <div className="mt-2 flex items-end justify-between gap-4">
          <h3 className="font-serif text-[1.7rem] leading-none tracking-[-0.01em] md:text-[2rem]">
            {area.name}
          </h3>
          <ArrowUpRight className="mb-0.5 size-4 shrink-0 text-ivory/60 transition-all duration-500 ease-[cubic-bezier(0.22,0.61,0.36,1)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-gold" aria-hidden="true" />
        </div>
        <p className="mt-2 max-w-sm text-xs leading-relaxed text-ivory/55">
          {area.shortDescription}
        </p>
      </div>
    </Link>
  );
}