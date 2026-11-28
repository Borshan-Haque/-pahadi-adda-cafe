"use client";

import React from "react";
import { ScrollVideo } from "@/components/ui/ScrollVideo";
import { LazyMomoSteamer3D } from "@/components/three/LazyThreeScenes";

export function MomoExperience() {
  return (
    <section
      aria-label="Momo Experience"
      className="relative isolate overflow-hidden bg-charcoal py-20 text-parchment sm:py-28"
    >
      {/* Subtle pine gradient */}
      <div
        className="pointer-events-none absolute inset-0 z-0 bg-gradient-to-b from-forest via-charcoal to-forest opacity-85"
        aria-hidden="true"
      />

      <div className="relative z-[2] mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Appropriately sized portrait frame for Video 04 (226x426 native — never stretched!) */}
          <div className="flex flex-col items-center lg:col-span-4">
            <div className="w-full max-w-[260px] rounded-sm border border-gold/30 bg-forest p-2.5 shadow-2xl shadow-black/50 sm:max-w-[280px]">
              <ScrollVideo
                src="/videos/momo-experience.mp4"
                poster="/images/posters/momo-experience.jpg"
                alt="Freshly steamed Himalayan momos served warm"
                aspectRatioClass="aspect-[226/426]"
                threshold={0.25}
              >
                <div
                  className="pointer-events-none absolute inset-0 z-[2] bg-gradient-to-t from-forest/70 via-transparent to-forest/20"
                  aria-hidden="true"
                />
              </ScrollVideo>
              <div className="flex items-center justify-between pt-2.5 text-[10px] uppercase tracking-[0.22em] text-mist">
                <span>Bamboo Steamed</span>
                <span className="font-devanagari text-xs text-gold">म:म</span>
              </div>
            </div>
          </div>

          {/* Center Column: Editorial Copy */}
          <div className="text-center lg:col-span-4 lg:text-left">
            <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-terracotta">
              Hand-Pleated Daily
            </p>
            <h2 className="mt-3 font-serif text-4xl font-medium leading-tight text-parchment sm:text-5xl">
              The Art of the Bamboo Steamer.
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-parchment/80 sm:text-base">
              Every momo is folded by hand with delicate pleats, steamed in
              traditional stacked bamboo baskets, and paired with our roasted
              tomato, sesame, and mountain timur-pepper achar.
            </p>
            <div className="mt-7 grid grid-cols-3 gap-3 border-t border-parchment/15 pt-5 text-left">
              <div>
                <span className="block font-serif text-lg text-gold">Steam</span>
                <span className="text-xs text-mist">₹169</span>
              </div>
              <div>
                <span className="block font-serif text-lg text-gold">Jhol</span>
                <span className="text-xs text-mist">₹199</span>
              </div>
              <div>
                <span className="block font-serif text-lg text-gold">Kothey</span>
                <span className="text-xs text-mist">₹219</span>
              </div>
            </div>
          </div>

          {/* Right Column: Independent Interactive 3D Bamboo Momo Steamer */}
          <div className="lg:col-span-4">
            <div className="relative overflow-hidden rounded-sm border border-parchment/15 bg-pine/35 p-4">
              <div className="h-[300px] w-full sm:h-[340px]">
                <LazyMomoSteamer3D className="h-full w-full" />
              </div>
              <p className="mt-2 text-center text-[10px] uppercase tracking-[0.24em] text-mist">
                Interactive 3D Steamer · Drag to Inspect
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
