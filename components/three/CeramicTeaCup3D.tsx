"use client";

import React, { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import { ThreeCanvasWrapper } from "./ThreeCanvasWrapper";

function SteamWisps() {
  const groupRef = useRef<THREE.Group>(null);
  const wisps = useMemo(
    () => [
      { x: -0.14, z: 0.08, speed: 0.42, phase: 0 },
      { x: 0.12, z: -0.06, speed: 0.5, phase: 2.1 },
      { x: 0.0, z: 0.14, speed: 0.36, phase: 4.0 },
    ],
    []
  );

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime;
    groupRef.current.children.forEach((child, idx) => {
      const w = wisps[idx];
      if (!w) return;
      const cycle = ((t * w.speed + w.phase) % 2.4) / 2.4;
      child.position.y = 0.58 + cycle * 0.95;
      child.position.x = w.x + Math.sin(t * 1.4 + w.phase) * 0.06;
      const scale = 0.55 + cycle * 0.9;
      child.scale.setScalar(scale);
      const mat = (child as THREE.Mesh).material as THREE.MeshStandardMaterial;
      mat.opacity = Math.sin(cycle * Math.PI) * 0.22;
    });
  });

  return (
    <group ref={groupRef}>
      {wisps.map((w, i) => (
        <mesh key={i} position={[w.x, 0.65, w.z]}>
          <sphereGeometry args={[0.14, 12, 12]} />
          <meshStandardMaterial
            color="#F1E7D4"
            transparent
            opacity={0.18}
            depthWrite={false}
            roughness={1}
          />
        </mesh>
      ))}
    </group>
  );
}

function CeramicTeaCupModel() {
  const cupGroupRef = useRef<THREE.Group>(null);

  const cupGeometry = useMemo(() => {
    const points = [
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(0.46, 0.0),
      new THREE.Vector2(0.52, 0.08),
      new THREE.Vector2(0.64, 0.42),
      new THREE.Vector2(0.72, 0.78),
      new THREE.Vector2(0.75, 0.92),
      new THREE.Vector2(0.69, 0.93),
      new THREE.Vector2(0.65, 0.76),
      new THREE.Vector2(0.56, 0.36),
      new THREE.Vector2(0.4, 0.08),
      new THREE.Vector2(0.0, 0.08),
    ];
    return new THREE.LatheGeometry(points, 40);
  }, []);

  const saucerGeometry = useMemo(() => {
    const points = [
      new THREE.Vector2(0.0, -0.06),
      new THREE.Vector2(0.55, -0.06),
      new THREE.Vector2(0.96, 0.02),
      new THREE.Vector2(1.06, 0.08),
      new THREE.Vector2(1.02, 0.1),
      new THREE.Vector2(0.52, 0.01),
      new THREE.Vector2(0.0, 0.0),
    ];
    return new THREE.LatheGeometry(points, 40);
  }, []);

  useFrame((_, delta) => {
    if (!cupGroupRef.current) return;
    cupGroupRef.current.rotation.y += delta * 0.22;
  });

  return (
    <>
      <ambientLight intensity={0.85} color="#F1E7D4" />
      <directionalLight position={[3.5, 5, 3]} intensity={1.35} color="#FFF3DC" />
      <directionalLight position={[-3, 2, -2]} intensity={0.45} color="#C5A36B" />

      <group ref={cupGroupRef} position={[0, -0.35, 0]}>
        {/* Saucer */}
        <mesh geometry={saucerGeometry}>
          <meshStandardMaterial color="#C8B498" roughness={0.72} metalness={0.04} />
        </mesh>

        {/* Handcrafted stoneware cup */}
        <mesh geometry={cupGeometry} position={[0, 0.02, 0]}>
          <meshStandardMaterial color="#E2D3BC" roughness={0.68} metalness={0.05} />
        </mesh>

        {/* Terracotta glaze rim accent */}
        <mesh position={[0, 0.93, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.72, 0.032, 14, 42]} />
          <meshStandardMaterial color="#7D4432" roughness={0.55} />
        </mesh>

        {/* Handle */}
        <mesh position={[0.72, 0.5, 0]} rotation={[0, 0, -0.15]}>
          <torusGeometry args={[0.24, 0.055, 14, 28, Math.PI * 1.15]} />
          <meshStandardMaterial color="#D8C6AC" roughness={0.7} />
        </mesh>

        {/* Warm Darjeeling First Flush Tea Surface */}
        <mesh position={[0, 0.78, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[0.64, 36]} />
          <meshStandardMaterial
            color="#B56E2A"
            roughness={0.18}
            metalness={0.15}
          />
        </mesh>

        {/* Soft contact shadow disc */}
        <mesh position={[0, -0.07, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[1.18, 32]} />
          <meshBasicMaterial color="#192C24" transparent opacity={0.14} />
        </mesh>

        <SteamWisps />
      </group>

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        minPolarAngle={Math.PI / 3.4}
        maxPolarAngle={Math.PI / 2.15}
        rotateSpeed={0.55}
      />
    </>
  );
}

export function CeramicTeaCup3D({ className = "" }: { className?: string }) {
  return (
    <ThreeCanvasWrapper
      className={className}
      cameraPosition={[0, 1.35, 3.35]}
      fov={36}
      interactive={true}
      fallback={
        <div className="flex h-full w-full items-center justify-center rounded-sm border border-wood/15 bg-parchment-dark/40 p-6 text-center">
          <p className="font-serif text-lg italic text-wood">
            Handcrafted Darjeeling Stoneware
          </p>
        </div>
      }
    >
      <CeramicTeaCupModel />
    </ThreeCanvasWrapper>
  );
}
