import type { ReactNode } from "react";

/**
 * Sekcja z indeksem po lewej (01, 02…), nagłówkiem display i treścią.
 * tone: "light" (porcelana) lub "dark" (czerń).
 */
export function Section({
  id,
  no,
  eyebrow,
  title,
  lead,
  tone = "light",
  children,
}: {
  id: string;
  no: string;
  eyebrow?: string;
  title: string;
  lead?: string;
  tone?: "light" | "dark";
  children: ReactNode;
}) {
  const dark = tone === "dark";
  return (
    <section
      id={id}
      className={`${dark ? "grain relative bg-ink text-porcelain" : "bg-porcelain text-foreground"} scroll-mt-[4.5rem] py-24 md:py-36`}
    >
      <div className="mx-auto max-w-[90rem] px-6 md:px-10">
        <div className={`${dark ? "hair-t-dark" : "hair-t-light"} grid gap-8 pt-8 lg:grid-cols-12`}>
          <div className="lg:col-span-2">
            <p className={`label ${dark ? "text-porcelain/45" : "text-muted"}`}>
              <span className="tabular">{no}</span>
              {eyebrow && <span className="mt-2 block normal-case tracking-normal text-[0.8125rem]">{eyebrow}</span>}
            </p>
          </div>
          <div className="lg:col-span-9 lg:col-start-4">
            <h2 className="display text-[clamp(2.5rem,5.5vw,4.75rem)]">{title}</h2>
            {lead && (
              <p className={`mt-8 max-w-[40rem] text-lg leading-[1.7] md:text-xl ${dark ? "text-porcelain/65" : "text-muted"}`}>
                {lead}
              </p>
            )}
          </div>
        </div>
        <div className="mt-16 md:mt-24">{children}</div>
      </div>
    </section>
  );
}
