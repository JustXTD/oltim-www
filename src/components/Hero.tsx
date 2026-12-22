import Link from "next/link";
import { hero } from "@/content/site";
import { Logo } from "./Logo";

export function Hero() {
  return (
    <section id="top" className="bg-steel relative overflow-hidden text-white">
      <div className="mx-auto grid max-w-7xl gap-16 px-6 pb-24 pt-20 lg:grid-cols-[1.2fr_1fr] lg:items-center lg:pb-32 lg:pt-28">
        <div>
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.3em] text-accent">
            {hero.eyebrow}
          </p>
          <h1 className="font-serif text-5xl font-semibold leading-[1.05] text-balance md:text-6xl lg:text-7xl">
            <span className="text-chrome">{hero.title}</span>
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-silver-soft/85 md:text-xl">
            {hero.lead}
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href={hero.primaryCta.href}
              className="rounded-sm bg-accent px-6 py-3 text-sm font-semibold uppercase tracking-wider text-white transition hover:bg-accent-deep"
            >
              {hero.primaryCta.label}
            </Link>
            <Link
              href={hero.secondaryCta.href}
              className="rounded-sm border border-silver/50 px-6 py-3 text-sm font-semibold uppercase tracking-wider text-silver-soft transition hover:border-white hover:text-white"
            >
              {hero.secondaryCta.label}
            </Link>
          </div>
          <dl className="mt-16 grid max-w-xl grid-cols-3 gap-6 border-t border-white/10 pt-8">
            {hero.facts.map((f) => (
              <div key={f.label}>
                <dt className="sr-only">{f.label}</dt>
                <dd className="font-serif text-4xl font-semibold text-chrome">{f.value}</dd>
                <dd className="mt-1 text-xs uppercase tracking-wider text-silver/80">{f.label}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="relative hidden lg:block">
          <div className="absolute -inset-10 rounded-full bg-accent/20 blur-3xl" aria-hidden />
          <div className="relative rounded-sm border border-white/10 bg-black/40 p-8 shadow-2xl shadow-black/60">
            <Logo height={320} className="w-full" />
          </div>
        </div>
      </div>
      <div className="h-px w-full bg-gradient-to-r from-transparent via-accent to-transparent" aria-hidden />
    </section>
  );
}
