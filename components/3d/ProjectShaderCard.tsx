"use client";

import { Canvas, ThreeEvent, useFrame } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import { useMemo, useRef } from "react";
import { ShaderMaterial, Vector2 } from "three";
import Image from "next/image";
import { useReducedMotion } from "@/hooks/useReducedMotion";

function RipplePlane() {
  const texture = useTexture("/textures/signal-studio.webp");
  const material = useRef<ShaderMaterial>(null);
  const reduced = useReducedMotion();
  const uniforms = useMemo(
    () => ({
      uTexture: { value: texture },
      uTime: { value: 0 },
      uHover: { value: 0 },
      uMouse: { value: new Vector2(0.5, 0.5) },
    }),
    [texture],
  );

  useFrame((state, delta) => {
    if (!material.current) return;
    material.current.uniforms.uTime.value = state.clock.elapsedTime;
    const target = material.current.userData.hover ? 1 : 0;
    material.current.uniforms.uHover.value +=
      (target - material.current.uniforms.uHover.value) * Math.min(1, delta * 7);
  });

  const point = (event: ThreeEvent<PointerEvent>) => {
    if (reduced || !material.current || !event.uv) return;
    material.current.uniforms.uMouse.value.copy(event.uv);
  };

  return (
    <mesh
      onPointerMove={point}
      onPointerEnter={(event) => {
        point(event);
        if (material.current) material.current.userData.hover = true;
      }}
      onPointerLeave={() => {
        if (material.current) material.current.userData.hover = false;
      }}
    >
      <planeGeometry args={[2, 1.18, 72, 72]} />
      <shaderMaterial
        ref={material}
        uniforms={uniforms}
        vertexShader={`
          varying vec2 vUv;
          uniform float uTime;
          uniform float uHover;
          uniform vec2 uMouse;

          void main() {
            vUv = uv;
            vec3 pos = position;
            float wave = sin(distance(uv, uMouse) * 18.0 - uTime * 5.0);
            pos.z += wave * 0.08 * uHover;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
          }
        `}
        fragmentShader={`
          varying vec2 vUv;
          uniform sampler2D uTexture;
          uniform float uTime;
          uniform float uHover;
          uniform vec2 uMouse;

          void main() {
            float radius = distance(vUv, uMouse);
            float ripple = sin(radius * 34.0 - uTime * 7.0) * 0.012 * uHover;
            vec2 warp = normalize(vUv - uMouse + 0.0001) * ripple;
            float r = texture2D(uTexture, vUv + warp * 1.7).r;
            vec4 base = texture2D(uTexture, vUv + warp);
            float b = texture2D(uTexture, vUv - warp * 1.9).b;
            gl_FragColor = vec4(r, base.g, b, 1.0);
          }
        `}
      />
    </mesh>
  );
}

export function ProjectShaderCard() {
  return (
    <div className="relative h-full min-h-[220px] overflow-hidden rounded-lg border border-[var(--line)] bg-[#09100f]">
      <Image
        alt="Spatial data studio representing the project system"
        className="object-cover transition duration-700 group-hover:scale-105"
        fill
        sizes="(max-width: 768px) 92vw, 42vw"
        src="/textures/signal-studio.webp"
      />
      <Canvas
        aria-label="Interactive project signal thumbnail"
        className="absolute inset-0 hidden bg-[url('/textures/signal-studio.webp')] bg-cover bg-center opacity-0 transition duration-500 group-hover:opacity-100 md:block"
        camera={{ position: [0, 0, 1.25], fov: 54 }}
        dpr={[1, 1.5]}
        performance={{ min: 0.5 }}
      >
        <RipplePlane />
      </Canvas>
    </div>
  );
}
