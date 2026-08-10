import { Manrope } from "next/font/google";

// Die einzige Markenschrift wird zur Build-Zeit geladen und self-hosted
// aus dem statischen Export ausgeliefert.
export const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});
