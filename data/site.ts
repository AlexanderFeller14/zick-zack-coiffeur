import type { Metadata } from "next";

export const business = {
  name: "Coiffeur ZickZack",
  legalName: "Coiffeur ZickZack",
  owner: "Caroline Tüscher",
  description:
    "Eine Frisur unterstreicht Persönlichkeit und Ausdruck. Wir beraten trendorientiert und typgerecht.",
  slogan: "\"Wir haben das Glück, dass unser Beruf eines von unseren liebsten Hobbys ist\"",
  address: {
    street: "Chapf 15",
    postalCode: "3313",
    city: "Büren zum Hof",
    country: "CH"
  },
  phoneDisplay: "031 767 83 20",
  phoneHref: "+41317678320",
  email: "coiffeurzickzack3313@gmail.com",
  website: "https://www.coiffeur-zickzack.ch",
  mapUrl:
    "https://www.google.com/maps/search/?api=1&query=Chapf+15+3313+B%C3%BCren+zum+Hof",
  mapEmbedUrl:
    "https://www.google.com/maps?q=Chapf+15,+3313+B%C3%BCren+zum+Hof&output=embed",
  openingHours: [
    {
      days: "Montag - Freitag",
      hours: "08:00 - 11:00 / 13:00 - 18:30"
    },
    {
      days: "Samstag",
      hours: "07:30 - 12:00"
    }
  ],
  serviceArea: "Büren zum Hof und Umgebung"
} as const;

export const navItems = [
  { href: "/", label: "Start" },
  { href: "/leistungen", label: "Leistungen" },
  { href: "/ueber-uns", label: "Über uns" },
  { href: "/kontakt", label: "Kontakt" }
] as const;

export const legalItems = [
  { href: "/impressum", label: "Impressum" },
  { href: "/datenschutz", label: "Datenschutz" }
] as const;

export const services = [
  {
    title: "Typgerechter Damen- und Herrenschnitt",
    text: "Persönliche Beratung und präzise Schnitte für alltagstaugliche, moderne Looks."
  },
  {
    title: "Colorationen & Strähnentechniken",
    text: "Natürliche oder ausdrucksstarke Farbresultate mit auf Ihren Typ abgestimmter Nuance."
  },
  {
    title: "Föhnen & Styling",
    text: "Schnelles Fresh-up oder Event-Styling mit Fokus auf Haltbarkeit und Eleganz."
  },
  {
    title: "Pflege- und Finishberatung",
    text: "Empfehlungen zu Routine und Produkten für ein dauerhaft gepflegtes Ergebnis."
  }
] as const;

export const baseMetadata: Metadata = {
  metadataBase: new URL("https://coiffeur-zick-zack.vercel.app"),
  title: {
    default: "Coiffeur ZickZack | Coiffeur in Büren zum Hof",
    template: "%s | Coiffeur ZickZack"
  },
  description:
    "Coiffeur ZickZack in Büren zum Hof: typgerechte Beratung, moderne Schnitte und Colorationen. Termin jetzt anfragen oder direkt anrufen.",
  openGraph: {
    title: "Coiffeur ZickZack | Coiffeur in Büren zum Hof",
    description:
      "Typgerechte Coiffeur-Leistungen in Büren zum Hof. Termine per Telefon oder E-Mail.",
    type: "website",
    locale: "de_CH",
    url: "/",
    siteName: "Coiffeur ZickZack"
  },
  robots: {
    index: true,
    follow: true
  }
};

export function buildLocalBusinessJsonLd(path = "") {
  return {
    "@context": "https://schema.org",
    "@type": "HairSalon",
    name: business.name,
    image: `${business.website}/logo.png`,
    url: `${business.website}${path}`,
    telephone: business.phoneDisplay,
    email: business.email,
    description: business.description,
    address: {
      "@type": "PostalAddress",
      streetAddress: business.address.street,
      addressLocality: business.address.city,
      postalCode: business.address.postalCode,
      addressCountry: business.address.country
    },
    areaServed: business.serviceArea,
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday"
        ],
        opens: "08:00",
        closes: "18:30"
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: "Saturday",
        opens: "07:30",
        closes: "12:00"
      }
    ]
  };
}
