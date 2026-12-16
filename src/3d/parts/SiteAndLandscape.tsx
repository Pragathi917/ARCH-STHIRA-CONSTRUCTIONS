"use client";

import { useEffect, useMemo, useRef, type RefObject } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { STAGE_RANGES, clamp01, smoothstep } from "@/3d/stages";
import { VILLA_COLORS } from "@/3d/materials";

interface SiteAndLandscapeProps {
  progressRef: RefObject<number>;
  isMobile: boolean;
}

const STEP_COUNT = 5;
const SURVEY_POSITIONS: [number, number, number][] = [
  [-3.0, 0.22, -2.4],
  [3.0, 0.22, -2.4],
  [-3.0, 0.22, 2.4],
  [3.0, 0.22, 2.4],
];

const TREE_POSITIONS_DESKTOP: [number, number, number, number][] = [
  [-2.6, 0, -1.9, 1.05],
  [-2.75, 0, -0.7, 0.85],
  [-2.55, 0, 1.85, 0.95],
  [2.65, 0, -1.85, 1.1],
  [2.7, 0, -0.4, 0.8],
];

const SHRUB_POSITIONS_DESKTOP: [number, number, number, number][] = [
  [-2.2, 0.14, 2.05, 0.24],
  [-1.6, 0.12, 2.05, 0.2],
  [-2.75, 0.14, 0.5, 0.22],
  [2.65, 0.13, 2.0, 0.22],
  [1.35, 0.12, 2.05, 0.18],
  [2.7, 0.14, 0.4, 0.2],
  [-0.9, 0.12, -2.15, 0.22],
];

/**
 * Site compound: ground slab, boundary walls & gate, survey markers,
 * stepped entrance path, lawn, shallow pool, and instanced low-poly trees/shrubs.
 */
