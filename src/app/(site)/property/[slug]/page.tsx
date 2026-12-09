import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight, Mail, MapPin } from "lucide-react";
import { Container } from "@/components/site/container";
import { InquiryForm } from "@/components/site/inquiry-form";
import { Markdown } from "@/components/site/markdown";
import { Breadcrumbs } from "@/components/site/page-intro";
import { PropertyCard } from "@/components/site/property-card";
import { Reveal } from "@/components/site/reveal";
import { formatPrice, propertyFacts } from "@/lib/format";
import {
  getAreaBySlug,
  getProperties,
  getPropertyBySlug,
  getSimilarProperties,
} from "@/lib/content/queries";
import { mailtoLink, propertyWhatsappLink, siteConfig } from "@/lib/site";

// The detail page is fully static. Opting out of instant-navigation validation avoids
// a dev-only warning for reading route params; the page itself is prerendered.
export const instant = false;

type Params = Promise<{ slug: string }>;

export function generateStaticParams() {
  return getProperties().map((property) => ({ slug: property.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const property = getPropertyBySlug(slug);
  if (!property) return { title: "Residence not found" };

  return {
    title: { absolute: property.seoTitle },
    description: property.seoDescription,
    alternates: { canonical: `/property/${property.slug}` },
    openGraph: {
      title: property.seoTitle,
      description: property.seoDescription,
      images: [{ url: property.cover.src, alt: property.cover.alt }],
    },
  };
}

export default async function PropertyPage({ params }: { params: Params }) {
  const { slug } = await params;
  const property = getPropertyBySlug(slug);
  if (!property) notFound();

  const area = getAreaBySlug(property.areaSlug);
  const similar = getSimilarProperties(property, 3);
  const facts = propertyFacts(property);
  const whatsapp = propertyWhatsappLink(property.title, property.slug);
  const orderedImages = [
    property.cover,
    ...property.images.filter((image) => image.src !== property.cover.src),
  ];
  const sideImages = orderedImages.slice(1, 4);
  const remainingImages = orderedImages.slice(4);
  const collection = property.collectionSlugs.includes("burj-khalifa-properties")
    ? getAreaBySlug("burj-khalifa-properties")
    : null;

  const detailRows = [
    { label: "Area", value: property.areaName, href: `/areas/${property.areaSlug}` },
    property.buildingName
      ? { label: "Building", value: property.buildingName, href: undefined }
      : null,
    {
      label: "Property type",
      value: property.propertyTypeName,
      href: `/property-type/${property.propertyTypeSlug}`,
    },
    property.bedrooms !== null
      ? { label: "Bedrooms", value: String(property.bedrooms), href: undefined }
      : null,
    property.bathrooms !== null
      ? { label: "Bathrooms", value: String(property.bathrooms), href: undefined }
      : null,
    property.maxGuests !== null
      ? { label: "Guests", value: `Up to ${property.maxGuests}`, href: undefined }
      : null,
    property.sizeSqft !== null
      ? { label: "Size", value: `${property.sizeSqft.toLocaleString("en-AE")} sq ft`, href: undefined }
      : null,
  ].filter((row): row is { label: string; value: string; href: string | undefined } => Boolean(row));

  return (
    <>
      <section className="pt-28 md:pt-32">
        <Container>
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Residences", href: "/properties" },
              { label: property.areaName, href: `/areas/${property.areaSlug}` },
              { label: property.title },
            ]}
          />

          <div className="mt-6 grid gap-2 lg:h-[36rem] lg:grid-cols-[1.6fr_0.72fr]">
            <div className="relative aspect-[4/3] overflow-hidden bg-sand lg:aspect-auto">
              <Image
                src={property.cover.src}
                alt={property.cover.alt}
                fill
                priority
                placeholder="blur"
                blurDataURL={property.cover.blurDataURL}
                sizes="(min-width: 1024px) 66vw, 100vw"
                className="object-cover"
              />
            </div>

            <div className="grid grid-cols-2 gap-2 lg:grid-cols-1 lg:grid-rows-3">
              {sideImages.map((image) => (
                <div
                  key={image.src}
                  className="relative aspect-[4/3] overflow-hidden bg-sand last:col-span-2 last:aspect-[2/1] lg:aspect-auto lg:last:col-span-1"
                >
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    placeholder="blur"
                    blurDataURL={image.blurDataURL}
                    sizes="(min-width: 1024px) 26vw, 50vw"
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <Container className="py-12 md:py-16">
        <div className="grid gap-14 lg:grid-cols-[1.3fr_0.7fr] lg:gap-20">
          <div>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
              <Link
                href={`/areas/${property.areaSlug}`}
                className="eyebrow transition-colors hover:text-gold-deep"
              >
                {property.areaName}
              </Link>
              {collection ? (
                <>
                  <span className="h-px w-4 bg-navy/20" />
                  <Link
                    href={`/areas/${collection.slug}`}
                    className="text-[0.6rem] font-semibold uppercase tracking-[0.16em] text-navy/70 transition-colors hover:text-gold-deep"
                  >
                    {collection.name}
                  </Link>
                </>
              ) : null}
            </div>

            <h1 className="mt-4 font-serif text-[2.5rem] leading-[1.02] tracking-[-0.025em] text-balance md:text-[4.0625rem] md:leading-[1]">
              {property.title}
            </h1>
            <p className="mt-5 max-w-2xl text-sm leading-relaxed text-navy/70 md:text-base">
              {property.shortDescription}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3 border-y border-navy/12 py-4 text-[0.62rem] font-medium uppercase tracking-[0.14em] text-navy/70">
              <span>{property.propertyTypeName}</span>
              {property.buildingName ? <span>{property.buildingName}</span> : null}
              {facts.map((fact) => (
                <span key={fact}>{fact}</span>
              ))}
              <span className="text-gold-deep">{formatPrice(property)}</span>
            </div>

            <div className="mt-10">
              <Markdown content={property.description} className="max-w-2xl text-[0.95rem]" />
            </div>

            <div className="mt-12 border-t border-navy/12 pt-8">
              <p className="eyebrow">The details</p>
              <dl className="mt-6 grid gap-x-10 sm:grid-cols-2">
                {detailRows.map((row) => (
                  <div
                    key={row.label}
                    className="flex items-baseline justify-between gap-4 border-b border-navy/10 py-3.5"
                  >
                    <dt className="text-[0.6rem] font-semibold uppercase tracking-[0.16em] text-navy/70">
                      {row.label}
                    </dt>
                    <dd className="text-sm text-navy/75">
                      {row.href ? (
                        <Link href={row.href} className="transition-colors hover:text-gold-deep">
                          {row.value}
                        </Link>
                      ) : (
                        row.value
                      )}
                    </dd>
                  </div>
                ))}
                <div className="flex items-baseline justify-between gap-4 border-b border-navy/10 py-3.5">
                  <dt className="text-[0.6rem] font-semibold uppercase tracking-[0.16em] text-navy/70">
                    Rates
                  </dt>
                  <dd className="text-sm text-navy/75">{formatPrice(property)}</dd>
                </div>
              </dl>
              <p className="mt-4 text-xs leading-relaxed text-navy/70">
                Full layout, capacity and current rates are confirmed directly.{" "}
                <Link href="#enquire" className="underline underline-offset-2 hover:text-gold-deep">
                  Ask for the residence fact sheet.
                </Link>
              </p>
            </div>

            {area ? (
              <div className="mt-12 border border-navy/12 bg-paper p-6 md:p-8">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <p className="eyebrow">The area</p>
                    <h2 className="mt-3 font-serif text-3xl tracking-[-0.02em] text-navy">
                      {area.name}
                    </h2>
                    <p className="mt-2 max-w-lg text-sm leading-relaxed text-navy/70">
                      {area.shortDescription}
                    </p>
                  </div>
                  <MapPin className="hidden size-5 shrink-0 text-gold-deep/60 sm:block" />
                </div>
                <Link
                  href={`/areas/${area.slug}`}
                  className="mt-5 inline-flex items-center gap-2 border-b border-navy/25 pb-1.5 text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-navy transition-colors hover:border-gold-deep hover:text-gold-deep"
                >
                  Explore {area.name}
                  <ArrowRight className="size-3.5" />
                </Link>
              </div>
            ) : null}
          </div>

          <aside className="self-start lg:sticky lg:top-28">
            <div className="border border-navy/12 bg-paper p-6">
              <p className="eyebrow">Rates</p>
              <p className="mt-3 font-serif text-3xl tracking-[-0.02em] text-navy">
                {formatPrice(property)}
              </p>
              <p className="mt-3 text-xs leading-relaxed text-navy/70">
                Rates vary by season and length of stay. We confirm the full rate and terms in
                writing before you commit.
              </p>

              <Link
                href="#enquire"
                className="mt-6 inline-flex h-11 w-full items-center justify-center gap-2 bg-navy text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-ivory transition-colors hover:bg-gold-deep"
              >
                Enquire about this residence
                <ArrowUpRight className="size-3.5" />
              </Link>

              <div className="mt-5 space-y-3 border-t border-navy/10 pt-5 text-xs">
                <a
                  href={mailtoLink(`Enquiry — ${property.title}`)}
                  className="flex items-center gap-2 text-navy/70 transition-colors hover:text-gold-deep"
                >
                  <Mail className="size-3.5" />
                  {siteConfig.email}
                </a>
                {whatsapp ? (
                  <a
                    href={whatsapp}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 text-navy/70 transition-colors hover:text-gold-deep"
                  >
                    <ArrowUpRight className="size-3.5" />
                    Enquire on WhatsApp
                  </a>
                ) : null}
              </div>
            </div>
          </aside>
        </div>
      </Container>

      {remainingImages.length > 0 ? (
        <section className="border-y border-navy/10 bg-paper py-14 md:py-20">
          <Container>
            <div className="flex flex-col gap-3 border-b border-navy/12 pb-6 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="eyebrow">The residence</p>
                <h2 className="mt-3 font-serif text-3xl tracking-[-0.02em] text-navy md:text-4xl">
                  In pictures.
                </h2>
              </div>
              <p className="text-[0.62rem] font-medium uppercase tracking-[0.14em] text-navy/70">
                {orderedImages.length} photographs
              </p>
            </div>

            <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {remainingImages.map((image) => (
                <div key={image.src} className="relative aspect-[4/3] overflow-hidden bg-sand">
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    placeholder="blur"
                    blurDataURL={image.blurDataURL}
                    sizes="(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          </Container>
        </section>
      ) : null}

      {similar.length > 0 ? (
        <Container className="py-14 md:py-20">
          <div className="flex flex-col gap-3 border-b border-navy/12 pb-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="eyebrow">You may also like</p>
              <h2 className="mt-3 font-serif text-3xl tracking-[-0.02em] text-navy md:text-4xl">
                More from the collection.
              </h2>
            </div>
            <Link
              href="/properties"
              className="text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-navy/70 transition-colors hover:text-gold-deep"
            >
              All residences
            </Link>
          </div>

          <div className="mt-8 grid gap-x-6 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
            {similar.map((entry, index) => (
              <Reveal key={entry.slug} delay={index * 0.05}>
                <PropertyCard property={entry} />
              </Reveal>
            ))}
          </div>
        </Container>
      ) : null}

      <section id="enquire" className="scroll-mt-24 bg-navy-deep py-16 text-ivory md:py-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-24">
            <div>
              <p className="eyebrow eyebrow-light">Enquiries</p>
              <h2 className="mt-5 font-serif text-[clamp(2.3rem,4.8vw,4.2rem)] leading-[0.96] tracking-[-0.03em] text-balance">
                Enquire about {property.title}.
              </h2>
              <p className="mt-6 max-w-md text-sm leading-relaxed text-ivory/55">
                Send your dates and the number of guests. We will reply with availability, the full
                residence details and a clear rate.
              </p>
              <div className="mt-8 space-y-3 border-t border-ivory/15 pt-6 text-sm text-ivory/60">
                <a
                  href={mailtoLink(`Enquiry — ${property.title}`)}
                  className="flex items-center gap-2 transition-colors hover:text-gold"
                >
                  <Mail className="size-4 text-gold/70" />
                  {siteConfig.email}
                </a>
                <p className="flex items-center gap-2 text-ivory/55">
                  <MapPin className="size-4 text-gold/70" />
                  {property.areaName}, Dubai
                </p>
              </div>
            </div>
            <InquiryForm
              tone="dark"
              source="property"
              propertySlug={property.slug}
              propertyTitle={property.title}
              defaultMessage={`Hello Qamar, I would like to enquire about ${property.title}.`}
            />
          </div>
        </Container>
      </section>
    </>
  );
}
