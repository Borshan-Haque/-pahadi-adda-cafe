"use client";

import React, { Component, useEffect, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { useMediaPreferences } from "@/hooks/useMediaPreferences";

interface ErrorBoundaryState {
  hasError: boolean;
}

class WebGLErrorBoundary extends Component<
  { fallback: React.ReactNode; children: React.ReactNode },
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

interface ThreeCanvasWrapperProps {
  children: React.ReactNode;
  fallback: React.ReactNode;
  className?: string;
  cameraPosition?: [number, number, number];
  fov?: number;
  interactive?: boolean;
}

export function ThreeCanvasWrapper({
  children,
  fallback,
  className = "",
  cameraPosition = [0, 1.5, 5],
  fov = 42,
  interactive = false,
}: ThreeCanvasWrapperProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const { canUseWebGL, prefersReducedMotion } = useMediaPreferences();
  const [isVisible, setIsVisible] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        setIsVisible(Boolean(entries[0]?.isIntersecting));
      },
      { rootMargin: "120px 0px", threshold: 0.05 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  if (!mounted || !canUseWebGL) {
    return <div className={className}>{fallback}</div>;
  }

  return (
    <div
      ref={containerRef}
      className={`relative ${interactive ? "cursor-grab active:cursor-grabbing" : "pointer-events-none"} ${className}`}
    >
      <WebGLErrorBoundary fallback={fallback}>
        <Canvas
          dpr={[1, 1.5]}
          camera={{ position: cameraPosition, fov }}
          frameloop={isVisible && !prefersReducedMotion ? "always" : "demand"}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: "high-performance",
          }}
          style={{ width: "100%", height: "100%" }}
        >
          {children}
        </Canvas>
      </WebGLErrorBoundary>
    </div>
  );
}
