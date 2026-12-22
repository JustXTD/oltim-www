import type { Metadata } from "next";
import { LegalLayout, LegalSection } from "@/components/LegalLayout";
import { company } from "@/content/site";

export const metadata: Metadata = {
  title: `Polityka prywatności | ${company.shortName}`,
  description: `Polityka prywatności i informacja o plikach cookies serwisu ${company.fullName}.`,
};

const addr = `${company.address.street}, ${company.address.postalCode} ${company.address.city}`;

export default function PrivacyPage() {
  return (
    <LegalLayout eyebrow="Informacje prawne" title="Polityka prywatności" updated={company.legalEffectiveDate}>
      <LegalSection title="1. Administrator danych">
        <p>
          Administratorem danych osobowych jest {company.fullName} z siedzibą w Gdańsku, {addr}, KRS {company.krs}, NIP {company.nip}, REGON {company.regon} (dalej: „Administrator”). W sprawach ochrony danych można kontaktować się e-mailem: {company.email} lub listownie na adres siedziby. Administrator nie wyznaczył inspektora ochrony danych, ponieważ nie ma takiego obowiązku.
        </p>
      </LegalSection>

      <LegalSection title="2. Jakie dane przetwarzamy i w jakim celu">
        <p>Serwis ma charakter informacyjny: nie ma kont użytkowników, formularzy ani newslettera. Dane przetwarzamy w dwóch sytuacjach:</p>
        <ol>
          <li>
            <strong>Kontakt z nami.</strong> Gdy napiszesz do nas e-mail lub zadzwonisz, przetwarzamy dane, które nam podasz (imię i nazwisko, adres e-mail, numer telefonu, treść korespondencji). Cel: odpowiedź na zapytanie i prowadzenie korespondencji. Podstawa prawna: art. 6 ust. 1 lit. f RODO (prawnie uzasadniony interes Administratora polegający na komunikacji z osobami zainteresowanymi), a jeśli korespondencja zmierza do zawarcia umowy – art. 6 ust. 1 lit. b RODO.
          </li>
          <li>
            <strong>Odwiedziny w Serwisie.</strong> Serwer hostingowy automatycznie rejestruje dane techniczne połączenia (adres IP, data i godzina, adres żądanej strony, typ przeglądarki i systemu). Cel: zapewnienie bezpieczeństwa, wykrywanie nadużyć i prawidłowe działanie Serwisu. Podstawa prawna: art. 6 ust. 1 lit. f RODO.
          </li>
        </ol>
        <p>Podanie danych jest dobrowolne, ale bez nich nie będziemy mogli odpowiedzieć na Twoją wiadomość.</p>
      </LegalSection>

      <LegalSection title="3. Pliki cookies i narzędzia zewnętrzne">
        <ol>
          <li>Serwis <strong>nie stosuje plików cookies</strong>, nie korzysta z narzędzi analitycznych, reklamowych ani wtyczek mediów społecznościowych. Czcionki są hostowane na własnym serwerze, bez połączeń z serwerami zewnętrznymi.</li>
          <li>
            W sekcji „Lokalizacja” możesz załadować mapę Google Maps. Mapa <strong>nie ładuje się automatycznie</strong>: dopiero po kliknięciu przycisku „Pokaż mapę Google” Twoja przeglądarka łączy się z serwerami Google, a Google (Google Ireland Ltd., Gordon House, Barrow Street, Dublin 4, Irlandia) może zapisać własne pliki cookies i przetwarzać Twój adres IP zgodnie z{" "}
            <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">polityką prywatności Google</a>. Kliknięcie przycisku stanowi zgodę na załadowanie tej treści (art. 6 ust. 1 lit. a RODO oraz art. 173 ustawy Prawo komunikacji elektronicznej). Zgoda dotyczy tylko bieżącej wizyty.
          </li>
        </ol>
      </LegalSection>

      <LegalSection title="4. Odbiorcy danych">
        <ol>
          <li>
            <strong>Hosting Serwisu:</strong> GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, USA (usługa GitHub Pages). GitHub przetwarza dane techniczne połączenia (pkt 2.2) jako podmiot przetwarzający. Przekazanie danych do USA odbywa się na podstawie decyzji Komisji Europejskiej w sprawie Ram ochrony danych UE–USA (Data Privacy Framework), do których GitHub przystąpił, oraz standardowych klauzul umownych.
          </li>
          <li><strong>Poczta elektroniczna:</strong> dostawca usługi poczty e-mail Administratora, jako podmiot przetwarzający.</li>
          <li><strong>Google</strong> w zakresie opisanym w pkt 3.2, wyłącznie po Twojej zgodzie.</li>
          <li>Organy publiczne, gdy obowiązek udostępnienia danych wynika z przepisów prawa.</li>
        </ol>
        <p>Nie sprzedajemy danych osobowych i nie udostępniamy ich w celach marketingowych.</p>
      </LegalSection>

      <LegalSection title="5. Okres przechowywania">
        <ol>
          <li>Korespondencja: przez czas potrzebny do obsługi sprawy, a następnie do upływu terminu przedawnienia ewentualnych roszczeń (co do zasady 3 lata, w relacjach z przedsiębiorcami zgodnie z art. 118 Kodeksu cywilnego), chyba że dłuższy okres wynika z przepisów prawa.</li>
          <li>Logi serwera: zgodnie z polityką retencji dostawcy hostingu, nie dłużej niż jest to konieczne dla bezpieczeństwa Serwisu.</li>
        </ol>
      </LegalSection>

      <LegalSection title="6. Twoje prawa">
        <p>Na zasadach określonych w RODO przysługuje Ci prawo do:</p>
        <ul>
          <li>dostępu do danych oraz otrzymania ich kopii (art. 15),</li>
          <li>sprostowania danych (art. 16),</li>
          <li>usunięcia danych (art. 17),</li>
          <li>ograniczenia przetwarzania (art. 18),</li>
          <li>przenoszenia danych w zakresie przetwarzanym na podstawie umowy (art. 20),</li>
          <li>wniesienia sprzeciwu wobec przetwarzania opartego na prawnie uzasadnionym interesie (art. 21),</li>
          <li>cofnięcia zgody w dowolnym momencie, bez wpływu na zgodność z prawem przetwarzania dokonanego przed jej cofnięciem.</li>
        </ul>
        <p>
          Aby skorzystać z tych praw, napisz na {company.email}. Przysługuje Ci również prawo wniesienia skargi do Prezesa Urzędu Ochrony Danych Osobowych, ul. Stawki 2, 00-193 Warszawa.
        </p>
      </LegalSection>

      <LegalSection title="7. Zautomatyzowane decyzje i profilowanie">
        <p>Nie podejmujemy decyzji opartych wyłącznie na zautomatyzowanym przetwarzaniu, w tym profilowaniu.</p>
      </LegalSection>

      <LegalSection title="8. Zmiany polityki">
        <p>Politykę możemy aktualizować w razie zmiany przepisów lub sposobu działania Serwisu. Aktualna wersja jest zawsze dostępna pod tym adresem, z datą obowiązywania podaną na górze strony.</p>
      </LegalSection>
    </LegalLayout>
  );
}
