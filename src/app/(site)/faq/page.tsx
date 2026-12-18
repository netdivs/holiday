import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { JsonLd } from "@/components/seo/json-ld";
import { Container } from "@/components/site/container";
import { FaqAccordion } from "@/components/site/faq-accordion";
import { PageIntro } from "@/components/site/page-intro";
import { Reveal } from "@/components/site/reveal";
import { getFaqItems } from "@/lib/content/queries";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Answers to common questions about staying with Qamar Holiday Homes in Dubai — enquiries, rates, minimum stays and residence details.",
  alternates: { canonical: "/faq" },
};

export default function FaqPage() {
  const faqItems = getFaqItems();

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <>
      <JsonLd data={structuredData} />
      <PageIntro
        eyebrow="Good to know"
        title="Questions, answered."
        description="The practical details of staying with Qamar. If your question is not here, send us a note and we will answer directly."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "FAQ" }]}
      />

      <Container className="py-14 md:py-20">
        <div className="grid gap-12 lg:grid-cols-[0.65fr_1.35fr] lg:gap-20">
          <Reveal>
            <p className="eyebrow">Before you book</p>
            <h2 className="mt-5 font-serif text-4xl leading-[1.0] tracking-[-0.025em] text-navy md:text-5xl">
              The details, directly.
            </h2>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-navy/70">
              We do not publish availability or take online payments. Every stay is confirmed by a
              person, in writing, with the full rate and terms.
            </p>
            <Link
              href="/contact"
              className="mt-8 inline-flex min-h-11 items-center gap-2 border-b border-navy/25 pb-1.5 text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-navy transition-colors hover:border-gold-deep hover:text-gold-deep"
            >
              Ask us directly
              <ArrowUpRight className="size-3.5" />
            </Link>
          </Reveal>

          <Reveal delay={0.06}>
            <FaqAccordion items={faqItems} />
          </Reveal>
        </div>
      </Container>

      <section className="border-y border-navy/10 bg-paper py-14 md:py-20">
        <Container>
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="eyebrow">Still deciding?</p>
              <h2 className="mt-3 max-w-xl type-h3 font-serif text-navy">
                Tell us what you need. We will tell you if we can help.
              </h2>
            </div>
            <Link
              href="/contact"
              className="inline-flex h-11 shrink-0 items-center justify-center gap-2 bg-navy px-6 text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-ivory transition-colors hover:bg-gold-deep"
            >
              Start an enquiry
              <ArrowUpRight className="size-3.5" />
            </Link>
          </div>
        </Container>
      </section>
    </>
  );
}
