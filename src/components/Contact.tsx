import { company, contact } from "@/content/site";
import { Section } from "./Section";

export function Contact() {
  return (
    <Section id="kontakt" no="06" eyebrow="Zapraszamy" title={contact.title} lead={contact.lead}>
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-7 lg:col-start-4">
          <p className="label text-muted">E-mail</p>
          <a href={`mailto:${company.email}`} className="mt-3 block font-serif text-[clamp(2rem,5vw,4.5rem)] font-light leading-none tracking-tight hover:text-accent">
            {company.email}
          </a>
          <div className="mt-14 grid gap-10 sm:grid-cols-2">
            <div className="hair-t-light pt-5">
              <p className="label text-muted">Telefon</p>
              <a href={`tel:${company.phone.replace(/\s/g, "")}`} className="tabular mt-3 block font-serif text-2xl font-light hover:text-accent">
                {company.phone}
              </a>
            </div>
            <div className="hair-t-light pt-5">
              <p className="label text-muted">Siedziba</p>
              <p className="mt-3 font-serif text-2xl font-light leading-snug">
                {company.address.street}
                <br />
                {company.address.postalCode} {company.address.city}
              </p>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
