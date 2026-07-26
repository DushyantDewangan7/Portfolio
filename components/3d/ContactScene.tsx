"use client";

import { Float } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { useRef } from "react";
import { Group } from "three";
import { useReducedMotion } from "@/hooks/useReducedMotion";

function ContactMarks() {
  const root = useRef<Group>(null);
  const reduced = useReducedMotion();

  useFrame((state) => {
    if (!root.current || reduced) return;
    root.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.28;
    root.current.rotation.x = state.pointer.y * 0.16;
  });

  return (
    <group ref={root}>
      <Float floatIntensity={reduced ? 0 : 0.6} rotationIntensity={0.32}>
        <mesh rotation={[0.2, -0.35, 0]} position={[-0.6, 0.2, 0]}>
          <boxGeometry args={[1.55, 0.92, 0.12]} />
          <meshPhysicalMaterial color="#121c1a" metalness={0.82} roughness={0.16} />
        </mesh>
        <mesh rotation={[0.2, -0.35, 0]} position={[-0.6, 0.2, 0.07]}>
          <torusGeometry args={[0.56, 0.024, 16, 4]} />
          <meshStandardMaterial color="#43e6bd" emissive="#43e6bd" emissiveIntensity={2} />
        </mesh>
      </Float>
      <Float speed={1.4} position={[1.1, -0.32, 0.2]}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.48, 0.11, 30, 90]} />
          <meshPhysicalMaterial
            clearcoat={1}
            color="#ff7b55"
            emissive="#45180d"
            metalness={0.86}
            roughness={0.1}
          />
        </mesh>
      </Float>
    </group>
  );
}

export default function ContactScene() {
  return (
    <Canvas
      aria-label="Floating mail and connection shapes"
      camera={{ position: [0, 0, 3.8], fov: 42 }}
      dpr={[1, 1.75]}
      performance={{ min: 0.5 }}
    >
      <ambientLight intensity={0.7} />
      <pointLight color="#43e6bd" intensity={32} position={[-2, 1, 2]} />
      <directionalLight intensity={2} position={[2, 2, 3]} />
      <ContactMarks />
    </Canvas>
  );
}
