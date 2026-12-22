import { kamienica, building } from "@/content/site";
import { Section } from "./Section";

export function Kamienica() {
  return (
    <Section id="kamienica" eyebrow={building.addressLine} title={kamienica.title} lead={kamienica.lead}>
      <div className="grid gap-14 lg:grid-cols-2">
        <div className="space-y-6 text-base leading-relaxed text-foreground/85 md:text-lg">
          {kamienica.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        <div className="grid gap-px overflow-hidden rounded-sm border border-line bg-line sm:grid-cols-2">
          {kamienica.highlights.map((h) => (
            <div key={h.label} className="bg-white p-7">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">{h.label}</p>
              <p className="mt-3 font-serif text-2xl font-semibold leading-snug">{h.value}</p>
            </div>
          ))}
        </div>
      </div>
      {/* Miejsce na zdjęcia kamienicy – podmień na prawdziwe fotografie */}
      <div className="mt-16 grid gap-4 sm:grid-cols-3" aria-hidden>
        {["Elewacja", "Detal", "Widok na Starówkę"].map((label, i) => (
          <div
            key={label}
            className={`flex aspect-[4/3] items-end rounded-sm border border-line bg-gradient-to-br from-ink via-ink-soft to-[#2a2b31] p-5 ${
              i === 1 ? "sm:translate-y-6" : ""
            }`}
          >
            <span className="text-xs uppercase tracking-[0.2em] text-silver/70">{label} · zdjęcie</span>
          </div>
        ))}
      </div>
    </Section>
  );
}
