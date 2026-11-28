"use client";

import { useEffect, useState } from "react";

interface MediaPreferences {
  prefersReducedMotion: boolean;
  saveData: boolean;
  isMobile: boolean;
  canUseWebGL: boolean;
}

export function useMediaPreferences(): MediaPreferences {
  const [prefs, setPrefs] = useState<MediaPreferences>({
    prefersReducedMotion: false,
    saveData: false,
    isMobile: false,
    canUseWebGL: true,
  });

  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mobileQuery = window.matchMedia("(max-width: 767px)");

    const nav = navigator as Navigator & {
      connection?: { saveData?: boolean };
      deviceMemory?: number;
    };

    const detectWebGL = () => {
      try {
        const canvas = document.createElement("canvas");
        const gl =
          canvas.getContext("webgl2") ||
          canvas.getContext("webgl") ||
          canvas.getContext("experimental-webgl");
        if (!gl) return false;
        // Respect very low-memory devices
        if (typeof nav.deviceMemory === "number" && nav.deviceMemory <= 2) {
          return false;
        }
        return true;
      } catch {
        return false;
      }
    };

    const update = () => {
      setPrefs({
        prefersReducedMotion: motionQuery.matches,
        saveData: Boolean(nav.connection?.saveData),
        isMobile: mobileQuery.matches,
        canUseWebGL: detectWebGL(),
      });
    };

    update();
    motionQuery.addEventListener("change", update);
    mobileQuery.addEventListener("change", update);

    return () => {
      motionQuery.removeEventListener("change", update);
      mobileQuery.removeEventListener("change", update);
    };
  }, []);

  return prefs;
}
