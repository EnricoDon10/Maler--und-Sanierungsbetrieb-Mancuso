import { Fraunces, Manrope } from "next/font/google";

// next/font lädt beide Schriften zur Build-Zeit herunter und liefert sie
// self-hosted aus dem eigenen Static Export aus — keine Laufzeit-Anfrage an
// Google Fonts im Browser.

export const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
  weight: "variable",
  style: ["normal", "italic"],
  axes: ["opsz", "SOFT", "WONK"],
});
