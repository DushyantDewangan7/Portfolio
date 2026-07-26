"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import { useMemo, useRef } from "react";
import { Group } from "three";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const nodes = [
  ["Node", [-1.45, 0.7, 0.1]],
  ["React", [1.25, 0.78, -0.2]],
  ["Mongo", [-1.1, -0.9, -0.35]],
  ["Agents", [0.95, -0.66, 0.3]],
] as const;

function StackCloud() {
  const group = useRef<Group>(null);
  const reduced = useReducedMotion();
  const beads = useMemo(
    () =>
      Array.from({ length: reduced ? 8 : 20 }, (_, index) => ({
        position: [
          Math.sin(index * 2.1) * 2,
          Math.cos(index * 1.4) * 1.35,
          Math.sin(index) * 0.8,
        ] as [number, number, number],
        scale: 0.05 + (index % 4) * 0.028,
      })),
    [reduced],
  );

  useFrame((state) => {
    if (!group.current || reduced) return;
    group.current.rotation.y = state.clock.elapsedTime * 0.16;
    group.current.rotation.x = state.pointer.y * 0.12;
  });

  return (
    <group ref={group}>
      {nodes.map(([label, position], index) => (
        <Float
          floatIntensity={reduced ? 0 : 0.65}
          key={label}
          rotationIntensity={reduced ? 0 : 0.45}
          speed={1 + index * 0.2}
          position={position}
        >
          <mesh>
            <octahedronGeometry args={[0.42, 2]} />
            <meshPhysicalMaterial
              clearcoat={1}
              color={index % 2 ? "#ff7b55" : "#43e6bd"}
              emissive={index % 2 ? "#37170f" : "#0b4639"}
              emissiveIntensity={1.2}
              metalness={0.8}
              roughness={0.1}
            />
          </mesh>
        </Float>
      ))}
      {beads.map((bead, index) => (
        <mesh key={index} position={bead.position} scale={bead.scale}>
          <sphereGeometry args={[1, 20, 20]} />
          <meshStandardMaterial
            color="#edfef9"
            emissive="#43e6bd"
            emissiveIntensity={2}
          />
        </mesh>
      ))}
    </group>
  );
}

export default function StackScene() {
  return (
    <Canvas
      aria-label="Floating three dimensional technology nodes"
      camera={{ position: [0, 0, 4.8], fov: 45 }}
      dpr={[1, 1.75]}
      performance={{ min: 0.5 }}
    >
      <ambientLight intensity={0.65} />
      <directionalLight position={[2, 4, 3]} intensity={2} />
      <StackCloud />
    </Canvas>
  );
}
