import { building, location } from "@/content/site";
import { Section } from "./Section";
import { MapSketch } from "./MapSketch";

export function Location() {
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(building.mapsQuery)}&z=17&output=embed`;
  return (
    <Section id="lokalizacja" no="04" eyebrow="Gdańsk · Główne Miasto" title={location.title} lead={location.lead} tone="paper">
      <div className="grid gap-10 lg:grid-cols-[1fr_1.3fr]">
        <div className="space-y-6">
          <div className="card-shadow rounded-sm border-l-4 border-accent bg-white p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-muted">Adres kamienicy</p>
            <p className="mt-2 font-serif text-3xl font-semibold leading-tight">{building.street}</p>
            <p className="text-lg text-foreground/85">
              {building.postalCode} {building.city}
            </p>
            <a
              href={building.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 rounded-sm bg-ink px-4 py-2 text-sm font-semibold text-white transition hover:bg-accent"
            >
              Otwórz w Google Maps
              <span aria-hidden>↗</span>
            </a>
          </div>
          <ul className="divide-y divide-line rounded-sm border border-line bg-white">
            {location.distances.map((d) => (
              <li key={d.place} className="flex items-baseline justify-between gap-6 px-6 py-4">
                <span className="font-medium">{d.place}</span>
                <span className="shrink-0 text-sm text-muted">{d.time}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-4">
          <div className="overflow-hidden rounded-sm border border-line bg-white">
            <iframe
              data-map-embed
              title={`Mapa – ${building.addressLine}`}
              src={mapSrc}
              className="h-[420px] w-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
          {/* Schemat poglądowy; w podglądach bez Google Maps pokazywany zamiast mapy */}
          <div data-map-sketch className="overflow-hidden rounded-sm border border-line bg-white">
            <MapSketch className="block h-auto w-full" />
          </div>
        </div>
      </div>
    </Section>
  );
}
