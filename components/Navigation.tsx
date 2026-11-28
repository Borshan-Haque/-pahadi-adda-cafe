"use client";

import React, { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { BRAND_INFO } from "@/data/cafeData";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Our Story", href: "#story" },
  { label: "Menu", href: "#menu" },
  { label: "Tea Ritual", href: "#tea-ritual" },
  { label: "Gallery", href: "#gallery" },
  { label: "Visit Us", href: "#visit-us" },
];

export function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 48);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) {
      document.body.style.overflow = "";
      return;
    }
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? "border-b border-parchment/10 bg-forest/95 py-3.5 shadow-lg shadow-black/20 backdrop-blur-md"
            : "bg-gradient-to-b from-forest/80 via-forest/35 to-transparent py-5"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8">
          {/* Custom Mountain Brand Mark */}
          <a
            href="#home"
            className="group flex items-center gap-3 focus-visible:outline-none"
            aria-label="Pahadi Adda Kolkata Home"
          >
            <svg
              viewBox="0 0 44 32"
              fill="none"
              className="h-7 w-9 shrink-0 transition-transform duration-300 group-hover:scale-105"
              aria-hidden="true"
            >
              <path
                d="M3 27 L14 11 L21 19 L29 6 L41 27 Z"
                stroke="#C5A36B"
                strokeWidth="1.8"
                strokeLinejoin="round"
              />
              <path
                d="M11 27 L18 18 L24 24 L31 15 L37 27"
                stroke="#F1E7D4"
                strokeWidth="1.1"
                strokeOpacity="0.65"
                strokeLinejoin="round"
              />
            </svg>
            <div className="leading-none">
              <span className="block font-serif text-lg font-semibold tracking-[0.18em] text-parchment sm:text-xl">
                {BRAND_INFO.name}
              </span>
              <span className="mt-0.5 block text-[10px] font-medium tracking-[0.34em] text-gold">
                {BRAND_INFO.secondary}
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="group relative py-1 text-xs font-medium uppercase tracking-[0.18em] text-parchment/85 transition-colors hover:text-parchment"
              >
                {item.label}
                <span className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-gold transition-transform duration-300 group-hover:scale-x-100" />
              </a>
            ))}
          </nav>

          {/* Right-side CTA & Mobile Toggle */}
          <div className="flex items-center gap-3">
            <a
              href="#reserve"
              className="hidden rounded-sm border border-gold/60 bg-pine/70 px-4 py-2 text-xs font-medium uppercase tracking-[0.16em] text-parchment transition-all duration-300 hover:border-gold hover:bg-gold hover:text-forest sm:inline-flex"
            >
              Reserve a Table
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-parchment/20 bg-forest/70 text-parchment transition hover:border-gold lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Accessible Full-Screen Mobile Menu */}
      {mobileOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          className="fixed inset-0 z-[60] flex flex-col justify-between bg-forest px-6 py-6 text-parchment lg:hidden"
        >
          <div className="flex items-center justify-between">
            <div>
              <span className="block font-serif text-xl tracking-[0.18em]">
                {BRAND_INFO.name}
              </span>
              <span className="block text-[10px] tracking-[0.34em] text-gold">
                {BRAND_INFO.secondary}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Close navigation menu"
              className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-parchment/25 text-parchment transition hover:border-gold"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <nav className="flex flex-col gap-5 py-8" aria-label="Mobile Primary">
            {NAV_LINKS.map((item, index) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="group flex items-baseline gap-4 border-b border-parchment/10 pb-3 font-serif text-3xl text-parchment transition hover:text-gold"
              >
                <span className="font-sans text-xs tracking-widest text-gold/70">
                  0{index + 1}
                </span>
                <span>{item.label}</span>
              </a>
            ))}
          </nav>

          <div className="space-y-4 border-t border-parchment/15 pt-5">
            <a
              href="#reserve"
              onClick={() => setMobileOpen(false)}
              className="flex w-full items-center justify-center rounded-sm bg-gold px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-forest transition hover:bg-parchment"
            >
              Reserve a Table
            </a>
            <p className="text-center font-serif text-sm italic text-mist">
              {BRAND_INFO.tagline}
            </p>
          </div>
        </div>
      )}
    </>
  );
}
