import type { Metadata } from "next";
import "./globals.css";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";

export const metadata: Metadata = {
  title: "Pahadi Adda Kolkata — A Little Closer to the Hills",
  description:
    "A Himalayan-inspired café website concept celebrating Darjeeling tea, Nepali flavours, cozy interiors, and the warmth of Kolkata.",
  openGraph: {
    title: "Pahadi Adda Kolkata — A Little Closer to the Hills",
    description:
      "A Himalayan-inspired café website concept celebrating Darjeeling tea, Nepali flavours, cozy interiors, and the warmth of Kolkata.",
    images: [
      {
        url: "/images/hero-cafe-hills.jpg",
        width: 1600,
        height: 900,
        alt: "Pahadi Adda Kolkata — Himalayan-inspired café",
      },
    ],
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,600&family=Manrope:wght@300;400;500;600&family=Noto+Sans+Devanagari:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-forest text-parchment antialiased selection:bg-gold selection:text-forest">
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
