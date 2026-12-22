import Link from "next/link";
import { nav } from "@/content/site";
import { Logo } from "./Logo";

export function Header() {
  return (
    <header className="sticky top-0 z-50 bg-ink/95 text-porcelain backdrop-blur-sm hair-b-dark">
      <div className="mx-auto flex h-[4.5rem] max-w-[90rem] items-center justify-between px-6 md:px-10">
        <Link href="/" aria-label="OLTIM – strona główna" className="flex items-center">
          <Logo height={46} priority />
        </Link>

        <nav aria-label="Nawigacja główna" className="hidden items-center gap-9 md:flex">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} className="label text-porcelain/70 transition hover:text-porcelain">
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Mobile: menu bez JS oparte o <details> */}
        <details className="group relative md:hidden">
          <summary
            className="label flex h-10 cursor-pointer list-none items-center gap-3 text-porcelain/80 [&::-webkit-details-marker]:hidden"
            aria-label="Otwórz menu"
          >
            <span className="group-open:hidden">Menu</span>
            <span className="hidden group-open:inline">Zamknij</span>
            <span className="relative block h-3 w-5" aria-hidden>
              <span className="absolute left-0 top-0 h-px w-5 bg-current transition group-open:top-1.5 group-open:rotate-45" />
              <span className="absolute left-0 top-3 h-px w-5 bg-current transition group-open:top-1.5 group-open:-rotate-45" />
            </span>
          </summary>
          <nav
            aria-label="Nawigacja mobilna"
            className="absolute right-0 top-12 w-64 bg-ink-2 p-2 hair-t-dark"
            style={{ borderLeft: "1px solid var(--hair-dark)", borderRight: "1px solid var(--hair-dark)", borderBottom: "1px solid var(--hair-dark)" }}
          >
            {nav.map((item) => (
              <Link key={item.href} href={item.href} className="label block px-4 py-3 text-porcelain/80 transition hover:bg-white/5 hover:text-porcelain">
                {item.label}
              </Link>
            ))}
          </nav>
        </details>
      </div>
    </header>
  );
}
