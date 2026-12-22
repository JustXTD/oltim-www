import Image from "next/image";
import { gallery } from "@/content/site";
import { Facade } from "./Facade";

const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function Gallery() {
  return (
    <ul className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-5">
      {gallery.map((g, i) => {
        const span = g.wide ? "col-span-2 row-span-2" : "";
        return (
          <li key={g.caption} className={`group relative overflow-hidden rounded-sm border border-line bg-ink ${span} ${g.wide ? "aspect-[4/3]" : "aspect-square"}`}>
            {g.src ? (
              <Image
                src={g.src.startsWith("/") ? `${BASE}${g.src}` : g.src}
                alt={g.alt}
                fill
                sizes={g.wide ? "(min-width: 768px) 50vw, 100vw" : "(min-width: 768px) 25vw, 50vw"}
                className="object-cover transition duration-700 group-hover:scale-[1.04]"
              />
            ) : (
              <div className="absolute inset-0 flex items-end justify-center bg-gradient-to-b from-ink-soft via-ink to-black p-4">
                <Facade className={`absolute inset-x-0 bottom-0 h-auto w-full ${i % 2 ? "opacity-30" : "opacity-45"}`} accent={false} />
              </div>
            )}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 to-transparent p-4 pt-12">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-silver-soft">{g.caption}</p>
              {!g.src && <p className="mt-1 text-[10px] uppercase tracking-wider text-silver/60">Miejsce na zdjęcie</p>}
            </div>
          </li>
        );
      })}
    </ul>
  );
}
