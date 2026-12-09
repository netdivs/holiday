import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getAreas } from "@/lib/content/queries";

export default function AdminAreasPage() {
  const areas = getAreas();

  return (
    <div>
      <p className="text-[0.58rem] font-semibold uppercase tracking-[0.18em] text-gold-deep">
        Locations
      </p>
      <h1 className="mt-2 font-serif text-4xl tracking-[-0.02em] text-navy">Areas</h1>
      <p className="mt-2 max-w-xl text-sm leading-relaxed text-navy/60">
        Edit the copy shown on area pages and area cards. Property counts are calculated from the
        residences assigned to each area.
      </p>

      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        {areas.map((area) => (
          <Link
            key={area.slug}
            href={`/admin/areas/${area.slug}`}
            className="group flex flex-col justify-between border border-navy/10 bg-ivory p-5 transition-colors hover:border-gold-deep"
          >
            <div>
              <div className="flex items-center justify-between gap-3">
                <p className="font-serif text-2xl text-navy">{area.name}</p>
                <ArrowUpRight className="size-4 text-navy/30 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-gold-deep" />
              </div>
              <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-navy/55">
                {area.shortDescription}
              </p>
            </div>
            <div className="mt-5 flex items-center gap-3 text-[0.55rem] font-semibold uppercase tracking-[0.14em] text-navy/40">
              <span>{area.propertyCount} residences</span>
              <span>·</span>
              <span>{area.kind}</span>
              {area.featured ? (
                <>
                  <span>·</span>
                  <span className="text-gold-deep">Featured</span>
                </>
              ) : null}
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
