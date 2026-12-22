import { company, contact } from "@/content/site";
import { Section } from "./Section";

export function Contact() {
  const addr = `${company.address.street}, ${company.address.postalCode} ${company.address.city}`;
  return (
    <Section id="kontakt" no="06" eyebrow="Zapraszamy" title={contact.title} lead={contact.lead}>
      <div className="grid gap-10 md:grid-cols-3">
        <div className="border-l-2 border-accent pl-6">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-muted">Adres</p>
          <p className="mt-3 font-serif text-2xl font-semibold leading-snug">{company.shortName}</p>
          <p className="mt-1 text-foreground/85">{addr}</p>
        </div>
        <div className="border-l-2 border-accent pl-6">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-muted">E-mail</p>
          <a href={`mailto:${company.email}`} className="mt-3 block font-serif text-2xl font-semibold hover:text-accent">
            {company.email}
          </a>
        </div>
        <div className="border-l-2 border-accent pl-6">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-muted">Telefon</p>
          <a href={`tel:${company.phone.replace(/\s/g, "")}`} className="mt-3 block font-serif text-2xl font-semibold hover:text-accent">
            {company.phone}
          </a>
        </div>
      </div>
    </Section>
  );
}
