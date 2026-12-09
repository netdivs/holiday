import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { AreaCard } from "@/components/site/area-card";
import { Container } from "@/components/site/container";
import { FaqAccordion } from "@/components/site/faq-accordion";
import { InquiryForm } from "@/components/site/inquiry-form";
import { PropertyCard } from "@/components/site/property-card";
import { Reveal, RevealGroup } from "@/components/site/reveal";
import { SectionHeading } from "@/components/site/section-heading";
import {
  getAreas,
  getFaqItems,
  getFeaturedProperties,
  getProperties,
  getTestimonials,
} from "@/lib/content/queries";
import { mailtoLink, siteConfig, whyQamar } from "@/lib/site";
import { guestSteps, servicePillars } from "@/lib/site-content";
import { cn } from "@/lib/utils";

export function IntroSection() {
  const areas = getAreas();
  const residences = getProperties().length;

  return (
    <section className="border-b border-navy/10 bg-ivory">
      <Container className="py-20 md:py-28">
        <div className="grid gap-12 lg:grid-cols-[0.4fr_1fr] lg:gap-20">
          <div>
            <p className="eyebrow">The Qamar collection</p>
            <div className="mt-8 grid max-w-xs grid-cols-2 gap-6 border-t border-navy/10 pt-6">
              <div>
                <p className="font-serif text-4xl leading-none text-navy md:text-5xl">
                  {residences}
                </p>
                <p className="mt-2 text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-navy/55">
                  Residences
                </p>
              </div>
              <div>
                <p className="font-serif text-4xl leading-none text-navy md:text-5xl">
                  {areas.length}
                </p>
                <p className="mt-2 text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-navy/55">
                  Dubai addresses
                </p>
              </div>
            </div>
          </div>

          <div>
            <Reveal>
              <h2 className="max-w-3xl font-serif text-[2rem] leading-[1.12] tracking-[-0.025em] text-balance text-navy md:text-[3.4375rem] md:leading-[1.1]">
                A small collection of Dubai homes, chosen for their address, their light and
                their calm.
              </h2>
            </Reveal>
            <div className="mt-8 grid gap-6 text-sm leading-relaxed text-navy/65 md:grid-cols-2 md:gap-10 md:text-base">
              <p>
                Qamar is a considered collection of holiday homes across Downtown Dubai, Marina,
                Creek Harbour, Jumeirah, Business Bay and City Walk — plus the Burj Khalifa
                Properties collection.
              </p>
              <p>
                Every residence is looked after directly by the small team that answers your
                enquiry. No call centre, no hand-offs, no scripts — from first message to the
                morning you leave.
              </p>
            </div>
            <Link
              href="/about"
              className="group mt-9 inline-flex items-center gap-2 border-b border-navy/25 pb-2 text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-navy transition-colors hover:border-gold-deep hover:text-gold-deep"
            >
              Our approach
              <ArrowUpRight
                className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}

export function FeaturedSection() {
  const featured = getFeaturedProperties(6);

  return (
    <section className="bg-ivory py-20 md:py-28">
      <Container>
        <SectionHeading
          eyebrow="Residences"
          title="Homes with a sense of place."
          description="A deliberately small collection. Each residence is selected for its neighbourhood and its quiet, considered interiors — then presented with direct, personal service."
          action={{ label: "View all residences", href: "/properties" }}
        />

        <div className="mt-12 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((property, index) => (
            <Reveal key={property.slug} delay={(index % 3) * 0.05}>
              <PropertyCard property={property} priority={index < 3} />
            </Reveal>
          ))}
        </div>

        <div className="mt-14 flex flex-col gap-5 border-t border-navy/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-xl text-xs leading-relaxed text-navy/60">
            Rates and availability are confirmed directly. Where a rate is not shown, the stay is
            priced on request.
          </p>
          <Link
            href="/properties"
            className="group inline-flex items-center gap-2 text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-navy transition-colors hover:text-gold-deep"
          >
            Browse the collection
            <ArrowRight
              className="size-4 transition-transform duration-300 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>
      </Container>
    </section>
  );
}

