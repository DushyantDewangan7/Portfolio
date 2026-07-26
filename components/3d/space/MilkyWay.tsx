"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import {
  coreGlowFragment,
  coreGlowVertex,
  galaxyFragment,
  galaxyVertex,
} from "@/lib/shaders/galaxy";

type Props = {
  position?: [number, number, number];
  count?: number;
  dustCount?: number;
  radius?: number;
  arms?: number;
  rotationY?: number;
  rotationZ?: number;
};

function randn(): number {
  let u = 0, v = 0;
  while (u === 0) u = Math.random();
  while (v === 0) v = Math.random();
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
}

function makeStarSpriteTexture(): THREE.Texture {
  const size = 64;
  const canvas = typeof document !== "undefined" ? document.createElement("canvas") : null;
  if (!canvas) return new THREE.Texture();
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) return new THREE.Texture();
  const grad = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  grad.addColorStop(0.0, "rgba(255,255,255,1.0)");
  grad.addColorStop(0.25, "rgba(255,255,255,0.55)");
  grad.addColorStop(0.55, "rgba(255,255,255,0.18)");
  grad.addColorStop(1.0, "rgba(255,255,255,0.0)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function buildArmGeometry({
  count,
  radius,
  arms,
  armTightness = 0.32,
  armSpread = 0.45,
  yScale = 0.3,
  sizeBase = 0.04,
  isDust = false,
}: {
  count: number;
  radius: number;
  arms: number;
  armTightness?: number;
  armSpread?: number;
  yScale?: number;
  sizeBase?: number;
  isDust?: boolean;
}) {
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const sizes = new Float32Array(count);
  const brights = new Float32Array(count);

  const core = new THREE.Color("#fff3b0");
  const inner = new THREE.Color("#ffc585");
  const mid = new THREE.Color("#7aa9ff");
  const outer = new THREE.Color("#5a2b8a");

  const dustWarm = new THREE.Color("#3a1b0c");
  const dustCool = new THREE.Color("#180a14");

  const tmp = new THREE.Color();
  const a = 0.6;
  const b = armTightness;

  for (let i = 0; i < count; i++) {
    const arm = i % arms;
    const t = Math.random();
    // bias density toward center
    const rNorm = Math.pow(t, 0.55);
    const r = rNorm * radius;
    const baseTheta = Math.log(Math.max(r, 0.01) / a) / b;
    const armOffset = (arm / arms) * Math.PI * 2;
    const jitter = randn() * armSpread * (0.55 + (1 - rNorm) * 0.5);
    const theta = baseTheta + armOffset + jitter;

    const x = Math.cos(theta) * r;
    const z = Math.sin(theta) * r;
    // disk thicker near core (gaussian scatter scaled by 1 / (r + 1))
    const y = randn() * (1.0 / (r * 0.6 + 1.0)) * yScale;

    positions[i * 3 + 0] = x;
    positions[i * 3 + 1] = y - (isDust ? 0.08 : 0);
    positions[i * 3 + 2] = z;

    if (isDust) {
      tmp.copy(dustWarm).lerp(dustCool, Math.random() * 0.7);
    } else {
      if (rNorm < 0.15) {
        tmp.copy(core);
      } else if (rNorm < 0.5) {
        tmp.copy(inner).lerp(mid, THREE.MathUtils.smoothstep(rNorm, 0.15, 0.5));
      } else {
        tmp.copy(mid).lerp(outer, THREE.MathUtils.smoothstep(rNorm, 0.5, 1.0));
      }
    }

    colors[i * 3 + 0] = tmp.r;
    colors[i * 3 + 1] = tmp.g;
    colors[i * 3 + 2] = tmp.b;

    // core particles larger
    const sizeScale = THREE.MathUtils.lerp(2.0, 0.5, rNorm);
    sizes[i] = sizeBase * (0.75 + Math.random() * 0.7) * sizeScale * (isDust ? 1.4 : 1.0);

    // 5% bright stars
    brights[i] = !isDust && Math.random() < 0.05 ? 1.0 : 0.0;
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geo.setAttribute("aColor", new THREE.BufferAttribute(colors, 3));
  geo.setAttribute("aSize", new THREE.BufferAttribute(sizes, 1));
  geo.setAttribute("aBright", new THREE.BufferAttribute(brights, 1));
  return geo;
}

export default function MilkyWay({
  position = [10, -2, 95],
  count = 80000,
  dustCount = 15000,
  radius = 38,
  arms = 4,
  rotationY = 0.2,
  rotationZ = -0.35,
}: Props) {
  const group = useRef<THREE.Group>(null);

  const spriteTex = useMemo(() => makeStarSpriteTexture(), []);

  const starGeo = useMemo(
    () => buildArmGeometry({ count, radius, arms, sizeBase: 0.05 }),
    [count, radius, arms],
  );
  const dustGeo = useMemo(
    () =>
      buildArmGeometry({
        count: dustCount,
        radius,
        arms,
        armTightness: 0.3,
        armSpread: 0.55,
        yScale: 0.2,
        sizeBase: 0.08,
        isDust: true,
      }),
    [dustCount, radius, arms],
  );

  const starMat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: galaxyVertex,
        fragmentShader: galaxyFragment,
        uniforms: {
          uTime: { value: 0 },
          uPixelRatio: { value: typeof window !== "undefined" ? Math.min(window.devicePixelRatio, 2) : 1 },
          uTex: { value: spriteTex },
          uRotateScale: { value: 1.0 },
        },
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      }),
    [spriteTex],
  );

  const dustMat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: galaxyVertex,
        fragmentShader: galaxyFragment,
        uniforms: {
          uTime: { value: 0 },
          uPixelRatio: { value: typeof window !== "undefined" ? Math.min(window.devicePixelRatio, 2) : 1 },
          uTex: { value: spriteTex },
          uRotateScale: { value: 1.0 },
        },
        transparent: true,
        depthWrite: false,
        blending: THREE.NormalBlending,
      }),
    [spriteTex],
  );

  const coreGlowMat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: coreGlowVertex,
        fragmentShader: coreGlowFragment,
        uniforms: {
          uTime: { value: 0 },
          uColor: { value: new THREE.Color("#ffe4a8") },
          uOpacity: { value: 0.55 },
        },
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        side: THREE.BackSide,
      }),
    [],
  );

  const coreRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    starMat.uniforms.uTime.value = state.clock.elapsedTime;
    dustMat.uniforms.uTime.value = state.clock.elapsedTime;
    coreGlowMat.uniforms.uTime.value = state.clock.elapsedTime;
    if (group.current) {
      group.current.rotation.y = rotationY + state.clock.elapsedTime * 0.008;
    }
    if (coreRef.current) {
      const s = 1 + Math.sin(state.clock.elapsedTime * 0.5) * 0.05;
      coreRef.current.scale.setScalar(s);
    }
  });

  return (
    <group ref={group} position={position} rotation={[0, rotationY, rotationZ]}>
      {/* dust lanes underneath */}
      <points geometry={dustGeo} material={dustMat} frustumCulled={false} />
      {/* main star particles */}
      <points geometry={starGeo} material={starMat} frustumCulled={false} />
      {/* hot inner core sphere */}
      <mesh>
        <sphereGeometry args={[0.9, 32, 32]} />
        <meshBasicMaterial color="#fff2c0" transparent opacity={0.95} blending={THREE.AdditiveBlending} depthWrite={false} toneMapped={false} />
      </mesh>
      {/* soft Fresnel glow around core, pulses */}
      <mesh ref={coreRef} scale={3.4}>
        <sphereGeometry args={[1, 48, 48]} />
        <primitive object={coreGlowMat} attach="material" />
      </mesh>
    </group>
  );
}
