import { kamienica, building } from "@/content/site";
import { Section } from "./Section";
import { Reveal } from "./Reveal";
import { Gallery } from "./Gallery";

export function Kamienica() {
  return (
    <Section id="kamienica" no="02" eyebrow={building.addressLine} title={kamienica.title} lead={kamienica.lead}>
      <div className="grid gap-14 lg:grid-cols-2">
        <Reveal>
          <div className="space-y-6 text-base leading-relaxed text-foreground/85 md:text-lg">
            {kamienica.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </Reveal>
        <Reveal delay={120}>
          <div className="card-shadow grid gap-px overflow-hidden rounded-sm border border-line bg-line sm:grid-cols-2">
            {kamienica.highlights.map((h) => (
              <div key={h.label} className="bg-white p-7 transition hover:bg-paper">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">{h.label}</p>
                <p className="mt-3 font-serif text-2xl font-semibold leading-snug">{h.value}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
      <Reveal className="mt-16 md:mt-20">
        <Gallery />
      </Reveal>
    </Section>
  );
}