export function AreasSection() {
  const areas = getAreas();

  return (
    <section className="border-y border-navy/10 bg-paper py-20 md:py-28">
      <Container>
        <SectionHeading
          eyebrow="Areas"
          title="Seven ways to stay in Dubai."
          description="From the centre of Downtown to the quieter rhythm of Jumeirah, each address changes the shape of a stay. Start with the neighbourhood."
          action={{ label: "Explore all areas", href: "/areas" }}
        />

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {areas.map((area, index) => (
            <Reveal key={area.slug} delay={(index % 3) * 0.05} className="h-full">
              <AreaCard area={area} priority={index < 3} />
            </Reveal>
          ))}

          <Link
            href="/areas"
            className="group flex min-h-[16rem] flex-col justify-between border border-navy/12 bg-ivory p-6 transition-colors hover:border-gold-deep lg:min-h-full"
          >
            <p className="eyebrow">The map</p>
            <div>
              <p className="font-serif text-3xl leading-tight tracking-[-0.01em] text-navy md:text-4xl">
                Not sure which area fits?
              </p>
              <p className="mt-3 max-w-xs text-sm leading-relaxed text-navy/60">
                Tell us how you want to spend your days and we will suggest the right base.
              </p>
              <span className="mt-6 inline-flex items-center gap-2 border-b border-navy/25 pb-2 text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-navy transition-colors group-hover:border-gold-deep group-hover:text-gold-deep">
                Explore all areas
                <ArrowUpRight
                  className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </span>
            </div>
          </Link>
        </div>
      </Container>
    </section>
  );
}

