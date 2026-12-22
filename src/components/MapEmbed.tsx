"use client";

import { useState } from "react";
import { building } from "@/content/site";

/**
 * Mapa Google ładowana dopiero po kliknięciu (click-to-load).
 * Dzięki temu Serwis nie łączy się z Google i nie ustawia cookies bez zgody użytkownika.
 */
export function MapEmbed() {
  const [consented, setConsented] = useState(false);
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(building.mapsQuery)}&z=17&output=embed`;

  if (consented) {
    return (
      <iframe
        data-map-embed
        title={`Mapa – ${building.addressLine}`}
        src={mapSrc}
        className="h-[420px] w-full"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
      />
    );
  }

  return (
    <div className="flex h-[420px] w-full flex-col items-center justify-center gap-4 bg-steel px-8 text-center text-white">
      <p className="text-xs font-semibold uppercase tracking-[0.25em] text-accent">Mapa Google</p>
      <p className="font-serif text-2xl font-semibold">{building.addressLine}</p>
      <p className="max-w-md text-sm leading-relaxed text-silver-soft/80">
        Mapa ładuje się dopiero po kliknięciu. Wtedy Twoja przeglądarka połączy się z serwerami Google, które mogą zapisać własne pliki cookies zgodnie z polityką prywatności Google.
      </p>
      <button
        type="button"
        onClick={() => setConsented(true)}
        className="mt-2 rounded-sm bg-accent px-6 py-3 text-sm font-semibold uppercase tracking-wider transition hover:bg-accent-deep"
      >
        Pokaż mapę Google
      </button>
    </div>
  );
}
