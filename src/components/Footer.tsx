import Link from "next/link";
import { company, nav, building } from "@/content/site";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="bg-ink text-porcelain/70">
      <div className="mx-auto grid max-w-[90rem] gap-12 px-6 py-16 md:px-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Logo height={60} className="-ml-2" />
          <p className="mt-5 max-w-xs text-sm leading-[1.7]">{company.fullName}</p>
          <p className="label mt-5 text-porcelain/40">Inwestycje · Hotele · Finanse</p>
        </div>
        <div className="text-sm leading-[1.8] lg:col-span-2 lg:col-start-6">
          <p className="label mb-3 text-porcelain/40">Siedziba</p>
          <p>{company.address.street}</p>
          <p>{company.address.postalCode} {company.address.city}</p>
        </div>
        <div className="text-sm leading-[1.8] lg:col-span-2">
          <p className="label mb-3 text-porcelain/40">Kamienica</p>
          <p>{building.street}</p>
          <p>{building.postalCode} {building.city}</p>
        </div>
        <div className="tabular text-sm leading-[1.8] lg:col-span-2">
          <p className="label mb-3 text-porcelain/40">Rejestr</p>
          <p>KRS {company.krs}</p>
          <p>NIP {company.nip}</p>
          <p>REGON {company.regon}</p>
        </div>
        <nav aria-label="Stopka" className="text-sm leading-[1.8] lg:col-span-2">
          <p className="label mb-3 text-porcelain/40">Na stronie</p>
          <ul>
            {nav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="transition hover:text-porcelain">{n.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="hair-t-dark">
        <div className="label mx-auto flex max-w-[90rem] flex-col gap-3 px-6 py-6 text-porcelain/40 md:flex-row md:items-center md:justify-between md:px-10">
          <p className="normal-case tracking-normal">© {company.copyrightYear} {company.shortName}. Wszelkie prawa zastrzeżone.</p>
          <div className="flex gap-8">
            <Link href="/regulamin" className="transition hover:text-porcelain">Regulamin</Link>
            <Link href="/polityka-prywatnosci" className="transition hover:text-porcelain">Polityka prywatności</Link>
            <a href="#top" className="transition hover:text-porcelain">Do góry ↑</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