export function WhySection() {
  const properties = getProperties();
  const feature =
    properties.find((property) => property.slug === "la-voile-405") ??
    properties.find((property) => property.slug === "creek-harbour-residence-iii") ??
    properties[0];

  return (
    <section className="bg-ivory py-20 md:py-28">
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-[0.95fr_1fr] lg:gap-16">
          <Reveal className="order-2 lg:order-1">
            <div className="relative aspect-[4/5] overflow-hidden bg-navy">
              <Image
                src={feature.cover.src}
                alt={feature.cover.alt}
                fill
                placeholder="blur"
                blurDataURL={feature.cover.blurDataURL}
                sizes="(min-width: 1024px) 46vw, 100vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/45 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 text-ivory">
                <div>
                  <p className="text-[0.56rem] font-semibold uppercase tracking-[0.18em] text-gold">
                    {feature.areaName}
                  </p>
                  <p className="mt-1 font-serif text-2xl leading-tight">{feature.title}</p>
                </div>
                <ArrowUpRight className="size-5 shrink-0 text-ivory/60" aria-hidden="true" />
              </div>
            </div>
          </Reveal>

          <div className="order-1 lg:order-2">
            <p className="eyebrow">Why Qamar</p>
            <Reveal>
              <h2 className="mt-4 max-w-xl font-serif text-[2rem] leading-[1.12] tracking-[-0.025em] text-balance text-navy md:text-[3.4375rem] md:leading-[1.1]">
                Considered homes. Direct, personal service.
              </h2>
            </Reveal>
            <p className="mt-6 max-w-xl text-sm leading-relaxed text-navy/65 md:text-base">
              We stay small on purpose. It lets us know every residence, answer every enquiry
              ourselves and look after the details that make a stay feel effortless.
            </p>

            <div className="mt-10 border-t border-navy/10">
              {whyQamar.map((item, index) => (
                <Reveal key={item.number} delay={index * 0.05}>
                  <div className="grid gap-3 border-b border-navy/10 py-5 sm:grid-cols-[2.5rem_1fr] sm:gap-5">
                    <p className="text-[0.62rem] font-semibold tracking-[0.16em] text-gold-deep">
                      {item.number}
                    </p>
                    <div>
                      <h3 className="font-serif text-xl leading-snug tracking-[-0.01em] text-navy md:text-2xl">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 max-w-md text-sm leading-relaxed text-navy/60">
                        {item.body}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>

            <Link
              href="/about"
              className="group mt-9 inline-flex items-center gap-2 border-b border-navy/25 pb-2 text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-navy transition-colors hover:border-gold-deep hover:text-gold-deep"
            >
              About Qamar
              <ArrowUpRight
                className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}

export function ServicesSection() {
  return (
    <section className="bg-[#F4F2F1] py-20 md:py-28">
      <Container>
        <SectionHeading
          eyebrow="What we look after"
          title="Considered service, without ceremony."
          description="A stay with Qamar is looked after end to end. These are the things we take care of, so the time you spend in Dubai is your own."
          action={{ label: "See our services", href: "/services" }}
        />

        <div className="mt-12 grid gap-px overflow-hidden border border-navy/10 bg-navy/10 sm:grid-cols-2 lg:grid-cols-4">
          {servicePillars.map((service, index) => (
            <Reveal key={service.number} delay={index * 0.05} className="h-full">
              <div className="flex h-full min-h-[15rem] flex-col justify-between bg-[#F4F2F1] p-6 md:p-7">
                <p className="text-[0.62rem] font-semibold tracking-[0.18em] text-gold-deep">
                  {service.number}
                </p>
                <div className="mt-10">
                  <h3 className="font-serif text-2xl leading-tight tracking-[-0.01em] text-navy">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-navy/60">{service.body}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function ProcessSection() {
  return (
    <section className="bg-ivory py-20 md:py-28">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <p className="eyebrow">How it works</p>
            <Reveal>
              <h2 className="mt-4 font-serif text-[2rem] leading-[1.12] tracking-[-0.025em] text-balance text-navy md:text-[3.125rem] md:leading-[1.1]">
                From first enquiry to arrival.
              </h2>
            </Reveal>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-navy/65 md:text-base">
              Every stay is arranged directly and confirmed in writing. Nothing is booked or paid
              for on this website.
            </p>
            <Link
              href="/contact"
              className="group mt-8 inline-flex items-center gap-2 bg-navy px-6 py-3.5 text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-ivory transition-colors hover:bg-gold-deep hover:text-navy-deep"
            >
              Start an enquiry
              <ArrowRight
                className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>

          <div className="grid gap-px overflow-hidden border border-navy/10 bg-navy/10 sm:grid-cols-2">
            {guestSteps.map((step, index) => (
              <Reveal key={step.number} delay={index * 0.05} className="h-full">
                <div className="flex h-full min-h-[13rem] flex-col bg-ivory p-6 md:p-7">
                  <p className="text-[0.62rem] font-semibold tracking-[0.18em] text-gold-deep">
                    {step.number}
                  </p>
                  <h3 className="mt-8 font-serif text-2xl leading-tight tracking-[-0.01em] text-navy">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-navy/60">{step.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

export function FaqSection() {
  const faqs = getFaqItems();

  return (
    <section className="border-y border-navy/10 bg-paper py-20 md:py-28">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
          <div>
            <p className="eyebrow">Questions</p>
            <Reveal>
              <h2 className="mt-4 font-serif text-[2rem] leading-[1.12] tracking-[-0.025em] text-balance text-navy md:text-[3.125rem] md:leading-[1.1]">
                Good to know before you ask.
              </h2>
            </Reveal>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-navy/65 md:text-base">
              A few of the things guests ask most often. If your question is not here, write to us
              and we will answer directly.
            </p>
            <Link
              href="/faq"
              className="group mt-8 inline-flex items-center gap-2 border-b border-navy/25 pb-2 text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-navy transition-colors hover:border-gold-deep hover:text-gold-deep"
            >
              All questions
              <ArrowUpRight
                className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>

          <FaqAccordion items={faqs.slice(0, 5)} />
        </div>
      </Container>
    </section>
  );
}

export function TestimonialsSection() {
  const testimonials = getTestimonials();
  if (testimonials.length === 0) return null;

  return (
    <section className="bg-ivory py-20 md:py-28">
      <Container>
        <SectionHeading
          eyebrow="Guest notes"
          title="Words from recent stays."
          description="Notes shared by guests after their stay. We publish them with permission and without editing the sentiment."
        />
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <Reveal key={testimonial.id} delay={index * 0.05} className="h-full">
              <figure className="flex h-full flex-col justify-between border border-navy/10 bg-paper p-6 md:p-8">
                <blockquote className="font-serif text-xl leading-snug tracking-[-0.01em] text-navy md:text-2xl">
                  “{testimonial.quote}”
                </blockquote>
                <figcaption className="mt-8 border-t border-navy/10 pt-4">
                  <p className="text-sm font-medium text-navy">{testimonial.name}</p>
                  {testimonial.detail ? (
                    <p className="mt-1 text-xs text-navy/55">{testimonial.detail}</p>
                  ) : null}
                  {testimonial.rating ? (
                    <p className="mt-2 text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-gold-deep">
                      {"★".repeat(Math.max(1, Math.min(5, testimonial.rating)))}
                    </p>
                  ) : null}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function EnquirySection() {
  const properties = getProperties();

  return (
    <section id="enquire" className="relative isolate overflow-hidden bg-navy-deep py-20 text-ivory md:py-28">
      <div className="absolute inset-0 -z-10 opacity-[0.14]">
        <Image
          src={
            (properties.find((property) => property.slug === "creek-harbour-residence-iii") ??
              properties[0]).cover.src
          }
          alt=""
          fill
          sizes="100vw"
          className="object-cover"
        />
      </div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-deep via-navy-deep/95 to-navy-deep/70" />

      <Container>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-20">
          <div>
            <p className="eyebrow eyebrow-light">Enquire</p>
            <Reveal>
              <h2 className="mt-4 max-w-lg font-serif text-[2.2rem] leading-[1.08] tracking-[-0.025em] text-balance md:text-[3.4375rem] md:leading-[1.05]">
                Tell us about your stay.
              </h2>
            </Reveal>
            <p className="mt-6 max-w-md text-sm leading-relaxed text-ivory/65 md:text-base">
              Send your dates, the number of guests and the area you have in mind. We will reply
              directly with availability, the residence details and the full rate.
            </p>

            <div className="mt-10 space-y-5 border-t border-ivory/15 pt-7">
              <div>
                <p className="text-[0.58rem] font-semibold uppercase tracking-[0.18em] text-ivory/45">
                  Email
                </p>
                <a
                  href={mailtoLink("Enquiry — Qamar Holiday Homes")}
                  className="mt-1 inline-block text-base text-ivory transition-colors hover:text-gold"
                >
                  {siteConfig.email}
                </a>
              </div>
              {siteConfig.phone ? (
                <div>
                  <p className="text-[0.58rem] font-semibold uppercase tracking-[0.18em] text-ivory/45">
                    Telephone
                  </p>
                  <a
                    href={`tel:${siteConfig.phone.replace(/\D/g, "")}`}
                    className="mt-1 inline-block text-base text-ivory transition-colors hover:text-gold"
                  >
                    {siteConfig.phone}
                  </a>
                </div>
              ) : null}
              <div>
                <p className="text-[0.58rem] font-semibold uppercase tracking-[0.18em] text-ivory/45">
                  Based in
                </p>
                <p className="mt-1 max-w-xs text-sm leading-relaxed text-ivory/65">
                  {siteConfig.address}
                </p>
              </div>
            </div>

            <ul className="mt-8 space-y-2.5">
              {[
                "Answered by the team that looks after the residences",
                "Rates and terms confirmed in writing",
                "No booking or payment taken on this website",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-xs text-ivory/55">
                  <Check className="mt-0.5 size-3.5 shrink-0 text-gold" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="border border-ivory/15 bg-navy-deep/40 p-6 backdrop-blur-sm md:p-9">
            <p className="mb-7 font-serif text-2xl tracking-[-0.01em] text-ivory">
              Send an enquiry
            </p>
            <InquiryForm tone="dark" source="homepage" />
          </div>
        </div>
      </Container>
    </section>
  );
}
