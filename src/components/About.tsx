import { about, company } from "@/content/site";
import { Section } from "./Section";

export function About() {
  const facts: { label: string; value: string }[] = [
    { label: "Forma prawna", value: company.legalForm },
    { label: "KRS", value: company.krs },
    { label: "NIP", value: company.nip },
    { label: "REGON", value: company.regon },
    { label: "Data rejestracji", value: company.registrationDate },
    { label: "Siedziba", value: `${company.address.street}, ${company.address.postalCode} ${company.address.city}` },
    { label: "Komplementariusz", value: company.generalPartner.name },
    { label: "Komandytariusz", value: company.limitedPartner },
  ];

  return (
    <Section id="o-spolce" no="01" eyebrow="Kim jesteśmy" title={about.title} lead={about.lead} tone="paper">
      <div className="grid gap-14 lg:grid-cols-[1.1fr_1fr]">
        <div className="space-y-6 text-base leading-relaxed text-foreground/85 md:text-lg">
          {about.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
          <ul className="mt-10 grid gap-6 sm:grid-cols-3">
            {about.values.map((v) => (
              <li key={v.title} className="border-t-2 border-accent pt-4">
                <h3 className="font-serif text-xl font-semibold">{v.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{v.text}</p>
              </li>
            ))}
          </ul>
        </div>
        <aside className="card-shadow self-start rounded-sm border border-line bg-white p-8">
          <h3 className="text-xs font-semibold uppercase tracking-[0.25em] text-accent">
            Dane rejestrowe
          </h3>
          <p className="mt-3 font-serif text-xl font-semibold leading-snug">{company.fullName}</p>
          <dl className="mt-6 divide-y divide-line text-sm">
            {facts.map((f) => (
              <div key={f.label} className="grid grid-cols-[9rem_1fr] gap-4 py-3">
                <dt className="text-muted">{f.label}</dt>
                <dd className="font-medium">{f.value}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-6 text-xs leading-relaxed text-muted">{company.registryCourt}</p>
        </aside>
      </div>
    </Section>
  );
}
