"use client";

import { Float, Html } from "@react-three/drei";
import { useFrame, useLoader } from "@react-three/fiber";
import { Suspense, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { SVGLoader } from "three/examples/jsm/loaders/SVGLoader.js";

type StackItem = {
  name: string;
  color: string;
  url: string;
  pos: [number, number, number];
};

const STACK: StackItem[] = [
  { name: "React",      color: "#61DAFB", url: "/logos/react.svg",       pos: [-2.5,  1.2,  0.5] },
  { name: "TypeScript", color: "#3178C6", url: "/logos/typescript.svg",  pos: [ 2.3,  0.8, -0.8] },
  { name: "Node.js",    color: "#339933", url: "/logos/nodedotjs.svg",   pos: [-1.8, -1.4,  1.2] },
  { name: "Next.js",    color: "#FFFFFF", url: "/logos/nextdotjs.svg",   pos: [ 2.1, -1.1,  0.3] },
  { name: "Python",     color: "#3776AB", url: "/logos/python.svg",      pos: [ 0.2,  2.0, -1.5] },
  { name: "PostgreSQL", color: "#4169E1", url: "/logos/postgresql.svg",  pos: [-2.8,  0.0, -0.4] },
  { name: "Tailwind",   color: "#06B6D4", url: "/logos/tailwindcss.svg", pos: [ 0.5, -2.2,  0.9] },
  { name: "Docker",     color: "#2496ED", url: "/logos/docker.svg",      pos: [ 2.6,  1.8,  1.0] },
];

type Props = {
  position?: [number, number, number];
};

function LogoMesh({ url, color, hover }: { url: string; color: string; hover: boolean }) {
  const data = useLoader(SVGLoader, url);

  const geometries = useMemo(() => {
    const geos: THREE.BufferGeometry[] = [];
    data.paths.forEach((path) => {
      const shapes = SVGLoader.createShapes(path);
      shapes.forEach((shape) => {
        const g = new THREE.ExtrudeGeometry(shape, {
          depth: 0.12,
          bevelEnabled: true,
          bevelSize: 0.018,
          bevelThickness: 0.018,
          bevelSegments: 2,
          curveSegments: 16,
        });
        // SVG y is down; flip so logos read upright in three.js
        g.applyMatrix4(new THREE.Matrix4().makeScale(1, -1, 1));
        geos.push(g);
      });
    });

    // Combined bbox → recenter + uniform scale to ~1 unit
    const bbox = new THREE.Box3();
    geos.forEach((g) => {
      g.computeBoundingBox();
      if (g.boundingBox) bbox.union(g.boundingBox);
    });
    const center = new THREE.Vector3();
    bbox.getCenter(center);
    const size = new THREE.Vector3();
    bbox.getSize(size);
    const maxDim = Math.max(size.x, size.y, 0.0001);
    const fit = 1.0 / maxDim;
    geos.forEach((g) => {
      g.translate(-center.x, -center.y, -center.z);
      g.scale(fit, fit, fit);
    });
    return geos;
  }, [data]);

  return (
    <>
      {geometries.map((g, i) => (
        <mesh key={i} geometry={g}>
          <meshPhysicalMaterial
            color={color}
            metalness={0.7}
            roughness={0.22}
            clearcoat={1}
            clearcoatRoughness={0.15}
            emissive={color}
            emissiveIntensity={hover ? 0.8 : 0.3}
          />
        </mesh>
      ))}
    </>
  );
}

function Logo({ url, color, name, pos }: StackItem) {
  const [hover, setHover] = useState(false);
  const ref = useRef<THREE.Group>(null);

  useFrame(() => {
    if (!ref.current) return;
    const t = hover ? 1.3 : 1.0;
    ref.current.scale.lerp(new THREE.Vector3(t, t, t), 0.15);
  });

  return (
    <Float speed={1.5} rotationIntensity={0.15} floatIntensity={0.8} position={pos}>
      <group
        ref={ref}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHover(true);
          document.body.style.cursor = "pointer";
        }}
        onPointerOut={() => {
          setHover(false);
          document.body.style.cursor = "";
        }}
      >
        <Suspense fallback={null}>
          <LogoMesh url={url} color={color} hover={hover} />
        </Suspense>
        {hover && (
          <Html
            position={[0, -0.85, 0]}
            center
            distanceFactor={6}
            style={{ pointerEvents: "none" }}
          >
            <div
              style={{
                background: "rgba(0,0,0,0.7)",
                border: "1px solid rgba(255,255,255,0.18)",
                borderRadius: 6,
                padding: "4px 10px",
                color: "#fff",
                fontSize: 12,
                fontFamily: "system-ui, sans-serif",
                whiteSpace: "nowrap",
                letterSpacing: "0.02em",
              }}
            >
              {name}
            </div>
          </Html>
        )}
      </group>
    </Float>
  );
}

export default function TechStackOrbit({ position = [-2, 0, 145] }: Props) {
  return (
    <group position={position}>
      {/* Warm key light */}
      <pointLight position={[0, 1, 4]} intensity={2.2} color="#ffaa66" distance={28} decay={1.4} />
      {/* Brand-tinted fills */}
      <pointLight position={[-6, -2, -3]} intensity={4} color="#43e6bd" distance={22} decay={1.6} />
      <pointLight position={[5, 2, -2]} intensity={4} color="#ff7b55" distance={22} decay={1.6} />
      <ambientLight intensity={0.45} />
      {STACK.map((item) => (
        <Logo key={item.name} {...item} />
      ))}
    </group>
  );
}
