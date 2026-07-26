"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { MouseEvent, ReactNode } from "react";
import Link from "next/link";

export function MagneticButton({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 220, damping: 18 });
  const springY = useSpring(y, { stiffness: 220, damping: 18 });

  const move = (event: MouseEvent<HTMLAnchorElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    x.set((event.clientX - rect.left - rect.width / 2) * 0.22);
    y.set((event.clientY - rect.top - rect.height / 2) * 0.22);
  };

  return (
    <motion.div style={{ x: springX, y: springY }}>
      <Link
        href={href}
        onMouseMove={move}
        onMouseLeave={() => {
          x.set(0);
          y.set(0);
        }}
        data-cursor="focus"
        className="inline-flex items-center gap-3 rounded-md border border-[var(--accent)] bg-[var(--accent)] px-5 py-3 font-semibold !text-[#04100c] shadow-[0_0_38px_rgba(67,230,189,.24)] transition hover:bg-white"
      >
        {children}
      </Link>
    </motion.div>
  );
}
