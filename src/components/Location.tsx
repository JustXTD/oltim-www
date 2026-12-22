import { building, location } from "@/content/site";
import { Section } from "./Section";
import { MapSketch } from "./MapSketch";
import { MapEmbed } from "./MapEmbed";

export function Location() {
  return (
    <Section id="lokalizacja" no="04" eyebrow="Gdańsk · Główne Miasto" title={location.title} lead={location.lead}>
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="label text-muted">Adres kamienicy</p>
          <p className="mt-4 font-serif text-4xl font-light leading-tight">{building.street}</p>
          <p className="mt-1 text-lg text-muted">
            {building.postalCode} {building.city}
          </p>
          <a href={building.mapsUrl} target="_blank" rel="noopener noreferrer" className="link-line label mt-8 text-foreground">
            Otwórz w Google Maps <span className="arrow" aria-hidden>↗</span>
          </a>

          <ul className="mt-14">
            {location.distances.map((d) => (
              <li key={d.place} className="hair-t-light flex items-baseline justify-between gap-6 py-4 text-[0.9375rem]">
                <span>{d.place}</span>
                <span className="tabular shrink-0 text-muted">{d.time}</span>
              </li>
            ))}
            <li className="hair-t-light" />
          </ul>
        </div>

        <div className="space-y-4 lg:col-span-7 lg:col-start-6">
          <div data-map-sketch className="overflow-hidden" style={{ border: "1px solid var(--hair-light)" }}>
            <MapSketch className="block h-auto w-full" />
          </div>
          <div data-map-container className="overflow-hidden" style={{ border: "1px solid var(--hair-light)" }}>
            <MapEmbed />
          </div>
        </div>
      </div>
    </Section>
  );
}
