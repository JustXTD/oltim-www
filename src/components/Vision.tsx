import Image from "next/image";
import { vision, visuals } from "@/content/site";
import { asset } from "@/lib/asset";
import { Section } from "./Section";

export function Vision() {
  return (
    <Section id="wizja" no="03" eyebrow="Plany rozwoju" title={vision.title} lead={vision.lead}>
      <ol className="grid gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-4">
        {vision.steps.map((s, i) => (
          <li key={s.title} className="hair-t-light pt-6">
            <div className="flex items-baseline justify-between">
              <span className="font-serif text-5xl font-light tabular text-foreground">0{i + 1}</span>
              <span className="label text-muted">{s.phase}</span>
            </div>
            <h3 className="mt-8 font-serif text-2xl font-normal leading-tight">{s.title}</h3>
            <p className="mt-3 text-sm leading-[1.7] text-muted">{s.text}</p>
          </li>
        ))}
      </ol>

      <figure className="mt-28">
        <div className="relative aspect-[16/9] overflow-hidden bg-graphite md:aspect-[21/9]">
          <Image src={asset(visuals.vision.src)} alt={visuals.vision.alt} fill sizes="100vw" className="object-cover" />
        </div>
        <figcaption className="label mt-4 flex justify-between text-muted">
          <span>Il. 06</span>
          <span>{visuals.caption} · widok od Wałów Jagiellońskich</span>
        </figcaption>
      </figure>

      <div className="mt-28 grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="label text-muted">Docelowy standard</p>
          <p className="display mt-4 text-[clamp(3rem,6vw,5.5rem)]">
            Hotel <em>4–5</em> gwiazdek
          </p>
          <p className="mt-6 max-w-sm text-base leading-[1.8] text-muted">
            Butikowy obiekt klasy premium: kameralna skala, dopracowany detal i najlepszy adres w Gdańsku.
          </p>
        </div>
        <ul className="lg:col-span-6 lg:col-start-7">
          {vision.pillars.map((p, i) => (
            <li key={p} className="hair-t-light flex items-baseline gap-6 py-5 text-[1.0625rem]">
              <span className="label tabular text-muted">0{i + 1}</span>
              <span>{p}</span>
            </li>
          ))}
          <li className="hair-t-light" />
        </ul>
      </div>
    </Section>
  );
}
