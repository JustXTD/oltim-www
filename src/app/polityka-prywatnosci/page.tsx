import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { company } from "@/content/site";

export const metadata: Metadata = {
  title: `Polityka prywatności | ${company.shortName}`,
  description: `Polityka prywatności serwisu internetowego ${company.fullName}.`,
};

const addr = `${company.address.street}, ${company.address.postalCode} ${company.address.city}`;

export default function PrivacyPage() {
  return (
    <>
      <Header />
      <main className="flex-1 bg-white">
        <article className="mx-auto max-w-3xl px-6 py-20 md:py-28">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-accent">Informacje prawne</p>
          <h1 className="mt-3 font-serif text-4xl font-semibold md:text-5xl">Polityka prywatności</h1>
          <div className="rule-accent mt-6" aria-hidden />
          <p className="mt-6 text-sm text-muted">Wersja robocza do weryfikacji prawnej. Ostatnia aktualizacja: grudzień 2026.</p>

          <div className="prose-oltim mt-10 space-y-8 text-base leading-relaxed text-foreground/85">
            <section>
              <h2 className="font-serif text-2xl font-semibold">1. Administrator danych</h2>
              <p className="mt-3">
                Administratorem danych osobowych jest {company.fullName} z siedzibą w Gdańsku, {addr}, KRS {company.krs}, NIP {company.nip}, REGON {company.regon}. Kontakt: {company.email}.
              </p>
            </section>
            <section>
              <h2 className="font-serif text-2xl font-semibold">2. Jakie dane przetwarzamy</h2>
              <p className="mt-3">
                Serwis ma charakter informacyjny i nie wymaga rejestracji. Przetwarzamy wyłącznie dane, które przekażesz nam dobrowolnie, kontaktując się z nami e-mailem lub telefonicznie (imię i nazwisko, adres e-mail, numer telefonu, treść wiadomości), oraz dane techniczne niezbędne do wyświetlenia strony (adres IP, typ przeglądarki, logi serwera).
              </p>
            </section>
            <section>
              <h2 className="font-serif text-2xl font-semibold">3. Cel i podstawa prawna</h2>
              <p className="mt-3">
                Dane kontaktowe przetwarzamy w celu udzielenia odpowiedzi na zapytanie i prowadzenia korespondencji (art. 6 ust. 1 lit. f RODO, prawnie uzasadniony interes administratora) oraz, w razie podjęcia współpracy, w celu zawarcia i wykonania umowy (art. 6 ust. 1 lit. b RODO). Dane techniczne przetwarzamy w celu zapewnienia bezpieczeństwa i prawidłowego działania serwisu (art. 6 ust. 1 lit. f RODO).
              </p>
            </section>
            <section>
              <h2 className="font-serif text-2xl font-semibold">4. Pliki cookies i usługi zewnętrzne</h2>
              <p className="mt-3">
                Serwis nie stosuje własnych plików cookies śledzących ani narzędzi analitycznych. W sekcji „Lokalizacja” osadzona jest mapa Google Maps dostarczana przez Google Ireland Ltd., która może zapisywać własne pliki cookies i przetwarzać dane zgodnie z polityką prywatności Google. Czcionki są hostowane lokalnie na naszym serwerze.
              </p>
            </section>
            <section>
              <h2 className="font-serif text-2xl font-semibold">5. Okres przechowywania</h2>
              <p className="mt-3">
                Korespondencję przechowujemy przez czas niezbędny do obsługi zapytania, a następnie przez okres przedawnienia ewentualnych roszczeń. Logi serwera przechowywane są nie dłużej niż 12 miesięcy.
              </p>
            </section>
            <section>
              <h2 className="font-serif text-2xl font-semibold">6. Twoje prawa</h2>
              <p className="mt-3">
                Masz prawo dostępu do swoich danych, ich sprostowania, usunięcia, ograniczenia przetwarzania, przenoszenia oraz wniesienia sprzeciwu. Przysługuje Ci również prawo wniesienia skargi do Prezesa Urzędu Ochrony Danych Osobowych. W celu realizacji praw skontaktuj się z nami pod adresem {company.email}.
              </p>
            </section>
            <section>
              <h2 className="font-serif text-2xl font-semibold">7. Odbiorcy danych</h2>
              <p className="mt-3">
                Dane mogą być powierzane podmiotom świadczącym dla nas usługi hostingu i poczty elektronicznej, na podstawie umów powierzenia. Nie sprzedajemy danych osobowych i nie przekazujemy ich poza Europejski Obszar Gospodarczy, z wyjątkiem usług Google opisanych w pkt 4.
              </p>
            </section>
          </div>

          <Link href="/" className="mt-14 inline-flex items-center gap-2 text-sm font-semibold text-accent hover:underline">
            ← Wróć na stronę główną
          </Link>
        </article>
      </main>
      <Footer />
    </>
  );
}
