import type { SitePreset } from "./types";

const siteCity = "Leszno i okolice";
const cityLocative = "w Lesznie";
const siteName = "HydraulikLeszno24";

export const hydraulikLesznoPreset: SitePreset = {
  id: "hydraulik-leszno",
  label: "Hydraulik Leszno — Damian Dopierała",
  siteName,
  companyLegalName: "Hydraulikleszno24 Damian Dopierała",
  siteCity,
  cityLocative,
  siteDefaultUrl: "https://hydraulikleszno24.pl",
  email: "kontakt@hydraulikleszno24.pl",
  phoneDisplay: "728 778 631",
  phoneE164: "+48728778631",
  address: "ul. gen. Jarosława Dąbrowskiego 25/10, 64-100 Leszno",
  addressStreet: "ul. gen. Jarosława Dąbrowskiego 25/10",
  addressCity: "Leszno",
  addressPostal: "64-100",
  serviceArea: "Leszno i okolice, dojazd do klienta",
  mapsQuery: "Damian Dopierała Autoryzowany Instalator Junkers-Bosch Leszno",
  mapsUrl: "https://maps.app.goo.gl/bbEJTMzqeH55J5fVA",
  googleReviewsUrl: "https://maps.app.goo.gl/bbEJTMzqeH55J5fVA",
  nip: "697-137-08-72",
  regon: "411546130",
  hours: "Pn - So: 8:00 - 16:00",
  logoUrl: "/logo.png",
  logoIncludesName: true,
  faviconUrl: "/favicon.svg",
  heroImage: "/gallery/real-hydro.webp",
  siteTitle: `Hydraulik Leszno | ${siteName}`,
  siteKeywords:
    "hydraulik Leszno, pogotowie hydrauliczne, instalacje wodno-kanalizacyjne, montaż kotłów, udrażnianie kanalizacji, instalacje gazowe, serwis Junkers Bosch",
  siteDescription: `Montaż i serwis instalacji hydraulicznych, grzewczych i gazowych ${cityLocative}. Pogotowie 24h, dojazd do klienta. Zadzwoń: 728 778 631.`,
  ogImage: "/gallery/real-hydro.webp",
  googleRating: 4.6,
  googleReviewCount: 39,
  partners: ["Junkers-Bosch", "Viega", "Termet"],
  gallery: [
    {
      image: "/gallery/real-01.webp",
      alt: "Montaż kotła i zbiornika CWU, Leszno",
      caption: "Instalacja grzewcza",
    },
    {
      image: "/gallery/real-02.webp",
      alt: "Montaż kotła gazowego kondensacyjnego, Leszno",
      caption: "Kocioł gazowy",
    },
    {
      image: "/gallery/real-03.webp",
      alt: "Montaż kotłów gazowych Termet, Leszno",
      caption: "Kotły gazowe",
    },
    {
      image: "/gallery/real-hydro.webp",
      alt: "Instalacja hydrauliczna z rozdzielaczem, Leszno",
      caption: "Instalacja hydrauliczna",
    },
    {
      image: "/gallery/real-05.webp",
      alt: "Instalacja wewnętrzna pompy ciepła, Leszno",
      caption: "Instalacja wewnętrzna",
    },
    {
      image: "/gallery/real-06.webp",
      alt: "Uruchomienie instalacji grzewczej Thermia, Leszno",
      caption: "Uruchomienie instalacji",
    },
  ],
  reviews: [
    {
      name: "Sebastian M.",
      text: "Firma godna polecenia. Usługa montażu i uszczelnienia grzejnika łazienkowego przeprowadzona szybko i fachowo. Firma otrzyma ode mnie następne większe zlecenie za dwa miesiące. Jestem bardzo zadowolony.",
      source: "google",
      rating: 5,
      relativeTime: "2 lata temu",
    },
    {
      name: "Maciej B.",
      text: "Tanio i szybko naprawdę polecam oby więcej takich ludzi którzy mają pojęcie co robić",
      source: "google",
      rating: 5,
      relativeTime: "3 lata temu",
    },
    {
      name: "Marika M.",
      text: "Panowie szybko zamontowali płytę gazową i dokładnie sprawdzili szczelność gazu. Cały czas w gotowości, nawet w tym samym dniu montaż. Szczerze polecam.",
      source: "google",
      rating: 5,
      relativeTime: "2 lata temu",
    },
  ],
  heroHeadline: "Montaż i serwis\ninstalacji hydraulicznych",
  heroBullets: [
    "Instalacje wodno-kanalizacyjne, grzewcze i gazowe. Autoryzowany serwis Junkers-Bosch.",
    "Pogotowie hydrauliczne 24h. Dojazd na terenie Leszna i okolic.",
  ],
  footerTagline: "Hydraulika, instalacje grzewcze i pogotowie 24h",
  servicesSectionSubtitle:
    "Montaż, naprawy i serwis instalacji wodnych, grzewczych i gazowych. Udrażnianie kanalizacji i pogotowie 24h.",
  gallerySectionSubtitle: "Wybrane realizacje montażowe w Lesznie i okolicach.",
  services: [
    {
      icon: "alert-triangle",
      title: "Pogotowie hydrauliczne 24h",
      desc: "Szybka reakcja przy awariach wodnych i hydraulicznych. Dojazd na terenie Leszna i okolic.",
    },
    {
      icon: "check-circle",
      title: "Montaż urządzeń i armatury",
      desc: "Kotły, bojlery, podgrzewacze, pralki, zmywarki, zlewy, krany i baterie.",
    },
    {
      icon: "wrench",
      title: "Instalacje wodno-kanalizacyjne",
      desc: "Montaż rur PVC, PEX, PE, PP i miedzi. Kompleksowe instalacje wodne i kanalizacyjne.",
    },
    {
      icon: "flame",
      title: "Wymiana grzejników i armatury",
      desc: "Grzejniki, kaloryfery, zawory termostatyczne, wodomierze i elementy instalacji CO.",
    },
    {
      icon: "wrench",
      title: "Udrażnianie kanalizacji",
      desc: "Mechaniczne, chemiczne i ciśnieniowe usuwanie zatorów w odpływach i kanalizacji.",
    },
    {
      icon: "shield-check",
      title: "Instalacje gazowe i przeglądy",
      desc: "Kontrola szczelności instalacji gazowych i okresowe przeglądy zgodnie z wymogami.",
    },
  ],
  faqs: [
    {
      q: "Czy oferujecie pogotowie hydrauliczne?",
      a: "Tak. Działamy 24h przy awariach hydraulicznych na terenie Leszna i okolic. Zadzwoń, a potwierdzimy możliwy termin dojazdu.",
    },
    {
      q: "Jakie instalacje montujecie?",
      a: "Wodno-kanalizacyjne, grzewcze i gazowe. Pracujemy na rurach PVC, PEX, PE, PP i miedzi.",
    },
    {
      q: "Czy jesteście autoryzowanym serwisem kotłów?",
      a: "Tak. Jesteśmy autoryzowanym instalatorem Junkers-Bosch. Montujemy i serwisujemy kotły oraz instalacje grzewcze.",
    },
    {
      q: "Ile kosztuje usługa hydrauliczna?",
      a: "Koszt zależy od zakresu prac. Dokładną wycenę przedstawimy po oględzinach lub krótkiej rozmowie telefonicznej.",
    },
    {
      q: "Czy dojeżdżacie do klienta?",
      a: `Tak. Realizujemy zlecenia ${cityLocative} i okolicach, z dojazdem na miejsce.`,
    },
  ],
  serviceOptionGroups: [
    {
      label: "Pogotowie i naprawy",
      options: ["Pogotowie hydrauliczne 24h", "Naprawa wycieku", "Udrażnianie kanalizacji"],
    },
    {
      label: "Montaż",
      options: ["Montaż kotła lub bojlera", "Montaż armatury i baterii", "Podłączenie AGD"],
    },
    {
      label: "Instalacje",
      options: ["Instalacja wodno-kanalizacyjna", "Instalacja grzewcza", "Instalacja gazowa"],
    },
    {
      label: "Serwis",
      options: ["Wymiana grzejnika", "Przegląd instalacji gazowej", "Potrzebuję doradztwa"],
    },
  ],
};
