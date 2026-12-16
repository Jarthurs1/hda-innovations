import { site } from "../config/site.ts";

const structuredData = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: site.productName,
  url: site.origin,
  description: site.summary,
  publisher: {
    "@type": "Organization",
    name: site.developerName,
    url: site.corporateOrigin,
    address: {
      "@type": "PostalAddress",
      addressLocality: site.city,
      addressRegion: site.regionCode,
      addressCountry: "US",
    },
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
