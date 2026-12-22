"use client";

import { Canvas } from "@react-three/fiber";
import { Suspense, useEffect, useRef, useState } from "react";
import { Bloom, EffectComposer, Vignette } from "@react-three/postprocessing";
import { Stars } from "@react-three/drei";
import * as THREE from "three";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useScrollCamera } from "@/hooks/useScrollCamera";
import { cameraKeyframes, SCENES } from "@/lib/cameraKeyframes";
import Starfield from "./Starfield";
import BlackHole from "./BlackHole";
import MilkyWay from "./MilkyWay";
import TechStackOrbit from "./TechStackOrbit";
import Earth from "./Earth";
import SceneGate from "./SceneGate";

function useIsMobile() {
  const [mobile, setMobile] = useState(false);
  useEffect(() => {
    const q = window.matchMedia("(max-width: 768px)");
    const update = () => setMobile(q.matches);
    update();
    q.addEventListener("change", update);
    return () => q.removeEventListener("change", update);
  }, []);
  return mobile;
}

function Rig({ triggerSelector }: { triggerSelector: string }) {
  useScrollCamera(triggerSelector);
  return null;
}

function SunLight() {
  const ref = useRef<THREE.DirectionalLight>(null);
  useEffect(() => {
    if (!ref.current) return;
    ref.current.target.position.set(0, 0, 210);
    ref.current.target.updateMatrixWorld();
  }, []);
  return (
    <directionalLight
      ref={ref}
      position={[60, 25, 290]}
      intensity={2}
      color={"#fff5e0"}
    />
  );
}

type Props = {
  triggerSelector: string;
};

export default function SpaceScene({ triggerSelector }: Props) {
  const reduced = useReducedMotion();
  const mobile = useIsMobile();

  const starCount = mobile ? 3000 : 12000;
  const galaxyCount = mobile ? 14000 : 70000;
  const dustCount = mobile ? 3500 : 14000;

  return (
    <Canvas
      aria-label="Cinematic 3D journey through space — black hole, galaxy, and Earth"
      camera={{ position: cameraKeyframes[0].position, fov: 55, near: 0.1, far: 600 }}
      dpr={mobile ? [1, 1.25] : [1, 2]}
      performance={{ min: 0.5 }}
      gl={{
        antialias: true,
        powerPreference: "high-performance",
        alpha: false,
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.0,
      }}
    >
      <color attach="background" args={["#000005"]} />
      <fog attach="fog" args={["#000005", 90, 360]} />
      <ambientLight intensity={0.18} />
      <SunLight />

      <Suspense fallback={null}>
        {/* Starfield is the only persistent scene across all scroll progress. */}
        <Starfield count={starCount} radius={340} />
        <Stars
          radius={260}
          depth={120}
          count={mobile ? 1200 : 3500}
          factor={1.6}
          fade
          speed={0.4}
        />

        <SceneGate start={0.0} end={0.20}>
          <BlackHole />
        </SceneGate>

        <SceneGate start={0.20} end={0.45}>
          <MilkyWay
            position={[10, -2, 95]}
            count={galaxyCount}
            dustCount={dustCount}
            radius={36}
            arms={4}
          />
        </SceneGate>

        <SceneGate start={0.45} end={0.65}>
          {/* On phones the skills card fills the screen, so the logo rings would only sit behind it. */}
          {!mobile && (
            <TechStackOrbit position={[-2, 0, 145]} facing={cameraKeyframes[SCENES.stack].position} />
          )}
        </SceneGate>

        {/* Earth carries through the projects scene AND the contact "landing" scene at full scroll.
            Offset +X so it crops off the right edge during the contact split-screen. */}
        <SceneGate start={0.65} end={1.0} fadeOut={0.0}>
          <Earth position={[2, 0, 210]} scale={2.5} sunWorld={[60, 25, 290]} />
        </SceneGate>

        <Rig triggerSelector={triggerSelector} />
      </Suspense>

      {!reduced && !mobile && (
        <EffectComposer multisampling={0}>
          <Bloom
            intensity={0.25}
            luminanceThreshold={0.95}
            luminanceSmoothing={0.1}
            mipmapBlur
            radius={0.5}
          />
          <Vignette eskil={false} offset={0.2} darkness={0.9} />
        </EffectComposer>
      )}
    </Canvas>
  );
}
