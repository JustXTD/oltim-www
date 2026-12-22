import { company, nav } from "@/content/site";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="bg-ink text-silver-soft/80">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 md:grid-cols-[1.2fr_1fr_1fr]">
        <div>
          <Logo height={72} className="-ml-3" />
          <p className="mt-4 max-w-sm text-sm leading-relaxed">{company.fullName}</p>
        </div>
        <div className="text-sm leading-relaxed">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-accent">Dane rejestrowe</p>
          <p>KRS {company.krs}</p>
          <p>NIP {company.nip}</p>
          <p>REGON {company.regon}</p>
          <p className="mt-3">
            {company.address.street}
            <br />
            {company.address.postalCode} {company.address.city}
          </p>
        </div>
        <nav aria-label="Stopka" className="text-sm">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-accent">Na stronie</p>
          <ul className="space-y-2">
            {nav.map((n) => (
              <li key={n.href}>
                <a href={n.href} className="transition hover:text-white">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-6 py-5 text-xs text-silver/60 md:flex-row md:justify-between">
          <p>© {company.copyrightYear} {company.shortName}. Wszelkie prawa zastrzeżone.</p>
          <p>Inwestycje · Hotele · Finanse</p>
        </div>
      </div>
    </footer>
  );
}
