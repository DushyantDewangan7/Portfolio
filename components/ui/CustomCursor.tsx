"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export function CustomCursor() {
  const x = useMotionValue(-80);
  const y = useMotionValue(-80);
  const springX = useSpring(x, { stiffness: 500, damping: 42 });
  const springY = useSpring(y, { stiffness: 500, damping: 42 });
  const [active, setActive] = useState(false);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const coarse = window.matchMedia("(pointer: coarse)");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setEnabled(!coarse.matches && !reduce.matches);
    const move = (event: PointerEvent) => {
      x.set(event.clientX - 12);
      y.set(event.clientY - 12);
      const target = event.target as HTMLElement;
      setActive(Boolean(target.closest("a, button, input, textarea, [data-cursor]")));
    };

    update();
    window.addEventListener("pointermove", move);
    coarse.addEventListener("change", update);
    reduce.addEventListener("change", update);

    return () => {
      window.removeEventListener("pointermove", move);
      coarse.removeEventListener("change", update);
      reduce.removeEventListener("change", update);
    };
  }, [x, y]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[100] h-6 w-6 rounded-full border border-white mix-blend-difference"
      animate={{ scale: active ? 2.6 : 1 }}
      style={{ x: springX, y: springY }}
      transition={{ duration: 0.22 }}
    />
  );
}
