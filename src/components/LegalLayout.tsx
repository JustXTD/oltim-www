import type { ReactNode } from "react";
import Link from "next/link";
import { Header } from "./Header";
import { Footer } from "./Footer";

export function LegalLayout({ eyebrow, title, updated, children }: { eyebrow: string; title: string; updated: string; children: ReactNode }) {
  return (
    <>
      <Header />
      <main id="main" className="flex-1 bg-porcelain">
        <article className="mx-auto max-w-[90rem] px-6 py-20 md:px-10 md:py-28">
          <div className="hair-t-light grid gap-8 pt-8 lg:grid-cols-12">
            <p className="label text-muted lg:col-span-2">{eyebrow}</p>
            <div className="lg:col-span-7 lg:col-start-4">
              <h1 className="display text-[clamp(2.5rem,5vw,4.25rem)]">{title}</h1>
              <p className="label mt-6 text-muted">Obowiązuje od {updated}</p>
            </div>
          </div>
          <div className="legal mt-16 grid gap-8 lg:grid-cols-12">
            <div className="space-y-12 text-[1.0625rem] leading-[1.8] text-foreground/85 lg:col-span-7 lg:col-start-4">{children}</div>
          </div>
          <div className="mt-20 grid gap-8 lg:grid-cols-12">
            <div className="flex flex-wrap gap-x-10 gap-y-4 lg:col-span-7 lg:col-start-4">
              <Link href="/" className="link-line label text-foreground">← Strona główna</Link>
              <Link href="/regulamin" className="link-line label text-muted">Regulamin</Link>
              <Link href="/polityka-prywatnosci" className="link-line label text-muted">Polityka prywatności</Link>
            </div>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}

export function LegalSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="hair-t-light pt-6">
      <h2 className="font-serif text-2xl font-normal">{title}</h2>
      <div className="mt-4 space-y-3">{children}</div>
    </section>
  );
}
