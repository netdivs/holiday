import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/site/container";
import { PageIntro } from "@/components/site/page-intro";
import { Reveal, RevealGroup, TextReveal } from "@/components/site/reveal";
import { SectionHeading } from "@/components/site/section-heading";
import { getAreaBySlug } from "@/lib/content/queries";
import { heroImage } from "@/lib/content/seed";
import { siteConfig, whyQamar } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Qamar Holiday Homes is a small, considered collection of Dubai holiday homes, personally managed from first enquiry to the end of your stay.",
  alternates: { canonical: "/about" },
};

const steps = [
  {
    number: "01",
    title: "Tell us how you'd like to stay",
    body: "Share your dates, the number of guests and the area you have in mind. If you are not sure, tell us how you like to spend your days.",
  },
  {
    number: "02",
    title: "We shortlist, honestly",
    body: "We reply with the residences that genuinely fit — including the details that matter, and the reasons another home might suit you better.",
  },
  {
    number: "03",
    title: "We confirm everything in writing",
    body: "Availability, the full rate, the residence details and the practical arrangements are confirmed directly before you commit.",
  },
  {
    number: "04",
    title: "You arrive",
    body: "We stay reachable before you arrive and throughout your stay. Considered service, without ceremony.",
  },
];

export default function AboutPage() {
  const downtown = getAreaBySlug("downtown-dubai");
  const image = downtown?.cover ?? heroImage;

  return (
    <>
      <PageIntro
        eyebrow="About Qamar"
        title="A considered way to stay."
        description="Qamar Holiday Homes is a small collection of Dubai residences, chosen for their address and their sense of calm — and looked after personally."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "About" }]}
      />

      <Container className="py-14 md:py-20">
        <RevealGroup stagger={0.1} delay={0.1} className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
          <Reveal>
            <p className="eyebrow">The idea</p>
            <p className="mt-5 text-xs leading-relaxed text-navy/70">
              Dubai, United Arab Emirates
              <br />
              Direct enquiries, personally answered.
            </p>
          </Reveal>
          <Reveal delay={0.06}>
            <TextReveal delay={0.1} stagger={0.06} className="font-serif text-[clamp(1.9rem,3.7vw,3.35rem)] leading-[1.06] tracking-[-0.02em] text-navy text-balance">
              The best holiday homes are not judged by the size of the lobby, but by how it feels
              to live there for a few days.
            </TextReveal>
            <div className="mt-8 max-w-2xl space-y-4 text-sm leading-relaxed text-navy/70">
              <p>
                Qamar is built around a simple idea: keep the collection small, know every
                residence, and answer every enquiry directly. No call centre, no anonymous
                hand-offs, no exaggerated listings.
              </p>
              <p>
                We choose homes for their neighbourhood first, then for their light, their layout
                and the feeling of arriving somewhere considered. The result is a short list of
                Dubai residences across Downtown, Marina, Creek Harbour, Jumeirah, Business Bay and
                City Walk — with more added only when they meet the same standard.
              </p>
              <p>
                Our current website is deliberately simple. You can browse the collection and send
                an enquiry, but there is no online booking or payment. Every stay is confirmed
                personally, in writing, with the full rate and terms before you commit.
              </p>
            </div>
          </Reveal>
        </RevealGroup>
      </Container>

      <section className="relative isolate min-h-[50svh] overflow-hidden bg-navy-deep text-ivory md:min-h-[60svh]">
        <Image
          src={image.src}
          alt={image.alt}
          fill
          priority
          placeholder="blur"
          blurDataURL={image.blurDataURL}
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-navy-deep/65" />
        <Container className="relative z-10 flex min-h-[50svh] items-center py-20 md:min-h-[60svh]">
          <Reveal>
            <p className="eyebrow eyebrow-light">Our point of view</p>
            <TextReveal delay={0.1} stagger={0.06} className="mt-5 max-w-3xl font-serif text-[clamp(2.2rem,5vw,4.6rem)] leading-[0.98] tracking-[-0.03em] text-balance">
              The address is the stay. Everything else is considered from there.
            </TextReveal>
          </Reveal>
        </Container>
      </section>

      <Container className="py-14 md:py-20">
        <RevealGroup stagger={0.1} delay={0.1} className="grid gap-8 border-t border-navy/12 pt-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20">
          <Reveal>
            <p className="eyebrow">What we value</p>
            <h2 className="mt-5 font-serif text-4xl leading-[1.02] tracking-[-0.02em] text-navy md:text-5xl">
              Small on purpose.
            </h2>
          </Reveal>
          <Reveal delay={0.06}>
            <div className="grid gap-0 md:grid-cols-3 md:gap-8">
              {whyQamar.map((item) => (
                <div key={item.number} className="border-b border-navy/12 py-6 md:border-b-0 md:border-t md:pt-5">
                  <p className="font-serif text-lg text-gold-deep">{item.number}</p>
                  <h3 className="mt-3 font-serif text-2xl tracking-[-0.01em] text-navy">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-navy/70">{item.body}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </RevealGroup>
      </Container>

      <section className="border-y border-navy/10 bg-paper py-14 md:py-20">
        <Container>
          <RevealGroup stagger={0.1} delay={0.1}>
            <Reveal>
              <p className="eyebrow">How it works</p>
              <h2 className="mt-5 max-w-2xl font-serif text-[clamp(2.2rem,4.4vw,4rem)] leading-[1.0] tracking-[-0.025em] text-navy text-balance">
                From first question to final morning.
              </h2>
            </Reveal>

            <Reveal delay={0.06}>
              <div className="mt-10 grid gap-0 border-t border-navy/12 md:grid-cols-2 lg:grid-cols-4">
                {steps.map((step, index) => (
                  <Reveal key={step.number} delay={index * 0.05}>
                    <div className="border-b border-navy/12 py-6 md:border-r md:px-6 md:last:border-r-0 lg:min-h-[17rem]">
                      <p className="font-serif text-lg text-gold-deep">{step.number}</p>
                      <h3 className="mt-4 font-serif text-2xl leading-tight tracking-[-0.01em] text-navy">
                        {step.title}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-navy/70">{step.body}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </Reveal>
          </RevealGroup>
        </Container>
      </section>

      <Container className="py-16 md:py-24">
        <RevealGroup stagger={0.1} delay={0.1} className="flex flex-col gap-8 border-t border-navy/12 pt-8 md:flex-row md:items-end md:justify-between">
          <Reveal>
            <p className="eyebrow">Enquiries</p>
            <h2 className="mt-4 max-w-xl font-serif text-4xl leading-[1.02] tracking-[-0.02em] text-navy md:text-5xl">
              A short list, a direct conversation.
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-navy/70">
              Tell us what you are looking for. If we have the right home, we will say so. If we do
              not, we will tell you that too.
            </p>
          </Reveal>
          <Reveal delay={0.06}>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link
                href="/properties"
                className="inline-flex h-11 items-center justify-center gap-2 border border-navy/20 px-6 text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-navy transition-colors hover:border-navy"
              >
                Explore residences
              </Link>
              <Link
                href="/contact"
                className="inline-flex h-11 items-center justify-center gap-2 bg-navy px-6 text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-ivory transition-colors hover:bg-gold-deep"
              >
                Start an enquiry
                <ArrowUpRight className="size-3.5" />
              </Link>
            </div>
          </Reveal>
        </RevealGroup>
        <p className="mt-8 text-xs text-navy/70">{siteConfig.address}</p>
      </Container>
    </>
  );
}