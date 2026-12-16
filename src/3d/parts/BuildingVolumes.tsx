"use client";

import { useRef, type RefObject } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { STAGE_RANGES, clamp01, smoothstep } from "@/3d/stages";
import { VILLA_COLORS } from "@/3d/materials";

interface BuildingVolumesProps {
  progressRef: RefObject<number>;
}

/**
 * L-shaped ground floor, deep forest-green accent wall, staircase core,
 * and cantilevered first-floor volume that slides in during 0.45-0.65.
 */
export function BuildingVolumes({ progressRef }: BuildingVolumesProps) {
  const groundGroupRef = useRef<THREE.Group>(null);
  const upperGroupRef = useRef<THREE.Group>(null);
  const groundMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const accentMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const upperMatRef = useRef<THREE.MeshStandardMaterial>(null);

  useFrame(() => {
    const p = clamp01(progressRef.current);
    const groundIn = smoothstep(STAGE_RANGES.walls[0], 0.56, p);
    const upperIn = smoothstep(0.53, STAGE_RANGES.walls[1], p);

    if (groundGroupRef.current) {
      groundGroupRef.current.visible = groundIn > 0.01;
      const sy = 0.001 + 0.999 * groundIn;
      groundGroupRef.current.scale.set(1, sy, 1);
      groundGroupRef.current.position.y = 0.18 * (1 - sy);
    }
    if (groundMatRef.current) {
      groundMatRef.current.opacity = groundIn;
      groundMatRef.current.depthWrite = groundIn > 0.9;
    }
    if (accentMatRef.current) {
      accentMatRef.current.opacity = groundIn;
      accentMatRef.current.depthWrite = groundIn > 0.9;
    }

    // Cantilever slides in smoothly from behind as upper walls solidify
    if (upperGroupRef.current) {
      upperGroupRef.current.visible = upperIn > 0.01;
      const sy = 0.001 + 0.999 * upperIn;
      upperGroupRef.current.scale.set(1, sy, 1);
      upperGroupRef.current.position.z = -0.45 * (1 - upperIn);
    }
    if (upperMatRef.current) {
      upperMatRef.current.opacity = upperIn;
      upperMatRef.current.depthWrite = upperIn > 0.9;
    }
  });

  return (
    <group>
      {/* Ground floor L-shaped volumes + forest-green accent wall */}
      <group ref={groundGroupRef}>
        <mesh position={[-0.3, 0.74, -0.55]}>
          <boxGeometry args={[2.8, 1.12, 1.85]} />
          <meshStandardMaterial
            ref={groundMatRef}
            color={VILLA_COLORS.ivoryStone}
            roughness={0.75}
            metalness={0.04}
            transparent
            opacity={0}
          />
        </mesh>

        {/* L-wing right */}
        <mesh position={[1.35, 0.74, -0.2]}>
          <boxGeometry args={[1.25, 1.12, 2.4]} />
          <meshStandardMaterial
            color={VILLA_COLORS.ivoryStone}
            roughness={0.75}
            metalness={0.04}
            transparent
            opacity={1}
          />
        </mesh>

        {/* Deep forest-green accent wall facing verandah */}
        <mesh position={[-0.85, 0.74, 0.4]}>
          <boxGeometry args={[1.55, 1.12, 0.1]} />
          <meshStandardMaterial
            ref={accentMatRef}
            color={VILLA_COLORS.forestAccent}
            roughness={0.68}
            metalness={0.06}
            transparent
            opacity={0}
          />
        </mesh>

        {/* Staircase core */}
        <mesh position={[-1.85, 1.28, -0.85]}>
          <boxGeometry args={[0.85, 2.2, 0.95]} />
          <meshStandardMaterial
            color={VILLA_COLORS.warmLimestone}
            roughness={0.72}
            metalness={0.05}
          />
        </mesh>
      </group>

      {/* Cantilevered first-floor volume */}
      <group ref={upperGroupRef}>
        <mesh position={[0.35, 1.95, 0.05]}>
          <boxGeometry args={[3.1, 1.05, 2.35]} />
          <meshStandardMaterial
            ref={upperMatRef}
            color={VILLA_COLORS.ivoryStone}
            roughness={0.72}
            metalness={0.05}
            transparent
            opacity={0}
          />
        </mesh>
      </group>
    </group>
  );
}
