import Link from "next/link";
import { partners } from "@/content/site";
import { Section } from "./Section";

export function Partners() {
  return (
    <Section id="wspolpraca" no="05" eyebrow="Zapraszamy do rozmów" title={partners.title} lead={partners.lead} tone="dark">
      <div className="grid gap-x-10 gap-y-14 md:grid-cols-3">
        {partners.audiences.map((a, i) => (
          <article key={a.title} className="hair-t-dark pt-6">
            <span className="font-serif text-5xl font-light tabular text-porcelain/60">0{i + 1}</span>
            <h3 className="mt-8 font-serif text-2xl font-normal leading-tight text-porcelain">{a.title}</h3>
            <p className="mt-4 text-sm leading-[1.75] text-porcelain/60">{a.text}</p>
          </article>
        ))}
      </div>
      <div className="hair-t-dark mt-24 grid gap-8 pt-10 lg:grid-cols-12 lg:items-end">
        <p className="display text-[clamp(2rem,4vw,3.5rem)] text-porcelain lg:col-span-8">
          Zainteresowany udziałem w projekcie hotelu przy Targu Drzewnym?
        </p>
        <div className="lg:col-span-3 lg:col-start-10 lg:justify-self-end">
          <Link href={partners.cta.href} className="link-line label text-porcelain">
            {partners.cta.label} <span className="arrow" aria-hidden>→</span>
          </Link>
        </div>
      </div>
    </Section>
  );
}
