"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import { Flame, Leaf } from "lucide-react";
import { MENU_CATEGORIES, MENU_ITEMS, MenuCategory } from "@/data/cafeData";
import { ScrollVideo } from "@/components/ui/ScrollVideo";

export function SignatureMenu() {
  const [activeCategory, setActiveCategory] = useState<MenuCategory>("All");

  const filteredItems = useMemo(() => {
    if (activeCategory === "All") return MENU_ITEMS;
    return MENU_ITEMS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  return (
    <section
      id="menu"
      className="relative isolate overflow-hidden bg-forest py-20 text-parchment sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-parchment/15 pb-8 md:flex-row md:items-end">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-gold">
              Curated Mountain Kitchen
            </p>
            <h2 className="text-fluid-display mt-2 font-serif font-medium text-parchment">
              Flavours from the Hills.
            </h2>
          </div>
          <p className="max-w-md text-xs leading-relaxed text-mist sm:text-sm">
            Illustrative sample menu crafted around Darjeeling tea-house
            classics and Nepali comfort bowls. Prices shown are sample demo
            figures.
          </p>
        </div>

        {/* Editorial Split-Layout: Signature Noodle Bowls (Video 02) */}
        <div className="mt-14 grid items-center gap-10 rounded-sm border border-parchment/10 bg-pine/45 p-6 sm:p-10 lg:grid-cols-12 lg:gap-14">
          {/* Portrait Video Frame */}
          <div className="mx-auto w-full max-w-[340px] lg:col-span-5 lg:max-w-none">
            <div className="relative overflow-hidden rounded-sm border border-gold/25 shadow-2xl shadow-black/40">
              <ScrollVideo
                src="/videos/noodle-bowls.mp4"
                mobileSrc="/videos/noodle-bowls-mobile.mp4"
                poster="/images/posters/noodle-bowls.jpg"
                alt="Steaming Himalayan noodle bowls and thukpa preparation"
                aspectRatioClass="aspect-[9/16]"
                threshold={0.25}
              />
            </div>
          </div>

          {/* Editorial Noodle & Thukpa Copy */}
          <div className="lg:col-span-7">
            <span className="inline-block border border-terracotta/50 bg-terracotta/15 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.24em] text-gold">
              Signature Bowl Series
            </span>
            <h3 className="mt-4 font-serif text-3xl font-medium text-parchment sm:text-4xl">
              Hand-Pulled Noodles &amp; Slow-Simmered Thukpa
            </h3>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-parchment/80 sm:text-base">
              Whether it is a monsoon evening in Kolkata or a quiet Sunday
              afternoon, nothing grounds the spirit like a steaming bowl of
              aromatic broth, charred mountain greens, ginger, and timur spice.
            </p>

            <div className="mt-8 space-y-5 border-t border-parchment/15 pt-6">
              <div className="flex items-baseline justify-between gap-4">
                <div>
                  <h4 className="font-serif text-xl text-parchment">
                    Himalayan Thukpa{" "}
                    <span className="font-devanagari text-sm text-gold/80">
                      थुक्पा
                    </span>
                  </h4>
                  <p className="mt-1 text-xs text-mist">
                    Slow-simmered broth, hand-pulled noodles, mountain greens, ginger
                  </p>
                </div>
                <span className="shrink-0 font-serif text-xl text-gold">
                  ₹249
                </span>
              </div>

              <div className="flex items-baseline justify-between gap-4 border-t border-parchment/10 pt-4">
                <div>
                  <h4 className="font-serif text-xl text-parchment">
                    Nepali Style Noodles
                  </h4>
                  <p className="mt-1 text-xs text-mist">
                    Wok-tossed noodles with charred cabbage, scallions, and house timur
                  </p>
                </div>
                <span className="shrink-0 font-serif text-xl text-gold">
                  ₹229
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Interactive Category Filters */}
        <div
          className="mt-16 flex flex-wrap items-center gap-2.5"
          role="tablist"
          aria-label="Menu Categories"
        >
          {MENU_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={`rounded-sm px-4 py-2 text-xs font-medium uppercase tracking-[0.16em] transition-all duration-300 ${
                  isActive
                    ? "bg-gold text-forest shadow-md"
                    : "border border-parchment/20 bg-pine/40 text-parchment/80 hover:border-gold/50 hover:text-parchment"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Editorial Menu Showcase Grid */}
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {filteredItems.map((item) => (
            <article
              key={item.id}
              className="group flex flex-col gap-5 rounded-sm border border-parchment/12 bg-pine/35 p-4 transition-colors duration-300 hover:border-gold/45 hover:bg-pine/60 sm:flex-row sm:items-center sm:p-5"
            >
              <div className="relative aspect-[4/3] w-full shrink-0 overflow-hidden rounded-sm bg-forest sm:w-40">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  sizes="(max-width: 640px) 100vw, 180px"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between">
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-gold/85">
                        {item.note || item.category}
                      </span>
                      <h3 className="mt-0.5 font-serif text-2xl font-medium text-parchment">
                        {item.name}
                        {item.nepaliName && (
                          <span className="ml-2 font-devanagari text-sm font-normal text-mist">
                            {item.nepaliName}
                          </span>
                        )}
                      </h3>
                    </div>
                    <span className="shrink-0 font-serif text-xl font-semibold text-gold">
                      ₹{item.price}
                    </span>
                  </div>

                  <p className="mt-2 text-xs leading-relaxed text-parchment/75 sm:text-sm">
                    {item.description}
                  </p>
                </div>

                <div className="mt-3 flex items-center gap-2 text-[11px] text-mist">
                  {item.dietary === "Vegan" ? (
                    <Leaf className="h-3.5 w-3.5 text-gold" />
                  ) : (
                    <Flame className="h-3.5 w-3.5 text-terracotta" />
                  )}
                  <span>{item.dietary}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
