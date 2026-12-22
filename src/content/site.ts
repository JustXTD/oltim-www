/**
 * Wszystkie treści i dane strony w jednym miejscu.
 * Edytuj ten plik, aby zmienić teksty bez dotykania komponentów.
 */

export const company = {
  shortName: "OLTIM",
  fullName: "„OLTIM” Spółka z ograniczoną odpowiedzialnością Spółka komandytowa",
  legalForm: "spółka komandytowa",
  krs: "0000730024",
  nip: "5842771806",
  regon: "380075696",
  foundedYear: 2018,
  registrationDate: "27 kwietnia 2018",
  registryCourt:
    "Sąd Rejonowy Gdańsk-Północ w Gdańsku, VII Wydział Gospodarczy Krajowego Rejestru Sądowego",
  address: {
    street: "ul. Kołobrzeska 30",
    postalCode: "80-394",
    city: "Gdańsk",
    country: "Polska",
  },
  generalPartner: {
    name: "„OLTIM” Spółka z ograniczoną odpowiedzialnością",
    krs: "0000399672",
    nip: "5842723807",
  },
  limitedPartner: "Olech Holding Partnership en Commandite",
  // Uzupełnij, gdy będą dostępne:
  email: "biuro@oltim.pl",
  phone: "+48 000 000 000",
  copyrightYear: 2026,
  /** Adres serwisu (bez końcowego ukośnika). Zmień po podpięciu własnej domeny. */
  siteUrl: "https://justxtd.github.io/oltim-www",
  /** Data obowiązywania dokumentów prawnych (regulamin, polityka prywatności). */
  legalEffectiveDate: "22 grudnia 2026",
};

export const building = {
  name: "Kamienica przy Targu Drzewnym",
  street: "Targ Drzewny 12/14",
  postalCode: "80-886",
  city: "Gdańsk",
  addressLine: "Targ Drzewny 12/14, 80-886 Gdańsk",
  currentUse: "hostel",
  mapsQuery: "Targ Drzewny 12/14, 80-886 Gdańsk",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Targ+Drzewny+12%2F14%2C+80-886+Gda%C5%84sk",
};

export const nav = [
  { href: "/#o-spolce", label: "O spółce" },
  { href: "/#kamienica", label: "Kamienica" },
  { href: "/#wizja", label: "Wizja" },
  { href: "/#lokalizacja", label: "Lokalizacja" },
  { href: "/#wspolpraca", label: "Współpraca" },
  { href: "/#kontakt", label: "Kontakt" },
];

/**
 * Galeria zdjęć kamienicy. Wrzuć pliki do public/photos/ i wpisz ścieżkę w `src`.
 * Puste `src` = elegancki placeholder z podpisem.
 */
export const visuals = {
  /** Kadr pionowy do hero */
  hero: { src: "/photos/hero-wizualizacja.webp", alt: "Wizualizacja narożnika kamienicy przy Targu Drzewnym 12/14 nocą", width: 1256, height: 1570 },
  /** Duży kadr w sekcji Kamienica */
  feature: { src: "/photos/wizualizacja-noc-pierzeja.webp", alt: "Wizualizacja pierzei kamienicy przy Targu Drzewnym nocą", width: 2200, height: 1364 },
  /** Pełnoekranowy kadr w sekcji Wizja */
  vision: { src: "/photos/wizualizacja-noc-szeroka.webp", alt: "Wizualizacja kamienicy przy Targu Drzewnym nocą, widok od strony Wałów Jagiellońskich", width: 2200, height: 1570 },
  caption: "Wizualizacja · Targ Drzewny 12/14",
};

export const gallery: { src: string; alt: string; caption: string; wide?: boolean }[] = [
  { src: "/photos/wizualizacja-noc-naroznik.webp", alt: "Wizualizacja narożnika kamienicy od strony Targu Drzewnego nocą", caption: "Narożnik od Targu Drzewnego", wide: true },
  { src: "/photos/wizualizacja-dzien.webp", alt: "Wizualizacja kamienicy przy Targu Drzewnym w dzień", caption: "Widok dzienny" },
  { src: "/photos/wizualizacja-noc-szeroka.webp", alt: "Wizualizacja kamienicy przy Targu Drzewnym nocą", caption: "Pierzeja nocą" },
];

