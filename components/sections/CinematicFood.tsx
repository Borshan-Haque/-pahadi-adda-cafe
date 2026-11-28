"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollVideo } from "@/components/ui/ScrollVideo";
import { useMediaPreferences } from "@/hooks/useMediaPreferences";

gsap.registerPlugin(ScrollTrigger);

export function CinematicFood() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { prefersReducedMotion } = useMediaPreferences();

  useEffect(() => {
    if (prefersReducedMotion || !sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from(".food-reveal", {
        y: 28,
        opacity: 0,
        duration: 0.85,
        stagger: 0.14,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 72%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section
      ref={sectionRef}
      aria-label="Cinematic Culinary Experience"
      className="relative isolate w-full overflow-hidden bg-forest py-12 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="relative overflow-hidden rounded-sm border border-parchment/10 shadow-2xl shadow-black/40">
          {/* Layer 1: Landscape 16:9 ScrollVideo */}
          <ScrollVideo
            src="/videos/food-cinematic.mp4"
            mobileSrc="/videos/food-cinematic-mobile.mp4"
            poster="/images/posters/food-cinematic.jpg"
            alt="Warm Himalayan kitchen culinary preparation"
            aspectRatioClass="aspect-[4/3] sm:aspect-video"
            threshold={0.25}
          >
            {/* Layer 2: Minimal dark gradient for legible editorial text */}
            <div
              className="pointer-events-none absolute inset-0 z-[2] bg-gradient-to-t from-forest/90 via-forest/20 to-forest/30"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute inset-0 z-[2] bg-gradient-to-r from-forest/75 via-transparent to-transparent"
              aria-hidden="true"
            />

            {/* Layer 4: Minimalist Overlay Typography */}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[3] p-6 sm:p-10 md:p-14">
              <p className="food-reveal text-[11px] font-medium uppercase tracking-[0.28em] text-gold">
                From the Pahadi Kitchen
              </p>
              <h2 className="food-reveal text-fluid-display mt-2 font-serif font-medium text-parchment">
                Comfort Served Warm.
              </h2>
              <p className="food-reveal mt-2 max-w-md font-serif text-lg italic text-parchment/85 sm:text-xl">
                Inspired by the kitchens of the hills.
              </p>
            </div>
          </ScrollVideo>
        </div>
      </div>
    </section>
  );
}
