import Image from "next/image";
import Link from "next/link";
import { hero, visuals } from "@/content/site";
import { asset } from "@/lib/asset";

function TitleWithEmphasis({ title, emphasis }: { title: string; emphasis: string }) {
  const i = title.indexOf(emphasis);
  if (i < 0) return <>{title}</>;
  return (
    <>
      {title.slice(0, i)}
      <em>{emphasis}</em>
      {title.slice(i + emphasis.length)}
    </>
  );
}

export function Hero() {
  return (
    <section id="top" className="grain relative overflow-hidden bg-ink text-porcelain">
      <div className="mx-auto grid max-w-[90rem] gap-12 px-6 pb-16 pt-20 md:px-10 lg:grid-cols-12 lg:gap-8 lg:pb-24 lg:pt-28">
        <div className="lg:col-span-7">
          <p className="hero-in label text-porcelain/55">{hero.eyebrow}</p>
          <h1 className="hero-in hero-in-2 display mt-8 text-[clamp(3rem,8.5vw,7.5rem)]">
            <TitleWithEmphasis title={hero.title} emphasis={hero.titleEmphasis} />
          </h1>
          <p className="hero-in hero-in-3 mt-10 max-w-[34rem] text-lg leading-[1.7] text-porcelain/70 md:text-xl">{hero.lead}</p>
          <div className="hero-in hero-in-4 mt-12 flex flex-wrap gap-x-12 gap-y-5">
            <Link href={hero.primaryCta.href} className="link-line label text-porcelain">
              {hero.primaryCta.label}
              <span className="arrow" aria-hidden>→</span>
            </Link>
            <Link href={hero.secondaryCta.href} className="link-line label text-porcelain/60 hover:text-porcelain">
              {hero.secondaryCta.label}
              <span className="arrow" aria-hidden>→</span>
            </Link>
          </div>
        </div>

        <div className="hero-in hero-in-3 lg:col-span-5 lg:col-start-8">
          <figure className="relative mx-auto max-w-[26rem] lg:mx-0 lg:ml-auto">
            <div className="relative aspect-[4/5] overflow-hidden bg-graphite">
              <Image
                src={asset(visuals.hero.src)}
                alt={visuals.hero.alt}
                fill
                priority
                sizes="(min-width: 1024px) 26rem, 100vw"
                className="object-cover"
              />
            </div>
            <figcaption className="label mt-4 flex justify-between text-porcelain/45">
              <span>Il. 01</span>
              <span>{visuals.caption}</span>
            </figcaption>
          </figure>
        </div>
      </div>

      <dl className="hair-t-dark mx-auto grid max-w-[90rem] grid-cols-2 px-6 md:px-10 lg:grid-cols-4">
        {hero.facts.map((f, i) => (
          <div
            key={f.label}
            className={`py-7 pr-6 ${i % 2 === 1 ? "pl-6" : ""} ${i > 0 ? "lg:pl-8" : ""}`}
            style={{ borderLeft: i > 0 ? "1px solid var(--hair-dark)" : undefined }}
          >
            <dt className="label text-porcelain/45">{f.label}</dt>
            <dd className="mt-3 font-serif text-2xl font-light leading-tight text-porcelain md:text-[1.75rem]">{f.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
