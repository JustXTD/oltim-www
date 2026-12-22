"use client";

import { useState } from "react";
import { building } from "@/content/site";

/**
 * Mapa Google ładowana dopiero po kliknięciu (click-to-load),
 * dzięki czemu Serwis nie łączy się z Google i nie ustawia cookies bez zgody.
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
        className="h-[420px] w-full grayscale"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
      />
    );
  }

  return (
    <div className="flex h-[420px] w-full flex-col items-start justify-end bg-porcelain-2 p-8 text-foreground">
      <p className="label text-muted">Mapa Google</p>
      <p className="mt-3 font-serif text-3xl font-light">{building.addressLine}</p>
      <p className="mt-4 max-w-md text-sm leading-[1.7] text-muted">
        Mapa ładuje się po kliknięciu. Wtedy przeglądarka połączy się z serwerami Google, które mogą zapisać własne pliki cookies zgodnie z polityką prywatności Google.
      </p>
      <button type="button" onClick={() => setConsented(true)} className="link-line label mt-6 text-foreground">
        Pokaż mapę Google <span className="arrow" aria-hidden>→</span>
      </button>
    </div>
  );
}
