import { ROUTES } from "@/lib/routes";

export const NAV_LINKS = [
  { label: "Startseite", href: ROUTES.home, match: "home" as const },
  { label: "Leistungen", href: ROUTES.leistungen, match: "hash" as const },
  { label: "Für Firmenkunden", href: ROUTES.unternehmen, match: "unternehmen" as const },
  { label: "Über uns", href: ROUTES.ueberUns, match: "hash" as const },
  { label: "Kontakt", href: ROUTES.kontakt, match: "kontakt" as const },
] as const;

export const HEADER_ICONS = "/Header/Header_Icons";

export const PROCESS_STEPS = [
  {
    icon: "truck",
    iconImage: `${HEADER_ICONS}/icon-abhol-lieferservice-kreis-freigestellt-1024.png`,
    title: "Abholung",
    description: "Wir holen Ihre Wäsche bequem bei Ihnen ab.",
  },
  {
    icon: "wash",
    iconImage: `${HEADER_ICONS}/clean-icon-reinigung-512-freigestellt.png`,
    title: "Reinigung",
    description: "Professionelle Reinigung mit höchster Sorgfalt.",
  },
  {
    icon: "fold",
    iconImage: `${HEADER_ICONS}/clean-icon-falten-512-freigestellt.png`,
    title: "Falten",
    description: "Fachgerecht gefaltet oder auf Wunsch gebügelt.",
  },
  {
    icon: "deliver",
    iconImage: `${HEADER_ICONS}/icon-abhol-lieferservice-kreis-freigestellt-1024.png`,
    title: "Lieferung",
    description: "Frisch, sauber und pünktlich zu Ihnen zurück.",
  },
] as const;

export const HOW_IT_WORKS_STEPS = [
  {
    step: 1,
    title: "Wäsche abgeben",
    description: "Wir holen Ihre Wäsche bequem bei Ihnen ab.",
    image:
      "https://images.unsplash.com/photo-1582735689365-3527aad29772?w=600&q=80",
    alt: "Wäschesack bereit zur Abholung",
  },
  {
    step: 2,
    title: "Wir reinigen",
    description: "Mit modernsten Verfahren und viel Sorgfalt.",
    image:
      "https://images.unsplash.com/photo-1616625482495-4869d10c37bc?w=600&q=80",
    alt: "Professionelle Wäscherei",
  },
  {
    step: 3,
    title: "Wir liefern zurück",
    description: "Sauber, frisch und pünktlich bei Ihnen.",
    image:
      "https://images.unsplash.com/photo-1556912173-2e4c2b38bf8a?w=600&q=80",
    alt: "Gefaltete saubere Wäsche",
  },
] as const;

export const BENEFITS = [
  {
    icon: "shield",
    title: "Hygienisch & sicher",
    description: "Höchste Standards für Ihre Gesundheit.",
  },
  {
    icon: "leaf",
    title: "Nachhaltig",
    description: "Umweltfreundliche Reinigung und Verpackung.",
  },
  {
    icon: "clock",
    title: "Zuverlässig",
    description: "Pünktlich, flexibel und immer für Sie da.",
  },
  {
    icon: "headset",
    title: "Persönlicher Service",
    description: "Wir sind jederzeit erreichbar.",
  },
] as const;

export const CUSTOMER_AVATARS = [
  "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop&crop=face",
  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=face",
  "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop&crop=face",
  "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&fit=crop&crop=face",
] as const;

export const HERO_IMAGE = "/Header/Wäsche_1.png";

export const LOGO_IMAGE = "/Logo/PNG - Final Logo - Arzu- without tagline.png";

export const SERVICE_AREA_IMAGE =
  "https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?w=800&q=80";

export const LEISTUNGEN_ASSETS = "/Leistungen";

export const EXPRESS_WASH_ITEMS = [
  { id: "hemd", label: "Hemd / Bluse" },
  { id: "hose", label: "Hose / Rock" },
  { id: "kleid", label: "Kleid / Anzug" },
  { id: "jacke", label: "Jacke / Mantel" },
  { id: "bettwaesche", label: "Bettwäsche (Set)" },
  { id: "handtuch", label: "Handtücher" },
  { id: "bettdecke", label: "Bettdecke / Kissen" },
  { id: "sonstiges", label: "Sonstiges" },
] as const;

