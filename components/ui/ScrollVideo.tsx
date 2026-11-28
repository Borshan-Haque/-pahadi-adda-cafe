"use client";

import React, { useEffect, useRef, useState } from "react";
import { Play } from "lucide-react";
import { useMediaPreferences } from "@/hooks/useMediaPreferences";

interface ScrollVideoProps {
  src: string;
  mobileSrc?: string;
  poster: string;
  alt: string;
  className?: string;
  videoClassName?: string;
  threshold?: number;
  aspectRatioClass?: string;
  children?: React.ReactNode;
}

/**
 * ScrollVideo: Plays automatically when entering the viewport via IntersectionObserver,
 * pauses when offscreen or when the browser tab is hidden, never scrubs currentTime,
 * and falls back gracefully if autoplay is blocked or reduced-motion/save-data is active.
 */
export function ScrollVideo({
  src,
  mobileSrc,
  poster,
  alt,
  className = "",
  videoClassName = "",
  threshold = 0.25,
  aspectRatioClass = "",
  children,
}: ScrollVideoProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const { prefersReducedMotion, saveData, isMobile } = useMediaPreferences();

  const [isInView, setIsInView] = useState(false);
  const [shouldLoad, setShouldLoad] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [autoplayBlocked, setAutoplayBlocked] = useState(false);

  const activeSrc = isMobile && mobileSrc ? mobileSrc : src;

  // Observe near-viewport first so we only load the video when needed
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const preloadObserver = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setShouldLoad(true);
          preloadObserver.disconnect();
        }
      },
      { rootMargin: "320px 0px" }
    );

    preloadObserver.observe(el);
    return () => preloadObserver.disconnect();
  }, []);

  // Observe active visibility for play/pause
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const playObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        setIsInView(entry.isIntersecting);
      },
      { threshold }
    );

    playObserver.observe(el);
    return () => playObserver.disconnect();
  }, [threshold]);

  // Manage playback based on viewport visibility, tab visibility, and user preferences
  useEffect(() => {
    const video = videoRef.current;
    if (!video || !shouldLoad) return;

    const tryPlay = async () => {
      if (prefersReducedMotion || saveData) {
        video.pause();
        setIsPlaying(false);
        return;
      }

      if (document.hidden || !isInView) {
        video.pause();
        setIsPlaying(false);
        return;
      }

      try {
        await video.play();
        setIsPlaying(true);
        setAutoplayBlocked(false);
      } catch {
        setIsPlaying(false);
        setAutoplayBlocked(true);
      }
    };

    tryPlay();

    const handleVisibility = () => {
      if (document.hidden) {
        video.pause();
        setIsPlaying(false);
      } else if (isInView && !prefersReducedMotion && !saveData) {
        tryPlay();
      }
    };

    document.addEventListener("visibilitychange", handleVisibility);
    return () => {
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, [isInView, shouldLoad, prefersReducedMotion, saveData, activeSrc]);

  const handleManualPlay = async () => {
    const video = videoRef.current;
    if (!video) return;
    try {
      await video.play();
      setIsPlaying(true);
      setAutoplayBlocked(false);
    } catch {
      setAutoplayBlocked(true);
    }
  };

  return (
    <div
      ref={containerRef}
      className={`relative overflow-hidden bg-forest ${aspectRatioClass} ${className}`}
      aria-label={alt}
    >
      {/* Poster image stays underneath to prevent blank frames before decode */}
      <img
        src={poster}
        alt={alt}
        className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
          isPlaying ? "opacity-0" : "opacity-100"
        }`}
        loading="lazy"
      />

      <video
        ref={videoRef}
        src={shouldLoad ? activeSrc : undefined}
        poster={poster}
        muted
        loop
        playsInline
        preload={shouldLoad ? "metadata" : "none"}
        disablePictureInPicture
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        className={`relative z-[1] h-full w-full object-cover ${videoClassName}`}
      />

      {/* Subtle manual play fallback when autoplay is blocked or reduced-motion/saveData is on */}
      {(autoplayBlocked || ((prefersReducedMotion || saveData) && !isPlaying)) && (
        <button
          type="button"
          onClick={handleManualPlay}
          aria-label={`Play video: ${alt}`}
          className="absolute bottom-4 right-4 z-[4] inline-flex items-center gap-2 rounded-full border border-parchment/30 bg-forest/80 px-3.5 py-2 text-xs font-medium tracking-wide text-parchment backdrop-blur-sm transition hover:border-gold hover:bg-pine"
        >
          <Play className="h-3.5 w-3.5 fill-current text-gold" />
          <span>Play</span>
        </button>
      )}

      {children}
    </div>
  );
}
