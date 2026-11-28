"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { GALLERY_ITEMS } from "@/data/cafeData";

export function Gallery() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  useEffect(() => {
    if (selectedIndex === null) {
      document.body.style.overflow = "";
      return;
    }

    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedIndex(null);
      if (e.key === "ArrowRight") {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % GALLERY_ITEMS.length
        );
      }
      if (e.key === "ArrowLeft") {
        setSelectedIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
        );
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedIndex]);

  const activeItem =
    selectedIndex !== null ? GALLERY_ITEMS[selectedIndex] : null;

  return (
    <section
      id="gallery"
      className="bg-parchment-texture relative isolate overflow-hidden py-20 text-charcoal sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-wood/20 pb-8 md:flex-row md:items-end">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-terracotta">
              Visual Journal
            </p>
            <h2 className="text-fluid-display mt-2 font-serif font-semibold text-pine">
              Moments from the Hills.
            </h2>
          </div>
          <p className="max-w-sm text-xs leading-relaxed text-wood sm:text-sm">
            Select any frame to inspect the textures, ceramics, and flavours of
            Pahadi Adda.
          </p>
        </div>

        {/* Asymmetrical Editorial Masonry Grid */}
        <div className="mt-12 columns-1 gap-5 space-y-5 sm:columns-2 lg:columns-3">
          {GALLERY_ITEMS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedIndex(idx)}
              className="group relative block w-full break-inside-avoid overflow-hidden rounded-sm border-4 border-parchment bg-parchment text-left shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl focus-visible:outline-none"
            >
              <div
                className={`relative w-full overflow-hidden ${
                  item.aspect === "portrait" ? "aspect-[3/4]" : "aspect-[4/3]"
                }`}
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest/80 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                <div className="absolute inset-x-0 bottom-0 p-4 text-parchment opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <span className="block font-serif text-lg font-medium">
                    {item.title}
                  </span>
                  <span className="block text-[11px] text-parchment/80">
                    Click to enlarge
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Accessible Image Lightbox */}
      {activeItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-forest/95 p-4 backdrop-blur-md sm:p-8"
          onClick={() => setSelectedIndex(null)}
        >
          <div
            className="relative w-full max-w-4xl overflow-hidden rounded-sm border border-parchment/20 bg-charcoal shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedIndex(null)}
              aria-label="Close lightbox"
              className="absolute right-3 top-3 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-forest/80 text-parchment transition hover:bg-gold hover:text-forest"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="relative aspect-[4/3] max-h-[72vh] w-full bg-forest">
              <Image
                src={activeItem.src}
                alt={activeItem.alt}
                fill
                sizes="90vw"
                className="object-contain"
              />
            </div>

            <div className="flex items-center justify-between gap-4 border-t border-parchment/15 bg-forest px-5 py-4 text-parchment">
              <div>
                <h3 className="font-serif text-xl font-medium text-gold">
                  {activeItem.title}
                </h3>
                <p className="mt-0.5 text-xs text-parchment/80 sm:text-sm">
                  {activeItem.caption}
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setSelectedIndex((prev) =>
                      prev === null
                        ? 0
                        : (prev - 1 + GALLERY_ITEMS.length) %
                          GALLERY_ITEMS.length
                    )
                  }
                  aria-label="Previous image"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-parchment/25 text-parchment transition hover:border-gold hover:text-gold"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setSelectedIndex((prev) =>
                      prev === null ? 0 : (prev + 1) % GALLERY_ITEMS.length
                    )
                  }
                  aria-label="Next image"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-parchment/25 text-parchment transition hover:border-gold hover:text-gold"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