export const partners = {
  title: "Współpraca",
  lead:
    "Rozbudowa kamienicy do standardu hotelu 4–5★ to przedsięwzięcie wieloletnie. Otwarcie rozmawiamy z partnerami, którzy chcą w nim uczestniczyć.",
  audiences: [
    {
      title: "Operatorzy hotelowi",
      text: "Sieci i marki butikowe zainteresowane prowadzeniem obiektu premium w najlepszej lokalizacji Gdańska. Zapraszamy do rozmów o modelu współpracy na wczesnym etapie projektu.",
    },
    {
      title: "Partnerzy kapitałowi",
      text: "Inwestorzy poszukujący długoterminowej ekspozycji na rynek hotelowy Trójmiasta, w oparciu o aktywo z udokumentowaną historią najmu.",
    },
    {
      title: "Architekci i wykonawcy",
      text: "Pracownie z doświadczeniem w realizacjach hotelowych w ścisłych centrach miast oraz wykonawcy pracujący w historycznym otoczeniu.",
    },
  ],
  cta: { label: "Porozmawiajmy", href: "/#kontakt" },
};

export const hero = {
  eyebrow: "Gdańsk · Targ Drzewny 12/14 · 54°21′N 18°39′E",
  title: "Kamienica u\u00a0wrót gdańskiej Starówki",
  /** Słowo z tytułu wyróżnione kursywą */
  titleEmphasis: "Starówki",
  lead:
    "OLTIM jest właścicielem kamienicy przy Targu Drzewnym 12/14, w ścisłym centrum Gdańska, na skrzyżowaniu prowadzącym wprost na Główne Miasto. Dziś budynek tętni życiem jako hostel. Jutro stanie się hotelem klasy premium.",
  primaryCta: { href: "#wizja", label: "Poznaj naszą wizję" },
  secondaryCta: { href: "#kamienica", label: "O kamienicy" },
  facts: [
    { label: "Adres", value: "Targ Drzewny 12/14" },
    { label: "Stan obecny", value: "Najem pod hostel" },
    { label: "Cel", value: "Hotel 4–5 gwiazdek" },
    { label: "Spółka od", value: String(company.foundedYear) },
  ],
};

export const statement = {
  text: "Jedna kamienica. Jedno z najlepszych miejsc w Gdańsku. Długofalowy plan, by stała się hotelem, na jaki zasługuje to miasto.",
  aside:
    "OLTIM to spółka celowa. Nie budujemy portfela setek nieruchomości. Skupiamy się na jednym adresie i prowadzimy go od stabilnego najmu do obiektu klasy premium.",
};

export const about = {
  title: "O spółce",
  lead:
    "OLTIM sp. z o.o. sp. k. to gdańska spółka celowa, której przedmiotem działalności jest posiadanie, wynajem i rozwój nieruchomości w centrum Gdańska.",
  paragraphs: [
    "Spółka została zarejestrowana w Krajowym Rejestrze Sądowym w kwietniu 2018 roku. Jej komplementariuszem jest „OLTIM” sp. z o.o., a komandytariuszem Olech Holding Partnership en Commandite.",
    "Naszym głównym aktywem jest kamienica w ścisłym centrum Gdańska. Zarządzamy nią w sposób długofalowy: dbamy o budynek, utrzymujemy stabilny przychód z najmu i konsekwentnie przygotowujemy obiekt do rozbudowy o hotel wysokiej klasy.",
  ],
  values: [
    {
      title: "Długofalowa perspektywa",
      text: "Inwestujemy z myślą o dekadach, nie kwartałach. Kamienica ma służyć miastu i gościom przez kolejne pokolenia.",
    },
    {
      title: "Szacunek dla historii",
      text: "Każda decyzja projektowa uwzględnia historyczne otoczenie Głównego Miasta i skalę sąsiedniej zabudowy.",
    },
    {
      title: "Jakość ponad skalę",
      text: "Celem jest obiekt klasy premium: dopracowany w detalu, a nie największy.",
    },
  ],
};

