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
};

export const building = {
  // Adres kamienicy – do uzupełnienia
  name: "Kamienica w sercu Gdańska",
  addressLine: "Śródmieście Gdańska, u wrót Głównego Miasta",
  currentUse: "hostel",
};

export const nav = [
  { href: "#o-spolce", label: "O spółce" },
  { href: "#kamienica", label: "Kamienica" },
  { href: "#wizja", label: "Wizja" },
  { href: "#lokalizacja", label: "Lokalizacja" },
  { href: "#kontakt", label: "Kontakt" },
];

export const hero = {
  eyebrow: "Gdańsk · Śródmieście",
  title: "Kamienica u wrót gdańskiej Starówki",
  lead:
    "OLTIM jest właścicielem zabytkowej kamienicy położonej w ścisłym centrum Gdańska, na skrzyżowaniu prowadzącym wprost na Główne Miasto. Dziś budynek tętni życiem jako hostel. Jutro stanie się hotelem klasy premium.",
  primaryCta: { href: "#wizja", label: "Poznaj naszą wizję" },
  secondaryCta: { href: "#kamienica", label: "O kamienicy" },
  facts: [
    { value: "1", label: "kamienica w centrum Gdańska" },
    { value: "4–5★", label: "planowany standard hotelu" },
    { value: String(company.foundedYear), label: "rok założenia spółki" },
  ],
};

export const about = {
  title: "O spółce",
  lead:
    "OLTIM sp. z o.o. sp. k. to gdańska spółka celowa, której przedmiotem działalności jest posiadanie, wynajem i rozwój nieruchomości w centrum Gdańska.",
  paragraphs: [
    "Spółka została zarejestrowana w Krajowym Rejestrze Sądowym w kwietniu 2018 roku. Jej komplementariuszem jest „OLTIM” sp. z o.o., a komandytariuszem Olech Holding Partnership en Commandite.",
    "Naszym głównym aktywem jest kamienica w ścisłym centrum Gdańska. Zarządzamy nią w sposób długofalowy: dbamy o substancję zabytkową, utrzymujemy stabilny przychód z najmu i konsekwentnie przygotowujemy obiekt do rozbudowy o hotel wysokiej klasy.",
  ],
  values: [
    {
      title: "Długofalowa perspektywa",
      text: "Inwestujemy z myślą o dekadach, nie kwartałach. Kamienica ma służyć miastu i gościom przez kolejne pokolenia.",
    },
    {
      title: "Szacunek dla historii",
      text: "Każda decyzja projektowa uwzględnia zabytkowy charakter budynku i otoczenia Głównego Miasta.",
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
    "Historyczna kamienica stoi na skrzyżowaniu, którym codziennie tysiące mieszkańców i turystów wchodzą na gdańską Starówkę.",
  paragraphs: [
    "Lokalizacja należy do najbardziej rozpoznawalnych w Gdańsku. Kilka minut spacerem dzieli budynek od Długiego Targu, Bazyliki Mariackiej, Motławy i Europejskiego Centrum Solidarności, a Dworzec Gdańsk Główny znajduje się w bezpośrednim sąsiedztwie.",
    "Obecnie kamienica jest wynajmowana pod działalność hostelową. Obiekt cieszy się wysokim obłożeniem przez cały rok, co potwierdza atrakcyjność miejsca i stanowi stabilną podstawę finansową dla kolejnego etapu rozwoju.",
  ],
  highlights: [
    { label: "Położenie", value: "Ścisłe centrum, wejście na Główne Miasto" },
    { label: "Stan obecny", value: "Najem pod hostel, całoroczne obłożenie" },
    { label: "Charakter", value: "Zabytkowa kamienica miejska" },
    { label: "Komunikacja", value: "Dworzec Gdańsk Główny w zasięgu spaceru" },
  ],
};

export const vision = {
  title: "Wizja: hotel klasy premium",
  lead:
    "Planujemy rozbudowę kamienicy o hotel w standardzie czterech lub pięciu gwiazdek, który połączy historyczną architekturę z najwyższym współczesnym komfortem.",
  steps: [
    {
      phase: "Dziś",
      title: "Stabilny najem",
      text: "Kamienica funkcjonuje jako hostel. Budujemy kapitał i przygotowujemy dokumentację.",
    },
    {
      phase: "Etap I",
      title: "Projekt i pozwolenia",
      text: "Koncepcja architektoniczna uwzględniająca wytyczne konserwatorskie, uzgodnienia i pozwolenie na budowę.",
    },
    {
      phase: "Etap II",
      title: "Rozbudowa",
      text: "Prace budowlane i konserwatorskie: nowa kubatura hotelowa zintegrowana z historyczną kamienicą.",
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
    "Architektura dialogująca z zabytkową tkanką Starówki",
    "Rozwiązania energooszczędne i cicha technologia",
  ],
};

export const location = {
  title: "Lokalizacja",
  lead: "Gdańsk, Śródmieście. Na skrzyżowaniu prowadzącym na Główne Miasto.",
  distances: [
    { place: "Długi Targ i Fontanna Neptuna", time: "ok. 5 min pieszo" },
    { place: "Bazylika Mariacka", time: "ok. 6 min pieszo" },
    { place: "Dworzec Gdańsk Główny", time: "ok. 5 min pieszo" },
    { place: "Europejskie Centrum Solidarności", time: "ok. 10 min pieszo" },
    { place: "Port lotniczy Gdańsk im. Lecha Wałęsy", time: "ok. 25 min samochodem" },
  ],
  // Współrzędne do uzupełnienia dokładnym adresem kamienicy (centrum Gdańska jako punkt wyjścia)
  mapEmbedQuery: "Główne Miasto, Gdańsk",
};

export const contact = {
  title: "Kontakt",
  lead: "Zapraszamy do kontaktu w sprawach współpracy, najmu i partnerstwa inwestycyjnego.",
};
