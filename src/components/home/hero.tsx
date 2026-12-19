import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Container } from "@/components/site/container";
import { getAreas, getHeroContent, getProperties } from "@/lib/content/queries";

export function HomeHero() {
  const hero = getHeroContent();
  const areas = getAreas();
  const properties = getProperties();
  const heroProperty =
    properties.find(
      (property) =>
        property.cover.src === hero.image.src ||
        property.images.some((image) => image.src === hero.image.src),
    ) ?? null;
  const residences = properties.length;
  const collection = areas.find((area) => area.kind === "collection");

  return (
    <section
      className="relative isolate overflow-hidden bg-navy-deep text-ivory"
      aria-labelledby="hero-title"
    >
      <div className="absolute inset-0 lg:left-[40%]">
        <Image
          src={hero.image.src}
          alt={hero.image.alt}
          fill
          priority
          placeholder="blur"
          blurDataURL={hero.image.blurDataURL}
          sizes="(min-width: 1024px) 60vw, 100vw"
          quality={90}
          className="hero-zoom object-cover object-center"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-navy-deep via-navy-deep/45 to-navy-deep/15"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-navy-deep via-navy-deep/10 to-navy-deep/65"
          aria-hidden="true"
        />
      </div>

      <div
        className="pointer-events-none absolute inset-y-0 left-0 hidden w-[58%] bg-gradient-to-r from-navy-deep from-[58%] via-navy-deep/85 to-transparent lg:block"
        aria-hidden="true"
      />

      <Container className="relative z-10 flex min-h-[92svh] flex-col justify-between pb-28 pt-28 md:min-h-[100svh] md:pb-32 md:pt-40 lg:pt-44">
        <div className="max-w-[35rem]">
          <p
            className="hero-enter flex items-center gap-3 text-[0.62rem] font-semibold uppercase tracking-[0.22em] text-gold"
            style={{ animationDelay: "0.05s" }}
          >
            <span className="h-px w-8 bg-gold/70" aria-hidden="true" />
            {hero.eyebrow}
          </p>

          <h1
            id="hero-title"
            className="hero-enter mt-7 font-serif text-[clamp(2.4rem,9vw,3.5rem)] leading-[0.98] tracking-[-0.03em] text-balance text-ivory md:text-[clamp(3rem,6vw,5.6rem)] md:leading-[0.95]"
            style={{ animationDelay: "0.13s" }}
          >
            {hero.title}
          </h1>

          <p
            className="hero-enter mt-7 max-w-[31rem] text-[0.98rem] leading-[1.75] text-pretty text-ivory/70 md:text-[1.06rem]"
            style={{ animationDelay: "0.22s" }}
          >
            {hero.body}
          </p>

          <div
            className="hero-enter mt-9 flex flex-col gap-3 sm:flex-row sm:items-center"
            style={{ animationDelay: "0.31s" }}
          >
            <Link
              href="/properties"
              className="group inline-flex min-h-12 items-center justify-center gap-2 bg-ivory px-7 text-[0.63rem] font-semibold uppercase tracking-[0.18em] text-navy transition-colors hover:bg-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
            >
              Explore residences
              <ArrowRight
                className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
            <Link
              href="/contact"
              className="group inline-flex min-h-12 items-center justify-center gap-2 border border-ivory/30 px-7 text-[0.63rem] font-semibold uppercase tracking-[0.18em] text-ivory transition-colors hover:border-gold hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
            >
              Speak with us
              <ArrowUpRight
                className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-6 border-t border-ivory/15 pt-6 md:mt-16 md:flex-row md:items-end md:justify-between md:gap-7">
          <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
            <p className="flex items-baseline gap-2.5">
              <span className="tabular font-serif text-3xl leading-none text-ivory">{residences}</span>
              <span className="text-[0.58rem] font-semibold uppercase tracking-[0.18em] text-ivory/50">
                Residences
              </span>
            </p>
            <span className="hidden h-5 w-px bg-ivory/20 sm:block" aria-hidden="true" />
            <p className="flex items-baseline gap-2.5">
              <span className="tabular font-serif text-3xl leading-none text-ivory">{areas.length}</span>
              <span className="text-[0.58rem] font-semibold uppercase tracking-[0.18em] text-ivory/50">
                Dubai addresses
              </span>
            </p>
            {collection ? (
              <>
                <span className="hidden h-5 w-px bg-ivory/20 sm:block" aria-hidden="true" />
                <Link
                  href={`/areas/${collection.slug}`}
                  className="link-underline text-[0.6rem] font-semibold uppercase tracking-[0.16em] text-ivory/65 transition-colors hover:text-gold"
                >
                  {collection.name}
                </Link>
              </>
            ) : null}
          </div>

          {heroProperty ? (
            <>
              <Link
                href={`/property/${heroProperty.slug}`}
                className="group flex min-h-11 w-full items-center gap-3 border-b border-ivory/15 pb-2 md:hidden"
              >
                <span className="text-[0.54rem] font-semibold uppercase tracking-[0.18em] text-gold">
                  Featured
                </span>
                <span className="min-w-0 flex-1 truncate font-serif text-lg text-ivory">
                  {heroProperty.title}
                </span>
                <ArrowUpRight className="size-4 shrink-0 text-gold" aria-hidden="true" />
              </Link>
              <Link
                href={`/property/${heroProperty.slug}`}
                className="group hidden w-full max-w-[21rem] items-center gap-4 border border-ivory/20 bg-navy-deep/40 p-3 backdrop-blur-md transition-colors hover:border-gold/60 md:flex"
              >
                <span className="relative block size-16 shrink-0 overflow-hidden border border-ivory/15">
                  <Image
                    src={heroProperty.cover.src}
                    alt=""
                    fill
                    sizes="64px"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[0.54rem] font-semibold uppercase tracking-[0.18em] text-gold">
                    From the collection
                  </span>
                  <span className="mt-1.5 block truncate font-serif text-xl leading-tight text-ivory">
                    {heroProperty.title}
                  </span>
                  <span className="mt-1 block text-[0.58rem] font-medium uppercase tracking-[0.16em] text-ivory/55">
                    {heroProperty.areaName}
                  </span>
                </span>
                <ArrowUpRight
                  className="size-4 shrink-0 text-ivory/60 transition-all duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-gold"
                  aria-hidden="true"
                />
              </Link>
            </>
          ) : null}
        </div>
      </Container>
    </section>
  );
}
