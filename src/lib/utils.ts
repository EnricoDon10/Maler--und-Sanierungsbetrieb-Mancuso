import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

/** Kombiniert clsx (bedingte Klassen) mit tailwind-merge (Konfliktauflösung, z. B. max-w-*). */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}
