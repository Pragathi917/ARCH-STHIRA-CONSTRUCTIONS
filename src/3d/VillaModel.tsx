"use client";

import { useEffect, useMemo, useRef, type RefObject } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface VillaModelProps {
  progressRef: RefObject<number>;
}

function clamp01(value: number): number {
  return Math.min(1, Math.max(0, value));
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

interface BoxSpec {
  key: string;
  size: [number, number, number];
  position: [number, number, number];
}

const STRUCTURE_BOXES: BoxSpec[] = [
  { key: "plinth", size: [4.6, 0.22, 3.4], position: [0, 0.11, 0] },
  { key: "groundFloor", size: [3.4, 1.15, 2.4], position: [-0.25, 0.795, 0] },
  { key: "upperFloor", size: [2.8, 1.05, 2.1], position: [0.35, 1.895, -0.05] },
  { key: "colFront", size: [0.1, 1.15, 0.1], position: [1.65, 0.795, 1.0] },
  { key: "colBack", size: [0.1, 1.15, 0.1], position: [1.65, 0.795, -1.0] },
];

const ROOF_TERRACE_BOXES: BoxSpec[] = [
  { key: "roofSlab", size: [3.7, 0.16, 2.65], position: [0.25, 2.5, 0] },
  { key: "terrace", size: [1.5, 0.08, 2.1], position: [-1.15, 1.41, 0] },
];

const GLAZING_BOXES: BoxSpec[] = [
  { key: "glassGround", size: [1.8, 0.88, 0.06], position: [-0.2, 0.78, 1.21] },
  { key: "glassUpper", size: [1.7, 0.8, 0.06], position: [0.35, 1.9, 1.01] },
];

function setGroupOpacity(
  group: THREE.Group | null,
  opacity: number,
  emissiveIntensity?: number
) {
  if (!group) return;
  for (const child of group.children) {
    const mat = (child as THREE.Mesh | THREE.LineSegments).material;
    if (mat && !Array.isArray(mat)) {
      mat.opacity = opacity;
      if ("depthWrite" in mat && mat instanceof THREE.MeshStandardMaterial) {
        mat.depthWrite = opacity > 0.9;
        if (typeof emissiveIntensity === "number") {
          mat.emissiveIntensity = emissiveIntensity;
        }
      }
    }
  }
}

function disposeGroupMaterials(group: THREE.Group | null) {
  if (!group) return;
  for (const child of group.children) {
    const mat = (child as THREE.Mesh | THREE.LineSegments).material;
    if (Array.isArray(mat)) {
      mat.forEach((m) => m.dispose());
    } else if (mat) {
      mat.dispose();
    }
  }
}

/**
 * Procedural modern villa built exclusively from Three.js primitives.
 * Transitions from architectural gold wireframe (progress = 0) to a
 * finished, warmly lit villa (progress = 1).
 */
export function VillaModel({ progressRef }: VillaModelProps) {
  const wireGroupRef = useRef<THREE.Group>(null);
  const solidGroupRef = useRef<THREE.Group>(null);
  const roofGroupRef = useRef<THREE.Group>(null);
  const glassGroupRef = useRef<THREE.Group>(null);
  const groundLightRef = useRef<THREE.PointLight>(null);
  const upperLightRef = useRef<THREE.PointLight>(null);

  const { geometries, edgeGeometries } = useMemo(() => {
    const allSpecs = [...STRUCTURE_BOXES, ...ROOF_TERRACE_BOXES, ...GLAZING_BOXES];
    const geoMap = new Map<string, THREE.BoxGeometry>();
    const edgeMap = new Map<string, THREE.EdgesGeometry>();

    for (const spec of allSpecs) {
      const box = new THREE.BoxGeometry(...spec.size);
      geoMap.set(spec.key, box);
      edgeMap.set(spec.key, new THREE.EdgesGeometry(box));
    }

    return { geometries: geoMap, edgeGeometries: edgeMap };
  }, []);

  useEffect(() => {
    const wireGroup = wireGroupRef.current;
    const solidGroup = solidGroupRef.current;
    const roofGroup = roofGroupRef.current;
    const glassGroup = glassGroupRef.current;

    return () => {
      geometries.forEach((geo) => geo.dispose());
      edgeGeometries.forEach((edge) => edge.dispose());
      disposeGroupMaterials(wireGroup);
      disposeGroupMaterials(solidGroup);
      disposeGroupMaterials(roofGroup);
      disposeGroupMaterials(glassGroup);
    };
  }, [geometries, edgeGeometries]);

  useFrame(() => {
    const p = clamp01(progressRef.current);

    const wireBuild = smoothstep(0, 0.3, p);
    const wallsIn = smoothstep(0.3, 0.65, p);
    const roofAndGlassIn = smoothstep(0.65, 0.85, p);
    const lightsIn = smoothstep(0.85, 1.0, p);

    setGroupOpacity(
      wireGroupRef.current,
      0.78 + 0.22 * wireBuild - 0.76 * wallsIn
    );
    setGroupOpacity(solidGroupRef.current, wallsIn);
    setGroupOpacity(roofGroupRef.current, roofAndGlassIn);
    setGroupOpacity(
      glassGroupRef.current,
      0.88 * roofAndGlassIn,
      0.35 * lightsIn
    );

    if (groundLightRef.current) {
      groundLightRef.current.intensity = 2.2 * lightsIn;
    }
    if (upperLightRef.current) {
      upperLightRef.current.intensity = 1.8 * lightsIn;
    }
  });

  return (
    <group position={[0, -0.9, 0]}>
      {/* Architectural wireframe layer (visible from progress = 0) */}
      <group ref={wireGroupRef}>
        {[...STRUCTURE_BOXES, ...ROOF_TERRACE_BOXES].map((spec) => {
          const edgeGeo = edgeGeometries.get(spec.key);
          if (!edgeGeo) return null;
          return (
            <lineSegments
              key={`wire-${spec.key}`}
              geometry={edgeGeo}
              position={spec.position}
            >
              <lineBasicMaterial color="#C9A96E" transparent opacity={0.85} />
            </lineSegments>
          );
        })}
      </group>

      {/* Solid ivory walls & plinth (0.30 -> 0.65) */}
      <group ref={solidGroupRef}>
        {STRUCTURE_BOXES.map((spec) => {
          const geo = geometries.get(spec.key);
          if (!geo) return null;
          return (
            <mesh
              key={`solid-${spec.key}`}
              geometry={geo}
              position={spec.position}
            >
              <meshStandardMaterial
                color="#F8F5EE"
                roughness={0.75}
                metalness={0.05}
                transparent
                opacity={0}
              />
            </mesh>
          );
        })}
      </group>

      {/* Cantilevered roof slab & terrace (0.65 -> 0.85) */}
      <group ref={roofGroupRef}>
        {ROOF_TERRACE_BOXES.map((spec) => {
          const geo = geometries.get(spec.key);
          if (!geo) return null;
          return (
            <mesh
              key={`roof-${spec.key}`}
              geometry={geo}
              position={spec.position}
            >
              <meshStandardMaterial
                color="#EFE9DC"
                roughness={0.65}
                metalness={0.08}
                transparent
                opacity={0}
              />
            </mesh>
          );
        })}
      </group>

      {/* Dark glazing panels (0.65 -> 0.85, warm glow 0.85 -> 1.00) */}
      <group ref={glassGroupRef}>
        {GLAZING_BOXES.map((spec) => {
          const geo = geometries.get(spec.key);
          if (!geo) return null;
          return (
            <mesh
              key={`glass-${spec.key}`}
              geometry={geo}
              position={spec.position}
            >
              <meshStandardMaterial
                color="#14281C"
                emissive="#E6C37E"
                emissiveIntensity={0}
                roughness={0.15}
                metalness={0.4}
                transparent
                opacity={0}
              />
            </mesh>
          );
        })}
      </group>

      {/* Warm interior lights (0.85 -> 1.00) */}
      <pointLight
        ref={groundLightRef}
        position={[-0.2, 0.85, 0.6]}
        color="#F6D58E"
        intensity={0}
        distance={5}
      />
      <pointLight
        ref={upperLightRef}
        position={[0.35, 1.9, 0.45]}
        color="#F6D58E"
        intensity={0}
        distance={4.5}
      />
    </group>
  );
}
