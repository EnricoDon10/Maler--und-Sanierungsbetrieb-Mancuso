"use client";

import { MapPin } from "lucide-react";
import { siteConfig } from "@/config/site";
import { useConsent } from "./consent-provider";

export function ExternalMap() {
  const { externalMediaAllowed, grantExternalMedia } = useConsent();
  const fullAddress = `${siteConfig.companyName}, ${siteConfig.address.street}, ${siteConfig.address.postalCode} ${siteConfig.address.city}`;
  const mapSrc = `https://maps.google.com/maps?q=${encodeURIComponent(fullAddress)}&z=15&output=embed`;
  const directionsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(fullAddress)}`;

  if (externalMediaAllowed) {
    return (
      <div className="overflow-hidden border border-white/15" data-testid="map-embed">
        <iframe
          src={mapSrc}
          title={`Standort von ${siteConfig.companyName} auf Google Maps`}
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
          className="h-64 w-full border-0 grayscale-[0.2] sm:h-72"
        />
      </div>
    );
  }

  return (
    <div className="border border-white/15 bg-[#1c2420] p-6 text-paper sm:p-8" data-testid="map-placeholder">
      <MapPin className="size-6 text-[#a9c3aa]" aria-hidden />
      <p className="mt-5 text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-white/55">Externe Karte</p>
      <h3 className="mt-2 font-body text-2xl font-semibold tracking-[-0.03em]">Unser Standort in Gelsenkirchen</h3>
      <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/65">
        Google Maps wird erst nach deiner Freigabe geladen. Die Adresse und eine direkte Routenplanung bleiben auch
        ohne eingebettete Karte verfügbar.
      </p>
      <div className="mt-6 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={grantExternalMedia}
          className="border border-[#a9c3aa] px-4 py-3 text-sm font-semibold text-[#dce9dc] transition-colors hover:bg-[#a9c3aa]/10 focus-visible:outline-2 focus-visible:outline-[#a9c3aa]"
        >
          Externe Karte laden
        </button>
        <a
          href={directionsHref}
          target="_blank"
          rel="noreferrer"
          className="border border-white/20 px-4 py-3 text-sm font-semibold text-white/80 transition-colors hover:border-white/50 hover:text-white focus-visible:outline-2 focus-visible:outline-[#a9c3aa]"
        >
          Route in Maps öffnen
        </a>
      </div>
    </div>
  );
}
