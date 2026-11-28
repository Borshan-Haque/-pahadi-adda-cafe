"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { ArrowDown, Compass } from "lucide-react";
import gsap from "gsap";
import { BRAND_INFO } from "@/data/cafeData";
import { useMediaPreferences } from "@/hooks/useMediaPreferences";
import { LazyMountainScene, LazyPrayerFlags3D } from "@/components/three/LazyThreeScenes";

export function Hero() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const bgParallaxRef = useRef<HTMLDivElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const { prefersReducedMotion, isMobile } = useMediaPreferences();

  // Subtle mouse-responsive parallax on background layer (desktop only)
  useEffect(() => {
    if (prefersReducedMotion || isMobile) return;
    const section = sectionRef.current;
    const bg = bgParallaxRef.current;
    if (!section || !bg) return;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = section.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      gsap.to(bg, {
        x: nx * -18,
        y: ny * -12,
        duration: 1.1,
        ease: "power2.out",
      });
    };

    section.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => section.removeEventListener("mousemove", handleMouseMove);
  }, [prefersReducedMotion, isMobile]);

  // Entrance stagger for hero typography
  useEffect(() => {
    if (prefersReducedMotion || !contentRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from(".hero-reveal", {
        y: 26,
        opacity: 0,
        duration: 0.95,
        stagger: 0.12,
        ease: "power3.out",
        delay: 0.15,
      });
    }, contentRef);
    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative isolate flex min-h-[100svh] w-full flex-col justify-end overflow-hidden bg-forest pt-24 pb-12 sm:pb-16"
    >
      {/* Layer 0: Parallax Himalayan Wooden Café Background */}
      <div
        ref={bgParallaxRef}
        className="pointer-events-none absolute -inset-4 z-0"
        aria-hidden="true"
      >
        <Image
          src="/images/hero-cafe-hills.jpg"
          alt="Cozy wooden Himalayan-inspired café interior looking out onto misty Darjeeling mountain ridges"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center brightness-[0.68] contrast-[1.04]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-forest via-forest/55 to-forest/35" />
        <div className="absolute inset-0 bg-gradient-to-r from-forest/85 via-forest/45 to-transparent" />
      </div>

      {/* Layer 1: Subtle 3D Himalayan Mountain Diorama along lower horizon */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-56 opacity-70 sm:h-72"
        aria-hidden="true"
      >
        <LazyMountainScene className="h-full w-full" />
      </div>

      {/* Layer 2: Film grain & subtle wooden window framing */}
      <div
        className="bg-film-grain pointer-events-none absolute inset-0 z-[2] opacity-70"
        aria-hidden="true"
      />

      {/* Layer 3: Hanging Prayer Flags 3D in upper-right decorative zone (away from text & CTAs) */}
      <div
        className="pointer-events-none absolute right-0 top-14 z-[3] hidden h-36 w-[360px] opacity-90 md:block lg:w-[440px]"
        aria-hidden="true"
      >
        <LazyPrayerFlags3D className="h-full w-full" />
      </div>

      {/* Layer 4: Foreground Editorial Typography & CTAs */}
      <div
        ref={contentRef}
        className="relative z-[4] mx-auto w-full max-w-7xl px-5 sm:px-8"
      >
        <div className="max-w-3xl">
          <div className="hero-reveal mb-5 inline-flex items-center gap-3 rounded-sm border border-gold/30 bg-forest/70 px-3.5 py-1.5 backdrop-blur-sm">
            <span className="font-devanagari text-sm text-gold">
              {BRAND_INFO.greeting}
            </span>
            <span className="h-3 w-px bg-parchment/25" aria-hidden="true" />
            <span className="text-[11px] font-medium uppercase tracking-[0.26em] text-parchment/90">
              Mountain Soul · Kolkata Heart
            </span>
          </div>

          <h1 className="hero-reveal text-fluid-hero font-serif font-medium uppercase tracking-tight text-parchment">
            The Hills Are
            <br />
            <span className="italic text-gold">Closer Than</span>
            <br />
            You Think.
          </h1>

          <p className="hero-reveal mt-6 max-w-xl text-base leading-relaxed text-parchment/85 sm:text-lg">
            A little piece of Darjeeling, a taste of Nepal, and the warmth of
            Kolkata — all under one roof.
          </p>

          <div className="hero-reveal mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#menu"
              className="inline-flex items-center gap-2.5 rounded-sm bg-gold px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-forest transition-all duration-300 hover:bg-parchment"
            >
              <span>Explore Our Menu</span>
            </a>
            <a
              href="#story"
              className="inline-flex items-center gap-2.5 rounded-sm border border-parchment/35 bg-forest/55 px-6 py-3.5 text-xs font-medium uppercase tracking-[0.18em] text-parchment backdrop-blur-sm transition-all duration-300 hover:border-gold hover:text-gold"
            >
              <Compass className="h-3.5 w-3.5 text-gold" />
              <span>Discover Our Story</span>
            </a>
          </div>
        </div>

        {/* Bottom Scroll Indicator */}
        <div className="hero-reveal mt-12 flex items-center justify-between border-t border-parchment/15 pt-5 text-xs text-mist sm:mt-16">
          <a
            href="#story"
            className="inline-flex items-center gap-2.5 tracking-[0.16em] uppercase transition hover:text-parchment"
          >
            <ArrowDown className="h-3.5 w-3.5 animate-bounce text-gold" />
            <span>Your escape begins here.</span>
          </a>
          <span className="hidden font-serif text-sm italic text-parchment/75 sm:inline">
            {BRAND_INFO.tagline}
          </span>
        </div>
      </div>
    </section>
  );
}
