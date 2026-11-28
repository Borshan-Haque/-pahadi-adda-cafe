"use client";

import React from "react";
import { TEA_TASTING_NOTES } from "@/data/cafeData";
import { ScrollVideo } from "@/components/ui/ScrollVideo";
import { LazyCeramicTeaCup3D } from "@/components/three/LazyThreeScenes";

export function TeaRitual() {
  return (
    <section
      id="tea-ritual"
      className="bg-parchment-texture relative isolate overflow-hidden py-20 text-charcoal sm:py-28"
    >
      {/* Subtle botanical tea-leaf line illustration */}
      <svg
        viewBox="0 0 240 240"
        fill="none"
        className="pointer-events-none absolute -left-16 top-16 z-0 w-64 opacity-[0.07]"
        aria-hidden="true"
      >
        <path
          d="M40 200 C60 130 120 80 200 40 C170 110 120 170 40 200 Z"
          stroke="#192C24"
          strokeWidth="2"
        />
        <path d="M40 200 L195 45" stroke="#192C24" strokeWidth="1.2" />
      </svg>

      <div className="relative z-[2] mx-auto max-w-7xl px-5 sm:px-8">
        {/* Section Heading */}
        <div className="max-w-3xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-terracotta">
            Darjeeling Tea Culture
          </p>
          <h2 className="text-fluid-display mt-2 font-serif font-semibold text-pine">
            Good Tea. Slow Moments.
          </h2>
          <p className="mt-3 font-serif text-xl italic text-wood sm:text-2xl">
            Some Moments Deserve to Slow Down.
          </p>
        </div>

        {/* Desktop: Separate non-overlapping columns; Mobile: Vertical stack */}
        <div className="mt-12 grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Column 1: Tall Portrait Tea Ritual Video (Video 03) */}
          <div className="mx-auto w-full max-w-[360px] lg:col-span-5 lg:max-w-none">
            <div className="relative overflow-hidden rounded-sm border-4 border-parchment bg-forest shadow-2xl shadow-wood/20">
              <ScrollVideo
                src="/videos/tea-ritual.mp4"
                mobileSrc="/videos/tea-ritual-mobile.mp4"
                poster="/images/posters/tea-ritual.jpg"
                alt="Slow pouring of warm Himalayan tea in morning light"
                aspectRatioClass="aspect-[9/16]"
                threshold={0.25}
              />
            </div>
          </div>

          {/* Column 2: Editorial Tasting Notes + Independent 3D Ceramic Tea Cup */}
          <div className="flex flex-col gap-8 lg:col-span-7">
            {/* Dedicated 3D Ceramic Tea Cup Stage */}
            <div className="relative overflow-hidden rounded-sm border border-wood/20 bg-parchment/80 p-4 shadow-sm">
              {/* Subtle CSS steam wisps behind 3D cup */}
              <div
                className="pointer-events-none absolute left-1/2 top-8 z-0 h-16 w-24 -translate-x-1/2"
                aria-hidden="true"
              >
                <div className="animate-steam mx-auto h-10 w-10 rounded-full bg-wood/10 blur-xl" />
              </div>

              <div className="relative z-[1] h-[290px] w-full sm:h-[330px]">
                <LazyCeramicTeaCup3D className="h-full w-full" />
              </div>
              <div className="flex items-center justify-between border-t border-wood/15 pt-3 text-[10px] uppercase tracking-[0.22em] text-wood">
                <span>Handcrafted Stoneware Cup</span>
                <span>Drag to Rotate</span>
              </div>
            </div>

            {/* Editorial Tasting Notes */}
            <div className="space-y-4">
              <h3 className="font-serif text-2xl font-semibold text-pine">
                Single-Estate Tasting Notes
              </h3>
              <div className="grid gap-4 sm:grid-cols-3">
                {TEA_TASTING_NOTES.map((note) => (
                  <div
                    key={note.title}
                    className="rounded-sm border border-wood/15 bg-parchment p-4 shadow-xs"
                  >
                    <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-terracotta">
                      {note.steep}
                    </span>
                    <h4 className="mt-1.5 font-serif text-lg font-semibold text-pine">
                      {note.title}
                    </h4>
                    <p className="mt-1 text-[11px] font-medium text-wood">
                      {note.origin}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-charcoal/80">
                      {note.notes}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
