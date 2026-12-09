import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Container } from "@/components/site/container";
import { Logo } from "@/components/site/logo";

export default function NotFound() {
  return (
    <div className="flex min-h-svh flex-col bg-ivory">
      <Container className="flex flex-1 flex-col">
        <div className="flex h-[5.5rem] items-center">
          <Logo />
        </div>

        <div className="flex flex-1 flex-col justify-center border-t border-navy/12 py-20">
          <p className="eyebrow">404 — Not found</p>
          <h1 className="mt-5 max-w-3xl font-serif text-[clamp(3rem,8vw,7rem)] leading-[0.9] tracking-[-0.04em] text-navy text-balance">
            This page has checked out.
          </h1>
          <p className="mt-6 max-w-md text-sm leading-relaxed text-navy/70">
            The address you followed does not exist, or the residence is no longer listed. Return to
            the collection or send us a note and we will point you in the right direction.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/properties"
              className="inline-flex h-12 items-center justify-center gap-2 bg-navy px-7 text-[0.64rem] font-semibold uppercase tracking-[0.18em] text-ivory transition-colors hover:bg-gold-deep"
            >
              Explore residences
              <ArrowRight className="size-4" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex h-12 items-center justify-center gap-2 border border-navy/20 px-7 text-[0.64rem] font-semibold uppercase tracking-[0.18em] text-navy transition-colors hover:border-navy"
            >
              Contact Qamar
              <ArrowUpRight className="size-4" />
            </Link>
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-navy/12 py-6 text-[0.62rem] uppercase tracking-[0.16em] text-navy/70 sm:flex-row sm:items-center sm:justify-between">
          <p>Qamar Holiday Homes — Dubai</p>
          <div className="flex gap-6">
            <Link href="/areas" className="transition-colors hover:text-gold-deep">
              Areas
            </Link>
            <Link href="/about" className="transition-colors hover:text-gold-deep">
              About
            </Link>
            <Link href="/faq" className="transition-colors hover:text-gold-deep">
              FAQ
            </Link>
          </div>
        </div>
      </Container>
    </div>
  );
}
