import Link from "next/link";
import { ReactNode } from "react";

export function InnerPage({
  kicker,
  title,
  intro,
  children,
}: {
  kicker: string;
  title: string;
  intro: string;
  children: ReactNode;
}) {
  return (
    <section className="min-h-screen pt-32">
      <div className="container-grid pb-16 pt-12">
        <div className="col-span-12 md:col-span-8">
          <p className="section-kicker mb-5">{kicker}</p>
          <h1 className="text-[clamp(2.6rem,7vw,8rem)] font-black leading-[0.94]">{title}</h1>
          <p className="mt-7 max-w-3xl text-lg leading-8 text-[var(--muted)] md:text-2xl">
            {intro}
          </p>
        </div>
      </div>
      {children}
      <div className="container-grid pb-20 pt-10">
        <Link className="col-span-12 text-[var(--accent)]" href="/">
          Back to home
        </Link>
      </div>
    </section>
  );
}