export const SERVICE_HIGHLIGHTS = [
  {
    icon: "shield",
    title: "Höchste Qualität",
    description: "Modernste Technik & höchste Standards.",
  },
  {
    icon: "leaf",
    title: "Nachhaltig & schonend",
    description: "Schonende Reinigung & umweltbewusste Verfahren.",
  },
  {
    icon: "headset",
    title: "Persönlicher Service",
    description: "Individuelle Beratung & fester Ansprechpartner.",
  },
] as const;

export const SERVICE_SHOWCASE = [
  {
    number: "01",
    slug: "textilreinigung",
    icon: "shirt",
    category: "PROFESSIONELLE REINIGUNG",
    title: "Chemische Reinigung / Textilreinigung",
    description:
      "Professionelle Reinigung empfindlicher Textilien – schonend, gründlich und mit höchster Sorgfalt für Ihre Kleidung.",
    features: ["Fleckenbehandlung", "Faserpflege", "Hygienisch gereinigt", "Schnelle Rückgabe"],
    image: `${LEISTUNGEN_ASSETS}/textilreinigung-4k.png`,
  },
  {
    number: "02",
    slug: "waescheservice",
    icon: "laundry",
    category: "ALLTAGSWÄSCHE",
    title: "Wäscheservice",
    description:
      "Waschen, Trocknen und Falten – Ihre Alltagswäsche bequem und zuverlässig aus einer Hand.",
    features: ["Waschen & Trocknen", "Sorgfältiges Falten", "Schonende Pflege", "Flexible Abholung"],
    image: `${LEISTUNGEN_ASSETS}/waescheservice-4k.png`,
  },
  {
    number: "03",
    slug: "buegelservice",
    icon: "iron",
    category: "BÜGELSERVICE",
    title: "Bügelservice",
    description:
      "Hemden, Blusen und Business-Kleidung – professionell gebügelt und faltenfrei zurück.",
    features: ["Faltenfrei", "Business-Qualität", "Schnelle Bearbeitung", "Perfekter Sitz"],
    image: `${LEISTUNGEN_ASSETS}/wir-reinigen-4k.png`,
  },
  {
    number: "04",
    slug: "aenderungsschneiderei",
    icon: "scissors",
    category: "ÄNDERUNGSSCHNEIDEREI",
    title: "Änderungsschneiderei",
    description:
      "Passgenaue Änderungen und Reparaturen – damit Ihre Kleidung perfekt sitzt.",
    features: ["Maßanfertigung", "Reparaturen", "Kürzungen", "Individuelle Anpassung"],
    image: `${LEISTUNGEN_ASSETS}/aenderungsschneiderei-4k.png`,
  },
  {
    number: "05",
    slug: "teppichreinigung",
    icon: "carpet",
    category: "TEPPICHREINIGUNG",
    title: "Teppichreinigung",
    description:
      "Schonende Tiefenreinigung für Teppiche aller Art – für mehr Hygiene und Frische in Ihren Räumen.",
    features: ["Tiefenreinigung", "Geruchsneutralisation", "Schonende Verfahren", "Alle Teppicharten"],
    image: `${LEISTUNGEN_ASSETS}/teppichreinigung-4k.png`,
  },
  {
    number: "06",
    slug: "gardinenreinigung",
    icon: "curtains",
    category: "GARDINENREINIGUNG",
    title: "Gardinenreinigung",
    description:
      "Vorhänge und Gardinen fachgerecht reinigen – sauber, frisch und formstabil.",
    features: ["Formstabil", "Schonende Reinigung", "Abholung möglich", "Professionelle Pflege"],
    image: null,
  },
  {
    number: "07",
    slug: "lederreinigung",
    icon: "leather",
    category: "LEDERPFLEGE",
    title: "Leder- und Wildlederreinigung",
    description:
      "Spezialreinigung und Pflege für Leder, Wildleder und empfindliche Oberflächen.",
    features: ["Spezialverfahren", "Materialschonend", "Imprägnierung", "Farbauffrischung"],
    image: null,
  },
  {
    number: "08",
    slug: "abhol-lieferservice",
    icon: "delivery",
    category: "SERVICE",
    title: "Abhol- & Lieferservice",
    description:
      "Wir holen Ihre Wäsche ab und liefern sie sauber und frisch wieder zu Ihnen nach Hause.",
    features: ["Flexible Termine", "Zuverlässige Logistik", "Bequem & zeitsparend", "Persönlicher Service"],
    image: `${LEISTUNGEN_ASSETS}/abhol-lieferservice-4k.png`,
  },
] as const;

