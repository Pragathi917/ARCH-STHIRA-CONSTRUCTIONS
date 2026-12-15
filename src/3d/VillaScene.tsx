"use client";

import { useEffect, useRef, useState, type RefObject } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { VillaModel } from "@/3d/VillaModel";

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
  const isFinePointer = useRef(false);
  const lastProgress = useRef(-1);

  useEffect(() => {
    onInvalidateReady?.(invalidate);
  }, [invalidate, onInvalidateReady]);

  useEffect(() => {
    if (
      typeof window === "undefined" ||
      typeof window.matchMedia !== "function" ||
      !window.matchMedia("(pointer: fine)").matches
    ) {
      return;
    }

    isFinePointer.current = true;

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
    const progress = progressRef.current;

    if (Math.abs(progress - lastProgress.current) > 0.0001) {
      lastProgress.current = progress;
      state.invalidate();
    }

    if (isFinePointer.current) {
      pointerCurrent.current.x +=
        (pointerTarget.current.x - pointerCurrent.current.x) * damp;
      pointerCurrent.current.y +=
        (pointerTarget.current.y - pointerCurrent.current.y) * damp;
    }

    // Slow orbit with scroll progress + subtle idle drift
    const baseAngle =
      Math.PI * 0.24 + progress * 0.35 + Math.sin(t * 0.3) * 0.04;
    const radius = 7.6 - progress * 0.4;
    const parallaxX = isFinePointer.current ? pointerCurrent.current.x * 0.35 : 0;
    const parallaxY = isFinePointer.current ? -pointerCurrent.current.y * 0.2 : 0;

    state.camera.position.set(
      Math.cos(baseAngle) * radius + parallaxX,
      2.65 + progress * 0.25 + Math.cos(t * 0.25) * 0.06 + parallaxY,
      Math.sin(baseAngle) * radius
    );
    state.camera.lookAt(0, 0.25, 0);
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
      args={[10, 14, "#C9A96E", "#2D553D"]}
      position={[0, -0.91, 0]}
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
        camera={{ position: [5.4, 2.7, 5.8], fov: 36 }}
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
        <ambientLight intensity={0.75} color="#F8F5EE" />
        <directionalLight
          position={[6, 9, 5]}
          intensity={1.35}
          color="#FFF8EB"
        />
        <directionalLight
          position={[-5, 3, -4]}
          intensity={0.4}
          color="#C9A96E"
        />
        <CameraRig
          progressRef={progressRef}
          onInvalidateReady={onInvalidateReady}
        />
        <GoldGroundGrid />
        <VillaModel progressRef={progressRef} />
      </Canvas>
    </div>
  );
}
