import Image from "next/image";
import { company } from "@/content/site";

// Rozmiar przyciętej wersji logo (public/logo-tight.webp)
const RATIO = 1200 / 888;
const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/**
 * Logo ma czarne tło, więc na ciemnych sekcjach używamy mix-blend-screen,
 * dzięki czemu czerń znika i zostaje sama grafika.
 */
export function Logo({
  className = "",
  height = 56,
  priority = false,
}: {
  className?: string;
  height?: number;
  priority?: boolean;
}) {
  const width = Math.round(height * RATIO);
  return (
    <Image
      src={`${BASE}/logo-tight.webp`}
      alt={`${company.shortName} – Inwestycje, Hotele, Finanse`}
      width={width}
      height={height}
      priority={priority}
      className={`mix-blend-screen select-none ${className}`}
      style={{ height, width: "auto" }}
    />
  );
}
