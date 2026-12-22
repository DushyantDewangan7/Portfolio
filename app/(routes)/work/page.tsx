import Link from "next/link";
import Image from "next/image";
import { InnerPage } from "@/components/sections/InnerPage";
import { projects } from "@/lib/portfolio";

export default function WorkPage() {
  return (
    <InnerPage
      kicker="Selected work"
      title="Builds with a real backend."
      intro="Grounded RAG, event-driven platforms, agent tooling, real-time products, and trading systems presented as compact case studies."
    >
      <div className="container-grid gap-y-6 border-y border-[var(--line)] py-12">
        {projects.map((project, index) => (
          <Link
            className="glass-line group col-span-12 grid overflow-hidden rounded-lg md:grid-cols-[.9fr_1.1fr]"
            href={`/work/${project.slug}`}
            key={project.slug}
          >
            <div className="relative min-h-[260px] overflow-hidden">
              <Image
                alt={project.image ? `Screenshot of ${project.name}` : ""}
                className={`transition duration-700 group-hover:scale-105 ${
                  project.image ? "object-cover object-left-top" : "object-cover"
                }`}
                fill
                sizes="(max-width: 768px) 100vw, 42vw"
                src={project.image ?? "/textures/signal-studio.webp"}
              />
            </div>
            <div className="p-6 md:p-9">
              <p className="section-kicker">0{index + 1}</p>
              <h2 className="mt-4 text-3xl font-bold md:text-5xl">{project.name}</h2>
              <p className="mt-4 max-w-xl leading-7 text-[var(--muted)]">{project.summary}</p>
              <p className="mt-6 text-sm text-[var(--accent)]">{project.stack.join(" / ")}</p>
            </div>
          </Link>
        ))}
      </div>
    </InnerPage>
  );
}
