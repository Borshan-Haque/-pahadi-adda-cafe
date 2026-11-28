"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useMediaPreferences } from "@/hooks/useMediaPreferences";

gsap.registerPlugin(ScrollTrigger);

export function Story() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const trainRef = useRef<HTMLDivElement | null>(null);
  const { prefersReducedMotion } = useMediaPreferences();

  useEffect(() => {
    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      if (trainRef.current) {
        gsap.fromTo(
          trainRef.current,
          { xPercent: -12 },
          {
            xPercent: 72,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.9,
            },
          }
        );
      }

      gsap.from(".story-card", {
        y: 36,
        opacity: 0,
        duration: 0.9,
        stagger: 0.16,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section
      id="story"
      ref={sectionRef}
      className="bg-parchment-texture relative isolate overflow-hidden py-20 text-charcoal sm:py-28"
    >
      {/* Top Nepali Dhaka-inspired woven border */}
      <div className="dhaka-border-subtle absolute inset-x-0 top-0 h-2" aria-hidden="true" />

      {/* Subtle topographic contour SVG in background */}
      <svg
        viewBox="0 0 800 400"
        fill="none"
        className="pointer-events-none absolute -right-24 top-12 z-0 w-[540px] opacity-[0.07]"
        aria-hidden="true"
      >
        <path
          d="M40 320 C160 220 280 280 400 180 C520 80 640 160 760 60"
          stroke="#563A2B"
          strokeWidth="1.5"
        />
        <path
          d="M20 360 C180 250 300 310 420 210 C540 110 660 190 780 100"
          stroke="#563A2B"
          strokeWidth="1.2"
        />
        <path
          d="M60 280 C160 190 260 240 380 150 C500 60 610 130 740 40"
          stroke="#563A2B"
          strokeWidth="1"
        />
      </svg>

      <div className="relative z-[2] mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Editorial Copy Column */}
          <div className="lg:col-span-6">
            <div className="mb-4 flex items-center gap-3">
              <span className="text-[11px] font-semibold uppercase tracking-[0.26em] text-terracotta">
                Our Story · Postcard from the Hills
              </span>
              <span className="h-px flex-1 bg-wood/20" aria-hidden="true" />
            </div>

            <h2 className="text-fluid-display font-serif font-semibold text-pine">
              A Little Piece of the Hills.
            </h2>

            <p className="mt-6 text-base leading-relaxed text-wood sm:text-lg">
              Born from a love for misty mornings, warm wooden cafés, comforting
              Himalayan flavours, and the unhurried rhythm of hill-town life,
              Pahadi Adda brings that feeling into the heart of Kolkata.
            </p>

            <p className="mt-4 text-sm leading-relaxed text-charcoal/80 sm:text-base">
              Here, cedar-scented corners meet Calcutta rainstorms. Hand-pleated
              momos steam beside single-estate Darjeeling pots, inviting you to
              pause, read, and linger a little longer.
            </p>

            {/* Vintage Postal Stamp Detail */}
            <div className="mt-8 inline-flex items-center gap-5 border border-wood/25 bg-parchment px-5 py-3.5 shadow-sm">
              <div className="flex h-12 w-12 flex-col items-center justify-center rounded-full border border-dashed border-terracotta/70 text-center">
                <span className="text-[8px] font-bold uppercase tracking-widest text-terracotta">
                  Darjeeling
                </span>
                <span className="font-serif text-xs font-semibold text-pine">
                  2042m
                </span>
              </div>
              <div className="text-xs leading-snug text-wood">
                <span className="block font-semibold uppercase tracking-[0.18em] text-pine">
                  Mountain Heritage
                </span>
                <span className="font-serif text-sm italic">
                  Darjeeling · Sikkim · Nepal → Kolkata
                </span>
              </div>
            </div>
          </div>

          {/* Layered Vintage Postcard Collage */}
          <div className="relative lg:col-span-6">
            <div className="grid grid-cols-12 items-start gap-4 sm:gap-6">
              {/* Primary Portrait Postcard */}
              <div className="story-card col-span-7 rotate-[-1.5deg] border-4 border-parchment bg-parchment p-2 shadow-xl shadow-wood/15">
                <div className="relative aspect-[3/4] w-full overflow-hidden">
                  <Image
                    src="/images/story-darjeeling-mist.jpg"
                    alt="Misty Darjeeling morning veranda with pine trees"
                    fill
                    sizes="(max-width: 768px) 60vw, 28vw"
                    className="object-cover"
                  />
                </div>
                <div className="flex items-center justify-between pt-2.5 text-[10px] uppercase tracking-[0.2em] text-wood">
                  <span>Misty Morning</span>
                  <span className="font-serif italic">No. 01</span>
                </div>
              </div>

              {/* Secondary Overlapping Postcard */}
              <div className="story-card col-span-5 mt-12 rotate-[2deg] border-4 border-parchment bg-parchment p-2 shadow-xl shadow-wood/15 sm:mt-16">
                <div className="relative aspect-[4/3] w-full overflow-hidden">
                  <Image
                    src="/images/menu-darjeeling-tea.jpg"
                    alt="Darjeeling First Flush tea in handcrafted stoneware"
                    fill
                    sizes="(max-width: 768px) 45vw, 22vw"
                    className="object-cover"
                  />
                </div>
                <div className="pt-2.5 text-[10px] uppercase tracking-[0.18em] text-wood">
                  First Flush Steep
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll-triggered Darjeeling Toy Train storytelling track */}
        <div className="relative mt-16 border-t border-wood/20 pt-8 sm:mt-20">
          <div className="mb-3 flex items-center justify-between text-[11px] uppercase tracking-[0.22em] text-wood/75">
            <span>Kurseong Mist</span>
            <span className="font-serif italic text-terracotta">
              Darjeeling Hill Railway Tribute
            </span>
            <span>Kolkata Adda</span>
          </div>

          <div className="relative h-12 overflow-hidden">
            {/* Dashed railway line */}
            <div
              className="absolute inset-x-0 bottom-2 border-b-2 border-dashed border-wood/35"
              aria-hidden="true"
            />
            {/* Moving Toy Train SVG */}
            <div
              ref={trainRef}
              className="absolute bottom-2.5 left-0 will-change-transform"
              aria-hidden="true"
            >
              <svg
                viewBox="0 0 180 42"
                fill="none"
                className="h-9 w-36 sm:h-10 sm:w-44"
              >
                {/* Smoke puffs */}
                <circle cx="24" cy="9" r="3.5" fill="#A9B6AF" opacity="0.55" />
                <circle cx="33" cy="6" r="4.5" fill="#A9B6AF" opacity="0.4" />
                <circle cx="44" cy="4" r="3" fill="#A9B6AF" opacity="0.25" />
                {/* Locomotive */}
                <rect x="14" y="18" width="38" height="15" rx="2" fill="#192C24" />
                <rect x="20" y="11" width="6" height="8" fill="#563A2B" />
                <rect x="34" y="13" width="16" height="10" rx="1" fill="#A34C36" />
                <rect x="37" y="15" width="8" height="5" fill="#F1E7D4" opacity="0.85" />
                {/* Coupling */}
                <line x1="52" y1="28" x2="58" y2="28" stroke="#563A2B" strokeWidth="2" />
                {/* Carriage 1 */}
                <rect x="58" y="16" width="44" height="17" rx="2" fill="#563A2B" />
                <rect x="63" y="19" width="7" height="6" fill="#F1E7D4" opacity="0.85" />
                <rect x="74" y="19" width="7" height="6" fill="#F1E7D4" opacity="0.85" />
                <rect x="85" y="19" width="7" height="6" fill="#F1E7D4" opacity="0.85" />
                {/* Coupling */}
                <line x1="102" y1="28" x2="108" y2="28" stroke="#563A2B" strokeWidth="2" />
                {/* Carriage 2 */}
                <rect x="108" y="16" width="44" height="17" rx="2" fill="#192C24" />
                <rect x="113" y="19" width="7" height="6" fill="#F1E7D4" opacity="0.85" />
                <rect x="124" y="19" width="7" height="6" fill="#F1E7D4" opacity="0.85" />
                <rect x="135" y="19" width="7" height="6" fill="#F1E7D4" opacity="0.85" />
                {/* Wheels */}
                {[22, 34, 46, 66, 92, 116, 142].map((cx) => (
                  <circle key={cx} cx={cx} cy="35" r="4" fill="#C5A36B" stroke="#101D18" strokeWidth="1.2" />
                ))}
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