export type ServiceShowcase = (typeof SERVICE_SHOWCASE)[number];

export const SERVICE_BOTTOM_USPS = [
  {
    icon: "clock",
    title: "Zeit sparen",
    description: "Mehr Zeit für das, was Ihnen wichtig ist.",
  },
  {
    icon: "sparkles",
    title: "Perfekte Ergebnisse",
    description: "Höchste Qualität bei jedem Auftrag.",
  },
  {
    icon: "leaf",
    title: "Nachhaltig",
    description: "Umweltbewusste und schonende Verfahren.",
  },
  {
    icon: "headset",
    title: "Persönlicher Service",
    description: "Individuelle Beratung & fester Ansprechpartner.",
  },
] as const;

export const SERVICES = [
  {
    number: "01",
    slug: "textilreinigung",
    icon: "shirt",
    title: "Chemische Reinigung / Textilreinigung",
    description:
      "Schonende Profi-Reinigung für empfindliche und hochwertige Kleidungsstücke – gründlich und zuverlässig.",
    image: `${LEISTUNGEN_ASSETS}/textilreinigung-4k.png`,
  },
  {
    number: "02",
    slug: "waescheservice",
    icon: "laundry",
    title: "Wäscheservice",
    description:
      "Waschen • Trocknen • Falten – deine Alltagswäsche bequem und zeitsparend aus einer Hand.",
    image: `${LEISTUNGEN_ASSETS}/waescheservice-4k.png`,
  },
  {
    number: "03",
    slug: "buegelservice",
    icon: "iron",
    title: "Bügelservice",
    description:
      "Hemden, Blusen und Business-Kleidung – professionell gebügelt und faltenfrei zurück.",
    image: `${LEISTUNGEN_ASSETS}/wir-reinigen-4k.png`,
  },
  {
    number: "04",
    slug: "aenderungsschneiderei",
    icon: "scissors",
    title: "Änderungsschneiderei",
    description:
      "Passgenaue Änderungen und Reparaturen – damit deine Kleidung perfekt sitzt.",
    image: `${LEISTUNGEN_ASSETS}/aenderungsschneiderei-4k.png`,
  },
  {
    number: "05",
    slug: "teppichreinigung",
    icon: "carpet",
    title: "Teppichreinigung",
    description:
      "Schonende Tiefenreinigung für Teppiche aller Art – für mehr Hygiene und Frische.",
    image: `${LEISTUNGEN_ASSETS}/teppichreinigung-4k.png`,
  },
  {
    number: "06",
    slug: "gardinenreinigung",
    icon: "curtains",
    title: "Gardinenreinigung",
    description:
      "Vorhänge und Gardinen fachgerecht reinigen – sauber, frisch und formstabil.",
    image: null,
  },
  {
    number: "07",
    slug: "lederreinigung",
    icon: "leather",
    title: "Leder- und Wildlederreinigung",
    description:
      "Spezialreinigung und Pflege für Leder, Wildleder und empfindliche Oberflächen.",
    image: null,
  },
  {
    number: "08",
    slug: "brautmode",
    icon: "bridal",
    title: "Braut- und Abendmode",
    description:
      "Besondere Stücke mit höchster Sorgfalt – für unvergessliche Anlässe.",
    image: null,
  },
  {
    number: "09",
    slug: "bettwaesche",
    icon: "bedding",
    title: "Bettwäsche • Kissen • Bettdecken",
    description:
      "Großtextilien hygienisch und gründlich gereinigt – für erholsamen Schlaf.",
    image: `${LEISTUNGEN_ASSETS}/waesche-abgeben-4k.png`,
  },
  {
    number: "10",
    slug: "daunenjacken",
    icon: "jacket",
    title: "Daunenjacken",
    description:
      "Schonende Reinigung und Pflege deiner Daunenjacken – voluminös und frisch.",
    image: null,
  },
  {
    number: "11",
    slug: "abhol-lieferservice",
    icon: "delivery",
    title: "Abhol- & Lieferservice",
    description:
      "Wir holen ab und liefern sauber und frisch wieder zu dir nach Hause.",
    image: `${LEISTUNGEN_ASSETS}/abhol-lieferservice-4k.png`,
  },
  {
    number: "12",
    slug: "express",
    icon: "express",
    title: "Express-Service",
    description:
      "Wenn es schnell gehen muss – priorisierte Bearbeitung nach Vereinbarung.",
    image: `${LEISTUNGEN_ASSETS}/wir-liefern-zurueck-4k.png`,
  },
] as const;

