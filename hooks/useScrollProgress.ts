"use client";

// Shared scroll progress (0..1). Read from useFrame inside the Canvas
// without forcing React re-renders. Equivalent to a zustand store for
// this single primitive value, minus the dependency.
const state = { progress: 0 };

export const scrollProgress = {
  get(): number {
    return state.progress;
  },
  set(p: number): void {
    state.progress = p;
  },
};
