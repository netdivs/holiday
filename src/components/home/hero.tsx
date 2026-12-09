import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, MapPin } from "lucide-react";
import { Container } from "@/components/site/container";
import { Reveal } from "@/components/site/reveal";
import { getHeroContent } from "@/lib/content/queries";

export function HomeHero() {
  const hero = getHeroContent();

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
          <Reveal delay={0.1} y={24} duration={1.2}>
            <p className="inline-flex items-center gap-2 text-[0.6rem] font-semibold uppercase tracking-[0.22em] text-ivory/70">
              <MapPin className="size-3 text-gold" aria-hidden="true" />
              {hero.eyebrow}
            </p>
          </Reveal>

          <Reveal delay={0.2} y={34} duration={1.4}>
            <h1
              id="hero-title"
              className="mt-6 max-w-[18ch] font-serif text-[2.5rem] leading-[1.02] tracking-[-0.025em] text-balance md:text-[4.0625rem] md:leading-[1]"
            >
              {hero.title}
            </h1>
          </Reveal>

          <Reveal delay={0.3} y={30} duration={1.3}>
            <p className="mt-7 max-w-xl text-[0.95rem] leading-relaxed text-ivory/75 text-pretty md:text-[1.125rem] md:leading-[1.7]">
              {hero.body}
            </p>
          </Reveal>

          <Reveal delay={0.4} y={24} duration={1.1}>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                href="/properties"
                className="group inline-flex items-center justify-center gap-2 bg-ivory px-7 py-3.5 text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-navy transition-colors hover:bg-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
              >
                Explore residences
                <ArrowRight
                  className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
              <Link
                href="/contact"
                className="group inline-flex items-center justify-center gap-2 border border-ivory/35 px-7 py-3.5 text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-ivory transition-colors hover:border-gold hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
              >
                Speak with us
                <ArrowUpRight
                  className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </Reveal>
        </div>

        <div className="mt-14 hidden items-center justify-between border-t border-ivory/15 pt-5 text-[0.6rem] uppercase tracking-[0.16em] text-ivory/45 md:flex">
          <p>Downtown · Marina · Creek Harbour · Jumeirah · Business Bay · City Walk</p>
          <p>Burj Khalifa Properties collection</p>
        </div>
      </Container>
    </section>
  );
}
