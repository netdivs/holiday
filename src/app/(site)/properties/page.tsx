import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ActiveFilters } from "@/components/site/active-filters";
import { Container } from "@/components/site/container";
import { PageIntro } from "@/components/site/page-intro";
import { Pagination } from "@/components/site/pagination";
import { PropertyCard } from "@/components/site/property-card";
import { PropertyFilters } from "@/components/site/property-filters";
import { Reveal } from "@/components/site/reveal";
import { searchProperties, getAreas } from "@/lib/content/queries";

export const metadata: Metadata = {
  title: "Residences",
  description:
    "Browse the Qamar collection of considered holiday homes across Downtown Dubai, Marina, Creek Harbour, Jumeirah, Business Bay and City Walk.",
  alternates: { canonical: "/properties" },
};

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

function ResultsSkeleton() {
  return (
    <Container className="py-12 md:py-16">
      <div className="h-16 animate-pulse bg-navy/5" />
      <div className="mt-10 grid gap-10 md:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, index) => (
          <div key={index} className="animate-pulse">
            <div className="aspect-[4/5] bg-navy/5" />
            <div className="mt-5 h-3 w-20 bg-navy/5" />
            <div className="mt-3 h-6 w-3/4 bg-navy/5" />
            <div className="mt-3 h-3 w-full bg-navy/5" />
          </div>
        ))}
      </div>
    </Container>
  );
}

async function PropertiesResults({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;
  const results = searchProperties(params);

  return (
    <Container className="py-10 md:py-14">
      <PropertyFilters params={params} />
      <ActiveFilters params={params} />

      <div className="mt-8 flex flex-col gap-2 border-b border-navy/10 pb-5 sm:flex-row sm:items-end sm:justify-between">
        <p className="font-serif text-2xl text-navy">
          {results.total === 1 ? "One residence" : `${results.total} residences`}
        </p>
        <p className="max-w-md text-xs leading-relaxed text-navy/70 sm:text-right">
          Rates are confirmed on enquiry. Availability and residence details are shared directly.
        </p>
      </div>

      {results.items.length > 0 ? (
        <div className="mt-10 grid gap-x-6 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
          {results.items.map((property, index) => (
            <Reveal key={property.slug} delay={(index % 3) * 0.05}>
              <PropertyCard property={property} priority={index < 3} />
            </Reveal>
          ))}
        </div>
      ) : (
        <div className="mt-14 border border-navy/12 bg-paper px-6 py-16 text-center md:py-24">
          <p className="eyebrow">No matches</p>
          <h2 className="mx-auto mt-5 max-w-lg font-serif text-4xl leading-tight tracking-[-0.02em] text-navy">
            No residences match this combination — yet.
          </h2>
          <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-navy/70">
            Tell us what you are looking for and we will suggest the closest fit from the
            collection, including residences not yet listed.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              href="/contact"
              className="inline-flex h-11 items-center justify-center gap-2 bg-navy px-6 text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-ivory transition-colors hover:bg-gold-deep"
            >
              Ask us directly
              <ArrowUpRight className="size-3.5" />
            </Link>
            <Link
              href="/properties"
              className="inline-flex h-11 items-center justify-center border border-navy/20 px-6 text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-navy transition-colors hover:border-navy"
            >
              Clear filters
            </Link>
          </div>
        </div>
      )}

      <Pagination page={results.page} pageCount={results.pageCount} params={params} />
    </Container>
  );
}

export default function PropertiesPage({ searchParams }: { searchParams: SearchParams }) {
  const areaCount = getAreas().length;

  return (
    <>
      <PageIntro
        eyebrow="The collection"
        title="The residences."
        description={`A considered collection of holiday homes across ${areaCount} Dubai addresses. Filter by area or type, or speak with us for a personal recommendation.`}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Residences" }]}
      />
      <Suspense fallback={<ResultsSkeleton />}>
        <PropertiesResults searchParams={searchParams} />
      </Suspense>
    </>
  );
}
