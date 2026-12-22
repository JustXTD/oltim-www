import Image from "next/image";
import { gallery } from "@/content/site";
import { asset } from "@/lib/asset";

type Item = (typeof gallery)[number];

function Tile({ g, no, className = "" }: { g: Item; no: number; className?: string }) {
  return (
    <figure className={`relative overflow-hidden bg-graphite ${className}`}>
      <Image src={asset(g.src)} alt={g.alt} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
      <figcaption className="label absolute bottom-0 left-0 flex gap-3 bg-ink/75 px-3 py-2 text-porcelain/80">
        <span className="tabular">Il. 0{no}</span>
        <span>{g.caption}</span>
      </figcaption>
    </figure>
  );
}

/** Galeria: jeden duży kadr (3:2) i kolumna dwóch mniejszych o tej samej łącznej wysokości. */
export function Gallery() {
  const items = gallery.filter((g) => g.src);
  if (items.length === 0) return null;
  const [lead, ...rest] = items;
  return (
    <div className="grid gap-4 md:grid-cols-3">
      <Tile g={lead} no={3} className="aspect-[3/2] md:col-span-2" />
      <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-1 md:grid-rows-2">
        {rest.map((g, i) => (
          <Tile key={g.src} g={g} no={4 + i} className="aspect-[3/2] md:aspect-auto md:min-h-0" />
        ))}
      </div>
    </div>
  );
}
