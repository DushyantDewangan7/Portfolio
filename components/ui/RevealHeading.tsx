"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const glyphs = "01<>/{}[]AI";

export function RevealHeading({
  children,
  className = "",
}: {
  children: string;
  className?: string;
}) {
  const root = useRef<HTMLHeadingElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const node = root.current;
    if (!node || reduced) return;

    const finalText = children;
    const tweenRef: { current?: gsap.core.Tween } = {};
    tweenRef.current = gsap.fromTo(
      node,
      { y: 34, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.95,
        ease: "expo.out",
        scrollTrigger: { trigger: node, start: "top 84%", once: true },
        onUpdate() {
          if (!tweenRef.current) return;

          const progress = tweenRef.current.progress();
          const count = Math.floor(progress * finalText.length);
          node.textContent = finalText
            .split("")
            .map((letter, index) =>
              letter === " " || index < count
                ? letter
                : glyphs[Math.floor((index * 5 + progress * 41) % glyphs.length)],
            )
            .join("");
        },
        onComplete: () => {
          node.textContent = finalText;
        },
      },
    );

    return () => {
      tweenRef.current?.scrollTrigger?.kill();
      tweenRef.current?.kill();
    };
  }, [children, reduced]);

  return (
    <h2 ref={root} className={className}>
      {children}
    </h2>
  );
}
