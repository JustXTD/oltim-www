import type { Metadata } from "next";
import Link from "next/link";
import { LegalLayout, LegalSection } from "@/components/LegalLayout";
import { company } from "@/content/site";

export const metadata: Metadata = {
  title: `Regulamin serwisu | ${company.shortName}`,
  description: `Regulamin korzystania z serwisu internetowego ${company.fullName}.`,
};

const addr = `${company.address.street}, ${company.address.postalCode} ${company.address.city}`;

export default function TermsPage() {
  return (
    <LegalLayout eyebrow="Informacje prawne" title="Regulamin serwisu" updated={company.legalEffectiveDate}>
      <LegalSection title="§ 1. Postanowienia ogólne">
        <ol>
          <li>
            Niniejszy regulamin określa zasady korzystania z serwisu internetowego dostępnego pod adresem{" "}
            <a href={company.siteUrl}>{company.siteUrl.replace("https://", "")}</a> (dalej: „Serwis”).
          </li>
          <li>
            Serwis prowadzi {company.fullName} z siedzibą w Gdańsku, {addr}, wpisana do rejestru przedsiębiorców Krajowego Rejestru Sądowego pod numerem KRS {company.krs}, NIP {company.nip}, REGON {company.regon} (dalej: „Usługodawca”).
          </li>
          <li>Kontakt z Usługodawcą: e-mail {company.email}, telefon {company.phone}.</li>
          <li>
            Regulamin jest regulaminem świadczenia usług drogą elektroniczną w rozumieniu art. 8 ustawy z dnia 18 lipca 2002 r. o świadczeniu usług drogą elektroniczną i jest nieodpłatnie udostępniany w Serwisie w sposób umożliwiający jego pobranie, utrwalenie i wydrukowanie.
          </li>
        </ol>
      </LegalSection>

      <LegalSection title="§ 2. Rodzaj i zakres usług">
        <ol>
          <li>
            Serwis ma charakter wyłącznie informacyjny. Usługodawca świadczy za jego pośrednictwem nieodpłatną usługę polegającą na udostępnianiu treści dotyczących Usługodawcy, posiadanej przez niego nieruchomości oraz planów inwestycyjnych.
          </li>
          <li>Serwis nie umożliwia zakładania kont, zawierania umów ani dokonywania płatności. Serwis nie zawiera formularzy zbierających dane.</li>
          <li>
            Informacje zamieszczone w Serwisie, w szczególności dotyczące planowanej rozbudowy nieruchomości i jej przyszłego standardu, mają charakter poglądowy, odzwierciedlają zamierzenia Usługodawcy na dzień publikacji i mogą ulec zmianie. Nie stanowią one oferty w rozumieniu art. 66 Kodeksu cywilnego ani zapewnienia co do przyszłych zdarzeń, wyników lub terminów.
          </li>
        </ol>
      </LegalSection>

      <LegalSection title="§ 3. Warunki korzystania">
        <ol>
          <li>Korzystanie z Serwisu jest bezpłatne i nie wymaga rejestracji.</li>
          <li>
            Do korzystania z Serwisu niezbędne jest urządzenie z dostępem do internetu oraz aktualna przeglądarka internetowa obsługująca HTML5 i CSS3. Do wyświetlenia osadzonej mapy wymagana jest obsługa JavaScript oraz wyrażenie zgody na załadowanie treści Google Maps.
          </li>
          <li>Usługobiorca zobowiązany jest do korzystania z Serwisu zgodnie z prawem i dobrymi obyczajami. Zakazane jest dostarczanie treści o charakterze bezprawnym oraz podejmowanie działań zakłócających pracę Serwisu.</li>
          <li>Umowa o świadczenie usługi drogą elektroniczną zostaje zawarta z chwilą wejścia do Serwisu i rozwiązuje się z chwilą jego opuszczenia.</li>
        </ol>
      </LegalSection>

      <LegalSection title="§ 4. Prawa własności intelektualnej">
        <ol>
          <li>
            Wszelkie treści zamieszczone w Serwisie, w tym teksty, logotyp OLTIM, ilustracje, grafiki, zdjęcia oraz układ Serwisu, stanowią własność Usługodawcy lub są wykorzystywane na podstawie stosownych uprawnień i podlegają ochronie na podstawie ustawy z dnia 4 lutego 1994 r. o prawie autorskim i prawach pokrewnych oraz ustawy z dnia 30 czerwca 2000 r. Prawo własności przemysłowej.
          </li>
          <li>Korzystanie z treści Serwisu dozwolone jest wyłącznie w zakresie własnego użytku osobistego. Jakiekolwiek inne wykorzystanie, w szczególności kopiowanie, rozpowszechnianie lub modyfikowanie, wymaga uprzedniej pisemnej zgody Usługodawcy.</li>
        </ol>
      </LegalSection>

      <LegalSection title="§ 5. Odpowiedzialność">
        <ol>
          <li>Usługodawca dokłada starań, aby informacje w Serwisie były aktualne i rzetelne, nie gwarantuje jednak ich kompletności ani przydatności do określonego celu.</li>
          <li>Usługodawca zastrzega prawo do czasowego wyłączenia Serwisu w celach technicznych oraz do zmiany jego treści w dowolnym czasie bez uprzedzenia.</li>
          <li>Serwis może zawierać odnośniki do stron podmiotów trzecich (m.in. Google Maps). Usługodawca nie odpowiada za treść ani zasady ochrony prywatności tych stron.</li>
          <li>Postanowienia niniejszego paragrafu nie wyłączają ani nie ograniczają odpowiedzialności Usługodawcy w zakresie, w jakim nie jest to dopuszczalne przez bezwzględnie obowiązujące przepisy prawa.</li>
        </ol>
      </LegalSection>

      <LegalSection title="§ 6. Reklamacje">
        <ol>
          <li>Reklamacje dotyczące działania Serwisu można składać na adres e-mail {company.email} lub pisemnie na adres siedziby Usługodawcy.</li>
          <li>Reklamacja powinna zawierać dane umożliwiające kontakt oraz opis problemu. Usługodawca rozpatruje reklamacje w terminie 14 dni od dnia ich otrzymania i udziela odpowiedzi na adres wskazany przez zgłaszającego.</li>
        </ol>
      </LegalSection>

      <LegalSection title="§ 7. Dane osobowe">
        <p>
          Zasady przetwarzania danych osobowych oraz informacje o plikach cookies określa{" "}
          <Link href="/polityka-prywatnosci">Polityka prywatności</Link>, stanowiąca integralną część Regulaminu.
        </p>
      </LegalSection>

      <LegalSection title="§ 8. Postanowienia końcowe">
        <ol>
          <li>Usługodawca może zmienić Regulamin z ważnych przyczyn, w szczególności w razie zmiany przepisów prawa lub zakresu Serwisu. Zmieniony Regulamin obowiązuje od dnia jego publikacji w Serwisie.</li>
          <li>W sprawach nieuregulowanych stosuje się przepisy prawa polskiego, w szczególności Kodeksu cywilnego oraz ustawy o świadczeniu usług drogą elektroniczną.</li>
          <li>Regulamin obowiązuje od dnia {company.legalEffectiveDate}.</li>
        </ol>
      </LegalSection>
    </LegalLayout>
  );
}