export const kamienica = {
  title: "Kamienica",
  lead:
    "Kamienica stoi przy Targu Drzewnym, na skrzyżowaniu, którym codziennie tysiące mieszkańców i turystów wchodzą na gdańską Starówkę.",
  paragraphs: [
    "Lokalizacja należy do najbardziej rozpoznawalnych w Gdańsku. Targ Drzewny łączy Wały Jagiellońskie z Podwalem Staromiejskim i sąsiaduje z Targiem Węglowym, Złotą Bramą i ulicą Długą. Kilka minut spacerem dzieli budynek od Długiego Targu, Bazyliki Mariackiej i Motławy, a Dworzec Gdańsk Główny jest w zasięgu krótkiego spaceru.",
    "Obecnie kamienica jest wynajmowana pod działalność hostelową. Obiekt cieszy się wysokim obłożeniem przez cały rok, co potwierdza atrakcyjność miejsca i stanowi stabilną podstawę finansową dla kolejnego etapu rozwoju.",
  ],
  highlights: [
    { label: "Położenie", value: "Targ Drzewny 12/14, wejście na Główne Miasto" },
    { label: "Stan obecny", value: "Najem pod hostel, całoroczne obłożenie" },
    { label: "Charakter", value: "Kamienica narożna, pięć kondygnacji" },
    { label: "Komunikacja", value: "Dworzec Gdańsk Główny w zasięgu spaceru" },
  ],
};

export const vision = {
  title: "Wizja: hotel klasy premium",
  lead:
    "Planujemy rozbudowę kamienicy o hotel w standardzie czterech lub pięciu gwiazdek, który połączy charakter tego miejsca z najwyższym współczesnym komfortem.",
  steps: [
    {
      phase: "Dziś",
      title: "Stabilny najem",
      text: "Kamienica funkcjonuje jako hostel. Budujemy kapitał i przygotowujemy dokumentację.",
    },
    {
      phase: "Etap I",
      title: "Projekt i pozwolenia",
      text: "Koncepcja architektoniczna, uzgodnienia z urzędem miasta i konserwatorem, pozwolenie na budowę.",
    },
    {
      phase: "Etap II",
      title: "Rozbudowa",
      text: "Prace budowlane: nowa kubatura hotelowa zintegrowana z istniejącą kamienicą.",
    },
    {
      phase: "Cel",
      title: "Hotel 4–5★",
      text: "Butikowy hotel klasy premium w najlepszej lokalizacji Gdańska, otwarty dla gości z Polski i ze świata.",
    },
  ],
  pillars: [
    "Pokoje i apartamenty o podwyższonym standardzie",
    "Restauracja i strefa wellness",
    "Architektura dialogująca z tkanką Starówki",
    "Rozwiązania energooszczędne i cicha technologia",
  ],
};

export const location = {
  title: "Lokalizacja",
  lead: "Targ Drzewny 12/14, 80-886 Gdańsk. Na skrzyżowaniu Wałów Jagiellońskich i Podwala Staromiejskiego, tuż przy Złotej Bramie i ulicy Długiej.",
  distances: [
    { place: "Złota Brama i ulica Długa", time: "ok. 2 min pieszo" },
    { place: "Długi Targ i Fontanna Neptuna", time: "ok. 6 min pieszo" },
    { place: "Bazylika Mariacka", time: "ok. 6 min pieszo" },
    { place: "Dworzec Gdańsk Główny", time: "ok. 7 min pieszo" },
    { place: "Europejskie Centrum Solidarności", time: "ok. 12 min pieszo" },
    { place: "Port lotniczy Gdańsk im. Lecha Wałęsy", time: "ok. 25 min samochodem" },
  ],
};

export const contact = {
  title: "Kontakt",
  lead: "Zapraszamy do kontaktu w sprawach współpracy, najmu i partnerstwa inwestycyjnego.",
};
