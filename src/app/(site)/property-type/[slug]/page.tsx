import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/site/container";
import { PageIntro } from "@/components/site/page-intro";
import { PropertyCard } from "@/components/site/property-card";
import { Reveal } from "@/components/site/reveal";
import { countLabel } from "@/lib/format";
import {
  getPropertiesForType,
  getPropertyTypeBySlug,
  getPropertyTypes,
} from "@/lib/content/queries";

export const instant = false;

type Params = Promise<{ slug: string }>;

export function generateStaticParams() {
  return getPropertyTypes().map((type) => ({ slug: type.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const type = getPropertyTypeBySlug(slug);
  if (!type) return { title: "Property type not found" };

  return {
    title: `${type.name} in Dubai`,
    description: type.description,
    alternates: { canonical: `/property-type/${type.slug}` },
  };
}

export default async function PropertyTypePage({ params }: { params: Params }) {
  const { slug } = await params;
  const type = getPropertyTypeBySlug(slug);
  if (!type) notFound();

  const typeProperties = getPropertiesForType(type.slug);

  return (
    <>
      <PageIntro
        eyebrow="Ways to stay"
        title={type.name}
        description={type.description}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Residences", href: "/properties" },
          { label: type.name },
        ]}
      >
        <p className="mt-6 text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-gold-deep">
          {countLabel(type.propertyCount, "residence")}
        </p>
      </PageIntro>

      <Container className="py-14 md:py-20">
        <div className="grid gap-x-6 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
          {typeProperties.map((property, index) => (
            <Reveal key={property.slug} delay={(index % 3) * 0.05}>
              <PropertyCard property={property} priority={index < 3} />
            </Reveal>
          ))}
        </div>

        <div className="mt-16 flex flex-col gap-6 border-t border-navy/12 pt-8 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="eyebrow">Something else in mind?</p>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-navy/70">
              Our collection is small and changes with the season. Tell us what you need and we
              will suggest the closest fit.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex h-11 shrink-0 items-center justify-center gap-2 bg-navy px-6 text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-ivory transition-colors hover:bg-gold-deep"
          >
            Speak with us
            <ArrowUpRight className="size-3.5" />
          </Link>
        </div>
      </Container>
    </>
  );
}
