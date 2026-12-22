import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

export function Section({
  id,
  no,
  eyebrow,
  title,
  lead,
  dark = false,
  tone = "white",
  children,
}: {
  id: string;
  no?: string;
  eyebrow?: string;
  title: string;
  lead?: string;
  dark?: boolean;
  tone?: "white" | "paper";
  children: ReactNode;
}) {
  const bg = dark ? "bg-steel text-white" : tone === "paper" ? "bg-paper" : "bg-white";
  return (
    <section id={id} className={`${bg} scroll-mt-20 py-24 md:py-32`}>
      <div className="mx-auto max-w-7xl px-6">
        <Reveal>
          <div className="grid gap-6 md:grid-cols-[6rem_1fr]">
            {no && (
              <p className={`section-no pt-2 font-serif text-sm ${dark ? "text-silver/60" : "text-muted"}`}>{no}</p>
            )}
            <div className="max-w-3xl">
              {eyebrow && (
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-accent">{eyebrow}</p>
              )}
              <h2 className="font-serif text-4xl font-semibold leading-tight text-balance md:text-5xl lg:text-6xl">
                {title}
              </h2>
              <div className="rule-accent mt-6" aria-hidden />
              {lead && (
                <p className={`mt-6 text-lg leading-relaxed md:text-xl ${dark ? "text-silver-soft/85" : "text-muted"}`}>
                  {lead}
                </p>
              )}
            </div>
          </div>
        </Reveal>
        <div className="mt-14 md:mt-20">{children}</div>
      </div>
    </section>
  );
}
