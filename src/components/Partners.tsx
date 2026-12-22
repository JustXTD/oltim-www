import Link from "next/link";
import { partners } from "@/content/site";
import { Section } from "./Section";
import { Reveal } from "./Reveal";

export function Partners() {
  return (
    <Section id="wspolpraca" no="05" eyebrow="Zapraszamy do rozmów" title={partners.title} lead={partners.lead}>
      <div className="grid gap-6 md:grid-cols-3">
        {partners.audiences.map((a, i) => (
          <Reveal key={a.title} delay={i * 100}>
            <article className="card-shadow flex h-full flex-col rounded-sm border border-line bg-white p-8">
              <span className="font-serif text-5xl font-semibold text-graphite">0{i + 1}</span>
              <h3 className="mt-6 font-serif text-2xl font-semibold">{a.title}</h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{a.text}</p>
            </article>
          </Reveal>
        ))}
      </div>
      <Reveal className="mt-12">
        <div className="flex flex-col items-start justify-between gap-6 rounded-sm bg-ink p-8 text-white md:flex-row md:items-center md:p-10">
          <p className="max-w-xl font-serif text-2xl font-semibold leading-snug md:text-3xl">
            Zainteresowany udziałem w projekcie hotelu przy Targu Drzewnym?
          </p>
          <Link href={partners.cta.href} className="rounded-sm bg-accent px-7 py-3.5 text-sm font-semibold uppercase tracking-wider transition hover:bg-accent-deep">
            {partners.cta.label}
          </Link>
        </div>
      </Reveal>
    </Section>
  );
}
