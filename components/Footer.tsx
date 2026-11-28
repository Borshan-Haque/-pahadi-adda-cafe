"use client";

import React from "react";
import { BRAND_INFO } from "@/data/cafeData";

export function Footer() {
  return (
    <footer
      id="visit-us"
      className="relative isolate overflow-hidden bg-forest pt-16 pb-10 text-parchment sm:pt-20"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-10 border-b border-parchment/15 pb-12 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <span className="font-devanagari text-sm text-gold">
              {BRAND_INFO.greeting}
            </span>
            <h2 className="mt-1 font-serif text-3xl tracking-[0.18em] text-parchment">
              {BRAND_INFO.name}
            </h2>
            <p className="text-[11px] font-medium uppercase tracking-[0.34em] text-gold">
              {BRAND_INFO.secondary}
            </p>
            <p className="mt-4 max-w-sm font-serif text-lg italic text-mist">
              {BRAND_INFO.tagline}
            </p>
            <p className="mt-4 max-w-sm text-xs leading-relaxed text-parchment/65">
              {BRAND_INFO.demoDisclaimer}
            </p>
          </div>

          {/* Quick Navigation */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-parchment/80">
              <li>
                <a href="#home" className="transition hover:text-gold">
                  Home
                </a>
              </li>
              <li>
                <a href="#story" className="transition hover:text-gold">
                  Our Story
                </a>
              </li>
              <li>
                <a href="#menu" className="transition hover:text-gold">
                  Signature Menu
                </a>
              </li>
              <li>
                <a href="#tea-ritual" className="transition hover:text-gold">
                  Tea Ritual
                </a>
              </li>
              <li>
                <a href="#gallery" className="transition hover:text-gold">
                  Gallery
                </a>
              </li>
              <li>
                <a href="#reserve" className="transition hover:text-gold">
                  Reserve a Table
                </a>
              </li>
            </ul>
          </div>

          {/* Sample Business Placeholders */}
          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
              Sample Location (Placeholder)
            </h3>
            <div className="mt-4 space-y-2 text-sm text-parchment/80">
              <p>{BRAND_INFO.placeholderLocation.neighbourhood}</p>
              <p>{BRAND_INFO.placeholderLocation.city}</p>
              <p className="text-xs text-mist">
                {BRAND_INFO.placeholderLocation.hours}
              </p>
              <p className="pt-2 text-xs text-parchment/65">
                {BRAND_INFO.placeholderLocation.email} ·{" "}
                {BRAND_INFO.placeholderLocation.phone}
              </p>
            </div>

            <div className="mt-5 flex items-center gap-4 text-xs uppercase tracking-[0.18em] text-mist">
              <a href="#visit-us" className="transition hover:text-gold">
                Instagram (Demo)
              </a>
              <span aria-hidden="true">·</span>
              <a href="#visit-us" className="transition hover:text-gold">
                Journal (Demo)
              </a>
            </div>
          </div>
        </div>

        {/* Original Decorative Skyline Illustration: Himalayas & Pine -> Kolkata Silhouette */}
        <div className="mt-10 overflow-hidden" aria-hidden="true">
          <svg
            viewBox="0 0 1200 120"
            fill="none"
            className="h-20 w-full sm:h-28"
            preserveAspectRatio="none"
          >
            {/* Himalayan Mountain Ridges & Pines on the Left */}
            <path
              d="M0 108 L65 54 L120 82 L195 28 L275 84 L340 46 L420 96 L485 78 L545 104"
              stroke="#C5A36B"
              strokeOpacity="0.45"
              strokeWidth="1.4"
            />
            {/* Pine silhouettes */}
            <path
              d="M90 108 L98 84 L106 108 M145 108 L154 76 L163 108 M305 108 L314 78 L323 108"
              stroke="#A9B6AF"
              strokeOpacity="0.45"
              strokeWidth="1.2"
            />
            {/* Transition Bridge into Kolkata Silhouettes (Howrah Bridge truss & Victoria dome) */}
            <path
              d="M545 104 L620 104 L665 62 L735 62 L780 104 L855 104"
              stroke="#C5A36B"
              strokeOpacity="0.5"
              strokeWidth="1.4"
            />
            <line x1="665" y1="62" x2="665" y2="104" stroke="#C5A36B" strokeOpacity="0.4" strokeWidth="1.2" />
            <line x1="735" y1="62" x2="735" y2="104" stroke="#C5A36B" strokeOpacity="0.4" strokeWidth="1.2" />
            <path
              d="M665 84 L700 62 L735 84"
              stroke="#A9B6AF"
              strokeOpacity="0.35"
              strokeWidth="1"
            />
            {/* Victoria Memorial & Old Calcutta Cornices */}
            <path
              d="M855 104 L910 104 L910 82 L945 82 C952 64 978 64 985 82 L1020 82 L1020 104 L1075 104 L1075 76 L1125 76 L1125 104 L1200 104"
              stroke="#F1E7D4"
              strokeOpacity="0.4"
              strokeWidth="1.3"
            />
            <line
              x1="0"
              y1="108"
              x2="1200"
              y2="108"
              stroke="#A9B6AF"
              strokeOpacity="0.25"
              strokeWidth="1"
            />
          </svg>
        </div>

        <div className="mt-4 flex flex-col items-center justify-between gap-2 text-[11px] text-mist/75 sm:flex-row">
          <span>
            © {new Date().getFullYear()} Pahadi Adda Kolkata · Portfolio Concept
            Showcase
          </span>
          <span>Darjeeling · Sikkim · Nepal → Kolkata</span>
        </div>
      </div>
    </footer>
  );
}
