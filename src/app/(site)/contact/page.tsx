import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, MessageCircle } from "lucide-react";
import { Container } from "@/components/site/container";
import { InquiryForm } from "@/components/site/inquiry-form";
import { PageIntro } from "@/components/site/page-intro";
import { Reveal, RevealGroup, TextReveal } from "@/components/site/reveal";
import { mailtoLink, siteConfig, whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Enquire directly with Qamar Holiday Homes about a considered Dubai holiday home. Share your dates and we will reply personally.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const whatsapp = whatsappLink("Hello Qamar, I would like to enquire about a stay.");

  return (
    <>
      <PageIntro
        eyebrow="Contact"
        title="Start with a conversation."
        description="Tell us your dates, the number of guests and the area you have in mind. We reply directly with the residences that fit, current rates and the next steps."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
      />

      <Container className="py-14 md:py-20">
        <RevealGroup stagger={0.1} delay={0.1} className="grid gap-14 lg:grid-cols-[0.75fr_1.25fr] lg:gap-24">
          <Reveal>
            <p className="eyebrow">Direct enquiries</p>
            <TextReveal delay={0.1} stagger={0.06} className="mt-5 font-serif text-4xl leading-[1.0] tracking-[-0.025em] text-navy md:text-5xl">
              A considered reply, not a sales call.
            </TextReveal>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-navy/70">
              Share as much or as little as you like. If you are not sure which area suits you, tell
              us how you like to spend your days and we will suggest the closest fit.
            </p>

            <div className="mt-9 space-y-6 border-t border-navy/12 pt-6">
              <div>
                <p className="text-[0.58rem] font-semibold uppercase tracking-[0.18em] text-navy/70">
                  Email
                </p>
                <a
                  href={mailtoLink("Enquiry — Qamar Holiday Homes")}
                  className="mt-2 flex min-h-11 items-center gap-2 text-sm text-navy/70 transition-colors hover:text-gold-deep"
                >
                  <Mail className="size-4 text-gold-deep/70" />
                  {siteConfig.email}
                </a>
              </div>

              {whatsapp ? (
                <div>
                  <p className="text-[0.58rem] font-semibold uppercase tracking-[0.18em] text-navy/70">
                    WhatsApp
                  </p>
                  <a
                    href={whatsapp}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-2 flex min-h-11 items-center gap-2 text-sm text-navy/70 transition-colors hover:text-gold-deep"
                  >
                    <MessageCircle className="size-4 text-gold-deep/70" />
                    Message Qamar
                  </a>
                </div>
              ) : null}

              <div>
                <p className="text-[0.58rem] font-semibold uppercase tracking-[0.18em] text-navy/70">
                  Based in
                </p>
                <p className="mt-2 flex items-center gap-2 text-sm text-navy/70">
                  <MapPin className="size-4 text-gold-deep/70" />
                  {siteConfig.address}
                </p>
              </div>

              <div>
                <p className="text-[0.58rem] font-semibold uppercase tracking-[0.18em] text-navy/70">
                  What happens next
                </p>
                <p className="mt-2 text-sm leading-relaxed text-navy/70">
                  We reply personally, usually within one working day, with availability and a clear
                  rate. No booking or payment is taken on this website.
                </p>
              </div>
            </div>

            <Link
              href="/faq"
              className="mt-8 inline-flex min-h-11 items-center gap-2 border-b border-navy/25 pb-1.5 text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-navy transition-colors hover:border-gold-deep hover:text-gold-deep"
            >
              Read the FAQs
              <ArrowUpRight className="size-3.5" />
            </Link>
          </Reveal>

          <Reveal delay={0.06}>
            <div className="border border-navy/12 bg-paper p-6 md:p-9">
              <p className="eyebrow">Your enquiry</p>
              <TextReveal delay={0.1} stagger={0.06} className="mt-3 font-serif text-3xl tracking-[-0.02em] text-navy md:text-4xl">
                Tell us how you&apos;d like to stay.
              </TextReveal>
              <div className="mt-8">
                <InquiryForm tone="light" source="contact" />
              </div>
            </div>
          </Reveal>
        </RevealGroup>
      </Container>
    </>
  );
}