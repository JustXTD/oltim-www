import Link from "next/link";
import { nav } from "@/content/site";
import { Logo } from "./Logo";

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-ink">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
        <Link href="#top" aria-label="OLTIM – strona główna" className="flex items-center">
          <Logo height={66} priority />
        </Link>

        {/* Desktop */}
        <nav aria-label="Nawigacja główna" className="hidden items-center gap-8 md:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium tracking-wide text-silver-soft/80 transition hover:text-white"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="#kontakt"
            className="rounded-sm bg-accent px-4 py-2 text-sm font-semibold text-white transition hover:bg-accent-deep"
          >
            Kontakt
          </Link>
        </nav>

        {/* Mobile: menu bez JS oparte o <details> */}
        <details className="group relative md:hidden">
          <summary
            className="flex h-10 w-10 cursor-pointer list-none items-center justify-center rounded-sm border border-white/15 text-white [&::-webkit-details-marker]:hidden"
            aria-label="Otwórz menu"
          >
            <span className="relative block h-3.5 w-5">
              <span className="absolute left-0 top-0 h-0.5 w-5 bg-current transition group-open:top-1.5 group-open:rotate-45" />
              <span className="absolute left-0 top-1.5 h-0.5 w-5 bg-current transition group-open:opacity-0" />
              <span className="absolute left-0 top-3 h-0.5 w-5 bg-current transition group-open:top-1.5 group-open:-rotate-45" />
            </span>
          </summary>
          <nav
            aria-label="Nawigacja mobilna"
            className="absolute right-0 top-14 w-64 rounded-sm border border-white/10 bg-ink-soft p-2 shadow-2xl shadow-black/60"
          >
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="block rounded-sm px-4 py-3 text-sm font-medium text-silver-soft/90 transition hover:bg-white/5 hover:text-white"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </details>
      </div>
    </header>
  );
}
