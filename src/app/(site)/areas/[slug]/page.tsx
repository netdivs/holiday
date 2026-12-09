import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { AreaCard } from "@/components/site/area-card";
import { Container } from "@/components/site/container";
import { Markdown } from "@/components/site/markdown";
import { PageIntro } from "@/components/site/page-intro";
import { PropertyCard } from "@/components/site/property-card";
import { Reveal } from "@/components/site/reveal";
import { countLabel } from "@/lib/format";
import { getAreaBySlug, getAreas, getPropertiesForArea } from "@/lib/content/queries";

export const instant = false;

type Params = Promise<{ slug: string }>;

export function generateStaticParams() {
  return getAreas().map((area) => ({ slug: area.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const area = getAreaBySlug(slug);
  if (!area) return { title: "Area not found" };

  return {
    title: { absolute: area.seoTitle },
    description: area.seoDescription,
    alternates: { canonical: `/areas/${area.slug}` },
    openGraph: {
      title: area.seoTitle,
      description: area.seoDescription,
      images: [{ url: area.cover.src, alt: area.cover.alt }],
    },
  };
}

export default async function AreaPage({ params }: { params: Params }) {
  const { slug } = await params;
  const area = getAreaBySlug(slug);
  if (!area) notFound();

  const areaProperties = getPropertiesForArea(area.slug);
  const otherAreas = getAreas()
    .filter((entry) => entry.slug !== area.slug)
    .slice(0, 3);

  return (
    <>
      <PageIntro
        eyebrow={area.kind === "collection" ? "Curated collection" : "Area guide"}
        title={area.name}
        description={area.shortDescription}
        cover={area.cover}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Areas", href: "/areas" },
          { label: area.name },
        ]}
      >
        <p className="mt-6 text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-gold">
          {countLabel(area.propertyCount, "residence")} in the collection
        </p>
      </PageIntro>

      <Container className="py-14 md:py-20">
        <div className="grid gap-12 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20">
          <Reveal>
            <p className="eyebrow">The area</p>
            <h2 className="mt-5 font-serif text-3xl leading-tight tracking-[-0.02em] text-navy md:text-4xl">
              {area.kind === "collection" ? "A curated Qamar collection." : "Why stay here."}
            </h2>
            <div className="mt-6 border-t border-navy/12 pt-5">
              <p className="text-[0.6rem] font-semibold uppercase tracking-[0.16em] text-navy/70">
                In this area
              </p>
              <p className="mt-2 text-sm text-navy/70">
                {countLabel(area.propertyCount, "residence")} ·{" "}
                {area.kind === "collection" ? "Curated collection" : "Community"}
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.06}>
            <Markdown content={area.description} className="max-w-2xl text-[0.95rem]" />
            <Link
              href="/contact"
              className="mt-8 inline-flex items-center gap-2 border-b border-navy/25 pb-1.5 text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-navy transition-colors hover:border-gold-deep hover:text-gold-deep"
            >
              Ask about staying in {area.name}
              <ArrowUpRight className="size-3.5" />
            </Link>
          </Reveal>
        </div>
      </Container>

      <section className="border-y border-navy/10 bg-paper py-14 md:py-20">
        <Container>
          <div className="flex flex-col gap-3 border-b border-navy/12 pb-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="eyebrow">The residences</p>
              <h2 className="mt-3 font-serif text-3xl tracking-[-0.02em] text-navy md:text-4xl">
                Stay in {area.name}.
              </h2>
            </div>
            <Link
              href={`/properties?area=${area.slug}`}
              className="text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-navy/70 transition-colors hover:text-gold-deep"
            >
              View with filters
            </Link>
          </div>

          <div className="mt-10 grid gap-x-6 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
            {areaProperties.map((property, index) => (
              <Reveal key={property.slug} delay={(index % 3) * 0.05}>
                <PropertyCard property={property} priority={index < 3} />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <Container className="py-14 md:py-20">
        <div className="flex flex-col gap-3 border-b border-navy/12 pb-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="eyebrow">Keep exploring</p>
            <h2 className="mt-3 font-serif text-3xl tracking-[-0.02em] text-navy md:text-4xl">
              Other areas.
            </h2>
          </div>
          <Link
            href="/areas"
            className="text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-navy/70 transition-colors hover:text-gold-deep"
          >
            All areas
          </Link>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {otherAreas.map((entry) => (
            <AreaCard key={entry.slug} area={entry} />
          ))}
        </div>
      </Container>

      <section className="bg-navy py-16 text-ivory md:py-24">
        <Container>
          <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <div className="max-w-xl">
              <p className="eyebrow eyebrow-light">Enquiries</p>
              <h2 className="mt-4 font-serif text-4xl leading-[1.02] tracking-[-0.02em] md:text-5xl">
                Planning a stay in {area.name}?
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-ivory/55">
                Send us your dates and we will reply with the residences that fit, current rates
                and the next steps.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex h-12 shrink-0 items-center justify-center gap-2 bg-gold px-7 text-[0.64rem] font-semibold uppercase tracking-[0.18em] text-navy-deep transition-colors hover:bg-ivory"
            >
              Start an enquiry
              <ArrowUpRight className="size-4" />
            </Link>
          </div>
        </Container>
      </section>
    </>
  );
}
