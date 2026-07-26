import { InnerPage } from "@/components/sections/InnerPage";
import { experience, stackGroups } from "@/lib/portfolio";

export default function AboutPage() {
  return (
    <InnerPage
      kicker="About"
      title="Engineer for the operational layer."
      intro="Dushyant works across backend services, automation, and practical frontend delivery, with a current focus on autonomous AI agents."
    >
      <div className="container-grid border-y border-[var(--line)] py-12">
        <div className="col-span-12 md:col-span-5">
          <h2 className="text-2xl font-semibold">Experience</h2>
        </div>
        <div className="col-span-12 grid gap-4 md:col-span-7">
          {experience.map((item) => (
            <article className="glass-line rounded-lg p-5" key={item.company}>
              <p className="section-kicker">{item.range}</p>
              <h3 className="mt-3 text-2xl font-bold">
                {item.role} at {item.company}
              </h3>
              <p className="mt-3 leading-7 text-[var(--muted)]">{item.focus}</p>
            </article>
          ))}
        </div>
      </div>
      <div className="container-grid py-12">
        <div className="col-span-12 md:col-span-5">
          <h2 className="text-2xl font-semibold">Working stack</h2>
        </div>
        <div className="col-span-12 grid gap-3 md:col-span-7 md:grid-cols-2">
          {stackGroups.map((group) => (
            <article className="border-t border-[var(--line)] py-4" key={group.label}>
              <h3 className="font-[family-name:var(--font-mono)] text-sm text-[var(--accent)]">
                {group.label}
              </h3>
              <p className="mt-3 text-lg text-[var(--muted)]">{group.items.join(" / ")}</p>
            </article>
          ))}
        </div>
      </div>
    </InnerPage>
  );
}
