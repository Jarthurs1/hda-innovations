/**
 * Public site configuration.
 * legalEntityName stays the brand until formation is complete, then replace it
 * and set legalEntityPending to false. Set emailConfigured and domainLive only
 * when those services actually resolve. Do not add a street address here.
 */
export const site = {
  brandName: "HDA Innovations",
  legalEntityName: "HDA Innovations",
  legalEntityPending: true,
  city: "Atlanta",
  region: "Georgia",
  regionCode: "GA",
  country: "United States",
  email: "hello@hdainnovations.com",
  emailConfigured: false,
  domain: "hdainnovations.com",
  origin: "https://hdainnovations.com",
  domainLive: false,
  headline: "Building software. Simplifying business.",
  supporting:
    "Intelligent software, cloud technology and automation designed to solve everyday business challenges.",
  product: {
    name: "Simple Salon",
    host: "simplesalon.hdainnovations.com",
    origin: "https://simplesalon.hdainnovations.com",
    previewPath: "/simplesalon/",
    siteLive: false,
    status: "Under development",
  },
} as const;

export const locationLabel = `${site.city}, ${site.region}`;
