"use client";

import { useEffect, useRef, type RefObject } from "react";
import * as THREE from "three";
import { disposeObjectResources } from "@/3d/materials";
import { SiteAndLandscape } from "@/3d/parts/SiteAndLandscape";
import { FoundationAndStructure } from "@/3d/parts/FoundationAndStructure";
import { BuildingVolumes } from "@/3d/parts/BuildingVolumes";
import { FinishingAndDusk } from "@/3d/parts/FinishingAndDusk";

interface VillaModelProps {
  progressRef: RefObject<number>;
  isMobile: boolean;
}

/**
 * Procedural contemporary L-shaped villa built from Three.js primitives.
 * Split into stage sub-components and disposed cleanly on unmount.
 */
export function VillaModel({ progressRef, isMobile }: VillaModelProps) {
  const rootRef = useRef<THREE.Group>(null);

  useEffect(() => {
    const root = rootRef.current;
    return () => {
      disposeObjectResources(root);
    };
  }, []);

  return (
    <group ref={rootRef} position={[0, -0.72, 0]} scale={1.08}>
      <SiteAndLandscape progressRef={progressRef} isMobile={isMobile} />
      <FoundationAndStructure progressRef={progressRef} />
      <BuildingVolumes progressRef={progressRef} />
      <FinishingAndDusk progressRef={progressRef} />
    </group>
  );
}
