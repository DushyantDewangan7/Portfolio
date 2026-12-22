"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import type { FormEvent } from "react";
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { experience, featuredProjects, profile, projects, stackGroups } from "@/lib/portfolio";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { TOTAL_SCROLL_PX } from "@/lib/cameraKeyframes";

const SpaceScene = dynamic(() => import("@/components/3d/space/SpaceScene"), {
  ssr: false,
  loading: () => <div className="absolute inset-0 bg-[#000005]" />,
});

// Strict non-overlapping fade ranges (in normalized scroll progress 0..1).
// Each panel is fully out before the next begins fading in.
const RANGES: { in: [number, number]; out: [number, number] }[] = [
  { in: [-0.05, 0.00], out: [0.15, 0.20] }, // Hero starts visible
  { in: [0.22, 0.27], out: [0.37, 0.42] }, // About
  { in: [0.44, 0.49], out: [0.59, 0.64] }, // Stack
  { in: [0.66, 0.71], out: [0.81, 0.86] }, // Projects
  { in: [0.88, 0.93], out: [1.50, 2.00] }, // Contact — stays visible to end of scroll
];

function HeroOverlay() {
  const root = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  useEffect(() => {
    const node = root.current;
    if (!node || reduced) return;
    const ctx = gsap.context(() => {
      const letters = gsap.utils.toArray<HTMLElement>(".hero-letter", node);
      gsap.fromTo(
        letters,
        { opacity: 0, yPercent: 115, rotateX: -72 },
        {
          opacity: 1,
          yPercent: 0,
          rotateX: 0,
          duration: 1.1,
          ease: "expo.out",
          stagger: 0.025,
          delay: 0.35,
        },
      );
    }, node);
    return () => ctx.revert();
  }, [reduced]);

  const headline = "Systems that think, move, and ship.";

  return (
    <div ref={root} className="relative h-full w-full">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 30% 45%, rgba(0,0,0,0.0) 0%, rgba(0,0,0,0.55) 45%, rgba(0,0,0,0.85) 100%)",
        }}
      />
      <div className="overlay-container overlay-container--hero">
        <div className="overlay-content">
          <p className="hero-kicker section-kicker mb-5">
            {profile.title} / backend / agentic AI
          </p>
          <h1
            aria-label={headline}
            className="hero-heading flex flex-wrap gap-x-[0.22em] overflow-hidden text-[clamp(2.4rem,6.4vw,6.5rem)] font-black leading-[0.92] text-white"
            style={{ textShadow: "0 2px 20px rgba(0,0,0,0.6)" }}
          >
            {headline.split(" ").map((word, wordIndex) => (
              <span aria-hidden className="inline-flex whitespace-nowrap" key={`${word}-${wordIndex}`}>
                {word.split("").map((char, charIndex) => (
                  <span
                    className="hero-letter inline-block"
                    key={`${char}-${wordIndex}-${charIndex}`}
                  >
                    {char}
                  </span>
                ))}
              </span>
            ))}
          </h1>
          <p className="hero-pitch hero-summary mt-7 rounded-md bg-black/55 p-4 text-base text-[var(--muted)] backdrop-blur-md ring-1 ring-white/10 md:text-lg">
            {profile.pitch}
          </p>
        </div>
      </div>
      <div className="hero-scroll-cue pointer-events-none absolute bottom-10 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-3 whitespace-nowrap font-[family-name:var(--font-mono)] text-xs uppercase text-[var(--muted)]">
        Scroll to enter the void
        <span className="h-14 w-px bg-gradient-to-b from-[var(--accent)] to-transparent" />
      </div>
    </div>
  );
}

