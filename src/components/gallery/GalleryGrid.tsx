"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import type { GalleryImage } from "@/types";
import { cn } from "@/lib/format";

const FILTERS = ["all", "food", "truck", "prep", "events"] as const;
type Filter = (typeof FILTERS)[number];

export function GalleryGrid({ images }: { images: GalleryImage[] }) {
  const [filter, setFilter] = useState<Filter>("all");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const filtered =
    filter === "all" ? images : images.filter((img) => img.category === filter);

  const close = useCallback(() => setActiveIndex(null), []);
  const prev = useCallback(() => {
    setActiveIndex((i) =>
      i === null ? i : (i - 1 + filtered.length) % filtered.length,
    );
  }, [filtered.length]);
  const next = useCallback(() => {
    setActiveIndex((i) => (i === null ? i : (i + 1) % filtered.length));
  }, [filtered.length]);

  useEffect(() => {
    if (activeIndex === null) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    }
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [activeIndex, close, prev, next]);

  const active = activeIndex !== null ? filtered[activeIndex] : null;

  return (
    <div>
      <div
        className="mb-8 flex flex-wrap gap-2"
        role="tablist"
        aria-label="Gallery filters"
      >
        {FILTERS.map((f) => (
          <button
            key={f}
            type="button"
            role="tab"
            aria-selected={filter === f}
            className={cn(
              "px-4 py-2 text-xs font-semibold uppercase tracking-wide transition",
              filter === f
                ? "bg-[var(--color-ink)] text-[var(--color-paper)]"
                : "border border-[var(--color-line)] text-[var(--color-ink)] hover:border-[var(--color-ink)]",
            )}
            onClick={() => {
              setFilter(f);
              setActiveIndex(null);
            }}
          >
            {f}
          </button>
        ))}
      </div>

      <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4">
        {filtered.map((image, index) => (
          <li key={image.id}>
            <button
              type="button"
              className="group relative aspect-square w-full overflow-hidden bg-[var(--color-wash)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]"
              onClick={() => setActiveIndex(index)}
              aria-label={`Enlarge: ${image.alt}`}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(max-width: 768px) 50vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </button>
          </li>
        ))}
      </ul>

      {active && activeIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Image lightbox"
          onClick={close}
        >
          <button
            type="button"
            className="absolute right-4 top-4 inline-flex size-11 items-center justify-center text-white transition hover:bg-white/10"
            onClick={close}
            aria-label="Close lightbox"
          >
            <X className="size-6" />
          </button>
          <button
            type="button"
            className="absolute left-3 top-1/2 inline-flex size-11 -translate-y-1/2 items-center justify-center text-white transition hover:bg-white/10 sm:left-6"
            onClick={(e) => {
              e.stopPropagation();
              prev();
            }}
            aria-label="Previous image"
          >
            <ChevronLeft className="size-7" />
          </button>
          <button
            type="button"
            className="absolute right-3 top-1/2 inline-flex size-11 -translate-y-1/2 items-center justify-center text-white transition hover:bg-white/10 sm:right-6"
            onClick={(e) => {
              e.stopPropagation();
              next();
            }}
            aria-label="Next image"
          >
            <ChevronRight className="size-7" />
          </button>
          <div
            className="relative h-[70vh] w-full max-w-5xl"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={active.src}
              alt={active.alt}
              fill
              sizes="100vw"
              className="object-contain"
              priority
            />
          </div>
          <p className="absolute bottom-6 left-1/2 max-w-xl -translate-x-1/2 px-4 text-center text-sm text-stone-200">
            {active.alt}
          </p>
        </div>
      )}
    </div>
  );
}