export type Service = (typeof SERVICES)[number];

export const SERVICE_TRUST_BADGES = [
  "Schonende Reinigung",
  "Persönlicher Service",
  "Pünktliche Fertigstellung",
  "Abhol- & Lieferservice",
  "Express auf Anfrage",
] as const;

export const FAQ_ITEMS = [
  {
    question: "Wie funktioniert die Abholung meiner Wäsche?",
    answer:
      "Nach Ihrer Anfrage vereinbaren wir einen Abholtermin. Unsere Fahrer holen Ihre Wäsche bequem bei Ihnen Zuhause oder im Unternehmen ab und liefern sie nach der Reinigung wieder zurück.",
  },
  {
    question: "Wie schnell erhalte ich meine Wäsche zurück?",
    answer:
      "Die reguläre Bearbeitungszeit beträgt in der Regel 24 bis 72 Stunden. Mit unserer Expressbestellung ist eine schnellere Bearbeitung möglich.",
  },
  {
    question: "Welche Textilien können gereinigt werden?",
    answer:
      "Wir reinigen unter anderem Alltagswäsche, Hemden, Bettwäsche, Handtücher, Tischwäsche sowie empfindliche Textilien und viele weitere Kleidungsstücke.",
  },
  {
    question: "Gibt es einen Abhol- und Lieferservice?",
    answer:
      "Ja. Wir bieten einen komfortablen Abhol- und Lieferservice direkt an Ihre Wunschadresse.",
  },
  {
    question: "Kann ich eine Expressbestellung aufgeben?",
    answer:
      "Ja. Über die Expressbestellung können Sie Ihre Textilien schnell und unkompliziert anmelden.",
  },
  {
    question: "Wie werden empfindliche Textilien behandelt?",
    answer:
      "Empfindliche Stoffe werden von unseren Fachkräften individuell geprüft und mit geeigneten Verfahren besonders schonend gereinigt.",
  },
  {
    question: "Betreuen Sie auch Firmenkunden?",
    answer:
      "Ja. Wir bieten individuelle Lösungen für Hotels, Gastronomie, Praxen, Unternehmen und weitere Gewerbekunden.",
  },
  {
    question: "Was kostet der Service?",
    answer:
      "Die Preise richten sich nach Art und Menge der Textilien. Gerne erstellen wir Ihnen ein individuelles Angebot.",
  },
] as const;

export const BUSINESS_FAQ_ADVISORY_POINTS = [
  "Individuelle Angebote",
  "Flexible Lieferzeiten",
  "Fester Ansprechpartner",
  "Maßgeschneiderte Lösungen",
] as const;

export const BUSINESS_FAQ_USPS = [
  "Flexible Abholung",
  "Höchste Hygienestandards",
  "Persönlicher Ansprechpartner",
  "Individuelle Lösungen",
] as const;

export const BUSINESS_FAQ_ITEMS = [
  {
    question: "Welche Unternehmen betreuen Sie?",
    answer:
      "Wir betreuen unter anderem Hotels, Gastronomie, Arztpraxen, Pflegeeinrichtungen, Fitnessstudios, Friseursalons, Kindergärten, Wohnheime sowie Industrie- und Handwerksbetriebe.",
  },
  {
    question: "Bieten Sie individuelle Angebote für Unternehmen an?",
    answer:
      "Ja. Für jedes Unternehmen erstellen wir ein individuelles Angebot, das sich nach Umfang, Abholrhythmus und den gewünschten Leistungen richtet.",
  },
  {
    question: "Gibt es feste Abhol- und Lieferzeiten?",
    answer:
      "Ja. Gemeinsam mit Ihnen definieren wir feste Abhol- und Lieferintervalle, die optimal zu Ihren Betriebsabläufen passen.",
  },
  {
    question: "Wie schnell werden Textilien bearbeitet?",
    answer:
      "Die Bearbeitungszeit richtet sich nach Art und Umfang des Auftrags. In vielen Fällen erfolgt die Rücklieferung bereits innerhalb von 24 bis 72 Stunden.",
  },
  {
    question: "Werden auch große Wäschemengen verarbeitet?",
    answer:
      "Selbstverständlich. Unsere Prozesse sind auf die professionelle Verarbeitung großer Textilmengen ausgelegt.",
  },
  {
    question: "Kann die Zusammenarbeit langfristig erfolgen?",
    answer:
      "Ja. Wir setzen auf langfristige Partnerschaften und entwickeln gemeinsam mit unseren Kunden nachhaltige und effiziente Lösungen.",
  },
  {
    question: "Werden hygienische Standards eingehalten?",
    answer:
      "Ja. Unsere Reinigungsverfahren erfüllen höchste Qualitäts- und Hygienestandards für professionelle Anwendungen.",
  },
  {
    question: "Gibt es einen festen Ansprechpartner?",
    answer:
      "Ja. Geschäftskunden erhalten einen persönlichen Ansprechpartner, der die gesamte Zusammenarbeit begleitet.",
  },
] as const;

