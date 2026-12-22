import type { ReactNode } from "react";

export function Section({
  id,
  eyebrow,
  title,
  lead,
  dark = false,
  tone = "white",
  children,
}: {
  id: string;
  eyebrow?: string;
  title: string;
  lead?: string;
  dark?: boolean;
  tone?: "white" | "paper";
  children: ReactNode;
}) {
  const bg = dark ? "bg-steel text-white" : tone === "paper" ? "bg-paper" : "bg-white";
  return (
    <section id={id} className={`${bg} scroll-mt-20 py-24`}>
      <div className="mx-auto max-w-7xl px-6">
        <div className="max-w-3xl">
          {eyebrow && (
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-accent">
              {eyebrow}
            </p>
          )}
          <h2 className="font-serif text-4xl font-semibold leading-tight text-balance md:text-5xl">
            {title}
          </h2>
          {lead && (
            <p className={`mt-6 text-lg leading-relaxed ${dark ? "text-silver-soft/85" : "text-muted"}`}>
              {lead}
            </p>
          )}
        </div>
        <div className="mt-14">{children}</div>
      </div>
    </section>
  );
}
