"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import {
  arcFragment,
  arcVertex,
  diskFragment,
  diskVertex,
  rimFragment,
  rimVertex,
} from "@/lib/shaders/blackhole";

type Props = {
  position?: [number, number, number];
};

export default function BlackHole({ position = [3, 0, 0] }: Props) {
  const groupRef = useRef<THREE.Group>(null);

  const diskMat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: diskVertex,
        fragmentShader: diskFragment,
        uniforms: { uTime: { value: 0 } },
        transparent: true,
        depthWrite: false,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
      }),
    [],
  );

  const arcMat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: arcVertex,
        fragmentShader: arcFragment,
        transparent: true,
        depthWrite: false,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
      }),
    [],
  );

  const rimMat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: rimVertex,
        fragmentShader: rimFragment,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      }),
    [],
  );

  useFrame((state, delta) => {
    diskMat.uniforms.uTime.value = state.clock.elapsedTime;
    if (groupRef.current) {
      // Subtle precession — keeps the assembly feeling alive
      groupRef.current.rotation.z += delta * 0.03;
    }
  });

  return (
    <group ref={groupRef} position={position} rotation={[1.2, 0, 0.2]}>
      {/* 1. Event horizon — large pitch-black sphere */}
      <mesh>
        <sphereGeometry args={[1.5, 64, 64]} />
        <meshBasicMaterial color="#000000" />
      </mesh>

      {/* 2. Silhouette rim — Fresnel-edge sphere reads as a clean outline from any angle */}
      <mesh>
        <sphereGeometry args={[1.52, 64, 64]} />
        <primitive object={rimMat} attach="material" />
      </mesh>

      {/* 3. Main accretion disc — wide and flat */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <ringGeometry args={[1.7, 7, 256, 16]} />
        <primitive object={diskMat} attach="material" />
      </mesh>

      {/* 4a. Top warped-light arc — light bent over the top of the hole */}
      <mesh>
        <torusGeometry args={[1.8, 0.15, 32, 100, Math.PI]} />
        <primitive object={arcMat} attach="material" />
      </mesh>

      {/* 4b. Bottom warped-light arc — mirror over the bottom */}
      <mesh rotation={[Math.PI, 0, 0]}>
        <torusGeometry args={[1.8, 0.15, 32, 100, Math.PI]} />
        <primitive object={arcMat} attach="material" />
      </mesh>
    </group>
  );
}
