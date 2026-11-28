"use client";

import dynamic from "next/dynamic";

export const LazyMountainScene = dynamic(
  () => import("./MountainScene").then((m) => m.MountainScene),
  { ssr: false }
);

export const LazyPrayerFlags3D = dynamic(
  () => import("./PrayerFlags3D").then((m) => m.PrayerFlags3D),
  { ssr: false }
);

export const LazyCeramicTeaCup3D = dynamic(
  () => import("./CeramicTeaCup3D").then((m) => m.CeramicTeaCup3D),
  { ssr: false }
);

export const LazyMomoSteamer3D = dynamic(
  () => import("./MomoSteamer3D").then((m) => m.MomoSteamer3D),
  { ssr: false }
);
