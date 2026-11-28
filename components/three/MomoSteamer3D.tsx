"use client";

import React, { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import { ThreeCanvasWrapper } from "./ThreeCanvasWrapper";

function MomoDumpling({ position, rotationY }: { position: [number, number, number]; rotationY: number }) {
  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      {/* Main dumpling body */}
      <mesh scale={[1, 0.72, 1]}>
        <sphereGeometry args={[0.24, 18, 14]} />
        <meshStandardMaterial color="#F2E5CA" roughness={0.78} metalness={0.02} />
      </mesh>
      {/* Top pinched pleat crown */}
      <mesh position={[0, 0.16, 0]}>
        <coneGeometry args={[0.09, 0.12, 8]} />
        <meshStandardMaterial color="#EAD9B7" roughness={0.8} />
      </mesh>
    </group>
  );
}

function BambooSteamWisps() {
  const groupRef = useRef<THREE.Group>(null);
  const wisps = useMemo(
    () => [
      { x: -0.22, z: 0.1, speed: 0.38, phase: 0.4 },
      { x: 0.18, z: -0.14, speed: 0.44, phase: 1.9 },
      { x: 0.02, z: 0.08, speed: 0.34, phase: 3.1 },
    ],
    []
  );

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime;
    groupRef.current.children.forEach((child, idx) => {
      const w = wisps[idx];
      if (!w) return;
      const cycle = ((t * w.speed + w.phase) % 2.6) / 2.6;
      child.position.y = 0.48 + cycle * 0.9;
      child.position.x = w.x + Math.sin(t * 1.2 + w.phase) * 0.05;
      child.scale.setScalar(0.5 + cycle * 0.85);
      const mat = (child as THREE.Mesh).material as THREE.MeshStandardMaterial;
      mat.opacity = Math.sin(cycle * Math.PI) * 0.2;
    });
  });

  return (
    <group ref={groupRef}>
      {wisps.map((w, i) => (
        <mesh key={i} position={[w.x, 0.55, w.z]}>
          <sphereGeometry args={[0.15, 10, 10]} />
          <meshStandardMaterial color="#F1E7D4" transparent opacity={0.15} depthWrite={false} />
        </mesh>
      ))}
    </group>
  );
}

function MomoSteamerModel() {
  const groupRef = useRef<THREE.Group>(null);

  const momos = useMemo(
    () => [
      { pos: [0, 0.25, 0] as [number, number, number], rot: 0 },
      { pos: [0.46, 0.25, 0.1] as [number, number, number], rot: 0.9 },
      { pos: [-0.45, 0.25, 0.12] as [number, number, number], rot: 1.8 },
      { pos: [0.22, 0.25, -0.42] as [number, number, number], rot: 2.6 },
      { pos: [-0.24, 0.25, -0.4] as [number, number, number], rot: 3.4 },
      { pos: [0.02, 0.25, 0.46] as [number, number, number], rot: 4.2 },
    ],
    []
  );

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y += delta * 0.18;
  });

  return (
    <>
      <ambientLight intensity={0.85} color="#F1E7D4" />
      <directionalLight position={[3, 5, 3]} intensity={1.3} color="#FFF0D4" />
      <directionalLight position={[-3, 2, -2]} intensity={0.45} color="#A34C36" />

      <group ref={groupRef} position={[0, -0.15, 0]}>
        {/* Lower bamboo tier */}
        <mesh position={[0, -0.18, 0]}>
          <cylinderGeometry args={[1.05, 1.05, 0.34, 36, 1, true]} />
          <meshStandardMaterial color="#9E7447" roughness={0.85} side={THREE.DoubleSide} />
        </mesh>

        {/* Upper bamboo rim */}
        <mesh position={[0, 0.16, 0]}>
          <cylinderGeometry args={[1.08, 1.08, 0.36, 36, 1, true]} />
          <meshStandardMaterial color="#B5895A" roughness={0.82} side={THREE.DoubleSide} />
        </mesh>

        {/* Woven bamboo rim band */}
        <mesh position={[0, 0.33, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.07, 0.045, 12, 42]} />
          <meshStandardMaterial color="#7D5631" roughness={0.85} />
        </mesh>

        {/* Steamer perforated base */}
        <mesh position={[0, 0.05, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[1.04, 32]} />
          <meshStandardMaterial color="#6D4B2B" roughness={0.9} />
        </mesh>

        {/* Parchment liner */}
        <mesh position={[0, 0.07, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[0.96, 32]} />
          <meshStandardMaterial color="#E6D7BC" roughness={0.95} />
        </mesh>

        {momos.map((m, idx) => (
          <MomoDumpling key={idx} position={m.pos} rotationY={m.rot} />
        ))}

        {/* Small dipping bowl of tomato-sesame achar beside steamer */}
        <group position={[1.38, -0.22, 0.4]}>
          <mesh>
            <cylinderGeometry args={[0.3, 0.2, 0.18, 24]} />
            <meshStandardMaterial color="#3B2E26" roughness={0.65} />
          </mesh>
          <mesh position={[0, 0.08, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <circleGeometry args={[0.26, 20]} />
            <meshStandardMaterial color="#A34C36" roughness={0.35} />
          </mesh>
        </group>

        <BambooSteamWisps />
      </group>

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        minPolarAngle={Math.PI / 3.8}
        maxPolarAngle={Math.PI / 2.2}
        rotateSpeed={0.55}
      />
    </>
  );
}

export function MomoSteamer3D({ className = "" }: { className?: string }) {
  return (
    <ThreeCanvasWrapper
      className={className}
      cameraPosition={[0, 1.55, 3.6]}
      fov={38}
      interactive={true}
      fallback={
        <div className="flex h-full w-full items-center justify-center rounded-sm border border-parchment/15 bg-pine/50 p-6 text-center">
          <p className="font-serif text-lg italic text-parchment/80">
            Bamboo-Steamed Himalayan Momos
          </p>
        </div>
      }
    >
      <MomoSteamerModel />
    </ThreeCanvasWrapper>
  );
}
