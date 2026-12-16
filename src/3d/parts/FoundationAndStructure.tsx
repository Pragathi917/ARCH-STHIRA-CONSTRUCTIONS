"use client";

import { useEffect, useMemo, useRef, type RefObject } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { STAGE_RANGES, clamp01, smoothstep } from "@/3d/stages";
import { VILLA_COLORS } from "@/3d/materials";

interface FoundationAndStructureProps {
  progressRef: RefObject<number>;
}

const COLUMN_POSITIONS: [number, number, number][] = [
  [-1.6, 0.74, 1.2],
  [-0.4, 0.74, 1.2],
  [0.8, 0.74, 1.2],
  [1.85, 0.74, 0.95],
  [1.85, 0.74, -0.15],
  [1.85, 0.74, -1.25],
];

const FOOTING_POSITIONS: [number, number, number][] = [
  ...COLUMN_POSITIONS.map(([x, , z]): [number, number, number] => [x, 0.04, z]),
  [-1.6, 0.04, -1.4],
  [0.5, 0.04, -1.4],
];

/**
 * Foundation footings & plinth (0.10-0.25) and structural columns/slabs/staircase
 * frame (0.25-0.45) rendered as gold wireframe with subtle rising fill.
 */
export function FoundationAndStructure({
  progressRef,
}: FoundationAndStructureProps) {
  const footingsRef = useRef<THREE.InstancedMesh>(null);
  const columnsRef = useRef<THREE.InstancedMesh>(null);
  const wireMatRef = useRef<THREE.LineBasicMaterial>(null);
  const plinthWireMatRef = useRef<THREE.LineBasicMaterial>(null);
  const plinthSolidMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const slabSolidMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const colSolidMatRef = useRef<THREE.MeshStandardMaterial>(null);

  const { plinthEdge, firstSlabEdge, stairEdge, roofEdge } = useMemo(() => {
    const pGeo = new THREE.BoxGeometry(4.4, 0.18, 3.2);
    const fGeo = new THREE.BoxGeometry(4.2, 0.14, 2.9);
    const sGeo = new THREE.BoxGeometry(0.85, 2.2, 0.95);
    const rGeo = new THREE.BoxGeometry(3.6, 0.12, 2.75);

    const edges = {
      plinthEdge: new THREE.EdgesGeometry(pGeo),
      firstSlabEdge: new THREE.EdgesGeometry(fGeo),
      stairEdge: new THREE.EdgesGeometry(sGeo),
      roofEdge: new THREE.EdgesGeometry(rGeo),
    };

    pGeo.dispose();
    fGeo.dispose();
    sGeo.dispose();
    rGeo.dispose();
    return edges;
  }, []);

  const dummy = useMemo(() => new THREE.Object3D(), []);

  useEffect(() => {
    if (footingsRef.current) {
      FOOTING_POSITIONS.forEach(([x, y, z], i) => {
        dummy.position.set(x, y, z);
        dummy.scale.set(1, 1, 1);
        dummy.updateMatrix();
        footingsRef.current!.setMatrixAt(i, dummy.matrix);
      });
      footingsRef.current.instanceMatrix.needsUpdate = true;
    }

    if (columnsRef.current) {
      COLUMN_POSITIONS.forEach(([x, y, z], i) => {
        dummy.position.set(x, y, z);
        dummy.scale.set(1, 1, 1);
        dummy.updateMatrix();
        columnsRef.current!.setMatrixAt(i, dummy.matrix);
      });
      columnsRef.current.instanceMatrix.needsUpdate = true;
    }

    return () => {
      plinthEdge.dispose();
      firstSlabEdge.dispose();
      stairEdge.dispose();
      roofEdge.dispose();
    };
  }, [dummy, plinthEdge, firstSlabEdge, stairEdge, roofEdge]);

  useFrame(() => {
    const p = clamp01(progressRef.current);
    const foundIn = smoothstep(
      STAGE_RANGES.foundation[0],
      STAGE_RANGES.foundation[1],
      p
    );
    const structIn = smoothstep(
      STAGE_RANGES.structure[0],
      STAGE_RANGES.structure[1],
      p
    );
    const wallsIn = smoothstep(STAGE_RANGES.walls[0], STAGE_RANGES.walls[1], p);

    if (plinthWireMatRef.current) {
      plinthWireMatRef.current.opacity = 0.85 * foundIn * (1 - 0.82 * wallsIn);
    }
    if (wireMatRef.current) {
      wireMatRef.current.opacity = 0.85 * structIn * (1 - 0.82 * wallsIn);
    }
    if (plinthSolidMatRef.current) {
      plinthSolidMatRef.current.opacity = 0.25 * foundIn + 0.75 * wallsIn;
    }
    if (slabSolidMatRef.current) {
      slabSolidMatRef.current.opacity = 0.28 * structIn + 0.72 * wallsIn;
    }
    if (colSolidMatRef.current) {
      colSolidMatRef.current.opacity = 0.35 * structIn + 0.65 * wallsIn;
    }

    // Rise columns smoothly during structure stage
    if (columnsRef.current) {
      const colScaleY = 0.01 + 0.99 * structIn;
      COLUMN_POSITIONS.forEach(([x, , z], i) => {
        dummy.position.set(x, 0.18 + 0.56 * colScaleY, z);
        dummy.scale.set(1, colScaleY, 1);
        dummy.updateMatrix();
        columnsRef.current!.setMatrixAt(i, dummy.matrix);
      });
      columnsRef.current.instanceMatrix.needsUpdate = true;
    }
  });

  return (
    <group>
      {/* Foundation footings */}
      <instancedMesh
        ref={footingsRef}
        args={[undefined, undefined, FOOTING_POSITIONS.length]}
      >
        <boxGeometry args={[0.24, 0.08, 0.24]} />
        <meshBasicMaterial color={VILLA_COLORS.gold} wireframe />
      </instancedMesh>

      {/* Plinth wireframe + solid fill */}
      <lineSegments geometry={plinthEdge} position={[-0.1, 0.09, -0.15]}>
        <lineBasicMaterial
          ref={plinthWireMatRef}
          color={VILLA_COLORS.gold}
          transparent
          opacity={0}
        />
      </lineSegments>
      <mesh position={[-0.1, 0.09, -0.15]}>
        <boxGeometry args={[4.4, 0.18, 3.2]} />
        <meshStandardMaterial
          ref={plinthSolidMatRef}
          color={VILLA_COLORS.warmLimestone}
          roughness={0.78}
          transparent
          opacity={0}
        />
      </mesh>

      {/* Slim structural & verandah columns */}
      <instancedMesh
        ref={columnsRef}
        args={[undefined, undefined, COLUMN_POSITIONS.length]}
      >
        <boxGeometry args={[0.09, 1.12, 0.09]} />
        <meshStandardMaterial
          ref={colSolidMatRef}
          color={VILLA_COLORS.ivoryStone}
          roughness={0.65}
          metalness={0.1}
          transparent
          opacity={0}
        />
      </instancedMesh>

      {/* First-floor slab wireframe + rising fill */}
      <lineSegments geometry={firstSlabEdge} position={[0.1, 1.36, -0.15]}>
        <lineBasicMaterial
          ref={wireMatRef}
          color={VILLA_COLORS.gold}
          transparent
          opacity={0}
        />
      </lineSegments>
      <mesh position={[0.1, 1.36, -0.15]}>
        <boxGeometry args={[4.2, 0.14, 2.9]} />
        <meshStandardMaterial
          ref={slabSolidMatRef}
          color={VILLA_COLORS.warmLimestone}
          roughness={0.72}
          transparent
          opacity={0}
        />
      </mesh>

      {/* Staircase & roof wireframe guides */}
      <lineSegments geometry={stairEdge} position={[-1.85, 1.28, -0.85]}>
        <lineBasicMaterial color={VILLA_COLORS.gold} transparent opacity={0.45} />
      </lineSegments>
      <lineSegments geometry={roofEdge} position={[0.35, 2.54, 0.05]}>
        <lineBasicMaterial color={VILLA_COLORS.gold} transparent opacity={0.45} />
      </lineSegments>
    </group>
  );
}
