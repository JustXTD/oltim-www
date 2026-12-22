import { location } from "@/content/site";
import { Section } from "./Section";

export function Location() {
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(location.mapEmbedQuery)}&output=embed`;
  return (
    <Section id="lokalizacja" eyebrow="Gdańsk · Główne Miasto" title={location.title} lead={location.lead} tone="paper">
      <div className="grid gap-10 lg:grid-cols-[1fr_1.3fr]">
        <ul className="divide-y divide-line rounded-sm border border-line bg-white">
          {location.distances.map((d) => (
            <li key={d.place} className="flex items-baseline justify-between gap-6 px-6 py-4">
              <span className="font-medium">{d.place}</span>
              <span className="shrink-0 text-sm text-muted">{d.time}</span>
            </li>
          ))}
        </ul>
        <div className="overflow-hidden rounded-sm border border-line bg-white">
          <iframe
            title="Mapa – centrum Gdańska"
            src={mapSrc}
            className="h-[360px] w-full grayscale lg:h-full"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </div>
    </Section>
  );
}
