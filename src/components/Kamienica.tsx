import { kamienica, building } from "@/content/site";
import { Section } from "./Section";
import { Gallery } from "./Gallery";
import { Elevation } from "./Elevation";

export function Kamienica() {
  return (
    <Section id="kamienica" no="02" eyebrow={building.addressLine} title={kamienica.title} lead={kamienica.lead} tone="dark">
      <div className="grid gap-16 lg:grid-cols-12">
        <div className="space-y-6 text-[1.0625rem] leading-[1.8] text-porcelain/75 lg:col-span-5 lg:col-start-4">
          {kamienica.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        <dl className="lg:col-span-3 lg:col-start-10">
          {kamienica.highlights.map((h) => (
            <div key={h.label} className="hair-t-dark py-5">
              <dt className="label text-porcelain/45">{h.label}</dt>
              <dd className="mt-2 font-serif text-xl font-light leading-snug text-porcelain md:text-[1.375rem]">{h.value}</dd>
            </div>
          ))}
          <div className="hair-t-dark" />
        </dl>
      </div>

      <div className="mt-24 grid items-end gap-12 lg:grid-cols-12">
        <p className="display text-[clamp(6rem,16vw,15rem)] leading-none text-porcelain/[0.08] lg:col-span-7 lg:col-start-1" aria-hidden>
          12/14
        </p>
        <figure className="lg:col-span-4 lg:col-start-9">
          <div className="hair-t-dark hair-b-dark px-5 py-5" style={{ borderLeft: "1px solid var(--hair-dark)", borderRight: "1px solid var(--hair-dark)" }}>
            <Elevation className="h-auto w-full" />
          </div>
          <figcaption className="label mt-4 flex justify-between text-porcelain/45">
            <span>Rys. 02</span>
            <span>Szczyt i podziały elewacji</span>
          </figcaption>
        </figure>
      </div>

      <div className="mt-20">
        <Gallery />
      </div>
    </Section>
  );
}
