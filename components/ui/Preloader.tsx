"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/gsap";
import { profile } from "@/lib/portfolio";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function Preloader() {
  const root = useRef<HTMLDivElement>(null);
  const count = useRef<HTMLSpanElement>(null);
  const [hidden, setHidden] = useState(false);
  const reduced = useReducedMotion();

  useEffect(() => {
    const node = root.current;
    if (!node) return;

    if (reduced) {
      setHidden(true);
      return;
    }

    document.body.style.visibility = "hidden";
    node.style.visibility = "visible";
    const state = { value: 0 };
    const timeline = gsap.timeline({
      defaults: { ease: "expo.out" },
      onComplete: () => {
        document.body.style.visibility = "visible";
        setHidden(true);
      },
    });

    timeline
      .to(state, {
        value: 100,
        duration: 1.15,
        onUpdate: () => {
          if (count.current) count.current.textContent = `${Math.round(state.value)}`;
        },
      })
      .fromTo(".loader-name", { yPercent: 120 }, { yPercent: 0, duration: 0.72 }, 0.12)
      .to(node, { yPercent: -102, duration: 0.82, ease: "power4.inOut" }, 1.3);

    return () => {
      timeline.kill();
      document.body.style.visibility = "visible";
    };
  }, [reduced]);

  if (hidden) return null;

  return (
    <div
      ref={root}
      role="status"
      aria-label="Loading portfolio"
      className="fixed inset-0 z-[110] flex items-end justify-between overflow-hidden bg-[#050706] p-6 md:p-12"
    >
      <div className="overflow-hidden text-[clamp(2rem,8vw,9rem)] font-black leading-none">
        <div className="loader-name">{profile.name}</div>
      </div>
      <div className="font-[family-name:var(--font-mono)] text-3xl text-[var(--accent)]">
        <span ref={count}>0</span>%
      </div>
    </div>
  );
}
