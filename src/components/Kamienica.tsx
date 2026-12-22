import Image from "next/image";
import { kamienica, building, visuals } from "@/content/site";
import { asset } from "@/lib/asset";
import { Section } from "./Section";
import { Gallery } from "./Gallery";

export function Kamienica() {
  return (
    <Section id="kamienica" no="02" eyebrow={building.addressLine} title={kamienica.title} lead={kamienica.lead} tone="dark">
      <figure>
        <div className="relative aspect-[16/9] overflow-hidden bg-graphite md:aspect-[21/9]">
          <Image src={asset(visuals.feature.src)} alt={visuals.feature.alt} fill sizes="100vw" className="object-cover" />
        </div>
        <figcaption className="label mt-4 flex justify-between text-porcelain/45">
          <span>Il. 02</span>
          <span>{visuals.caption}</span>
        </figcaption>
      </figure>

      <div className="mt-24 grid gap-16 lg:grid-cols-12">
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

      <div className="mt-24">
        <Gallery />
      </div>
    </Section>
  );
}
