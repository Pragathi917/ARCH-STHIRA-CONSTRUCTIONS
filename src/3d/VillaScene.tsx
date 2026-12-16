"use client";

import { useEffect, useRef, useState, type RefObject } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { VillaModel } from "@/3d/VillaModel";
import { STAGE_RANGES, clamp01, smoothstep } from "@/3d/stages";

interface VillaSceneProps {
  progressRef: RefObject<number>;
  onReady?: () => void;
  onContextLost?: () => void;
  onInvalidateReady?: (invalidate: () => void) => void;
}

function CameraRig({
  progressRef,
  onInvalidateReady,
}: {
  progressRef: RefObject<number>;
  onInvalidateReady?: (invalidate: () => void) => void;
}) {
  const invalidate = useThree((state) => state.invalidate);
  const pointerTarget = useRef({ x: 0, y: 0 });
  const pointerCurrent = useRef({ x: 0, y: 0 });
  const isDesktopPointer = useRef(false);
  const lastProgress = useRef(-1);

  useEffect(() => {
    onInvalidateReady?.(invalidate);
  }, [invalidate, onInvalidateReady]);

  useEffect(() => {
    if (
      typeof window === "undefined" ||
      typeof window.matchMedia !== "function" ||
      !window.matchMedia("(pointer: fine)").matches ||
      window.innerWidth < 1024
    ) {
      return;
    }

    isDesktopPointer.current = true;

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const nx = (event.clientX / window.innerWidth) * 2 - 1;
      const ny = (event.clientY / window.innerHeight) * 2 - 1;
      pointerTarget.current = { x: nx, y: ny };
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", handlePointerMove);
  }, []);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const damp = Math.min(1, delta * 4);
    const p = clamp01(progressRef.current);

    if (Math.abs(p - lastProgress.current) > 0.0001) {
      lastProgress.current = p;
      state.invalidate();
    }

    if (isDesktopPointer.current) {
      pointerCurrent.current.x +=
        (pointerTarget.current.x - pointerCurrent.current.x) * damp;
      pointerCurrent.current.y +=
        (pointerTarget.current.y - pointerCurrent.current.y) * damp;
    }

    const duskIn = smoothstep(STAGE_RANGES.dusk[0], STAGE_RANGES.dusk[1], p);

    // ~55-degree orbit from high three-quarter view to lower dusk hero angle
    const baseAngle =
      Math.PI * 0.16 + p * 0.96 + Math.sin(t * 0.25) * 0.025;
    const radius = 7.4 - p * 0.7 - duskIn * 0.45;
    const height = 3.55 - p * 1.85 + Math.cos(t * 0.22) * 0.04;

    const parallaxX = isDesktopPointer.current
      ? pointerCurrent.current.x * 0.25
      : 0;
    const parallaxY = isDesktopPointer.current
      ? -pointerCurrent.current.y * 0.14
      : 0;

    state.camera.position.set(
      Math.cos(baseAngle) * radius + parallaxX,
      height + parallaxY,
      Math.sin(baseAngle) * radius
    );
    state.camera.lookAt(0, 0.52, 0);

    if (process.env.NODE_ENV === "development") {
      (
        window as unknown as { __ARCH_STHIRA_DRAW_CALLS__?: number }
      ).__ARCH_STHIRA_DRAW_CALLS__ = state.gl.info.render.calls;
    }
  });

  return null;
}

function GoldGroundGrid() {
  const gridRef = useRef<THREE.GridHelper>(null);

  useEffect(() => {
    const grid = gridRef.current;
    return () => {
      if (grid) {
        grid.geometry.dispose();
        if (Array.isArray(grid.material)) {
          grid.material.forEach((m) => m.dispose());
        } else {
          grid.material.dispose();
        }
      }
    };
  }, []);

  return (
    <gridHelper
      ref={gridRef}
      args={[11, 16, "#C9A96E", "#2D553D"]}
      position={[0, -0.73, 0]}
    />
  );
}

/**
 * React Three Fiber canvas rendering the procedural villa with transparent
 * background, IntersectionObserver pause, and WebGL context-loss handling.
 */
export function VillaScene({
  progressRef,
  onReady,
  onContextLost,
  onInvalidateReady,
}: VillaSceneProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(true);
  const [isMobile] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth < 768 : false
  );

  useEffect(() => {
    const node = containerRef.current;
    if (!node || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          setInView(entry.isIntersecting);
        }
      },
      { threshold: 0.05 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={containerRef} className="w-full h-full">
      <Canvas
        dpr={[1, 1.5]}
        shadows={false}
        frameloop={inView ? "always" : "demand"}
        camera={{ position: [6.4, 3.55, 3.6], fov: 38 }}
        gl={{
          alpha: true,
          antialias: true,
          powerPreference: "high-performance",
        }}
        onCreated={({ gl }) => {
          const handleLost = (event: Event) => {
            event.preventDefault();
            onContextLost?.();
          };
          gl.domElement.addEventListener("webglcontextlost", handleLost, false);

          requestAnimationFrame(() => {
            onReady?.();
          });
        }}
      >
        {/* Warm key, cool rim, soft hemisphere */}
        <hemisphereLight args={["#E8EFEA", "#24201A", 0.72]} />
        <directionalLight
          position={[6, 9, 5]}
          intensity={1.45}
          color="#FFF4E0"
        />
        <directionalLight
          position={[-6, 4, -5]}
          intensity={0.55}
          color="#B8D4E8"
        />

        <CameraRig
          progressRef={progressRef}
          onInvalidateReady={onInvalidateReady}
        />
        <GoldGroundGrid />
        <VillaModel progressRef={progressRef} isMobile={isMobile} />
      </Canvas>
    </div>
  );
}
