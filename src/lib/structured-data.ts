import { siteConfig } from "@/config/site";

/** Placeholder-Werte (`{{...}}` oder leer) dürfen nie in strukturierte Daten gelangen. */
function isRealValue(value: string | undefined | null): value is string {
  return Boolean(value && !value.startsWith("{{"));
}

/**
 * Bereitet ein LocalBusiness/HomeAndConstructionBusiness-Schema vor.
 * Enthält ausschließlich real gepflegte Felder aus `siteConfig` — Platzhalter
 * werden bewusst nicht in die strukturierten Daten aufgenommen.
 */
export function buildLocalBusinessSchema() {
  const schema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    name: siteConfig.companyName,
    description: siteConfig.claim,
  };

  if (isRealValue(siteConfig.siteUrl)) schema.url = siteConfig.siteUrl;

  if (isRealValue(siteConfig.email)) schema.email = siteConfig.email;

  if (isRealValue(siteConfig.phone)) {
    schema.telephone = siteConfig.phone;
  }

  const { street, postalCode, city, country } = siteConfig.address;
  if (isRealValue(street) && isRealValue(postalCode) && isRealValue(city)) {
    schema.address = {
      "@type": "PostalAddress",
      streetAddress: street,
      postalCode,
      addressLocality: city,
      addressCountry: country,
    };
  }

  if (isRealValue(siteConfig.serviceArea)) {
    schema.areaServed = siteConfig.serviceArea;
  }

  if (isRealValue(siteConfig.googleRating) && isRealValue(siteConfig.googleReviewCount)) {
    schema.aggregateRating = {
      "@type": "AggregateRating",
      ratingValue: siteConfig.googleRating,
      reviewCount: siteConfig.googleReviewCount,
    };
  }

  return schema;
}
