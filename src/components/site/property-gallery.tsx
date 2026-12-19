"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { Container } from "@/components/site/container";
import type { ImageAsset } from "@/lib/content/types";
import { cn } from "@/lib/utils";

export function PropertyGallery({
  images,
  title,
}: {
  images: ImageAsset[];
  title: string;
}) {
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const restoreFocusRef = useRef<HTMLElement | null>(null);

  const show = useCallback((nextIndex: number) => {
    restoreFocusRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    setIndex(nextIndex);
    setOpen(true);
  }, []);

  const close = useCallback(() => setOpen(false), []);

  const previous = useCallback(() => {
    setIndex((current) => (current - 1 + images.length) % images.length);
  }, [images.length]);

  const next = useCallback(() => {
    setIndex((current) => (current + 1) % images.length);
  }, [images.length]);

  useEffect(() => {
    if (!open) return;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        close();
        return;
      }

      if (event.key === "ArrowLeft") {
        event.preventDefault();
        previous();
        return;
      }

      if (event.key === "ArrowRight") {
        event.preventDefault();
        next();
        return;
      }

      if (event.key !== "Tab") return;

      const dialog = dialogRef.current;
      if (!dialog) return;
      const focusable = Array.from(
        dialog.querySelectorAll<HTMLElement>(
          'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((element) => element.getClientRects().length > 0);

      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;

      if (event.shiftKey && (active === first || !dialog.contains(active))) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (active === last || !dialog.contains(active))) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = originalOverflow;
      restoreFocusRef.current?.focus();
    };
  }, [open, close, previous, next]);

  if (images.length === 0) return null;

  const cover = images[0];
  const supporting = images.slice(1, 4);
  const remaining = images.slice(4);

  return (
    <>
      <div className="mt-6 grid gap-2 lg:h-[36rem] lg:grid-cols-[1.6fr_0.72fr]">
        <button
          type="button"
          onClick={() => show(0)}
          className="group relative aspect-[4/3] overflow-hidden bg-sand lg:aspect-auto"
          aria-label={`Open photograph 1 of ${images.length}`}
        >
          <Image
            src={cover.src}
            alt={cover.alt}
            fill
            priority
            placeholder="blur"
            blurDataURL={cover.blurDataURL}
            sizes="(min-width: 1024px) 66vw, 100vw"
            className="object-cover transition-transform duration-700 group-hover:scale-[1.015]"
          />
          <span className="absolute inset-0 bg-navy-deep/0 transition-colors duration-300 group-hover:bg-navy-deep/10" />
        </button>

        <div className="grid grid-cols-2 gap-2 lg:grid-cols-1 lg:grid-rows-3">
          {supporting.map((image, supportingIndex) => (
            <button
              type="button"
              key={image.src}
              onClick={() => show(supportingIndex + 1)}
              className="group relative aspect-[4/3] overflow-hidden bg-sand last:col-span-2 last:aspect-[2/1] lg:aspect-auto lg:last:col-span-1"
              aria-label={`Open photograph ${supportingIndex + 2} of ${images.length}`}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                placeholder="blur"
                blurDataURL={image.blurDataURL}
                sizes="(min-width: 1024px) 26vw, 50vw"
                className="object-cover transition-transform duration-700 group-hover:scale-[1.02]"
              />
              {supportingIndex === supporting.length - 1 && images.length > 4 ? (
                <span className="absolute inset-0 flex items-center justify-center bg-navy-deep/45 text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-ivory transition-colors group-hover:bg-navy-deep/60">
                  View all {images.length} photos
                </span>
              ) : null}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-3 flex justify-end">
        <button
          type="button"
          onClick={() => show(0)}
          className="inline-flex min-h-10 items-center gap-2 border-b border-navy/25 pb-1.5 text-[0.6rem] font-semibold uppercase tracking-[0.16em] text-navy transition-colors hover:border-gold-deep hover:text-gold-deep"
        >
          <Expand className="size-3.5" aria-hidden="true" />
          View all {images.length} photographs
        </button>
      </div>

      {remaining.length > 0 ? (
        <section className="mt-14 border-y border-navy/10 bg-paper py-14 md:mt-20 md:py-20">
          <Container>
            <div className="flex flex-col gap-3 border-b border-navy/12 pb-6 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="eyebrow">The residence</p>
                <h2 className="mt-3 type-h3 font-serif text-navy">In pictures.</h2>
              </div>
              <p className="text-[0.62rem] font-medium uppercase tracking-[0.14em] text-navy/70">
                {images.length} photographs
              </p>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-2 sm:gap-3 lg:grid-cols-3">
              {remaining.map((image, remainingIndex) => (
                <button
                  type="button"
                  key={image.src}
                  onClick={() => show(remainingIndex + 4)}
                  className="group relative aspect-[4/3] overflow-hidden bg-sand"
                  aria-label={`Open photograph ${remainingIndex + 5} of ${images.length}`}
                >
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    placeholder="blur"
                    blurDataURL={image.blurDataURL}
                    sizes="(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                  <span className="absolute inset-0 bg-navy-deep/0 transition-colors duration-300 group-hover:bg-navy-deep/10" />
                </button>
              ))}
            </div>
          </Container>
        </section>
      ) : null}

      {open ? (
        <div
          className="fixed inset-0 z-[100] flex flex-col overscroll-contain bg-navy-deep/95 p-3 text-ivory backdrop-blur-sm md:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={`${title} photograph gallery`}
          ref={dialogRef}
          onClick={close}
        >
          <div className="flex items-center justify-between gap-4 px-1 py-1 md:px-2">
            <p className="text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-ivory/55">
              {title}
            </p>
            <div className="flex items-center gap-3">
              <p className="text-[0.6rem] font-medium tracking-[0.14em] text-ivory/70" aria-live="polite">
                {index + 1} / {images.length}
              </p>
              <button
                ref={closeRef}
                type="button"
                onClick={close}
                aria-label="Close gallery"
                className="inline-flex size-11 items-center justify-center border border-ivory/25 text-ivory transition-colors hover:border-gold hover:text-gold"
              >
                <X className="size-5" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div
            className="relative flex min-h-0 flex-1 items-center justify-center py-3"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={previous}
              aria-label="Previous photograph"
              className="absolute left-0 z-10 inline-flex size-11 items-center justify-center border border-ivory/20 bg-navy-deep/60 text-ivory transition-colors hover:border-gold hover:text-gold md:left-2"
            >
              <ChevronLeft className="size-5" aria-hidden="true" />
            </button>

            <div className="relative h-full max-h-[78vh] w-full max-w-6xl">
              <Image
                key={images[index].src}
                src={images[index].src}
                alt={images[index].alt}
                fill
                sizes="100vw"
                className="object-contain"
                priority
              />
            </div>

            <button
              type="button"
              onClick={next}
              aria-label="Next photograph"
              className="absolute right-0 z-10 inline-flex size-11 items-center justify-center border border-ivory/20 bg-navy-deep/60 text-ivory transition-colors hover:border-gold hover:text-gold md:right-2"
            >
              <ChevronRight className="size-5" aria-hidden="true" />
            </button>
          </div>

          <div
            className="no-scrollbar flex shrink-0 gap-2 overflow-x-auto px-1 py-2"
            onClick={(event) => event.stopPropagation()}
          >
            {images.map((image, imageIndex) => (
              <button
                type="button"
                key={image.src}
                onClick={() => setIndex(imageIndex)}
                aria-label={`Show photograph ${imageIndex + 1}`}
                aria-current={imageIndex === index ? "true" : undefined}
                className={cn(
                  "relative h-14 w-20 shrink-0 overflow-hidden border transition-colors",
                  imageIndex === index
                    ? "border-gold"
                    : "border-ivory/15 opacity-60 hover:opacity-100",
                )}
              >
                <Image
                  src={image.src}
                  alt=""
                  fill
                  sizes="80px"
                  className="object-cover"
                />
              </button>
            ))}
          </div>
        </div>
      ) : null}
    </>
  );
}
