import * as THREE from "three";

export const VILLA_COLORS = {
  ivoryStone: "#F8F5EE",
  warmLimestone: "#EFE9DC",
  forestAccent: "#1F3D2B",
  forestDark: "#14281C",
  gold: "#C9A96E",
  goldWarmGlow: "#F6D58E",
  darkGlass: "#102117",
  poolBase: "#1B4D4E",
  poolEmissive: "#2D7A78",
  lawn: "#284B34",
  soilSlab: "#1B2E22",
  treeTrunk: "#5A4634",
  treeCanopy: "#274D36",
  shrub: "#356347",
} as const;

export function disposeObjectResources(root: THREE.Object3D | null) {
  if (!root) return;
  const geometries = new Set<THREE.BufferGeometry>();
  const materials = new Set<THREE.Material>();

  root.traverse((obj) => {
    const mesh = obj as THREE.Mesh | THREE.LineSegments | THREE.InstancedMesh;
    if (mesh.geometry) {
      geometries.add(mesh.geometry);
    }
    if (mesh.material) {
      if (Array.isArray(mesh.material)) {
        mesh.material.forEach((m) => materials.add(m));
      } else {
        materials.add(mesh.material);
      }
    }
  });

  geometries.forEach((g) => g.dispose());
  materials.forEach((m) => m.dispose());
}
