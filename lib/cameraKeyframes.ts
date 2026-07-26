import * as THREE from "three";

export type CameraKeyframe = {
  id: string;
  position: [number, number, number];
  lookAt: [number, number, number];
};

export const SCENES = {
  hero: 0,
  about: 1,
  stack: 2,
  projects: 3,
  contact: 4,
} as const;

export const cameraKeyframes: CameraKeyframe[] = [
  { id: "hero",     position: [-2, 0.5, 14],    lookAt: [3, 0, 0] },
  { id: "about",    position: [-6, 4, 55],      lookAt: [10, -2, 95] },
  { id: "stack",    position: [4, 2, 105],      lookAt: [-2, 0, 145] },
  { id: "projects", position: [0, 1.5, 175],    lookAt: [0, 0, 210] },
  { id: "contact",  position: [-4, 0, 213.5],   lookAt: [2, 0, 210] },
];

export const TOTAL_SCROLL_PX = 5200;

export function sampleCameraAt(progress: number, target: THREE.Vector3, look: THREE.Vector3) {
  const segments = cameraKeyframes.length - 1;
  const clamped = Math.min(Math.max(progress, 0), 1);
  const scaled = clamped * segments;
  const i = Math.min(Math.floor(scaled), segments - 1);
  const t = scaled - i;
  const a = cameraKeyframes[i];
  const b = cameraKeyframes[i + 1];

  const e = t * t * (3 - 2 * t);

  target.set(
    a.position[0] + (b.position[0] - a.position[0]) * e,
    a.position[1] + (b.position[1] - a.position[1]) * e,
    a.position[2] + (b.position[2] - a.position[2]) * e,
  );
  look.set(
    a.lookAt[0] + (b.lookAt[0] - a.lookAt[0]) * e,
    a.lookAt[1] + (b.lookAt[1] - a.lookAt[1]) * e,
    a.lookAt[2] + (b.lookAt[2] - a.lookAt[2]) * e,
  );
}
