"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import * as THREE from "three";
import {
  atmosphereFragment,
  atmosphereVertex,
  cloudFragment,
  cloudVertex,
  earthFragment,
  earthVertex,
} from "@/lib/shaders/earth";

type Props = {
  position?: [number, number, number];
  scale?: number;
  sunWorld?: [number, number, number];
};

export default function Earth({
  position = [0, 0, 210],
  scale = 6,
  sunWorld = [60, 25, 290],
}: Props) {
  const planet = useRef<THREE.Mesh>(null);
  const clouds = useRef<THREE.Mesh>(null);

  const [dayMap, nightMap, cloudMap] = useTexture([
    "/textures/earth-day.jpg",
    "/textures/earth-night.jpg",
    "/textures/earth-clouds.jpg",
  ]);

  useMemo(() => {
    [dayMap, nightMap, cloudMap].forEach((t) => {
      if (!t) return;
      t.wrapS = THREE.RepeatWrapping;
      t.wrapT = THREE.ClampToEdgeWrapping;
      t.anisotropy = 8;
    });
    if (dayMap) dayMap.colorSpace = THREE.SRGBColorSpace;
    if (nightMap) nightMap.colorSpace = THREE.SRGBColorSpace;
  }, [dayMap, nightMap, cloudMap]);

  const earthMaterial = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: earthVertex,
        fragmentShader: earthFragment,
        uniforms: {
          uDayMap: { value: dayMap },
          uNightMap: { value: nightMap },
          uSunDir: { value: new THREE.Vector3(0.6, 0.25, 0.75).normalize() },
        },
      }),
    [dayMap, nightMap],
  );

  const cloudMaterial = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: cloudVertex,
        fragmentShader: cloudFragment,
        uniforms: {
          uCloudMap: { value: cloudMap },
          uSunDir: { value: new THREE.Vector3(0.6, 0.25, 0.75).normalize() },
          uTime: { value: 0 },
        },
        transparent: true,
        depthWrite: false,
      }),
    [cloudMap],
  );

  const atmoMaterial = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: atmosphereVertex,
        fragmentShader: atmosphereFragment,
        transparent: true,
        depthWrite: false,
        side: THREE.BackSide,
        blending: THREE.AdditiveBlending,
      }),
    [],
  );

  useFrame((state, delta) => {
    cloudMaterial.uniforms.uTime.value = state.clock.elapsedTime;
    if (planet.current) planet.current.rotation.y += delta * 0.04;
    if (clouds.current) clouds.current.rotation.y += delta * 0.055;

    if (planet.current) {
      const sun = new THREE.Vector3(...sunWorld);
      const wp = new THREE.Vector3();
      planet.current.getWorldPosition(wp);
      const dirWorld = sun.sub(wp).normalize();
      const inv = new THREE.Matrix4().copy(planet.current.matrixWorld).invert();
      const localDir = dirWorld.transformDirection(inv).normalize();
      earthMaterial.uniforms.uSunDir.value.copy(localDir);
    }
    if (clouds.current) {
      const sun = new THREE.Vector3(...sunWorld);
      const wp = new THREE.Vector3();
      clouds.current.getWorldPosition(wp);
      const dirWorld = sun.sub(wp).normalize();
      const inv = new THREE.Matrix4().copy(clouds.current.matrixWorld).invert();
      const localDir = dirWorld.transformDirection(inv).normalize();
      cloudMaterial.uniforms.uSunDir.value.copy(localDir);
    }
  });

  return (
    <group position={position} scale={scale} rotation={[0.2, 0, 0]}>
      <mesh ref={planet}>
        <sphereGeometry args={[1, 96, 96]} />
        <primitive object={earthMaterial} attach="material" />
      </mesh>
      <mesh ref={clouds} scale={1.015}>
        <sphereGeometry args={[1, 96, 96]} />
        <primitive object={cloudMaterial} attach="material" />
      </mesh>
      <mesh scale={1.05}>
        <sphereGeometry args={[1, 64, 64]} />
        <primitive object={atmoMaterial} attach="material" />
      </mesh>
    </group>
  );
}
