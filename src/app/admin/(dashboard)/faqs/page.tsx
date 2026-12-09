import type { Metadata } from "next";
import { Check } from "lucide-react";
import { FaqEditor } from "@/components/admin/faq-editor";
import { getFaqItems } from "@/lib/content/queries";

export const metadata: Metadata = {
  title: "FAQs",
  robots: { index: false, follow: false },
};

export default async function AdminFaqsPage({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string }>;
}) {
  const { saved } = await searchParams;
  const faqs = getFaqItems();

  return (
    <div>
      <p className="text-[0.58rem] font-semibold uppercase tracking-[0.18em] text-gold-deep">
        Content
      </p>
      <h1 className="mt-2 font-serif text-4xl tracking-[-0.02em] text-navy">FAQs</h1>
      <p className="mt-2 max-w-xl text-sm leading-relaxed text-navy/60">
        Answers shown on the FAQ page and the first five on the homepage. Keep them factual — do
        not promise services or terms that are not confirmed.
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

      <FaqEditor initial={faqs} />
    </div>
  );
}
