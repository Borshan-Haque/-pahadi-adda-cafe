"use client";

import React, { useEffect, useState } from "react";
import { BRAND_INFO } from "@/data/cafeData";
import { useMediaPreferences } from "@/hooks/useMediaPreferences";

export function Preloader() {
  const { prefersReducedMotion } = useMediaPreferences();
  const [visible, setVisible] = useState(true);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    try {
      if (sessionStorage.getItem("pahadi_adda_seen")) {
        setVisible(false);
        return;
      }
      sessionStorage.setItem("pahadi_adda_seen", "1");
    } catch {
      // Ignore storage errors in restricted environments
    }

    const exitDelay = prefersReducedMotion ? 250 : 1250;
    const hideDelay = prefersReducedMotion ? 450 : 1900;

    const t1 = window.setTimeout(() => setExiting(true), exitDelay);
    const t2 = window.setTimeout(() => setVisible(false), hideDelay);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [prefersReducedMotion]);

  if (!visible) return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-forest px-6 transition-opacity duration-700 ${
        exiting ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      {/* Subtle mist layer */}
      <div
        className="pointer-events-none absolute inset-x-0 top-1/2 h-40 -translate-y-1/2 bg-gradient-to-r from-transparent via-mist/10 to-transparent blur-2xl"
      />

      {/* Fine-line Himalayan mountain illustration */}
      <div className="relative mb-6 w-56 sm:w-64">
        <svg
          viewBox="0 0 260 110"
          fill="none"
          className="h-auto w-full overflow-visible"
        >
          <path
            d="M12 94 L66 36 L98 66 L142 18 L188 64 L214 44 L248 94"
            stroke="#C5A36B"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={prefersReducedMotion ? "" : "animate-[dash_1.1s_ease-out_forwards]"}
            style={{
              strokeDasharray: 420,
              strokeDashoffset: prefersReducedMotion ? 0 : undefined,
            }}
          />
          <path
            d="M36 94 L82 54 L116 80 L158 40 L204 82 L236 94"
            stroke="#F1E7D4"
            strokeOpacity="0.45"
            strokeWidth="1.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <line
            x1="8"
            y1="94"
            x2="252"
            y2="94"
            stroke="#A9B6AF"
            strokeOpacity="0.35"
            strokeWidth="1"
          />
        </svg>
      </div>

      <p className="font-devanagari text-sm tracking-[0.25em] text-gold/85">
        {BRAND_INFO.greeting}
      </p>
      <h2 className="mt-2 font-serif text-3xl tracking-[0.24em] text-parchment sm:text-4xl">
        {BRAND_INFO.name}
      </h2>
      <p className="mt-2 font-serif text-base italic tracking-wide text-mist">
        {BRAND_INFO.tagline}
      </p>

      <style jsx>{`
        @keyframes dash {
          from {
            stroke-dashoffset: 420;
          }
          to {
            stroke-dashoffset: 0;
          }
        }
      `}</style>
    </div>
  );
}
