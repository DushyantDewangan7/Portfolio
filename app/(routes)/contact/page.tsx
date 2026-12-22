import { ContactForm } from "@/components/sections/ContactForm";
import { InnerPage } from "@/components/sections/InnerPage";
import { profile } from "@/lib/portfolio";

export default function ContactPage() {
  return (
    <InnerPage
      kicker="Contact"
      title="Start with the workflow."
      intro="For backend product work, automation, and AI agent experiments, send a message here or use the direct channels. I read every message within 24 hours."
    >
      <div className="container-grid gap-y-12 border-y border-[var(--line)] py-12">
        <div className="col-span-12 md:col-span-7">
          <p className="section-kicker">Send a message</p>
          <ContactForm className="mt-5" />
        </div>
        <div className="col-span-12 md:col-span-5">
          <p className="section-kicker">Direct channels</p>
          <div className="mt-5">
            {[
              ["Email", profile.email, `mailto:${profile.email}`],
              ["Phone", profile.phone, `tel:${profile.phone.replace(/\s/g, "")}`],
              ["GitHub", "DushyantDewangan7", profile.github],
              ["LinkedIn", "dushyant-dewangan", profile.linkedin],
              ["Resume", "View resume (PDF)", profile.resume],
            ].map(([label, value, href]) => (
              <a
                className="block border-t border-[var(--line)] py-5 transition hover:text-[var(--accent)]"
                href={href}
                key={label}
                {...(href.startsWith("http") ? { rel: "noreferrer", target: "_blank" } : {})}
              >
                <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.12em] text-[var(--muted)]">
                  {label}
                </p>
                <p className="mt-2 break-words text-xl font-semibold">{value}</p>
              </a>
            ))}
          </div>
        </div>
      </div>
    </InnerPage>
  );
}
