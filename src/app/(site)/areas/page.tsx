import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { AreaCard } from "@/components/site/area-card";
import { Container } from "@/components/site/container";
import { PageIntro } from "@/components/site/page-intro";
import { Reveal } from "@/components/site/reveal";
import { getAreas } from "@/lib/content/queries";

export const metadata: Metadata = {
  title: "Areas",
  description:
    "Explore Dubai by neighbourhood: Downtown Dubai, Marina, Burj Khalifa Properties, Creek Harbour, Jumeirah, Business Bay and City Walk.",
  alternates: { canonical: "/areas" },
};

export default function AreasPage() {
  const areas = getAreas();

  return (
    <>
      <PageIntro
        eyebrow="The city, area by area"
        title="Choose your Dubai."
        description="Every stay begins with an address. These are the neighbourhoods we know best, and the ones we return to when we are choosing a home for a guest."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Areas" }]}
      />

      <Container className="py-14 md:py-20">
        <div className="grid grid-cols-1 gap-3 min-[380px]:grid-cols-2 sm:gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {areas.map((area, index) => (
            <Reveal key={area.slug} delay={(index % 3) * 0.05} className="h-full">
              <AreaCard area={area} priority={index < 3} />
            </Reveal>
          ))}
        </div>

        <div className="mt-16 flex flex-col gap-6 border-t border-navy/12 pt-8 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="eyebrow">Not sure where to stay?</p>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-navy/70">
              Tell us how you like to spend your days and we will suggest the area — and the
              residence — that fits.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex h-11 shrink-0 items-center justify-center gap-2 bg-navy px-6 text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-ivory transition-colors hover:bg-gold-deep"
          >
            Ask for a recommendation
            <ArrowUpRight className="size-3.5" />
          </Link>
        </div>
      </Container>
    </>
  );
}