export const CONTACT_INFO = {
  email: "info@arzu.de",
  phone: "+49 123 456 7890",
  hours: "Mo–Fr: 8:00–18:00 Uhr",
  address: "Musterstraße 12, 12345 Musterstadt",
} as const;

export const BUSINESS_ASSETS = "/Für Unternehmen";

export const BUSINESS_INDUSTRIES = [
  {
    number: "01",
    slug: "hotels-gastronomie",
    icon: "hotel",
    title: "Hotels & Gastronomie",
    description:
      "Tischwäsche, Bettwäsche und Uniformen – zuverlässig, hygienisch und termingerecht.",
    inquiryPlaceholder:
      "z. B. Anzahl Zimmer, Restaurantgröße, Textilmengen und gewünschter Abholrhythmus …",
    image: `${BUSINESS_ASSETS}/Bilder/betrieb-hotels-gastronomie-4k.png`,
    cardIcon: `${BUSINESS_ASSETS}/Icons/icon-betrieb-hotels-gastronomie-kreis-freigestellt-1024.png`,
  },
  {
    number: "02",
    slug: "buero-praxis",
    icon: "office",
    title: "Büro & Praxis",
    description:
      "Professionelle Textilpflege für Arbeitskleidung, Handtücher und Empfangstextilien.",
    inquiryPlaceholder:
      "z. B. Anzahl Mitarbeitende, Praxisgröße, Arbeitskleidung und Abholfrequenz …",
    image: `${BUSINESS_ASSETS}/Bilder/betrieb-buero-praxis-4k.png`,
    cardIcon: `${BUSINESS_ASSETS}/Icons/icon-betrieb-buero-praxis-kreis-freigestellt-1024.png`,
  },
  {
    number: "03",
    slug: "pflege-gesundheit",
    icon: "care",
    title: "Pflege & Gesundheit",
    description:
      "Höchste Hygienestandards für sensible Textilien in Kliniken, Praxen und Pflegeeinrichtungen.",
    inquiryPlaceholder:
      "z. B. Einrichtungsart, Bettenzahl, Hygieneanforderungen und Lieferintervall …",
    image: `${BUSINESS_ASSETS}/Bilder/betrieb-pflege-gesundheit-4k.png`,
    cardIcon: `${BUSINESS_ASSETS}/Icons/icon-betrieb-pflege-gesundheit-kreis-freigestellt-1024.png`,
  },
  {
    number: "04",
    slug: "fitness-wellness",
    icon: "fitness",
    title: "Fitness & Wellness",
    description:
      "Handtücher, Bademäntel und Sporttextilien – frisch, sauber und pünktlich geliefert.",
    inquiryPlaceholder:
      "z. B. Mitgliederzahl, Handtuchbedarf, Bademäntel und gewünschte Abholtage …",
    image: `${BUSINESS_ASSETS}/Bilder/betrieb-fitness-wellness-4k.png`,
    cardIcon: `${BUSINESS_ASSETS}/Icons/icon-betrieb-fitness-wellness-kreis-freigestellt-1024.png`,
  },
  {
    number: "05",
    slug: "wohnheime",
    icon: "housing",
    title: "Wohnheime",
    description:
      "Bettwäsche, Handtücher und Bewohnerwäsche – zuverlässig gereinigt und termingerecht zurück.",
    inquiryPlaceholder:
      "z. B. Anzahl Bewohner, Bettwäschewechsel, Handtücher und Abholrhythmus …",
    image: `${BUSINESS_ASSETS}/Bilder/betrieb-wohnheime-4k.png`,
    cardIcon: `${BUSINESS_ASSETS}/Icons/icon-betrieb-wohnheime-kreis-freigestellt-1024.png`,
  },
  {
    number: "06",
    slug: "kindergaerten-schulen",
    icon: "school",
    title: "Kindergärten & Schulen",
    description:
      "Handtücher, Bettwäsche und Textilien für den Alltag – hygienisch und schonend gereinigt.",
    inquiryPlaceholder:
      "z. B. Gruppengröße, Schlafplätze, Handtuchbedarf und Reinigungsintervall …",
    image: `${BUSINESS_ASSETS}/Bilder/betrieb-kindergaerten-schulen-4k.png`,
    cardIcon: `${BUSINESS_ASSETS}/Icons/icon-betrieb-kindergaerten-schulen-kreis-freigestellt-1024.png`,
  },
  {
    number: "07",
    slug: "friseur-kosmetik",
    icon: "salon",
    title: "Friseur & Kosmetik",
    description:
      "Handtücher, Kittel und Behandlungstextilien – frisch, sauber und jederzeit verfügbar.",
    inquiryPlaceholder:
      "z. B. Anzahl Arbeitsplätze, Handtuchverbrauch, Kittel und Abholfrequenz …",
    image: `${BUSINESS_ASSETS}/Bilder/betrieb-friseur-kosmetik-4k.png`,
    cardIcon: `${BUSINESS_ASSETS}/Icons/icon-betrieb-friseur-kosmetik-kreis-freigestellt-1024.png`,
  },
  {
    number: "08",
    slug: "industrie-handwerk",
    icon: "industry",
    title: "Industrie & Handwerk",
    description:
      "Arbeitskleidung, Putztücher und Spezialtextilien – robust gereinigt und schnell zurück.",
    inquiryPlaceholder:
      "z. B. Mitarbeiterzahl, Arbeitskleidung, Putztücher und gewünschter Turnus …",
    image: `${BUSINESS_ASSETS}/Bilder/betrieb-industrie-handwerk-4k.png`,
    cardIcon: `${BUSINESS_ASSETS}/Icons/icon-betrieb-industrie-handwerk-kreis-freigestellt-1024.png`,
  },
] as const;

