import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/site/container";
import { PageIntro } from "@/components/site/page-intro";
import { Reveal, RevealGroup } from "@/components/site/reveal";
import { getFeaturedProperties } from "@/lib/content/queries";
import { siteConfig, whyQamar } from "@/lib/site";
import { guestSteps, servicePillars } from "@/lib/site-content";

export const metadata: Metadata = {
  title: "Services",
  description:
    "What a stay with Qamar Holiday Homes includes — direct guest support, prepared residences, local knowledge and one small team looking after the details.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  const feature = getFeaturedProperties(1)[0];

  return (
    <>
      <PageIntro
        eyebrow="What we look after"
        title="Considered service, without ceremony."
        description="A stay with Qamar is looked after end to end by the same small team that answers your first enquiry. These are the things we take care of, so the time you spend in Dubai is your own."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Services" }]}
      />

      <Container className="py-14 md:py-20">
        <RevealGroup
          stagger={0.1}
          delay={0.1}
          className="grid gap-px overflow-hidden border border-navy/10 bg-navy/10 sm:grid-cols-2 lg:grid-cols-4"
        >
          {servicePillars.map((service, index) => (
            <Reveal key={service.number} delay={index * 0.06} className="h-full">
              <div className="flex h-full min-h-[16rem] flex-col justify-between bg-ivory p-6 md:p-7">
                <p className="text-[0.62rem] font-semibold tracking-[0.18em] text-gold-deep">
                  {service.number}
                </p>
                <div className="mt-10">
                  <h2 className="font-serif text-2xl leading-tight tracking-[-0.01em] text-navy">
                    {service.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-navy/65">{service.body}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </RevealGroup>
      </Container>

      <section className="border-y border-navy/10 bg-ivory py-16 md:py-20">
        <Container>
          <RevealGroup
            stagger={0.1}
            delay={0.1}
            className="grid items-center gap-12 lg:grid-cols-[0.55fr_0.45fr] lg:gap-20"
          >
            <Reveal>
              <div className="space-y-6">
                <p className="eyebrow">Why it stays small</p>
                <h2 className="font-serif text-[2rem] leading-[1.1] tracking-[-0.025em] text-navy md:text-[3.4375rem]">
                  A short list, kept deliberately short.
                </h2>
                <p className="mt-6 max-w-lg text-sm leading-relaxed text-navy/70 md:text-base">
                  We do not run a call centre or pass guests between departments. The people who
                  know the residences are the people who reply, recommend and stay reachable for
                  the length of your stay.
                </p>
                <div className="max-w-lg border-t border-navy/10 pt-6">
                  {whyQamar.map((item) => (
                    <div key={item.number} className="border-b border-navy/10 py-4 last:border-b-0">
                      <div className="flex items-baseline gap-4">
                        <p className="text-[0.6rem] font-semibold tracking-[0.16em] text-gold-deep">
                          {item.number}
                        </p>
                        <div>
                          <h3 className="font-serif text-xl text-navy">{item.title}</h3>
                          <p className="mt-1 text-sm leading-relaxed text-navy/60">
                            {item.body}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            {feature ? (
              <Reveal delay={0.1}>
                <div className="relative aspect-[4/5] overflow-hidden bg-sand">
                  <Image
                    src={feature.cover.src}
                    alt={feature.cover.alt}
                    fill
                    placeholder="blur"
                    blurDataURL={feature.cover.blurDataURL}
                    sizes="(min-width: 1024px) 40vw, 100vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/50 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-6 text-ivory">
                    <p className="text-[0.56rem] font-semibold uppercase tracking-[0.18em] text-gold">
                      {feature.areaName}
                    </p>
                    <p className="mt-1 font-serif text-2xl leading-tight">{feature.title}</p>
                  </div>
                </div>
              </Reveal>
            ) : null}
          </RevealGroup>
        </Container>
      </section>

      <Container className="py-16 md:py-24">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <p className="eyebrow">How it works</p>
            <h2 className="mt-4 font-serif text-[2rem] leading-[1.12] tracking-[-0.025em] text-navy md:text-[3.125rem]">
              From first enquiry to arrival.
            </h2>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-navy/65 md:text-base">
              Every stay is arranged directly and confirmed in writing. Nothing is booked or paid
              for on this website.
            </p>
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

      <Container className="pb-16 md:pb-24">
        <RevealGroup
          stagger={0.1}
          delay={0.1}
          className="flex flex-col gap-8 border-t border-navy/12 pt-8 md:flex-row md:items-end md:justify-between"
        >
          <Reveal>
            <p className="eyebrow">Enquiries</p>
            <h2 className="mt-4 max-w-xl font-serif text-4xl leading-[1.02] tracking-[-0.02em] text-navy md:text-5xl">
              Tell us how you would like to stay.
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-navy/70">
              Share your dates and the area you have in mind. We will reply with the residences
              that fit and confirm the full rate and terms before you commit.
            </p>
          </Reveal>
          <Reveal delay={0.06}>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link
                href="/properties"
                className="inline-flex h-11 items-center justify-center border border-navy/20 px-6 text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-navy transition-colors hover:border-navy"
              >
                Explore residences
              </Link>
              <Link
                href="/contact"
                className="inline-flex h-11 items-center justify-center gap-2 bg-navy px-6 text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-ivory transition-colors hover:bg-gold-deep"
              >
                Start an enquiry
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </RevealGroup>
        <p className="mt-8 text-xs text-navy/70">{siteConfig.address}</p>
      </Container>
    </>
  );
}
