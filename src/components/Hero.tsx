import Link from "next/link";
import { hero, building } from "@/content/site";
import { Facade } from "./Facade";

export function Hero() {
  return (
    <section id="top" className="bg-steel relative overflow-hidden text-white">
      {/* Ilustracja kamienic w tle (desktop) */}
      <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-[50%] items-end lg:flex" aria-hidden>
        <Facade className="hero-fade h-auto w-full opacity-90" />
      </div>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-ink via-ink/85 to-transparent lg:via-ink/60" aria-hidden />

      <div className="relative mx-auto max-w-7xl px-6 pb-24 pt-24 lg:pb-36 lg:pt-36">
        <div className="max-w-2xl">
          <p className="hero-rise mb-6 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-accent">
            <span className="h-px w-10 bg-accent" aria-hidden />
            {hero.eyebrow}
          </p>
          <h1 className="hero-rise font-serif text-5xl font-semibold leading-[1.02] text-balance md:text-6xl lg:text-7xl xl:text-[5.25rem]" style={{ animationDelay: "120ms" }}>
            <span className="text-chrome">{hero.title}</span>
          </h1>
          <p className="hero-rise mt-8 max-w-xl text-lg leading-relaxed text-silver-soft/85 md:text-xl" style={{ animationDelay: "240ms" }}>
            {hero.lead}
          </p>
          <div className="hero-rise mt-10 flex flex-wrap gap-4" style={{ animationDelay: "360ms" }}>
            <Link
              href={hero.primaryCta.href}
              className="rounded-sm bg-accent px-7 py-3.5 text-sm font-semibold uppercase tracking-wider text-white shadow-lg shadow-accent/30 transition hover:bg-accent-deep"
            >
              {hero.primaryCta.label}
            </Link>
            <Link
              href={hero.secondaryCta.href}
              className="rounded-sm border border-silver/40 px-7 py-3.5 text-sm font-semibold uppercase tracking-wider text-silver-soft transition hover:border-white hover:text-white"
            >
              {hero.secondaryCta.label}
            </Link>
          </div>
        </div>

        <dl className="hero-rise mt-20 grid max-w-2xl grid-cols-2 gap-x-6 gap-y-8 border-t border-white/10 pt-10 sm:grid-cols-4" style={{ animationDelay: "480ms" }}>
          {hero.facts.map((f) => (
            <div key={f.label}>
              <dt className="sr-only">{f.label}</dt>
              <dd className="font-serif text-4xl font-semibold text-chrome">{f.value}</dd>
              <dd className="mt-2 text-[11px] uppercase tracking-[0.18em] text-silver/80">{f.label}</dd>
            </div>
          ))}
          <div>
            <dt className="sr-only">Adres</dt>
            <dd className="font-serif text-xl font-semibold leading-tight text-chrome">{building.street}</dd>
            <dd className="mt-2 text-[11px] uppercase tracking-[0.18em] text-silver/80">{building.postalCode} {building.city}</dd>
          </div>
        </dl>
      </div>

      {/* Ilustracja na mobile – pod treścią */}
      <div className="relative -mt-6 px-6 pb-10 lg:hidden" aria-hidden>
        <Facade className="h-auto w-full opacity-80" />
      </div>
      <div className="h-px w-full bg-gradient-to-r from-transparent via-accent to-transparent" aria-hidden />
    </section>
  );
}
