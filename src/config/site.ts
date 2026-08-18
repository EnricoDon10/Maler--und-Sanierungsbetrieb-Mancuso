/**
 * Zentrale Firmenkonfiguration.
 *
 * WICHTIG: Leere Werte sind nicht verifiziert und MÜSSEN vor dem Livegang
 * durch echte Unternehmensdaten ersetzt
 * werden. Es werden an keiner Stelle im Projekt Telefonnummern, Adressen,
 * Bewertungen, Meistertitel, Zertifizierungen, Mitarbeiterzahlen, Jahreszahlen
 * oder Referenzen erfunden und als real dargestellt.
 *
 * Diese Datei ist die einzige Quelle für Unternehmensinformationen. Keine
 * Komponente darf Kontakt-/Firmendaten hart codieren.
 */

export const siteConfig = {
  // Produktions-Domain — vor Livegang setzen (wird für sitemap.xml/robots.txt/OG-Tags benötigt).
  siteUrl: "",

  // Reale, vom Betreiber im Chat bestätigte Angaben (07.08.2026).
  companyName: "Maler- und Sanierungsbetrieb Mancuso GmbH",
  shortName: "Mancuso",
  claim: "Maler- & Sanierungsbetrieb",
  legalForm: "", // bereits Teil von companyName ("GmbH") — hier bewusst leer

  phone: "0209 98892924",
  phoneHref: "tel:+4920998892924",

  whatsappNumber: "", // leer = kein WhatsApp-Kontaktweg im Header/Footer/Bottom-Bar
  whatsappHref: "",

  email: "Info@malerbetrieb-mancuso.de",

  // Verantwortlich für redaktionelle Inhalte / Website-Inhalt.
  contentResponsible: {
    name: "ME Digitale Max Dirr & Enrico Mancuso GbR",
    url: "https://medigitale.de",
  },

  address: {
    street: "Schmalhorststraße 46",
    postalCode: "45899",
    city: "Gelsenkirchen",
    country: "Deutschland",
  },

  serviceArea: "Gelsenkirchen und Umgebung",

  // Kennzahlen — nur anzeigen, wenn real belegt. Platzhalter bewusst leer
  // gelassen statt erfunden.
  experienceYears: "",
  completedProjects: "",

  googleRating: "",
  googleReviewCount: "",
  googleReviewUrl: "",

  socials: {
    instagram: "",
    facebook: "",
  },

  // Rechtliche Pflichtangaben — vollständig Platzhalter, siehe LEGAL_NOTES.md
  legal: {
    registrationCourt: "",
    registrationNumber: "",
    vatId: "",
    responsiblePerson: "",
    chamber: "",
  },

  nav: [
    { label: "Leistungen", href: "/#leistungen" },
    { label: "Referenzen", href: "/#projekte" },
    { label: "Über uns", href: "/#ueber-uns" },
    { label: "Ablauf", href: "/#ablauf" },
    { label: "Kontakt", href: "/#kontakt" },
  ],
} as const;

export function isConfiguredValue(value: string | undefined | null): value is string {
  return Boolean(value && value.trim());
}

export type SiteConfig = typeof siteConfig;
