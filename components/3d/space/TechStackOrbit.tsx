"use client";

import { Float, Html } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { useReducedMotion } from "@/hooks/useReducedMotion";

type StackItem = {
  name: string;
  color: string;
  url: string;
};

// The working stack, from the resume's skills. Inner ring first, then the outer ring.
const STACK: StackItem[] = [
  { name: "TypeScript", color: "#3178C6", url: "/logos/typescript.svg" },
  { name: "Node.js",    color: "#5FA04E", url: "/logos/nodedotjs.svg" },
  { name: "Python",     color: "#3776AB", url: "/logos/python.svg" },
  { name: "React",      color: "#61DAFB", url: "/logos/react.svg" },
  { name: "PostgreSQL", color: "#4169E1", url: "/logos/postgresql.svg" },
  { name: "Redis",      color: "#FF4438", url: "/logos/redis.svg" },
  { name: "JavaScript", color: "#F7DF1E", url: "/logos/javascript.svg" },
  { name: "Java",       color: "#ED8B00", url: "/logos/openjdk.svg" },
  { name: "Express",    color: "#FFFFFF", url: "/logos/express.svg" },
  { name: "FastAPI",    color: "#009688", url: "/logos/fastapi.svg" },
  { name: "Next.js",    color: "#FFFFFF", url: "/logos/nextdotjs.svg" },
  { name: "Tailwind",   color: "#06B6D4", url: "/logos/tailwindcss.svg" },
  { name: "MongoDB",    color: "#47A248", url: "/logos/mongodb.svg" },
  { name: "MySQL",      color: "#6AA2D8", url: "/logos/mysql.svg" },
  { name: "Socket.io",  color: "#FFFFFF", url: "/logos/socketdotio.svg" },
  { name: "Docker",     color: "#2496ED", url: "/logos/docker.svg" },
  { name: "AWS",        color: "#FF9900", url: "/logos/amazonwebservices.svg" },
  { name: "Git",        color: "#F05032", url: "/logos/git.svg" },
];

const INNER_COUNT = 6;

// Ring sizes and placement are in units of the camera-facing plane through the scene
// centre (about 32 units from the camera, so 1 unit ≈ 25px on a 900px-tall screen).
const LAYOUT = {
  center: [14, 0] as const, // right of the text card
  inner: [4.6, 3.6] as const,
  outer: [9.8, 7.6] as const,
  logo: 2,
};

type Props = {
  position?: [number, number, number];
  /** Where the scene's camera sits, so the rings can face it. */
  facing?: [number, number, number];
};

// Draws a single-colour Simple Icons SVG into a texture, tinted with the brand colour.
function useLogoTexture(url: string, color: string) {
  const [texture, setTexture] = useState<THREE.CanvasTexture | null>(null);

  useEffect(() => {
    let cancelled = false;
    let made: THREE.CanvasTexture | null = null;

    fetch(url)
      .then((response) => response.text())
      .then((svg) => {
        const tinted = svg.replace("<svg ", `<svg fill="${color}" width="256" height="256" `);
        const image = new Image();
        image.onload = () => {
          if (cancelled) return;
          const canvas = document.createElement("canvas");
          canvas.width = canvas.height = 256;
          canvas.getContext("2d")?.drawImage(image, 0, 0, 256, 256);
          made = new THREE.CanvasTexture(canvas);
          made.colorSpace = THREE.SRGBColorSpace;
          made.anisotropy = 4;
          setTexture(made);
        };
        image.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(tinted)}`;
      })
      .catch(() => {});

    return () => {
      cancelled = true;
      made?.dispose();
    };
  }, [url, color]);

  return texture;
}

// A logo badge: dark disc, brand-coloured rim, and the logo itself. Flat and unlit, so it
// reads clearly at any distance and costs a handful of triangles.
function LogoBadge({ url, color, hover }: { url: string; color: string; hover: boolean }) {
  const texture = useLogoTexture(url, color);

  return (
    <>
      <mesh>
        <circleGeometry args={[0.78, 48]} />
        <meshBasicMaterial color="#0a0e14" toneMapped={false} />
      </mesh>
      <mesh position={[0, 0, 0.001]}>
        <ringGeometry args={[0.74, 0.8, 64]} />
        <meshBasicMaterial color={color} toneMapped={false} />
      </mesh>
      {texture ? (
        <mesh position={[0, 0, 0.002]} scale={hover ? 1.06 : 1}>
          <planeGeometry args={[0.92, 0.92]} />
          <meshBasicMaterial map={texture} transparent toneMapped={false} depthWrite={false} />
        </mesh>
      ) : null}
    </>
  );
}

type LogoProps = StackItem & {
  angle: number;
  radius: readonly [number, number];
  speed: number;
  size: number;
  still: boolean;
};

function Logo({ url, color, name, angle, radius, speed, size, still }: LogoProps) {
  const [hover, setHover] = useState(false);
  const slot = useRef<THREE.Group>(null);
  const ref = useRef<THREE.Group>(null);
  const target = useMemo(() => new THREE.Vector3(), []);

  useFrame(({ clock }) => {
    if (slot.current) {
      const a = angle + (still ? 0 : clock.elapsedTime * speed);
      slot.current.position.set(Math.cos(a) * radius[0], Math.sin(a) * radius[1], 0);
    }
    if (ref.current) {
      const t = hover ? size * 1.3 : size;
      ref.current.scale.lerp(target.set(t, t, t), 0.15);
    }
  });

  return (
    <group ref={slot}>
      <Float speed={1.5} rotationIntensity={0.25} floatIntensity={0.6}>
        <group
          ref={ref}
          scale={size}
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
          <LogoBadge url={url} color={color} hover={hover} />
          {hover && (
            <Html position={[0, -1.05, 0]} center style={{ pointerEvents: "none" }}>
              <div
                style={{
                  background: "rgba(0,0,0,0.75)",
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
    </group>
  );
}

export default function TechStackOrbit({
  position = [-2, 0, 145],
  facing = [4, 2, 105],
}: Props) {
  const plane = useRef<THREE.Group>(null);
  const still = useReducedMotion();
  const layout = LAYOUT;

  // Turn the rings' plane toward the camera so local x/y read as screen right/up.
  useLayoutEffect(() => {
    const group = plane.current;
    if (!group) return;
    group.updateWorldMatrix(true, false);
    group.lookAt(...facing);
  }, [facing]);

  const outerCount = STACK.length - INNER_COUNT;

  return (
    <group position={position}>
      <group ref={plane}>
        <group position={[layout.center[0], layout.center[1], 0]}>
          {STACK.map((item, index) => {
            const inner = index < INNER_COUNT;
            const slot = inner ? index : index - INNER_COUNT;
            const count = inner ? INNER_COUNT : outerCount;
            return (
              <Logo
                key={item.name}
                {...item}
                angle={(slot / count) * Math.PI * 2 + (inner ? 0 : Math.PI / count)}
                radius={inner ? layout.inner : layout.outer}
                size={layout.logo}
                speed={inner ? 0.07 : -0.045}
                still={still}
              />
            );
          })}
        </group>
      </group>
    </group>
  );
}
