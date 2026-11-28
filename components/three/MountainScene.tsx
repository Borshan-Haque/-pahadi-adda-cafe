"use client";

import React, { useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { ThreeCanvasWrapper } from "./ThreeCanvasWrapper";

function RidgeLayer({
  z,
  yOffset,
  color,
  amplitude,
  seed,
  width = 24,
}: {
  z: number;
  yOffset: number;
  color: string;
  amplitude: number;
  seed: number;
  width?: number;
}) {
  const geometry = useMemo(() => {
    const shape = new THREE.Shape();
    const segments = 48;
    shape.moveTo(-width / 2, -4);
    for (let i = 0; i <= segments; i++) {
      const t = i / segments;
      const x = -width / 2 + t * width;
      const h =
        Math.sin(t * Math.PI * 2.2 + seed) * amplitude * 0.55 +
        Math.cos(t * Math.PI * 4.7 + seed * 1.7) * amplitude * 0.3 +
        Math.sin(t * Math.PI * 9.1 + seed * 2.3) * amplitude * 0.15;
      shape.lineTo(x, yOffset + Math.abs(h));
    }
    shape.lineTo(width / 2, -4);
    shape.closePath();

    return new THREE.ShapeGeometry(shape);
  }, [amplitude, seed, width, yOffset]);

  return (
    <mesh geometry={geometry} position={[0, 0, z]}>
      <meshStandardMaterial color={color} roughness={0.95} metalness={0.02} />
    </mesh>
  );
}

function PineCluster({ position, scale = 1 }: { position: [number, number, number]; scale?: number }) {
  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 0.35, 0]}>
        <coneGeometry args={[0.24, 0.7, 6]} />
        <meshStandardMaterial color="#101D18" roughness={0.95} />
      </mesh>
      <mesh position={[0, 0.65, 0]}>
        <coneGeometry args={[0.18, 0.55, 6]} />
        <meshStandardMaterial color="#15261F" roughness={0.95} />
      </mesh>
      <mesh position={[0, 0.9, 0]}>
        <coneGeometry args={[0.11, 0.4, 6]} />
        <meshStandardMaterial color="#192C24" roughness={0.95} />
      </mesh>
    </group>
  );
}

function MountainDioramaContent() {
  const groupRef = useRef<THREE.Group>(null);
  const { pointer } = useThree();

  const pines = useMemo(
    () => [
      { pos: [-4.8, -1.1, -1.5] as [number, number, number], s: 1.1 },
      { pos: [-4.1, -1.2, -1.2] as [number, number, number], s: 0.85 },
      { pos: [-3.4, -1.25, -1.6] as [number, number, number], s: 1.25 },
      { pos: [-2.2, -1.35, -1.4] as [number, number, number], s: 0.9 },
      { pos: [2.4, -1.3, -1.5] as [number, number, number], s: 1.0 },
      { pos: [3.3, -1.15, -1.3] as [number, number, number], s: 1.2 },
      { pos: [4.2, -1.2, -1.6] as [number, number, number], s: 0.9 },
      { pos: [5.0, -1.1, -1.4] as [number, number, number], s: 1.15 },
    ],
    []
  );

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    const targetRotY = pointer.x * 0.06;
    const targetRotX = -pointer.y * 0.03;
    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      targetRotY,
      Math.min(1, delta * 2.5)
    );
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      targetRotX,
      Math.min(1, delta * 2.5)
    );
    groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.4) * 0.03;
  });

  return (
    <>
      <fog attach="fog" args={["#101D18", 4.5, 16]} />
      <ambientLight intensity={0.65} color="#F1E7D4" />
      <directionalLight position={[4, 6, 3]} intensity={1.15} color="#C5A36B" />
      <directionalLight position={[-4, 2, 2]} intensity={0.45} color="#A9B6AF" />

      <group ref={groupRef}>
        <RidgeLayer z={-8.5} yOffset={0.6} color="#344B42" amplitude={2.4} seed={1.1} width={28} />
        <RidgeLayer z={-6.0} yOffset={0.0} color="#243B31" amplitude={2.0} seed={2.4} width={26} />
        <RidgeLayer z={-3.8} yOffset={-0.6} color="#192C24" amplitude={1.5} seed={4.2} width={24} />
        <RidgeLayer z={-1.8} yOffset={-1.25} color="#101D18" amplitude={0.85} seed={5.6} width={22} />

        {pines.map((p, idx) => (
          <PineCluster key={idx} position={p.pos} scale={p.s} />
        ))}
      </group>
    </>
  );
}

export function MountainScene({ className = "" }: { className?: string }) {
  return (
    <ThreeCanvasWrapper
      className={className}
      cameraPosition={[0, 0.4, 5.2]}
      fov={45}
      interactive={false}
      fallback={
        <div className="h-full w-full bg-gradient-to-t from-forest via-pine/70 to-transparent opacity-80" />
      }
    >
      <MountainDioramaContent />
    </ThreeCanvasWrapper>
  );
}
