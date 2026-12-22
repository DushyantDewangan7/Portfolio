"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { type Project, projects } from "@/lib/portfolio";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function CaseStudy({ project }: { project: Project }) {
  const root = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const node = root.current;
    if (!node || reduced) return;

    const context = gsap.context(() => {
      gsap.to(".case-hero", {
        yPercent: 18,
        scale: 1.08,
        scrollTrigger: { trigger: node, start: "top top", end: "bottom top", scrub: true },
      });
      gsap.utils.toArray<HTMLElement>(".case-count").forEach((counter) => {
        const total = Number(counter.dataset.total);
        const state = { value: 0 };
        gsap.to(state, {
          value: total,
          duration: 1.1,
          ease: "power2.out",
          scrollTrigger: { trigger: counter, start: "top 82%", once: true },
          onUpdate: () => {
            counter.textContent = `${Math.round(state.value)}${counter.dataset.suffix ?? ""}`;
          },
        });
      });
    }, node);

    return () => context.revert();
  }, [reduced]);

  return (
    <section ref={root} className="min-h-screen pt-24">
      <div className="relative h-[70svh] min-h-[520px] overflow-hidden">
        <Image
          alt="Abstract signal studio representing software systems"
          className="case-hero object-cover"
          fill
          priority
          sizes="100vw"
          src="/textures/signal-studio.webp"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg)] via-black/20 to-black/50" />
        <div className="container-grid absolute inset-x-0 bottom-12">
          <div className="col-span-12 md:col-span-9">
            <p className="section-kicker mb-4">{project.stack.join(" / ")}</p>
            <h1 className="text-[clamp(2.8rem,8vw,9rem)] font-black leading-none">{project.name}</h1>
          </div>
        </div>
      </div>
      {project.image ? (
        <div className="container-grid pt-16">
          <figure className="col-span-12 overflow-hidden rounded-xl border border-[var(--line)] bg-black/40 shadow-[0_30px_80px_rgba(0,0,0,0.45)]">
            <div className="flex items-center gap-2 border-b border-[var(--line)] px-4 py-3">
              <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
              <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
              <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
              {project.href ? (
                <span className="ml-3 truncate font-[family-name:var(--font-mono)] text-xs text-[var(--muted)]">
                  {project.href.replace(/^https?:\/\//, "")}
                </span>
              ) : null}
            </div>
            <Image
              alt={`Screenshot of ${project.name}`}
              className="h-auto w-full"
              height={900}
              sizes="(max-width: 1400px) 100vw, 1400px"
              src={project.image}
              width={1440}
            />
          </figure>
        </div>
      ) : null}
      <div className="container-grid gap-y-10 py-16">
          <div className="col-span-12 md:col-span-4">
          <div className="sticky top-32">
            <p className="text-xl leading-8 text-[var(--muted)]">{project.summary}</p>
            {project.href || project.repo ? (
              <div className="mt-6 flex flex-wrap gap-6">
                {project.href ? (
                  <a
                    className="inline-flex border-b border-[var(--accent)] pb-1 font-semibold text-[var(--accent)] transition hover:text-white"
                    href={project.href}
                    rel="noreferrer"
                    target="_blank"
                  >
                    Visit live site
                    <span aria-hidden className="ml-2">
                      ↗
                    </span>
                  </a>
                ) : null}
                {project.repo ? (
                  <a
                    className="inline-flex border-b border-white/40 pb-1 font-semibold text-white/80 transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
                    href={project.repo}
                    rel="noreferrer"
                    target="_blank"
                  >
                    View repository
                    <span aria-hidden className="ml-2">
                      ↗
                    </span>
                  </a>
                ) : null}
              </div>
            ) : null}
          </div>
        </div>
        <div className="col-span-12 space-y-6 md:col-span-8">
          {project.details.map((detail, index) => (
            <article
              className={`grid min-h-[260px] items-center border-t border-[var(--line)] py-8 ${
                index % 2 ? "md:grid-cols-[1fr_.35fr]" : "md:grid-cols-[.35fr_1fr]"
              }`}
              key={detail}
            >
              <strong className={`${index % 2 ? "md:order-2" : ""} text-7xl text-white/10`}>
                0{index + 1}
              </strong>
              <p className="text-2xl leading-tight md:text-4xl">{detail}</p>
            </article>
          ))}
        </div>
      </div>
      <div className="container-grid border-y border-[var(--line)] py-12">
        {[
          [projects.length.toString(), "selected projects"],
          [project.stack.length.toString(), "core tools"],
          ["200", "DSA problems", "+"],
        ].map(([total, label, suffix]) => (
          <article className="col-span-12 md:col-span-4" key={label}>
            <p
              className="case-count text-6xl font-black text-[var(--accent)]"
              data-suffix={suffix}
              data-total={total}
            >
              0{suffix}
            </p>
            <p className="mt-2 text-[var(--muted)]">{label}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
