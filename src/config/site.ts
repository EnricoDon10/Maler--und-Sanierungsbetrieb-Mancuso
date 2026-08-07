/**
 * Zentrale Firmenkonfiguration.
 *
 * WICHTIG: Alle mit {{PLATZHALTER}} markierten Werte sind erfunden/nicht
 * vorhanden und MÜSSEN vor dem Livegang durch echte Unternehmensdaten ersetzt
 * werden. Es werden an keiner Stelle im Projekt Telefonnummern, Adressen,
 * Bewertungen, Meistertitel, Zertifizierungen, Mitarbeiterzahlen, Jahreszahlen
 * oder Referenzen erfunden und als real dargestellt.
 *
 * Diese Datei ist die einzige Quelle für Unternehmensinformationen. Keine
 * Komponente darf Kontakt-/Firmendaten hart codieren.
 */

export const siteConfig = {
  // Produktions-Domain — vor Livegang setzen (wird für sitemap.xml/robots.txt/OG-Tags benötigt).
  siteUrl: "{{PRODUKTIONS_DOMAIN}}",

  // Reale, vom Betreiber im Chat bestätigte Angaben (07.08.2026).
  companyName: "Maler- und Sanierungsbetrieb Mancuso GmbH",
  shortName: "Mancuso",
  claim: "Maler- & Sanierungsbetrieb",
  legalForm: "", // bereits Teil von companyName ("GmbH") — hier bewusst leer

  phone: "0209 98892924",
  phoneHref: "tel:+4920998892924",

  whatsappNumber: "", // leer = kein WhatsApp-Kontaktweg im Header/Footer/Bottom-Bar
  whatsappHref: "",

  email: "{{EMAIL}}",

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
    registrationCourt: "{{REGISTERGERICHT}}",
    registrationNumber: "{{HANDWERKSKAMMER_NR}}",
    vatId: "{{USt_IdNr}}",
    responsiblePerson: "{{VERANTWORTLICHE_PERSON}}",
    chamber: "{{HANDWERKSKAMMER}}",
  },

  nav: [
    { label: "Leistungen", href: "#leistungen" },
    { label: "Referenzen", href: "#projekte" },
    { label: "Über uns", href: "#ueber-uns" },
    { label: "Ablauf", href: "#ablauf" },
    { label: "FAQ", href: "#faq" },
    { label: "Kontakt", href: "#kontakt" },
  ],
} as const;

export type SiteConfig = typeof siteConfig;
