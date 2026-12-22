import type { ReactNode } from "react";
import Link from "next/link";
import { Header } from "./Header";
import { Footer } from "./Footer";

export function LegalLayout({
  eyebrow,
  title,
  updated,
  children,
}: {
  eyebrow: string;
  title: string;
  updated: string;
  children: ReactNode;
}) {
  return (
    <>
      <Header />
      <main id="main" className="flex-1 bg-white">
        <article className="mx-auto max-w-3xl px-6 py-20 md:py-28">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-accent">{eyebrow}</p>
          <h1 className="mt-3 font-serif text-4xl font-semibold md:text-5xl">{title}</h1>
          <div className="rule-accent mt-6" aria-hidden />
          <p className="mt-6 text-sm text-muted">Obowiązuje od: {updated}</p>
          <div className="legal mt-10 space-y-8 text-base leading-relaxed text-foreground/85">{children}</div>
          <div className="mt-14 flex flex-wrap gap-6 text-sm font-semibold text-accent">
            <Link href="/" className="hover:underline">← Strona główna</Link>
            <Link href="/regulamin" className="hover:underline">Regulamin</Link>
            <Link href="/polityka-prywatnosci" className="hover:underline">Polityka prywatności</Link>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}

export function LegalSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="font-serif text-2xl font-semibold">{title}</h2>
      <div className="mt-3 space-y-3">{children}</div>
    </section>
  );
}
