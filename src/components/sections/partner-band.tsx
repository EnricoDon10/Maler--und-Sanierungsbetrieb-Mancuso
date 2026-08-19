import Image from "next/image";

import { Container } from "@/components/ui/container";
import { partners, type Partner } from "@/data/partners";

function PartnerLogo({ partner, duplicate = false }: { partner: Partner; duplicate?: boolean }) {
  const logo = (
    <Image
      src={partner.logoSrc}
      alt={duplicate ? "" : partner.logoAlt}
      width={partner.logoWidth}
      height={partner.logoHeight}
      sizes="(max-width: 640px) 208px, 288px"
      unoptimized
    />
  );

  if (duplicate) {
    return (
      <span className={`partner-logo partner-logo--${partner.id}`} aria-hidden="true">
        {logo}
      </span>
    );
  }

  return (
    <a
      className={`partner-logo partner-logo--${partner.id}`}
      href={partner.href}
      target="_blank"
      rel="noreferrer"
      aria-label={`${partner.name}, ${partner.role}`}
    >
      {logo}
    </a>
  );
}

function PartnerGroup({ duplicate = false }: { duplicate?: boolean }) {
  return (
    <div className="partner-marquee-group" aria-hidden={duplicate || undefined}>
      {partners.map((partner) => (
        <PartnerLogo key={partner.id} partner={partner} duplicate={duplicate} />
      ))}
    </div>
  );
}

export function PartnerBand() {
  return (
    <section id="kunden-partner" className="partner-band" aria-labelledby="partner-band-title">
      <Container>
        <div className="partner-band-heading">
          <h2 id="partner-band-title">Kunden &amp; Partner</h2>
        </div>

        <div className="partner-marquee-window">
          <div className="partner-marquee-track">
            <PartnerGroup />
            <PartnerGroup duplicate />
          </div>
        </div>
      </Container>
    </section>
  );
}
