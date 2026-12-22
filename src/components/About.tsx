import { about, company } from "@/content/site";
import { Section } from "./Section";

export function About() {
  const facts: { label: string; value: string }[] = [
    { label: "Pełna nazwa", value: company.fullName },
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
    <Section id="o-spolce" no="01" eyebrow="Kim jesteśmy" title={about.title} lead={about.lead}>
      <div className="grid gap-16 lg:grid-cols-12">
        <div className="lg:col-span-5 lg:col-start-4">
          <div className="space-y-6 text-[1.0625rem] leading-[1.8] text-foreground/85">
            {about.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <ul className="mt-14 grid gap-10 sm:grid-cols-3">
            {about.values.map((v, i) => (
              <li key={v.title} className="hair-t-light pt-5">
                <p className="label text-muted tabular">0{i + 1}</p>
                <h3 className="mt-3 font-serif text-2xl font-normal leading-tight">{v.title}</h3>
                <p className="mt-3 text-sm leading-[1.7] text-muted">{v.text}</p>
              </li>
            ))}
          </ul>
        </div>

        <aside className="lg:col-span-4 lg:col-start-9">
          <p className="label text-muted">Dane rejestrowe</p>
          <dl className="mt-5">
            {facts.map((f) => (
              <div key={f.label} className="hair-t-light grid grid-cols-[7.5rem_1fr] gap-4 py-3.5 text-sm">
                <dt className="text-muted">{f.label}</dt>
                <dd className="tabular font-normal text-foreground">{f.value}</dd>
              </div>
            ))}
          </dl>
          <p className="hair-t-light mt-2 pt-4 text-xs leading-relaxed text-muted">{company.registryCourt}</p>
        </aside>
      </div>
    </Section>
  );
}
