import { InnerPage } from "@/components/sections/InnerPage";
import { profile } from "@/lib/portfolio";

export default function ContactPage() {
  return (
    <InnerPage
      kicker="Contact"
      title="Start with the workflow."
      intro="For backend product work, automation, and AI agent experiments, use the direct channels below."
    >
      <div className="container-grid border-y border-[var(--line)] py-12">
        {[
          ["Email", profile.email, `mailto:${profile.email}`],
          ["Phone", profile.phone, `tel:${profile.phone.replace(/\s/g, "")}`],
          ["GitHub", "DushyantDewangan7", profile.github],
          ["LinkedIn", "dushyant-dewangan", profile.linkedin],
        ].map(([label, value, href]) => (
          <a
            className="col-span-12 border-t border-[var(--line)] py-6 transition hover:text-[var(--accent)] md:col-span-6"
            href={href}
            key={label}
          >
            <p className="section-kicker">{label}</p>
            <p className="mt-3 break-words text-2xl font-semibold">{value}</p>
          </a>
        ))}
      </div>
    </InnerPage>
  );
}
