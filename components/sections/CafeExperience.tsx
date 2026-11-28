"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useMediaPreferences } from "@/hooks/useMediaPreferences";

gsap.registerPlugin(ScrollTrigger);

const EXPERIENCE_PILLARS = [
  {
    number: "01",
    title: "Cozy Wooden Corners",
    description:
      "Hand-rubbed timber booths, warm brass lamps, and window ledges designed for lingering over rain-washed afternoons.",
    image: "/images/hero-cafe-hills.jpg",
    alt: "Warm wooden interior corners at Pahadi Adda",
  },
  {
    number: "02",
    title: "Books, Conversations & Acoustic Evenings",
    description:
      "An unhurried adda space imagined for quiet reading, unscripted conversations, and gentle acoustic guitar sessions.",
    image: "/images/story-darjeeling-mist.jpg",
    alt: "Misty hill-town inspiration for slow café evenings",
  },
  {
    number: "03",
    title: "Comfort Food & Mountain Hospitality",
    description:
      "From steaming bamboo baskets of momos to slow-steeped Darjeeling tea — every table is welcomed with unhurried warmth.",
    image: "/images/menu-sel-roti.jpg",
    alt: "Traditional Himalayan comfort food served on rustic wood",
  },
];

export function CafeExperience() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { prefersReducedMotion } = useMediaPreferences();

  useEffect(() => {
    if (prefersReducedMotion || !sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from(".exp-row", {
        y: 30,
        opacity: 0,
        duration: 0.85,
        stagger: 0.15,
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
      ref={sectionRef}
      aria-label="The Pahadi Experience"
      className="relative isolate overflow-hidden bg-pine py-20 text-parchment sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-3xl">
          <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-gold">
            The Pahadi Experience
          </p>
          <h2 className="text-fluid-display mt-2 font-serif font-medium text-parchment">
            Leave the City Behind,
            <br />
            <span className="italic text-gold">Without Leaving Kolkata.</span>
          </h2>
          <p className="mt-4 text-xs uppercase tracking-[0.18em] text-mist">
            Concept Atmosphere Showcase · Imagined Café Ambience
          </p>
        </div>

        <div className="mt-14 space-y-12 sm:space-y-16">
          {EXPERIENCE_PILLARS.map((pillar, idx) => {
            const isReversed = idx % 2 === 1;
            return (
              <div
                key={pillar.number}
                className="exp-row grid items-center gap-8 border-t border-parchment/15 pt-10 lg:grid-cols-12 lg:gap-12"
              >
                <div
                  className={`lg:col-span-6 ${
                    isReversed ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-sm border border-parchment/15">
                    <Image
                      src={pillar.image}
                      alt={pillar.alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 48vw"
                      className="object-cover transition-transform duration-700 hover:scale-105"
                    />
                  </div>
                </div>

                <div
                  className={`lg:col-span-6 ${
                    isReversed ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <span className="font-serif text-3xl italic text-gold/75">
                    {pillar.number}
                  </span>
                  <h3 className="mt-2 font-serif text-3xl font-medium text-parchment sm:text-4xl">
                    {pillar.title}
                  </h3>
                  <p className="mt-4 max-w-lg text-sm leading-relaxed text-parchment/80 sm:text-base">
                    {pillar.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
