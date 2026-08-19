export type PartnerRole = "Kunde" | "Partner";

export type Partner = {
  id: string;
  name: string;
  role: PartnerRole;
  href: string;
  logoSrc: string;
  logoAlt: string;
  logoWidth: number;
  logoHeight: number;
};

/**
 * Originale Markenassets liegen lokal im Projekt, damit der statische Export
 * unabhängig von externen Bildservern bleibt. Die Quellen sind in
 * docs/BRAND_ASSETS.md dokumentiert.
 */
export const partners: Partner[] = [
  {
    id: "malzers",
    name: "MALZERS Backstube",
    role: "Kunde",
    href: "https://malzers.de/",
    logoSrc: "/partners/malzers-logo-official.svg",
    logoAlt: "MALZERS Backstube Logo",
    logoWidth: 174,
    logoHeight: 26,
  },
  {
    id: "brillux",
    name: "Brillux",
    role: "Partner",
    href: "https://www.brillux.de/",
    logoSrc: "/partners/brillux-logo-official.svg",
    logoAlt: "Brillux Logo",
    logoWidth: 138,
    logoHeight: 48,
  },
];
