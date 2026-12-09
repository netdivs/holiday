import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Container } from "@/components/site/container";
import type { ImageAsset } from "@/lib/content/types";
import { cn } from "@/lib/utils";

export type Crumb = { label: string; href?: string };

export function Breadcrumbs({
  items,
  tone = "dark",
}: {
  items: Crumb[];
  tone?: "dark" | "light";
}) {
  return (
    <nav aria-label="Breadcrumb">
      <ol
        className={cn(
          "flex flex-wrap items-center gap-1.5 text-[0.6rem] font-medium uppercase tracking-[0.14em]",
          tone === "light" ? "text-ivory/55" : "text-navy/70",
        )}
      >
        {items.map((item, index) => (
          <li key={`${item.label}-${index}`} className="inline-flex items-center gap-1.5">
            {index > 0 ? <ChevronRight className="size-3 opacity-50" /> : null}
            {item.href ? (
              <Link
                href={item.href}
                className={cn(
                  "transition-colors",
                  tone === "light" ? "hover:text-gold" : "hover:text-gold-deep",
                )}
              >
                {item.label}
              </Link>
            ) : (
              <span className={tone === "light" ? "text-ivory/75" : "text-navy/80"}>
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function PageIntro({
  eyebrow,
  title,
  description,
  cover,
  breadcrumbs,
  children,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  cover?: ImageAsset;
  breadcrumbs?: Crumb[];
  children?: React.ReactNode;
}) {
  if (cover) {
    return (
      <section className="relative isolate min-h-[64svh] overflow-hidden bg-navy-deep text-ivory">
        <Image
          src={cover.src}
          alt={cover.alt}
          fill
          priority
          placeholder="blur"
          blurDataURL={cover.blurDataURL}
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/92 via-navy-deep/35 to-navy-deep/55" />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-deep/45 to-transparent" />

        <Container className="relative z-10 flex min-h-[64svh] flex-col justify-end pt-32 pb-12 md:pb-16">
          {breadcrumbs ? <Breadcrumbs items={breadcrumbs} tone="light" /> : null}
          <div className="mt-8 max-w-3xl">
            <p className="eyebrow eyebrow-light">{eyebrow}</p>
            <h1 className="mt-4 font-serif text-[2.5rem] leading-[1.02] tracking-[-0.025em] text-balance md:text-[4.0625rem] md:leading-[1]">
              {title}
            </h1>
            {description ? (
              <p className="mt-5 max-w-xl text-sm leading-relaxed text-ivory/65 md:text-base">
                {description}
              </p>
            ) : null}
            {children}
          </div>
        </Container>
      </section>
    );
  }

  return (
    <section className="border-b border-navy/10 pt-32 pb-14 md:pt-40 md:pb-20">
      <Container>
        {breadcrumbs ? <Breadcrumbs items={breadcrumbs} /> : null}
        <div className="mt-9 grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-end lg:gap-20">
          <div>
            <p className="eyebrow">{eyebrow}</p>
            <h1 className="mt-5 font-serif text-[2.5rem] leading-[1.02] tracking-[-0.025em] text-balance md:text-[4.0625rem] md:leading-[1]">
              {title}
            </h1>
          </div>
          {description ? (
            <p className="max-w-xl text-sm leading-relaxed text-navy/70 md:text-base">
              {description}
            </p>
          ) : null}
        </div>
        {children}
      </Container>
    </section>
  );
}