export type BusinessIndustry = (typeof BUSINESS_INDUSTRIES)[number];

export function getIndustryBySlug(slug: string): BusinessIndustry | undefined {
  return BUSINESS_INDUSTRIES.find((industry) => industry.slug === slug);
}

export const BUSINESS_SHOWCASE_BENEFITS = [
  {
    icon: "truck",
    title: "Zuverlässige Abholung",
    description: "Pünktlich und flexibel nach Ihrem Rhythmus.",
  },
  {
    icon: "shield",
    title: "Höchste Qualität",
    description: "Moderne Reinigungstechnologie für beste Ergebnisse.",
  },
  {
    icon: "headset",
    title: "Persönlicher Service",
    description: "Fester Ansprechpartner und kurze Reaktionszeiten.",
  },
  {
    icon: "leaf",
    title: "Nachhaltig & verantwortungsvoll",
    description: "Umweltschonende Prozesse und ressourcensparende Reinigung.",
  },
] as const;

export const BUSINESS_BENEFITS = [
  {
    icon: "clock",
    title: "Flexible Abholung",
    description: "Individuelle Touren und feste Zeitfenster – abgestimmt auf Ihren Betrieb.",
  },
  {
    icon: "shield",
    title: "Hygienische Standards",
    description: "Zertifizierte Reinigungsprozesse für höchste Ansprüche Ihrer Branche.",
  },
  {
    icon: "headset",
    title: "Fester Ansprechpartner",
    description: "Persönlicher Service mit direktem Kontakt – schnell erreichbar, wenn Sie uns brauchen.",
  },
  {
    icon: "leaf",
    title: "Nachhaltige Prozesse",
    description: "Umweltbewusste Reinigung und effiziente Logistik für Ihr Unternehmen.",
  },
] as const;

export const BUSINESS_PROCESS = [
  {
    step: "01",
    title: "Beratung & Angebot",
    description: "Wir analysieren Ihren Bedarf und erstellen ein individuelles Angebot.",
  },
  {
    step: "02",
    title: "Feste Abholrhythmen",
    description: "Regelmäßige Abholung nach Ihrem Zeitplan – zuverlässig und planbar.",
  },
  {
    step: "03",
    title: "Professionelle Reinigung",
    description: "Schonende, gründliche Pflege aller Textilien mit höchster Sorgfalt.",
  },
  {
    step: "04",
    title: "Pünktliche Lieferung",
    description: "Frisch, sauber und termingerecht zurück bei Ihnen im Betrieb.",
  },
] as const;
