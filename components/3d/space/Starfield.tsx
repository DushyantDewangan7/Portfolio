"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

type Props = {
  count?: number;
  radius?: number;
};

function makeStarSprite(): THREE.Texture {
  const size = 64;
  const canvas = typeof document !== "undefined" ? document.createElement("canvas") : null;
  if (!canvas) return new THREE.Texture();
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) return new THREE.Texture();
  const grad = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  grad.addColorStop(0.0, "rgba(255,255,255,1.0)");
  grad.addColorStop(0.3, "rgba(255,255,255,0.5)");
  grad.addColorStop(1.0, "rgba(255,255,255,0)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

export default function Starfield({ count = 12000, radius = 340 }: Props) {
  const bgRef = useRef<THREE.Points>(null);
  const heroRef = useRef<THREE.Points>(null);

  const { bgPositions, bgColors, heroPositions, heroColors } = useMemo(() => {
    const heroCount = Math.floor(count * 0.02); // top 2% — the only ones that get a sprite
    const bgCount = count - heroCount;
    const bgPositions = new Float32Array(bgCount * 3);
    const bgColors = new Float32Array(bgCount * 3);
    const heroPositions = new Float32Array(heroCount * 3);
    const heroColors = new Float32Array(heroCount * 3);
    const tmp = new THREE.Color();

    const place = (i: number, arr: Float32Array, col: Float32Array, intensity: number) => {
      const u = Math.random();
      const v = Math.random();
      const theta = 2 * Math.PI * u;
      const phi = Math.acos(2 * v - 1);
      const r = radius * (0.5 + Math.random() * 0.5);
      arr[i * 3 + 0] = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      arr[i * 3 + 2] = r * Math.cos(phi);
      const hue = 0.55 + Math.random() * 0.15;
      const light = 0.6 + Math.random() * 0.4 * intensity;
      tmp.setHSL(hue, 0.4, light);
      col[i * 3 + 0] = tmp.r;
      col[i * 3 + 1] = tmp.g;
      col[i * 3 + 2] = tmp.b;
    };

    for (let i = 0; i < bgCount; i++) place(i, bgPositions, bgColors, 0.6);
    for (let i = 0; i < heroCount; i++) place(i, heroPositions, heroColors, 1);
    return { bgPositions, bgColors, heroPositions, heroColors };
  }, [count, radius]);

  const heroSprite = useMemo(() => makeStarSprite(), []);

  useFrame((_, delta) => {
    if (bgRef.current) {
      bgRef.current.rotation.y += delta * 0.004;
    }
    if (heroRef.current) {
      heroRef.current.rotation.y += delta * 0.004;
    }
  });

  return (
    <>
      {/* Background stars — sharp tiny pinpoints, no sprite */}
      <points ref={bgRef} frustumCulled={false}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[bgPositions, 3]} />
          <bufferAttribute attach="attributes-color" args={[bgColors, 3]} />
        </bufferGeometry>
        <pointsMaterial
          size={0.4}
          sizeAttenuation
          vertexColors
          transparent
          depthWrite={false}
          opacity={0.95}
          blending={THREE.AdditiveBlending}
        />
      </points>
      {/* Hero stars — top 2%, get a soft sprite for the bloomable highlight */}
      <points ref={heroRef} frustumCulled={false}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[heroPositions, 3]} />
          <bufferAttribute attach="attributes-color" args={[heroColors, 3]} />
        </bufferGeometry>
        <pointsMaterial
          size={2.4}
          sizeAttenuation
          vertexColors
          map={heroSprite}
          transparent
          depthWrite={false}
          opacity={1}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </>
  );
}
