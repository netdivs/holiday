import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";

function pageHref(params: Record<string, string | string[] | undefined>, page: number): string {
  const search = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (key === "page" || value === undefined) continue;
    if (Array.isArray(value)) {
      value.forEach((item) => search.append(key, item));
    } else if (value) {
      search.set(key, value);
    }
  }
  if (page > 1) search.set("page", String(page));
  const query = search.toString();
  return query ? `/properties?${query}` : "/properties";
}

export function Pagination({
  page,
  pageCount,
  params,
}: {
  page: number;
  pageCount: number;
  params: Record<string, string | string[] | undefined>;
}) {
  if (pageCount <= 1) return null;

  return (
    <nav
      aria-label="Pagination"
      className="mt-14 flex items-center justify-between border-t border-navy/12 pt-6"
    >
      {page > 1 ? (
        <Link
          href={pageHref(params, page - 1)}
          className="inline-flex min-h-11 items-center gap-2 text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-navy/70 transition-colors hover:text-gold-deep"
        >
          <ArrowLeft className="size-3.5" />
          Previous
        </Link>
      ) : (
        <span />
      )}

      <div className="flex items-center gap-2">
        {Array.from({ length: pageCount }, (_, index) => index + 1).map((number) => (
          <Link
            key={number}
            href={pageHref(params, number)}
            aria-current={number === page ? "page" : undefined}
            className={
              number === page
                ? "inline-flex size-11 items-center justify-center bg-navy text-[0.65rem] font-semibold text-ivory"
                : "inline-flex size-11 items-center justify-center text-[0.65rem] font-medium text-navy/70 transition-colors hover:text-gold-deep"
            }
          >
            {number}
          </Link>
        ))}
      </div>

      {page < pageCount ? (
        <Link
          href={pageHref(params, page + 1)}
          className="inline-flex min-h-11 items-center gap-2 text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-navy/70 transition-colors hover:text-gold-deep"
        >
          Next
          <ArrowRight className="size-3.5" />
        </Link>
      ) : (
        <span />
      )}
    </nav>
  );
}
