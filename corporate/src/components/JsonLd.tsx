import { site } from "../config/site.ts";

const structuredData = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.brandName,
  url: site.origin,
  description: site.supporting,
  email: site.email,
  address: {
    "@type": "PostalAddress",
    addressLocality: site.city,
    addressRegion: site.regionCode,
    addressCountry: "US",
  },
};

export function JsonLd() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  );
}
