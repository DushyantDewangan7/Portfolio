import Link from "next/link";
import { profile } from "@/lib/portfolio";

const links = [
  { href: "/about", label: "About" },
  { href: "/work", label: "Work" },
  { href: "/contact", label: "Contact" },
];

export function MainNav() {
  return (
    <header className="main-nav fixed left-0 right-0 top-0 z-40 px-4 pt-4 md:px-8">
      <nav
        aria-label="Primary"
        className="main-nav__inner glass-line mx-auto flex max-w-[1440px] items-center justify-between gap-3 rounded-lg px-3 py-2 md:px-4"
      >
        <Link
          href="/"
          data-cursor="focus"
          className="main-nav__brand min-w-0 whitespace-nowrap font-[family-name:var(--font-mono)] text-sm font-semibold uppercase text-[var(--ink)]"
        >
          {profile.name}
        </Link>
        <div className="main-nav__links flex shrink-0 items-center gap-1 text-sm text-[var(--muted)]">
          {links.map((link) => (
            <Link
              className="rounded-md px-2 py-2 transition hover:bg-white/10 hover:text-[var(--ink)] md:px-3"
              data-cursor="focus"
              href={link.href}
              key={link.href}
            >
              {link.label}
            </Link>
          ))}
          <a
            className="ml-1 hidden rounded-md border border-[var(--accent)]/50 px-2 py-1.5 text-[var(--accent)] transition hover:bg-[var(--accent)] hover:text-[#04100c] sm:inline-block md:px-3"
            data-cursor="focus"
            href={profile.resume}
            rel="noreferrer"
            target="_blank"
          >
            Resume
          </a>
        </div>
      </nav>
    </header>
  );
}
