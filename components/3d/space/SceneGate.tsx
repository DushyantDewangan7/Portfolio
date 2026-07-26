"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { scrollProgress } from "@/hooks/useScrollProgress";

type Props = {
  start: number;
  end: number;
  fadeIn?: number;
  fadeOut?: number;
  children: React.ReactNode;
};

// Hides children entirely when scroll progress is outside [start-fadeIn, end+fadeOut].
// Inside the window the contained materials fade their opacity for a smooth handoff.
// Materials that drive their own opacity via shader uniforms will still pop on/off at
// the visible-toggle boundary — that's intentional; visibility toggle is the load-bearing gate.
export default function SceneGate({
  start,
  end,
  fadeIn = 0.05,
  fadeOut = 0.05,
  children,
}: Props) {
  const ref = useRef<THREE.Group>(null);

  useFrame(() => {
    const p = scrollProgress.get();
    let opacity = 0;
    if (p >= start - fadeIn && p <= end + fadeOut) {
      if (p < start) opacity = (p - (start - fadeIn)) / fadeIn;
      else if (p > end) opacity = 1 - (p - end) / fadeOut;
      else opacity = 1;
    }
    opacity = Math.max(0, Math.min(1, opacity));

    const group = ref.current;
    if (!group) return;

    const visible = opacity > 0.01;
    group.visible = visible;
    if (!visible) return;

    group.traverse((obj) => {
      const mesh = obj as THREE.Mesh;
      const mat = mesh.material as THREE.Material | THREE.Material[] | undefined;
      if (!mat) return;
      if (Array.isArray(mat)) {
        mat.forEach((m) => {
          if (!m.transparent) m.transparent = true;
          m.opacity = opacity;
        });
      } else {
        if (!mat.transparent) mat.transparent = true;
        mat.opacity = opacity;
      }
    });
  });

  return <group ref={ref}>{children}</group>;
}
