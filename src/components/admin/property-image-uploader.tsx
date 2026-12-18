"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { ChangeEvent, DragEvent } from "react";
import { ImagePlus, Star, Trash2, UploadCloud } from "lucide-react";

type SelectedImage = {
  id: string;
  file: File;
  previewUrl: string;
};

export function PropertyImageUploader({
  maxImages,
  maxImageBytes,
  accept,
}: {
  maxImages: number;
  maxImageBytes: number;
  accept: string;
}) {
  const [items, setItems] = useState<SelectedImage[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [dragging, setDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const itemsRef = useRef<SelectedImage[]>([]);
  const maxMb = Math.round(maxImageBytes / (1024 * 1024));

  useEffect(() => {
    itemsRef.current = items;
  }, [items]);

  useEffect(() => {
    return () => {
      itemsRef.current.forEach((item) => URL.revokeObjectURL(item.previewUrl));
    };
  }, []);

  function syncInput(next: SelectedImage[]) {
    const transfer = new DataTransfer();
    next.forEach((item) => transfer.items.add(item.file));
    if (inputRef.current) inputRef.current.files = transfer.files;
  }

  function commit(next: SelectedImage[]) {
    syncInput(next);
    setItems(next);
  }

  function addFiles(fileList: FileList | File[]) {
    const incoming = Array.from(fileList);
    if (incoming.length === 0) return;

    const accepted = new Set(accept.split(",").map((value) => value.trim()));
    const next = [...itemsRef.current];
    let problem: string | null = null;

    for (const file of incoming) {
      if (!accepted.has(file.type)) {
        problem = `${file.name} is not a supported image. Use JPEG, PNG, WebP or AVIF.`;
        continue;
      }
      if (file.size > maxImageBytes) {
        problem = `${file.name} is larger than ${maxMb} MB.`;
        continue;
      }
      if (next.length >= maxImages) {
        problem = `You can upload up to ${maxImages} photographs.`;
        break;
      }
      const duplicate = next.some(
        (item) =>
          item.file.name === file.name &&
          item.file.size === file.size &&
          item.file.lastModified === file.lastModified,
      );
      if (duplicate) continue;
      next.push({
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
        file,
        previewUrl: URL.createObjectURL(file),
      });
    }

    commit(next);
    setError(problem);
  }

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    if (event.target.files) addFiles(event.target.files);
  }

  function handleDragOver(event: DragEvent<HTMLDivElement>) {
    event.preventDefault();
    setDragging(true);
  }

  function handleDragLeave(event: DragEvent<HTMLDivElement>) {
    event.preventDefault();
    setDragging(false);
  }

  function handleDrop(event: DragEvent<HTMLDivElement>) {
    event.preventDefault();
    setDragging(false);
    if (event.dataTransfer.files.length > 0) addFiles(event.dataTransfer.files);
  }

  function removeItem(id: string) {
    const current = itemsRef.current;
    const target = current.find((item) => item.id === id);
    if (target) URL.revokeObjectURL(target.previewUrl);
    commit(current.filter((item) => item.id !== id));
    setError(null);
  }

  function makeCover(id: string) {
    const current = itemsRef.current;
    const target = current.find((item) => item.id === id);
    if (!target) return;
    commit([target, ...current.filter((item) => item.id !== id)]);
  }

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="font-serif text-xl text-navy">Photographs</h2>
          <p className="mt-1.5 text-xs text-navy/50">
            The first photograph becomes the cover on cards, the homepage and social previews.
            Images are converted to WebP at 1600px wide automatically.
          </p>
        </div>
        <p className="text-[0.6rem] font-semibold uppercase tracking-[0.16em] text-navy/45">
          {items.length} / {maxImages} selected
        </p>
      </div>

      <input
        ref={inputRef}
        type="file"
        name="images"
        multiple
        accept={accept}
        onChange={handleChange}
        className="sr-only"
        tabIndex={-1}
      />

      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={
          dragging
            ? "mt-5 border border-dashed border-gold-deep bg-gold/5 p-7 text-center transition-colors"
            : "mt-5 border border-dashed border-navy/20 bg-paper p-7 text-center transition-colors"
        }
      >
        <UploadCloud className="mx-auto size-6 text-gold-deep" aria-hidden="true" />
        <p className="mt-3 font-serif text-xl text-navy">Drop photographs here</p>
        <p className="mt-1 text-xs text-navy/50">or choose files from your computer</p>
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="mt-4 inline-flex h-10 items-center justify-center gap-2 border border-navy/15 bg-ivory px-4 text-[0.6rem] font-semibold uppercase tracking-[0.16em] text-navy/75 transition-colors hover:border-navy hover:text-navy"
        >
          <ImagePlus className="size-3.5" aria-hidden="true" />
          Choose photographs
        </button>
        <p className="mt-4 text-[0.66rem] leading-relaxed text-navy/45">
          JPEG, PNG, WebP or AVIF · up to {maxImages} photographs · max {maxMb} MB each
        </p>
      </div>

      {error ? (
        <p
          role="alert"
          className="mt-3 border border-red-800/25 bg-red-50 px-3 py-2 text-xs text-red-800"
        >
          {error}
        </p>
      ) : null}

      {items.length > 0 ? (
        <>
          <div className="mt-5 grid gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {items.map((item, index) => (
              <figure
                key={item.id}
                className="overflow-hidden border border-navy/10 bg-paper"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-sand">
                  <Image
                    src={item.previewUrl}
                    alt={item.file.name}
                    fill
                    unoptimized
                    sizes="(min-width: 1024px) 220px, (min-width: 640px) 30vw, 100vw"
                    className="object-cover"
                  />
                  {index === 0 ? (
                    <span className="absolute top-2 left-2 bg-ivory/95 px-2 py-1 text-[0.52rem] font-semibold uppercase tracking-[0.14em] text-gold-deep">
                      Cover
                    </span>
                  ) : null}
                </div>
                <figcaption className="flex items-center justify-between gap-2 px-2.5 py-2">
                  <div className="min-w-0">
                    <p className="truncate text-[0.68rem] font-medium text-navy">
                      {item.file.name}
                    </p>
                    <p className="mt-0.5 text-[0.58rem] text-navy/45">
                      {(item.file.size / (1024 * 1024)).toFixed(1)} MB
                    </p>
                  </div>
                  <div className="flex shrink-0 items-center gap-1">
                    {index > 0 ? (
                      <button
                        type="button"
                        onClick={() => makeCover(item.id)}
                        aria-label={`Make ${item.file.name} the cover photograph`}
                        title="Make cover"
                        className="inline-flex size-7 items-center justify-center border border-navy/10 text-navy/55 transition-colors hover:border-gold-deep hover:text-gold-deep"
                      >
                        <Star className="size-3.5" aria-hidden="true" />
                      </button>
                    ) : null}
                    <button
                      type="button"
                      onClick={() => removeItem(item.id)}
                      aria-label={`Remove ${item.file.name}`}
                      title="Remove photograph"
                      className="inline-flex size-7 items-center justify-center border border-navy/10 text-navy/55 transition-colors hover:border-red-800/40 hover:text-red-800"
                    >
                      <Trash2 className="size-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
          <p className="mt-3 text-[0.66rem] leading-relaxed text-navy/45">
            Use the star to choose a different cover. The order here is the order visitors see in
            the gallery.
          </p>
        </>
      ) : null}
    </div>
  );
}
