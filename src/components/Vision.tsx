import { vision } from "@/content/site";
import { Section } from "./Section";

export function Vision() {
  return (
    <Section id="wizja" no="03" eyebrow="Plany rozwoju" title={vision.title} lead={vision.lead} dark>
      <ol className="grid gap-px overflow-hidden rounded-sm border border-white/10 bg-white/10 md:grid-cols-4">
        {vision.steps.map((s, i) => (
          <li key={s.title} className="bg-ink/80 p-8">
            <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.25em] text-accent">
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-accent text-[11px] text-white">
                {i + 1}
              </span>
              {s.phase}
            </p>
            <h3 className="mt-5 font-serif text-2xl font-semibold">{s.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-silver-soft/75">{s.text}</p>
          </li>
        ))}
      </ol>

      <div className="mt-16 grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:items-center">
        <div>
          <p className="font-serif text-6xl font-semibold text-chrome md:text-7xl">4–5★</p>
          <p className="mt-3 max-w-sm text-silver-soft/80">
            Standard, do którego dążymy: butikowy hotel klasy premium w najlepszym punkcie Gdańska.
          </p>
        </div>
        <ul className="grid gap-4 sm:grid-cols-2">
          {vision.pillars.map((p) => (
            <li key={p} className="flex gap-3 rounded-sm border border-white/10 bg-white/[0.03] p-5 text-sm leading-relaxed">
              <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-accent" aria-hidden />
              {p}
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