function AboutOverlay() {
  return (
    <div className="relative h-full w-full">
      <div className="overlay-container overlay-container--about-mobile">
        <div className="overlay-content overlay-content--about">
          <div className="about-panel rounded-xl bg-black/55 p-6 ring-1 ring-white/10 md:p-9">
            <p className="section-kicker mb-3">01 / Approaching the galaxy</p>
            <h2
              className="about-heading text-3xl font-bold leading-tight text-white md:text-5xl"
              style={{ textShadow: "0 2px 14px rgba(0,0,0,0.55)" }}
            >
              Backend rigor with product range.
            </h2>
            <p className="about-copy mt-5 text-base leading-7 text-[var(--muted)] md:text-lg">
              I build APIs that stay legible under load, agents that move ops into execution, and
              full-stack surfaces that survive real-time and analytics pressure.
            </p>
            <div className="about-experience mt-6 grid gap-3">
              {experience.map((item) => (
                <article
                  key={item.company}
                  className="about-experience-card rounded-lg border border-white/10 bg-white/[0.04] p-4"
                >
                  <p className="font-[family-name:var(--font-mono)] text-xs text-[var(--accent)]">
                    {item.range}
                  </p>
                  <h3 className="mt-2 text-lg font-semibold text-white">
                    {item.role} / {item.company}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-[var(--muted)]">{item.focus}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function StackOverlay() {
  return (
    <div className="relative h-full w-full">
      <div className="overlay-container overlay-container--stack-mobile">
        <div className="overlay-content overlay-content--stack">
          <div className="stack-card rounded-xl bg-black/55 p-6 ring-1 ring-white/10 md:p-8">
            <p className="section-kicker mb-3">02 / Inside the galaxy</p>
            <h2
              className="text-3xl font-bold text-white md:text-4xl"
              style={{ textShadow: "0 2px 14px rgba(0,0,0,0.55)" }}
            >
              Tools with a job to do.
            </h2>
            <p className="stack-copy mt-4 text-sm leading-6 text-[var(--muted)]">
              The logos orbiting beside you are the working stack — hover one to read its name.
            </p>
            <dl className="stack-groups mt-5 grid gap-x-6 gap-y-3 sm:grid-cols-2">
              {stackGroups.map((group) => (
                <div key={group.label}>
                  <dt className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.12em] text-[var(--accent)]">
                    {group.label}
                  </dt>
                  <dd className="mt-1.5 flex flex-wrap gap-1.5">
                    {group.items.map((item) => (
                      <span
                        className="rounded border border-white/12 bg-white/[0.03] px-2 py-0.5 text-xs text-white/80"
                        key={item}
                      >
                        {item}
                      </span>
                    ))}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </div>
  );
}

function ProjectsOverlay() {
  return (
    <div className="relative h-full w-full" id="work">
      <div className="overlay-container overlay-container--full overlay-container--projects-mobile">
        <div className="overlay-content overlay-content--wide overlay-content--projects">
          <p className="section-kicker mb-3">03 / Orbit of Earth</p>
          <h2
            className="text-3xl font-bold text-white md:text-5xl"
            style={{ textShadow: "0 2px 14px rgba(0,0,0,0.55)" }}
          >
            Products under pressure.
          </h2>
          <div className="projects-grid mt-7 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {featuredProjects.map((project, index) => (
              <article
                key={project.slug}
                className="project-card group flex flex-col justify-between rounded-xl border border-white/12 bg-black/55 p-5 transition hover:border-[var(--accent)]/60"
              >
                <div>
                  <p className="font-[family-name:var(--font-mono)] text-xs text-[var(--highlight)]">
                    0{index + 1}
                  </p>
                  <h3 className="mt-3 text-xl font-bold text-white">{project.name}</h3>
                  <p className="mt-3 text-sm leading-6 text-[var(--muted)]">{project.summary}</p>
                </div>
                <div className="mt-5">
                  <div className="mb-4 flex flex-wrap gap-1.5">
                    {project.stack.map((item) => (
                      <span
                        className="rounded border border-white/12 px-2 py-0.5 text-[10px] uppercase tracking-wide text-white/70"
                        key={item}
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                  <Link
                    className="inline-flex items-center gap-2 border-b border-[var(--accent)] pb-1 text-sm font-semibold text-[var(--accent)] transition group-hover:text-white"
                    data-cursor="focus"
                    href={`/work/${project.slug}`}
                  >
                    Open case study <span aria-hidden>+</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
          {projects.length > featuredProjects.length ? (
            <Link
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-white/80 transition hover:text-[var(--accent)]"
              data-cursor="focus"
              href="/work"
            >
              See all {projects.length} projects <span aria-hidden>→</span>
            </Link>
          ) : null}
        </div>
      </div>
    </div>
  );
}

function ContactOverlay() {
  const [time, setTime] = useState("");
  const [submissionState, setSubmissionState] = useState<"idle" | "sending" | "success" | "error">(
    "idle",
  );
  const [submissionMessage, setSubmissionMessage] = useState("");

  useEffect(() => {
    const update = () =>
      setTime(
        new Intl.DateTimeFormat("en-IN", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          timeZone: "Asia/Kolkata",
        }).format(new Date()),
      );
    update();
    const id = window.setInterval(update, 1000);
    return () => window.clearInterval(id);
  }, []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);

    setSubmissionState("sending");
    setSubmissionMessage("");

    try {
      const response = await fetch("/api/contact", {
        body: JSON.stringify({
          company: formData.get("company"),
          email: formData.get("email"),
          message: formData.get("message"),
          name: formData.get("name"),
        }),
        headers: { "Content-Type": "application/json" },
        method: "POST",
      });
      const result = (await response.json()) as { message?: string };

      if (!response.ok) {
        throw new Error(result.message || "The message could not be sent.");
      }

      form.reset();
      setSubmissionState("success");
      setSubmissionMessage(result.message || "Thanks — your message has been sent.");
    } catch (error) {
      setSubmissionState("error");
      setSubmissionMessage(
        error instanceof Error ? error.message : "The message could not be sent.",
      );
    }
  }

  return (
    <div className="pointer-events-none relative h-full w-full">
      {/* Split-screen layout via shared container: form on left, Earth on right (in 3D).
          Mobile: form anchored to bottom of the cell, Earth fills top 40vh through the camera frame. */}
      <div className="overlay-container overlay-container--contact-mobile">
        <div className="overlay-content overlay-content--contact relative z-10">
          <p
            className="contact-kicker mb-6 text-left font-[family-name:var(--font-mono)] text-[13px] uppercase tracking-[0.1em] text-[var(--accent)]"
          >
            04 / LANDED
          </p>
          <h2
            className="contact-heading text-left text-4xl font-bold text-white md:text-5xl"
            style={{ textShadow: "0 2px 14px rgba(0,0,0,0.6)" }}
          >
            Let&rsquo;s build something.
          </h2>
          <p className="contact-copy mt-5 text-left text-base leading-7 text-[var(--muted)] md:text-lg">
            Got a hard problem? An agentic workflow that needs to ship? Drop a line — I read every
            message within 24 hours.
          </p>
          <form
            className="contact-form mt-7 grid w-full gap-3 rounded-2xl border border-white/[0.08] p-8 text-left"
            style={{
              background: "rgba(10, 12, 20, 0.92)",
              boxShadow: "0 20px 60px rgba(0, 0, 0, 0.5)",
            }}
            onSubmit={handleSubmit}
          >
            <label className="sr-only" aria-hidden>
              Company
              <input autoComplete="off" name="company" tabIndex={-1} />
            </label>
            <label className="relative">
              <input
                autoComplete="name"
                className="contact-field peer h-14 w-full rounded-lg border border-white/[0.12] bg-white/[0.03] px-4 pt-5 text-[15px] text-white outline-none transition focus:border-[var(--accent)]"
                maxLength={100}
                name="name"
                placeholder=" "
                required
              />
              <span className="pointer-events-none absolute left-4 top-4 text-sm text-[var(--muted)] transition peer-focus:top-1.5 peer-focus:text-xs peer-valid:top-1.5 peer-valid:text-xs">
                Name
              </span>
            </label>
            <label className="relative">
              <input
                autoComplete="email"
                className="contact-field peer h-14 w-full rounded-lg border border-white/[0.12] bg-white/[0.03] px-4 pt-5 text-[15px] text-white outline-none transition focus:border-[var(--accent)]"
                maxLength={254}
                name="email"
                placeholder=" "
                required
                type="email"
              />
              <span className="pointer-events-none absolute left-4 top-4 text-sm text-[var(--muted)] transition peer-focus:top-1.5 peer-focus:text-xs peer-valid:top-1.5 peer-valid:text-xs">
                Email
              </span>
            </label>
            <label className="relative">
              <textarea
                className="contact-textarea peer min-h-28 w-full rounded-lg border border-white/[0.12] bg-white/[0.03] px-4 pt-6 text-[15px] text-white outline-none transition focus:border-[var(--accent)]"
                maxLength={5000}
                name="message"
                placeholder=" "
                required
              />
              <span className="pointer-events-none absolute left-4 top-4 text-sm text-[var(--muted)] transition peer-focus:top-1.5 peer-focus:text-xs peer-valid:top-1.5 peer-valid:text-xs">
                Project
              </span>
            </label>
            <button
              className="contact-submit mt-1 rounded-lg border border-[var(--accent)] bg-[var(--accent)] px-5 py-3 font-semibold text-[#04100c] shadow-[0_0_38px_rgba(67,230,189,.24)] transition hover:bg-white disabled:cursor-wait disabled:opacity-60"
              data-cursor="focus"
              disabled={submissionState === "sending"}
              type="submit"
            >
              {submissionState === "sending" ? "Sending…" : "Send signal"}
            </button>
            {submissionMessage ? (
              <p
                aria-live="polite"
                className={`contact-status text-sm ${
                  submissionState === "success" ? "text-[var(--accent)]" : "text-[#ff9a7d]"
                }`}
                role="status"
              >
                {submissionMessage}
              </p>
            ) : null}
          </form>
          <div className="contact-links mt-6 flex flex-wrap items-center gap-5 text-sm font-semibold text-white">
            <motion.a
              whileHover={{ skewX: -10, x: 6 }}
              href={profile.github}
              rel="noreferrer"
              target="_blank"
            >
              GitHub
            </motion.a>
            <motion.a
              whileHover={{ skewX: -10, x: 6 }}
              href={profile.linkedin}
              rel="noreferrer"
              target="_blank"
            >
              LinkedIn
            </motion.a>
            <motion.a
              className="break-all"
              whileHover={{ skewX: -10, x: 6 }}
              href={`mailto:${profile.email}`}
            >
              {profile.email}
            </motion.a>
          </div>
          <p className="contact-time mt-3 font-[family-name:var(--font-mono)] text-xs text-[var(--muted)]">
            Bhopal local time — <span className="text-white">{time}</span>
          </p>
        </div>
      </div>
      {/* Subtle marquee — non-interactive, low opacity so it doesn't fight the form */}
      <div className="contact-marquee pointer-events-none absolute inset-x-0 bottom-0 overflow-hidden pb-6">
        <div className="flex w-max min-w-full animate-[marquee_28s_linear_infinite] gap-10 whitespace-nowrap text-[clamp(1rem,2.6vw,2rem)] font-black uppercase leading-none text-white/15">
          <span>Ship systems</span>
          <span>Agentic workflows</span>
          <span>Realtime products</span>
          <span aria-hidden>Ship systems</span>
          <span aria-hidden>Agentic workflows</span>
          <span aria-hidden>Realtime products</span>
        </div>
      </div>
    </div>
  );
}

function ScrollOverlays({ triggerSelector }: { triggerSelector: string }) {
  const root = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;
    const node = root.current;
    if (!node) return;
    const trigger = document.querySelector(triggerSelector) as HTMLElement | null;
    if (!trigger) return;

    const panels = Array.from(node.querySelectorAll<HTMLElement>(".scene-overlay"));

    const apply = (progress: number) => {
      panels.forEach((panel, i) => {
        const r = RANGES[i];
        let opacity = 0;
        if (progress < r.in[0]) opacity = 0;
        else if (progress < r.in[1]) opacity = (progress - r.in[0]) / (r.in[1] - r.in[0]);
        else if (progress < r.out[0]) opacity = 1;
        else if (progress < r.out[1]) opacity = 1 - (progress - r.out[0]) / (r.out[1] - r.out[0]);
        else opacity = 0;

        panel.style.opacity = String(opacity);
        panel.style.visibility = opacity > 0.01 ? "visible" : "hidden";
        panel.style.pointerEvents = opacity > 0.5 ? "auto" : "none";
      });
    };

    // initial paint (before any scroll)
    apply(0);

    const st = ScrollTrigger.create({
      trigger,
      start: "top top",
      end: () => `+=${TOTAL_SCROLL_PX}`,
      scrub: true,
      onUpdate: (self) => apply(self.progress),
    });

    return () => st.kill();
  }, [reduced, triggerSelector]);

  return (
    <div ref={root} className="pointer-events-none fixed inset-0 z-20">
      <div className="scene-overlay absolute inset-0" style={{ opacity: 1, visibility: "visible" }}>
        <HeroOverlay />
      </div>
      <div className="scene-overlay absolute inset-0" style={{ opacity: 0, visibility: "hidden", pointerEvents: "none" }}>
        <AboutOverlay />
      </div>
      <div className="scene-overlay absolute inset-0" style={{ opacity: 0, visibility: "hidden", pointerEvents: "none" }}>
        <StackOverlay />
      </div>
      <div className="scene-overlay absolute inset-0" style={{ opacity: 0, visibility: "hidden", pointerEvents: "none" }}>
        <ProjectsOverlay />
      </div>
      <div className="scene-overlay absolute inset-0" style={{ opacity: 0, visibility: "hidden", pointerEvents: "none" }}>
        <ContactOverlay />
      </div>
    </div>
  );
}

function ReducedFallback() {
  return (
    <div className="relative bg-[#01020a] text-white">
      <section className="relative flex min-h-[80vh] items-center px-6 py-24 md:px-12">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(67,230,189,0.2),transparent_55%),radial-gradient(circle_at_70%_70%,rgba(255,123,85,0.18),transparent_55%)]" />
        <div className="relative max-w-4xl">
          <p className="section-kicker mb-5">{profile.title}</p>
          <h1 className="text-4xl font-black md:text-7xl">Systems that think, move, and ship.</h1>
          <p className="mt-6 max-w-2xl text-[var(--muted)] md:text-xl">{profile.pitch}</p>
        </div>
      </section>
      <section className="px-6 py-20 md:px-12">
        <h2 className="text-3xl font-bold md:text-5xl">Backend rigor with product range.</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {experience.map((item) => (
            <article key={item.company} className="glass-line rounded-lg p-5">
              <p className="text-xs text-[var(--accent)]">{item.range}</p>
              <h3 className="mt-2 text-xl font-semibold">{item.role} / {item.company}</h3>
              <p className="mt-3 text-sm text-[var(--muted)]">{item.focus}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="px-6 py-20 md:px-12">
        <h2 className="text-3xl font-bold md:text-5xl">Tools with a job to do.</h2>
        <div className="mt-6 flex flex-wrap gap-2">
          {stackGroups.flatMap((g) =>
            g.items.map((it) => (
              <span key={`${g.label}-${it}`} className="glass-line rounded-md px-3 py-2 text-sm">
                {it}
              </span>
            )),
          )}
        </div>
      </section>
      <section className="px-6 py-20 md:px-12">
        <h2 className="text-3xl font-bold md:text-5xl">Products under pressure.</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {projects.map((p) => (
            <Link
              key={p.slug}
              href={`/work/${p.slug}`}
              className="glass-line block rounded-lg p-5 transition hover:border-[var(--accent)]"
            >
              <h3 className="text-xl font-semibold">{p.name}</h3>
              <p className="mt-3 text-sm text-[var(--muted)]">{p.summary}</p>
            </Link>
          ))}
        </div>
      </section>
      <section className="px-6 py-20 md:px-12">
        <h2 className="text-3xl font-bold md:text-5xl">Bring a hard workflow.</h2>
        <p className="mt-4 text-[var(--muted)]">
          <a className="text-[var(--accent)] underline" href={`mailto:${profile.email}`}>
            {profile.email}
          </a>
        </p>
      </section>
    </div>
  );
}

export function HomeExperience() {
  const reduced = useReducedMotion();
  const triggerId = "space-journey";

  if (reduced) {
    return <ReducedFallback />;
  }

  return (
    <div className="relative">
      <div className="fixed inset-0 z-0">
        <SpaceScene triggerSelector={`#${triggerId}`} />
      </div>

      <div
        id={triggerId}
        className="relative z-10"
        style={{ height: `calc(${TOTAL_SCROLL_PX}px + 100vh)` }}
        aria-hidden
      />

      <ScrollOverlays triggerSelector={`#${triggerId}`} />
    </div>
  );
}
