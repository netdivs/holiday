import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { JsonLd } from "@/components/seo/json-ld";
import { AreaCard } from "@/components/site/area-card";
import { Container } from "@/components/site/container";
import { Markdown } from "@/components/site/markdown";
import { PageIntro } from "@/components/site/page-intro";
import { PropertyCard } from "@/components/site/property-card";
import { Reveal } from "@/components/site/reveal";
import { countLabel } from "@/lib/format";
import { getAreaBySlug, getAreas, getPropertiesForArea } from "@/lib/content/queries";
import { absoluteUrl } from "@/lib/site";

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

  const breadcrumbItems = [
    { label: "Home", href: "/" },
    { label: "Areas", href: "/areas" },
    { label: area.name },
  ];

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Place",
        name: area.name,
        description: area.seoDescription,
        url: absoluteUrl(`/areas/${area.slug}`),
        image: absoluteUrl(area.cover.src),
        address: {
          "@type": "PostalAddress",
          addressLocality: area.name,
          addressRegion: "Dubai",
          addressCountry: "AE",
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: breadcrumbItems.map((item, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: item.label,
          item: absoluteUrl(item.href ?? `/areas/${area.slug}`),
        })),
      },
    ],
  };

  return (
    <>
      <JsonLd data={structuredData} />
      <PageIntro
        eyebrow={area.kind === "collection" ? "Curated collection" : "Area guide"}
        title={area.name}
        description={area.shortDescription}
        cover={area.cover}
        breadcrumbs={breadcrumbItems}
      >
        <p className="mt-6 text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-gold">
          {countLabel(area.propertyCount, "residence")} in the collection
        </p>
      </PageIntro>

      <Container className="py-14 md:py-20">
        <div className="grid gap-12 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20">
          <Reveal>
            <p className="eyebrow">The area</p>
            <h2 className="mt-5 type-h3 font-serif text-navy">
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
              className="mt-8 inline-flex min-h-11 items-center gap-2 border-b border-navy/25 pb-1.5 text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-navy transition-colors hover:border-gold-deep hover:text-gold-deep"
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
              <h2 className="mt-3 type-h3 font-serif text-navy">
                Stay in {area.name}.
              </h2>
            </div>
            <Link
              href={`/properties?area=${area.slug}`}
              className="inline-flex min-h-11 items-center text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-navy/70 transition-colors hover:text-gold-deep"
            >
              View with filters
            </Link>
          </div>

          {areaProperties.length > 0 ? (
            <div className="mt-10 grid gap-x-6 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
              {areaProperties.map((property, index) => (
                <Reveal key={property.slug} delay={(index % 3) * 0.05}>
                  <PropertyCard property={property} priority={index < 3} />
                </Reveal>
              ))}
            </div>
          ) : (
            <div className="mt-10 border border-navy/12 bg-ivory px-6 py-14 text-center">
              <p className="eyebrow">Coming soon</p>
              <h3 className="mx-auto mt-4 max-w-md type-h3 font-serif text-navy">
                Residences in {area.name} are being prepared.
              </h3>
              <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-navy/70">
                Tell us your dates and we will suggest the closest fit from the wider collection,
                including homes not yet listed.
              </p>
              <Link
                href="/contact"
                className="mt-7 inline-flex min-h-11 items-center justify-center gap-2 bg-navy px-6 text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-ivory transition-colors hover:bg-gold-deep"
              >
                Ask for a recommendation
                <ArrowUpRight className="size-3.5" />
              </Link>
            </div>
          )}
        </Container>
      </section>

      <Container className="py-14 md:py-20">
        <div className="flex flex-col gap-3 border-b border-navy/12 pb-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="eyebrow">Keep exploring</p>
            <h2 className="mt-3 type-h3 font-serif text-navy">
              Other areas.
            </h2>
          </div>
          <Link
            href="/areas"
            className="inline-flex min-h-11 items-center text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-navy/70 transition-colors hover:text-gold-deep"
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
