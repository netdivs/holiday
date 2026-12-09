import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, MapPin } from "lucide-react";
import { Container } from "@/components/site/container";
import { getAreas, getHeroContent } from "@/lib/content/queries";

export function HomeHero() {
  const hero = getHeroContent();
  const areas = getAreas();
  const communities = areas.filter((area) => area.kind === "community");
  const collection = areas.find((area) => area.kind === "collection");

  return (
    <section
      className="relative isolate overflow-hidden bg-navy-deep text-ivory"
      aria-labelledby="hero-title"
    >
      <div className="absolute inset-0 -z-10">
        <Image
          src={hero.image.src}
          alt={hero.image.alt}
          fill
          priority
          placeholder="blur"
          blurDataURL={hero.image.blurDataURL}
          sizes="100vw"
          quality={90}
          className="hero-zoom object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/95 via-navy-deep/35 to-navy-deep/45" />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-deep/70 via-navy-deep/10 to-transparent" />
      </div>

      <Container className="flex min-h-[calc(100svh-80px)] flex-col justify-end pb-24 pt-28 md:min-h-[calc(100svh-120px)] md:pb-32 md:pt-32">
        <div className="max-w-4xl">
        <div className="hero-enter" style={{ animationDelay: "0.08s" }}>
          <p className="inline-flex items-center gap-2 text-[0.6rem] font-semibold uppercase tracking-[0.22em] text-ivory/70">
            <MapPin className="size-3 text-gold" aria-hidden="true" />
            {hero.eyebrow}
          </p>
        </div>

        <div className="hero-enter" style={{ animationDelay: "0.16s" }}>
          <h1
            id="hero-title"
            className="type-display mt-6 max-w-[22ch] font-serif text-balance"
          >
            {hero.title}
          </h1>
        </div>

        <div className="hero-enter" style={{ animationDelay: "0.26s" }}>
          <p className="mt-7 max-w-[34rem] text-[0.95rem] leading-relaxed text-ivory/75 text-pretty md:text-[1.125rem] md:leading-[1.7]">
            {hero.body}
          </p>
        </div>

        <div className="hero-enter" style={{ animationDelay: "0.36s" }}>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link
              href="/properties"
              className="group inline-flex min-h-12 items-center justify-center gap-2 bg-ivory px-7 text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-navy transition-colors hover:bg-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
            >
              Explore residences
              <ArrowRight
                className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
            <Link
              href="/contact"
              className="group inline-flex min-h-12 items-center justify-center gap-2 border border-ivory/35 px-7 text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-ivory transition-colors hover:border-gold hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
            >
              Speak with us
              <ArrowUpRight
                className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
        </div>

        <div className="mt-14 hidden items-center justify-between border-t border-ivory/15 pt-5 text-[0.6rem] uppercase tracking-[0.16em] text-ivory/45 md:flex">
          <p>{communities.map((area) => area.name).join(" · ")}</p>
          {collection ? <p>{collection.name}</p> : null}
        </div>
      </Container>
    </section>
  );
}
