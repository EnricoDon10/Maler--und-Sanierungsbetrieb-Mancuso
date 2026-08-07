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

export type ServiceAreaCity = {
  name: string;
  highlight?: boolean;
};

export const siteConfig = {
  // Produktions-Domain — vor Livegang setzen (wird für sitemap.xml/robots.txt/OG-Tags benötigt).
  siteUrl: "{{PRODUKTIONS_DOMAIN}}",

  companyName: "Malerbetrieb Mancuso",
  shortName: "Mancuso",
  claim: "Maler- & Lackierermeisterbetrieb",
  legalForm: "{{RECHTSFORM}}",

  // Kontakt — Platzhalter, vor Livegang zwingend ersetzen.
  phone: "{{TELEFON}}",
  phoneHref: "tel:{{TELEFON_HREF}}",

  whatsappNumber: "", // leer = WhatsApp-Kontaktweg wird nicht angezeigt
  whatsappHref: "",

  email: "{{EMAIL}}",

  address: {
    street: "{{STRASSE_HAUSNUMMER}}",
    postalCode: "{{PLZ}}",
    city: "{{ORT}}",
    country: "Deutschland",
  },

  serviceArea: "{{REGION}}",
  serviceAreaCities: [
    { name: "{{ORT}}", highlight: true },
    { name: "{{ORT_2}}" },
    { name: "{{ORT_3}}" },
    { name: "{{ORT_4}}" },
    { name: "{{ORT_5}}" },
    { name: "{{ORT_6}}" },
  ] satisfies ServiceAreaCity[],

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
