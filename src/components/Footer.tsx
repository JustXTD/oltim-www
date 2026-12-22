import Link from "next/link";
import { company, nav, building } from "@/content/site";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="bg-ink text-silver-soft/80">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Logo height={72} className="-ml-3" />
          <p className="mt-4 max-w-sm text-sm leading-relaxed">{company.fullName}</p>
          <p className="mt-4 text-xs uppercase tracking-[0.2em] text-silver/60">Inwestycje · Hotele · Finanse</p>
        </div>
        <div className="text-sm leading-relaxed">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-accent">Siedziba</p>
          <p>{company.address.street}</p>
          <p>{company.address.postalCode} {company.address.city}</p>
          <p className="mt-4 mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-accent">Kamienica</p>
          <p>{building.street}</p>
          <p>{building.postalCode} {building.city}</p>
        </div>
        <div className="text-sm leading-relaxed">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-accent">Dane rejestrowe</p>
          <p>KRS {company.krs}</p>
          <p>NIP {company.nip}</p>
          <p>REGON {company.regon}</p>
        </div>
        <nav aria-label="Stopka" className="text-sm">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-accent">Na stronie</p>
          <ul className="space-y-2">
            {nav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="transition hover:text-white">{n.label}</Link>
              </li>
            ))}
            <li className="pt-2">
              <Link href="/regulamin" className="text-silver/70 transition hover:text-white">Regulamin</Link>
            </li>
            <li>
              <Link href="/polityka-prywatnosci" className="text-silver/70 transition hover:text-white">Polityka prywatności</Link>
            </li>
          </ul>
        </nav>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-6 py-5 text-xs text-silver/60 md:flex-row md:items-center md:justify-between">
          <p>© {company.copyrightYear} {company.shortName}. Wszelkie prawa zastrzeżone.</p>
          <a href="#top" className="transition hover:text-white">Do góry ↑</a>
        </div>
      </div>
    </footer>
  );
}
