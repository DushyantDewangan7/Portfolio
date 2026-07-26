"use client";

import { Bloom, ChromaticAberration, EffectComposer } from "@react-three/postprocessing";
import { MeshDistortMaterial, Sparkles } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { easing } from "maath";
import { useRef } from "react";
import { Group } from "three";
import { useReducedMotion } from "@/hooks/useReducedMotion";

function SignalCore({ reduced }: { reduced: boolean }) {
  const mesh = useRef<Group>(null);

  useFrame((state, delta) => {
    if (!mesh.current || reduced) return;

    easing.dampE(
      mesh.current.rotation,
      [state.pointer.y * 0.28, state.pointer.x * 0.38, state.clock.elapsedTime * 0.08],
      0.22,
      delta,
    );
    mesh.current.position.z = Math.sin(state.clock.elapsedTime * 0.7) * 0.18;
  });

  return (
    <group ref={mesh}>
      <mesh>
        <icosahedronGeometry args={[1.45, 16]} />
        <MeshDistortMaterial
          color="#43e6bd"
          distort={reduced ? 0.08 : 0.5}
          emissive="#123e35"
          emissiveIntensity={2}
          metalness={0.72}
          roughness={0.16}
          speed={reduced ? 0 : 2.2}
          transparent
          opacity={0.92}
        />
      </mesh>
      <mesh scale={1.18}>
        <torusKnotGeometry args={[1.15, 0.028, 220, 24, 2, 5]} />
        <meshPhysicalMaterial
          color="#fff4e9"
          emissive="#ff7b55"
          emissiveIntensity={1.6}
          metalness={1}
          roughness={0.18}
        />
      </mesh>
    </group>
  );
}

function CameraDolly({ reduced }: { reduced: boolean }) {
  useFrame((state) => {
    if (reduced) return;

    const progress = Math.min(window.scrollY / window.innerHeight, 1);
    state.camera.position.z = 4.6 - progress * 0.92;
  });

  return null;
}

export default function HeroScene() {
  const reduced = useReducedMotion();

  return (
    <Canvas
      aria-label="A reactive luminous three dimensional signal core"
      camera={{ position: [0, 0, 4.6], fov: 38 }}
      dpr={[1, 2]}
      performance={{ min: 0.5 }}
    >
      <color attach="background" args={["#050706"]} />
      <ambientLight intensity={0.55} />
      <directionalLight color="#eafff7" intensity={2.2} position={[3, 3, 4]} />
      <pointLight color="#ff7b55" intensity={26} position={[-2, -1, 2]} />
      <CameraDolly reduced={reduced} />
      <SignalCore reduced={reduced} />
      <Sparkles
        count={reduced ? 20 : 110}
        color="#e3fff6"
        scale={[6.8, 4.2, 3]}
        size={1.8}
        speed={reduced ? 0 : 0.35}
      />
      {!reduced && (
        <EffectComposer multisampling={0}>
          <Bloom intensity={1.1} luminanceThreshold={0.18} mipmapBlur />
          <ChromaticAberration offset={[0.00055, 0.0009]} />
        </EffectComposer>
      )}
    </Canvas>
  );
}