export function SiteAndLandscape({
  progressRef,
  isMobile,
}: SiteAndLandscapeProps) {
  const siteGroupRef = useRef<THREE.Group>(null);
  const surveyRef = useRef<THREE.InstancedMesh>(null);
  const stepsRef = useRef<THREE.InstancedMesh>(null);
  const trunksRef = useRef<THREE.InstancedMesh>(null);
  const canopiesRef = useRef<THREE.InstancedMesh>(null);
  const shrubsRef = useRef<THREE.InstancedMesh>(null);
  const lawnMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const poolMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const contactShadowMatRef = useRef<THREE.MeshBasicMaterial>(null);
  const boundaryMatRef = useRef<THREE.MeshStandardMaterial>(null);

  const treeData = useMemo(
    () => (isMobile ? TREE_POSITIONS_DESKTOP.slice(0, 2) : TREE_POSITIONS_DESKTOP),
    [isMobile]
  );
  const shrubData = useMemo(
    () => (isMobile ? SHRUB_POSITIONS_DESKTOP.slice(0, 3) : SHRUB_POSITIONS_DESKTOP),
    [isMobile]
  );

  const dummy = useMemo(() => new THREE.Object3D(), []);

  useEffect(() => {
    if (surveyRef.current) {
      SURVEY_POSITIONS.forEach(([x, y, z], i) => {
        dummy.position.set(x, y, z);
        dummy.scale.set(1, 1, 1);
        dummy.updateMatrix();
        surveyRef.current!.setMatrixAt(i, dummy.matrix);
      });
      surveyRef.current.instanceMatrix.needsUpdate = true;
    }

    if (stepsRef.current) {
      for (let i = 0; i < STEP_COUNT; i++) {
        const t = i / (STEP_COUNT - 1);
        dummy.position.set(0.1, 0.02 + t * 0.12, 2.25 - i * 0.22);
        dummy.scale.set(1, 1, 1);
        dummy.updateMatrix();
        stepsRef.current.setMatrixAt(i, dummy.matrix);
      }
      stepsRef.current.instanceMatrix.needsUpdate = true;
    }
  }, [dummy]);

  useFrame((state) => {
    const p = clamp01(progressRef.current);
    const siteIn = smoothstep(STAGE_RANGES.site[0], STAGE_RANGES.site[1], p);
    const wallsIn = smoothstep(STAGE_RANGES.walls[0], STAGE_RANGES.walls[1], p);
    const landIn = smoothstep(
      STAGE_RANGES.landscape[0],
      STAGE_RANGES.landscape[1],
      p
    );
    const duskIn = smoothstep(STAGE_RANGES.dusk[0], STAGE_RANGES.dusk[1], p);

    if (boundaryMatRef.current) {
      boundaryMatRef.current.opacity = 0.25 + 0.75 * siteIn;
    }

    if (contactShadowMatRef.current) {
      contactShadowMatRef.current.opacity = 0.36 * wallsIn;
    }

    if (lawnMatRef.current) {
      lawnMatRef.current.opacity = landIn;
    }

    if (poolMatRef.current) {
      poolMatRef.current.opacity = 0.88 * landIn;
      const shimmer = isMobile
        ? 0
        : Math.sin(state.clock.elapsedTime * 1.8) * 0.05;
      poolMatRef.current.emissiveIntensity =
        (0.22 + 0.25 * duskIn + shimmer) * landIn;
    }

    // Scale steps in with landscape
    if (stepsRef.current) {
      const s = 0.001 + 0.999 * landIn;
      for (let i = 0; i < STEP_COUNT; i++) {
        const t = i / (STEP_COUNT - 1);
        dummy.position.set(0.1, 0.02 + t * 0.12, 2.25 - i * 0.22);
        dummy.scale.set(1, s, 1);
        dummy.updateMatrix();
        stepsRef.current.setMatrixAt(i, dummy.matrix);
      }
      stepsRef.current.instanceMatrix.needsUpdate = true;
    }

    // Scale trees & shrubs up during landscape stage
    const treeScale = 0.001 + 0.999 * landIn;
    if (trunksRef.current && canopiesRef.current) {
      treeData.forEach(([x, y, z, s], i) => {
        const finalScale = s * treeScale;
        dummy.position.set(x, y + 0.22 * finalScale, z);
        dummy.scale.set(finalScale, finalScale, finalScale);
        dummy.updateMatrix();
        trunksRef.current!.setMatrixAt(i, dummy.matrix);

        dummy.position.set(x, y + 0.68 * finalScale, z);
        dummy.scale.set(finalScale, finalScale, finalScale);
        dummy.updateMatrix();
        canopiesRef.current!.setMatrixAt(i, dummy.matrix);
      });
      trunksRef.current.instanceMatrix.needsUpdate = true;
      canopiesRef.current.instanceMatrix.needsUpdate = true;
    }

    if (shrubsRef.current) {
      shrubData.forEach(([x, y, z, r], i) => {
        const finalScale = r * treeScale;
        dummy.position.set(x, y * treeScale, z);
        dummy.scale.set(finalScale, finalScale * 0.8, finalScale);
        dummy.updateMatrix();
        shrubsRef.current!.setMatrixAt(i, dummy.matrix);
      });
      shrubsRef.current.instanceMatrix.needsUpdate = true;
    }
  });

  return (
    <group ref={siteGroupRef}>
      {/* Ground compound slab */}
      <mesh position={[0, -0.04, 0]}>
        <boxGeometry args={[6.4, 0.08, 5.2]} />
        <meshStandardMaterial
          color={VILLA_COLORS.soilSlab}
          roughness={0.92}
          metalness={0.04}
        />
      </mesh>

      {/* Subtle fake contact shadow under main building */}
      <mesh position={[0.05, 0.003, -0.2]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[4.7, 3.4]} />
        <meshBasicMaterial
          ref={contactShadowMatRef}
          color="#09120C"
          transparent
          opacity={0}
          depthWrite={false}
        />
      </mesh>

      {/* Low boundary walls + gate */}
      <group>
        <mesh position={[0, 0.14, -2.56]}>
          <boxGeometry args={[6.4, 0.28, 0.08]} />
          <meshStandardMaterial
            ref={boundaryMatRef}
            color={VILLA_COLORS.warmLimestone}
            roughness={0.85}
            transparent
            opacity={0.3}
          />
        </mesh>
        <mesh position={[-3.16, 0.14, 0]}>
          <boxGeometry args={[0.08, 0.28, 5.2]} />
          <meshStandardMaterial
            color={VILLA_COLORS.warmLimestone}
            roughness={0.85}
          />
        </mesh>
        <mesh position={[3.16, 0.14, 0]}>
          <boxGeometry args={[0.08, 0.28, 5.2]} />
          <meshStandardMaterial
            color={VILLA_COLORS.warmLimestone}
            roughness={0.85}
          />
        </mesh>
        <mesh position={[-1.9, 0.14, 2.56]}>
          <boxGeometry args={[2.6, 0.28, 0.08]} />
          <meshStandardMaterial
            color={VILLA_COLORS.warmLimestone}
            roughness={0.85}
          />
        </mesh>
        <mesh position={[2.0, 0.14, 2.56]}>
          <boxGeometry args={[2.4, 0.28, 0.08]} />
          <meshStandardMaterial
            color={VILLA_COLORS.warmLimestone}
            roughness={0.85}
          />
        </mesh>
        {/* Gate pillars & gold gate */}
        <mesh position={[-0.6, 0.22, 2.56]}>
          <boxGeometry args={[0.14, 0.44, 0.14]} />
          <meshStandardMaterial color={VILLA_COLORS.ivoryStone} roughness={0.7} />
        </mesh>
        <mesh position={[0.8, 0.22, 2.56]}>
          <boxGeometry args={[0.14, 0.44, 0.14]} />
          <meshStandardMaterial color={VILLA_COLORS.ivoryStone} roughness={0.7} />
        </mesh>
        <mesh position={[0.1, 0.18, 2.56]}>
          <boxGeometry args={[1.24, 0.28, 0.04]} />
          <meshStandardMaterial
            color={VILLA_COLORS.gold}
            roughness={0.35}
            metalness={0.65}
          />
        </mesh>
      </group>

      {/* Survey markers (4 corner gold pins) */}
      <instancedMesh ref={surveyRef} args={[undefined, undefined, 4]}>
        <cylinderGeometry args={[0.025, 0.025, 0.44, 6]} />
        <meshStandardMaterial
          color={VILLA_COLORS.gold}
          roughness={0.35}
          metalness={0.65}
        />
      </instancedMesh>

      {/* Stepped entrance path */}
      <instancedMesh ref={stepsRef} args={[undefined, undefined, STEP_COUNT]}>
        <boxGeometry args={[0.92, 0.05, 0.18]} />
        <meshStandardMaterial
          color={VILLA_COLORS.warmLimestone}
          roughness={0.8}
          metalness={0.05}
        />
      </instancedMesh>

      {/* Lawn patches */}
      <mesh position={[-1.75, 0.01, 1.35]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[2.3, 1.9]} />
        <meshStandardMaterial
          ref={lawnMatRef}
          color={VILLA_COLORS.lawn}
          roughness={0.95}
          transparent
          opacity={0}
        />
      </mesh>

      {/* Shallow pool */}
      <mesh position={[1.95, 0.014, 1.45]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[1.6, 1.25]} />
        <meshStandardMaterial
          ref={poolMatRef}
          color={VILLA_COLORS.poolBase}
          emissive={VILLA_COLORS.poolEmissive}
          emissiveIntensity={0}
          roughness={0.14}
          metalness={0.35}
          transparent
          opacity={0}
        />
      </mesh>

      {/* Low-poly instanced trees */}
      <instancedMesh ref={trunksRef} args={[undefined, undefined, treeData.length]}>
        <cylinderGeometry args={[0.04, 0.06, 0.44, 6]} />
        <meshStandardMaterial color={VILLA_COLORS.treeTrunk} roughness={0.9} />
      </instancedMesh>
      <instancedMesh
        ref={canopiesRef}
        args={[undefined, undefined, treeData.length]}
      >
        <coneGeometry args={[0.32, 0.72, 7]} />
        <meshStandardMaterial color={VILLA_COLORS.treeCanopy} roughness={0.85} />
      </instancedMesh>

      {/* Low-poly instanced shrubs */}
      <instancedMesh
        ref={shrubsRef}
        args={[undefined, undefined, shrubData.length]}
      >
        <sphereGeometry args={[1, 8, 6]} />
        <meshStandardMaterial color={VILLA_COLORS.shrub} roughness={0.9} />
      </instancedMesh>
    </group>
  );
}
