import Image from "next/image";
import { gallery } from "@/content/site";

const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** Galeria renderuje się wyłącznie, gdy w site.ts są zdjęcia z podaną ścieżką. */
export function Gallery() {
  const photos = gallery.filter((g) => g.src);
  if (photos.length === 0) return null;
  return (
    <ul className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
      {photos.map((g) => (
        <li key={g.src} className={`relative overflow-hidden bg-graphite ${g.wide ? "col-span-2 row-span-2 aspect-[4/3]" : "aspect-square"}`}>
          <Image
            src={g.src.startsWith("/") ? `${BASE}${g.src}` : g.src}
            alt={g.alt}
            fill
            sizes={g.wide ? "(min-width: 768px) 50vw, 100vw" : "(min-width: 768px) 25vw, 50vw"}
            className="object-cover"
          />
          <p className="label absolute bottom-0 left-0 bg-ink/70 px-3 py-2 text-porcelain/80">{g.caption}</p>
        </li>
      ))}
    </ul>
  );
}
