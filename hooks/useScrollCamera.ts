"use client";

import { useEffect, useRef } from "react";
import { useThree, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { sampleCameraAt, TOTAL_SCROLL_PX } from "@/lib/cameraKeyframes";
import { scrollProgress } from "@/hooks/useScrollProgress";

export function useScrollCamera(triggerSelector: string, enabled = true) {
  const { camera } = useThree();
  const progress = useRef({ value: 0 });
  const target = useRef(new THREE.Vector3());
  const look = useRef(new THREE.Vector3());
  const pointer = useRef({ x: 0, y: 0 });
  const lookSmooth = useRef(new THREE.Vector3());

  useEffect(() => {
    if (!enabled) return;
    const trigger = document.querySelector(triggerSelector) as HTMLElement | null;
    if (!trigger) return;

    const st = ScrollTrigger.create({
      trigger,
      start: "top top",
      end: () => `+=${TOTAL_SCROLL_PX}`,
      scrub: 1,
      onUpdate: (self) => {
        progress.current.value = self.progress;
        scrollProgress.set(self.progress);
      },
    });

    const move = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth - 0.5) * 2;
      pointer.current.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("pointermove", move);

    return () => {
      st.kill();
      window.removeEventListener("pointermove", move);
    };
  }, [triggerSelector, enabled]);

  useFrame(() => {
    sampleCameraAt(progress.current.value, target.current, look.current);

    const tiltX = pointer.current.x * 0.35;
    const tiltY = pointer.current.y * 0.18;

    camera.position.lerp(
      new THREE.Vector3(
        target.current.x + tiltX,
        target.current.y - tiltY,
        target.current.z,
      ),
      0.12,
    );
    lookSmooth.current.lerp(look.current, 0.12);
    camera.lookAt(lookSmooth.current);
  });

  return { progress };
}
