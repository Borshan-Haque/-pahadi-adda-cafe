"use client";

import React, { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { ThreeCanvasWrapper } from "./ThreeCanvasWrapper";

const FLAG_COLORS = ["#244B3C", "#F1E7D4", "#A34C36", "#C5A36B", "#526B62"];

function SingleFlag({
  x,
  y,
  color,
  index,
}: {
  x: number;
  y: number;
  color: string;
  index: number;
}) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!meshRef.current) return;
    const t = state.clock.elapsedTime;
    meshRef.current.rotation.x = Math.sin(t * 1.4 + index * 0.55) * 0.14 + 0.08;
    meshRef.current.rotation.z = Math.cos(t * 0.9 + index * 0.4) * 0.03;
  });

  return (
    <mesh ref={meshRef} position={[x, y - 0.18, 0]}>
      <planeGeometry args={[0.34, 0.26, 2, 2]} />
      <meshStandardMaterial
        color={color}
        roughness={0.9}
        side={THREE.DoubleSide}
        transparent
        opacity={0.92}
      />
    </mesh>
  );
}

function PrayerFlagsContent() {
  const flags = useMemo(() => {
    const count = 13;
    const span = 6.6;
    return Array.from({ length: count }, (_, i) => {
      const t = i / (count - 1);
      const x = -span / 2 + t * span;
      // Gentle catenary sag
      const sag = Math.sin(t * Math.PI) * -0.42;
      return {
        x,
        y: 0.72 + sag,
        color: FLAG_COLORS[i % FLAG_COLORS.length],
      };
    });
  }, []);

  const cordGeometry = useMemo(() => {
    const pts: THREE.Vector3[] = [];
    for (let i = 0; i <= 24; i++) {
      const t = i / 24;
      const x = -3.4 + t * 6.8;
      const y = 0.74 + Math.sin(t * Math.PI) * -0.42;
      pts.push(new THREE.Vector3(x, y, 0));
    }
    return new THREE.BufferGeometry().setFromPoints(pts);
  }, []);

  return (
    <>
      <ambientLight intensity={0.95} color="#F1E7D4" />
      <directionalLight position={[2, 3, 4]} intensity={0.7} color="#C5A36B" />
      <lineSegments geometry={cordGeometry}>
        <lineBasicMaterial color="#C5A36B" opacity={0.55} transparent />
      </lineSegments>
      {flags.map((flag, i) => (
        <SingleFlag key={i} x={flag.x} y={flag.y} color={flag.color} index={i} />
      ))}
    </>
  );
}

export function PrayerFlags3D({ className = "" }: { className?: string }) {
  return (
    <ThreeCanvasWrapper
      className={className}
      cameraPosition={[0, 0.2, 4.2]}
      fov={40}
      interactive={false}
      fallback={<div className="h-full w-full" aria-hidden="true" />}
    >
      <PrayerFlagsContent />
    </ThreeCanvasWrapper>
  );
}
