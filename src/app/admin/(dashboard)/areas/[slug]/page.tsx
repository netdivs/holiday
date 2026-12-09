import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, ExternalLink } from "lucide-react";
import { saveAreaAction } from "@/lib/actions/admin";
import { readCms } from "@/lib/cms/overrides";
import { getAreaBySlug } from "@/lib/content/queries";

export const metadata: Metadata = {
  title: "Edit area",
  robots: { index: false, follow: false },
};

export const instant = false;

export default async function AdminAreaPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ saved?: string }>;
}) {
  const { slug } = await params;
  const { saved } = await searchParams;
  const area = getAreaBySlug(slug);
  if (!area) notFound();
  const override = readCms().areas?.[slug];

  return (
    <div>
      <Link
        href="/admin/areas"
        className="text-[0.58rem] font-semibold uppercase tracking-[0.16em] text-navy/50 transition-colors hover:text-gold-deep"
      >
        ← Areas
      </Link>
      <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-serif text-4xl tracking-[-0.02em] text-navy">{area.name}</h1>
          <p className="mt-1.5 text-sm text-navy/55">
            {area.propertyCount} residences · {area.kind}
          </p>
        </div>
        <Link
          href={`/areas/${area.slug}`}
          target="_blank"
          className="inline-flex h-9 shrink-0 items-center gap-1.5 border border-navy/15 px-3 text-[0.58rem] font-semibold uppercase tracking-[0.16em] text-navy/70 transition-colors hover:border-navy hover:text-navy"
        >
          View public page
          <ExternalLink className="size-3" aria-hidden="true" />
        </Link>
      </div>

      {saved ? (
        <p
          role="status"
          className="mt-5 inline-flex items-center gap-2 border border-emerald-600/25 bg-emerald-50 px-3 py-2 text-xs text-emerald-800"
        >
          <Check className="size-3.5" aria-hidden="true" />
          Saved. The public website has been revalidated.
        </p>
      ) : null}

      <form action={saveAreaAction} className="mt-6 border border-navy/10 bg-ivory p-5 md:p-6">
        <input type="hidden" name="slug" value={area.slug} />

        <label className="block">
          <span className="text-[0.56rem] font-semibold uppercase tracking-[0.16em] text-navy/55">
            Short description
          </span>
          <textarea
            name="shortDescription"
            defaultValue={area.shortDescription}
            className="mt-1.5 min-h-20 w-full resize-y border border-navy/15 bg-white px-3 py-2.5 text-sm leading-relaxed text-navy outline-none transition-colors focus:border-gold-deep"
          />
        </label>

        <label className="mt-5 block">
          <span className="text-[0.56rem] font-semibold uppercase tracking-[0.16em] text-navy/55">
            Full description (markdown)
          </span>
          <textarea
            name="description"
            defaultValue={area.description}
            className="mt-1.5 min-h-64 w-full resize-y border border-navy/15 bg-white px-3 py-2.5 text-sm leading-relaxed text-navy outline-none transition-colors focus:border-gold-deep"
          />
        </label>

        <label className="mt-5 flex items-center gap-3">
          <input
            type="checkbox"
            name="featured"
            defaultChecked={area.featured}
            className="size-4 accent-[#9d7d4a]"
          />
          <span className="text-sm text-navy/70">Show in featured areas and navigation</span>
        </label>

        <div className="mt-6 border-t border-navy/10 pt-5">
          <h2 className="font-serif text-xl text-navy">Search appearance</h2>
          <p className="mt-1.5 text-xs text-navy/50">
            Leave blank to use the generated defaults.
          </p>
          <label className="mt-4 block">
            <span className="text-[0.56rem] font-semibold uppercase tracking-[0.16em] text-navy/55">
              SEO title
            </span>
            <input
              name="seoTitle"
              defaultValue={override?.seoTitle ?? ""}
              placeholder={area.seoTitle}
              maxLength={120}
              className="mt-1.5 h-11 w-full border border-navy/15 bg-white px-3 text-sm text-navy outline-none transition-colors focus:border-gold-deep"
            />
          </label>
          <label className="mt-4 block">
            <span className="text-[0.56rem] font-semibold uppercase tracking-[0.16em] text-navy/55">
              Meta description
            </span>
            <textarea
              name="seoDescription"
              defaultValue={override?.seoDescription ?? ""}
              placeholder={area.seoDescription}
              maxLength={320}
              className="mt-1.5 min-h-24 w-full resize-y border border-navy/15 bg-white px-3 py-2.5 text-sm leading-relaxed text-navy outline-none transition-colors focus:border-gold-deep"
            />
          </label>
        </div>

        <div className="mt-6 flex gap-2">
          <Link
            href="/admin/areas"
            className="inline-flex h-11 items-center justify-center border border-navy/15 px-5 text-[0.6rem] font-semibold uppercase tracking-[0.16em] text-navy/70 transition-colors hover:border-navy hover:text-navy"
          >
            Cancel
          </Link>
          <button
            type="submit"
            className="inline-flex h-11 items-center justify-center bg-navy px-6 text-[0.6rem] font-semibold uppercase tracking-[0.16em] text-ivory transition-colors hover:bg-gold-deep hover:text-navy-deep"
          >
            Save area
          </button>
        </div>
      </form>
    </div>
  );
}
