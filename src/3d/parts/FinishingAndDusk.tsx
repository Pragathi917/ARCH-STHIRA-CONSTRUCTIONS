"use client";

import { useEffect, useMemo, useRef, type RefObject } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { STAGE_RANGES, clamp01, smoothstep } from "@/3d/stages";
import { VILLA_COLORS } from "@/3d/materials";

interface FinishingAndDuskProps {
  progressRef: RefObject<number>;
}

const LOUVRE_COUNT = 8;
const MULLION_COUNT = 6;
const SCONCE_POSITIONS: [number, number, number][] = [
  [-1.55, 0.95, 0.46],
  [0.55, 0.95, 0.46],
  [-0.6, 0.36, 2.64],
  [0.8, 0.36, 2.64],
];

/**
 * Roof slab & overhang, parapet, terrace glass railing, instanced champagne-gold
 * louvre fins, dark glossy glazing with thin mullions, and dusk lighting.
 */
export function FinishingAndDusk({ progressRef }: FinishingAndDuskProps) {
  const groupRef = useRef<THREE.Group>(null);
  const louvresRef = useRef<THREE.InstancedMesh>(null);
  const mullionsRef = useRef<THREE.InstancedMesh>(null);
  const sconcesRef = useRef<THREE.InstancedMesh>(null);

  const roofMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const glassMat1Ref = useRef<THREE.MeshStandardMaterial>(null);
  const glassMat2Ref = useRef<THREE.MeshStandardMaterial>(null);
  const glassMat3Ref = useRef<THREE.MeshStandardMaterial>(null);
  const railGlassMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const goldMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const sconceMatRef = useRef<THREE.MeshStandardMaterial>(null);

  const groundLightRef = useRef<THREE.PointLight>(null);
  const upperLightRef = useRef<THREE.PointLight>(null);

  const dummy = useMemo(() => new THREE.Object3D(), []);

  useEffect(() => {
    if (louvresRef.current) {
      for (let i = 0; i < LOUVRE_COUNT; i++) {
        dummy.position.set(-1.05 + i * 0.16, 1.95, 1.24);
        dummy.scale.set(1, 1, 1);
        dummy.updateMatrix();
        louvresRef.current.setMatrixAt(i, dummy.matrix);
      }
      louvresRef.current.instanceMatrix.needsUpdate = true;
    }

    if (mullionsRef.current) {
      const mullionCoords: [number, number, number, number][] = [
        [-0.45, 0.74, 0.41, 1.0],
        [0.15, 0.74, 0.41, 1.0],
        [0.45, 1.95, 1.25, 0.92],
        [1.05, 1.95, 1.25, 0.92],
        [1.65, 1.95, 1.25, 0.92],
        [1.35, 0.74, 1.03, 1.0],
      ];
      mullionCoords.forEach(([x, y, z, sy], i) => {
        dummy.position.set(x, y, z);
        dummy.scale.set(1, sy, 1);
        dummy.updateMatrix();
        mullionsRef.current!.setMatrixAt(i, dummy.matrix);
      });
      mullionsRef.current.instanceMatrix.needsUpdate = true;
    }

    if (sconcesRef.current) {
      SCONCE_POSITIONS.forEach(([x, y, z], i) => {
        dummy.position.set(x, y, z);
        dummy.scale.set(1, 1, 1);
        dummy.updateMatrix();
        sconcesRef.current!.setMatrixAt(i, dummy.matrix);
      });
      sconcesRef.current.instanceMatrix.needsUpdate = true;
    }
  }, [dummy]);

  useFrame(() => {
    const p = clamp01(progressRef.current);
    const finishIn = smoothstep(
      STAGE_RANGES.finishing[0],
      STAGE_RANGES.finishing[1],
      p
    );
    const duskIn = smoothstep(STAGE_RANGES.dusk[0], STAGE_RANGES.dusk[1], p);

    if (groupRef.current) {
      groupRef.current.visible = finishIn > 0.01;
    }

    if (roofMatRef.current) {
      roofMatRef.current.opacity = finishIn;
      roofMatRef.current.depthWrite = finishIn > 0.9;
    }
    for (const mat of [
      glassMat1Ref.current,
      glassMat2Ref.current,
      glassMat3Ref.current,
    ]) {
      if (mat) {
        mat.opacity = 0.92 * finishIn;
        mat.emissiveIntensity = 0.65 * duskIn;
      }
    }
    if (railGlassMatRef.current) {
      railGlassMatRef.current.opacity = 0.55 * finishIn;
    }
    if (goldMatRef.current) {
      goldMatRef.current.opacity = finishIn;
    }
    if (sconceMatRef.current) {
      sconceMatRef.current.opacity = finishIn;
      sconceMatRef.current.emissiveIntensity = 1.6 * duskIn;
    }

    if (groundLightRef.current) {
      groundLightRef.current.intensity = 2.6 * duskIn;
    }
    if (upperLightRef.current) {
      upperLightRef.current.intensity = 2.2 * duskIn;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Cantilevered flat roof slab with overhang */}
      <mesh position={[0.35, 2.54, 0.05]}>
        <boxGeometry args={[3.6, 0.12, 2.75]} />
        <meshStandardMaterial
          ref={roofMatRef}
          color={VILLA_COLORS.warmLimestone}
          roughness={0.62}
          metalness={0.08}
          transparent
          opacity={0}
        />
      </mesh>

      {/* Thin roof parapet (front & sides) */}
      <mesh position={[0.35, 2.65, 1.39]}>
        <boxGeometry args={[3.6, 0.1, 0.07]} />
        <meshStandardMaterial color={VILLA_COLORS.warmLimestone} roughness={0.65} />
      </mesh>
      <mesh position={[0.35, 2.65, -1.29]}>
        <boxGeometry args={[3.6, 0.1, 0.07]} />
        <meshStandardMaterial color={VILLA_COLORS.warmLimestone} roughness={0.65} />
      </mesh>
      <mesh position={[2.11, 2.65, 0.05]}>
        <boxGeometry args={[0.07, 0.1, 2.75]} />
        <meshStandardMaterial color={VILLA_COLORS.warmLimestone} roughness={0.65} />
      </mesh>

      {/* Terrace glass railing + gold top rail */}
      <mesh position={[-1.55, 1.6, 1.24]}>
        <boxGeometry args={[0.85, 0.34, 0.03]} />
        <meshStandardMaterial
          ref={railGlassMatRef}
          color={VILLA_COLORS.darkGlass}
          roughness={0.12}
          metalness={0.5}
          transparent
          opacity={0}
        />
      </mesh>
      <mesh position={[-1.55, 1.78, 1.24]}>
        <boxGeometry args={[0.88, 0.03, 0.05]} />
        <meshStandardMaterial
          ref={goldMatRef}
          color={VILLA_COLORS.gold}
          roughness={0.3}
          metalness={0.75}
          transparent
          opacity={0}
        />
      </mesh>

      {/* Champagne gold vertical louvre fins (instanced) */}
      <instancedMesh ref={louvresRef} args={[undefined, undefined, LOUVRE_COUNT]}>
        <boxGeometry args={[0.03, 1.02, 0.12]} />
        <meshStandardMaterial
          color={VILLA_COLORS.gold}
          roughness={0.3}
          metalness={0.75}
        />
      </instancedMesh>

      {/* Floor-to-ceiling dark glossy glazing */}
      <mesh position={[-0.15, 0.74, 0.39]}>
        <boxGeometry args={[1.4, 0.98, 0.04]} />
        <meshStandardMaterial
          ref={glassMat1Ref}
          color={VILLA_COLORS.darkGlass}
          emissive={VILLA_COLORS.goldWarmGlow}
          emissiveIntensity={0}
          roughness={0.12}
          metalness={0.55}
          transparent
          opacity={0}
        />
      </mesh>
      <mesh position={[1.35, 0.74, 1.01]}>
        <boxGeometry args={[0.96, 0.98, 0.04]} />
        <meshStandardMaterial
          ref={glassMat2Ref}
          color={VILLA_COLORS.darkGlass}
          emissive={VILLA_COLORS.goldWarmGlow}
          emissiveIntensity={0}
          roughness={0.12}
          metalness={0.55}
          transparent
          opacity={0}
        />
      </mesh>
      <mesh position={[1.05, 1.95, 1.23]}>
        <boxGeometry args={[1.55, 0.9, 0.04]} />
        <meshStandardMaterial
          ref={glassMat3Ref}
          color={VILLA_COLORS.darkGlass}
          emissive={VILLA_COLORS.goldWarmGlow}
          emissiveIntensity={0}
          roughness={0.12}
          metalness={0.55}
          transparent
          opacity={0}
        />
      </mesh>

      {/* Thin mullions (instanced) */}
      <instancedMesh
        ref={mullionsRef}
        args={[undefined, undefined, MULLION_COUNT]}
      >
        <boxGeometry args={[0.025, 0.98, 0.06]} />
        <meshStandardMaterial
          color={VILLA_COLORS.gold}
          roughness={0.35}
          metalness={0.7}
        />
      </instancedMesh>

      {/* Exterior wall lights (instanced) */}
      <instancedMesh
        ref={sconcesRef}
        args={[undefined, undefined, SCONCE_POSITIONS.length]}
      >
        <boxGeometry args={[0.07, 0.11, 0.06]} />
        <meshStandardMaterial
          ref={sconceMatRef}
          color={VILLA_COLORS.gold}
          emissive={VILLA_COLORS.goldWarmGlow}
          emissiveIntensity={0}
          roughness={0.3}
          metalness={0.6}
          transparent
          opacity={0}
        />
      </instancedMesh>

      {/* Warm interior lights at dusk */}
      <pointLight
        ref={groundLightRef}
        position={[0.1, 0.85, 0.75]}
        color={VILLA_COLORS.goldWarmGlow}
        intensity={0}
        distance={5.5}
      />
      <pointLight
        ref={upperLightRef}
        position={[0.7, 1.95, 0.85]}
        color={VILLA_COLORS.goldWarmGlow}
        intensity={0}
        distance={5}
      />
    </group>
  );
}
