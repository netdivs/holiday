import type { Metadata } from "next";
import { Check } from "lucide-react";
import { TestimonialsEditor } from "@/components/admin/testimonials-editor";
import { readCms } from "@/lib/cms/overrides";

export const metadata: Metadata = {
  title: "Guest notes",
  robots: { index: false, follow: false },
};

export default async function AdminTestimonialsPage({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string }>;
}) {
  const { saved } = await searchParams;
  const testimonials = readCms().testimonials ?? [];

  return (
    <div>
      <p className="text-[0.58rem] font-semibold uppercase tracking-[0.18em] text-gold-deep">
        Content
      </p>
      <h1 className="mt-2 font-serif text-4xl tracking-[-0.02em] text-navy">Guest notes</h1>
      <p className="mt-2 max-w-xl text-sm leading-relaxed text-navy/60">
        Only publish real feedback with the guest&apos;s permission. The section stays hidden on the
        homepage until at least one note is published.
      </p>

      {saved ? (
        <p
          role="status"
          className="mt-5 inline-flex items-center gap-2 border border-emerald-600/25 bg-emerald-50 px-3 py-2 text-xs text-emerald-800"
        >
          <Check className="size-3.5" aria-hidden="true" />
          Saved. The public website has been revalidated.
        </p>
      ) : null}

      <TestimonialsEditor initial={testimonials} />
    </div>
  );
}
